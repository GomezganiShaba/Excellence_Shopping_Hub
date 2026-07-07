-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "btree_gin";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- Function: Update client statistics
CREATE OR REPLACE FUNCTION update_client_stats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE clients
    SET
        total_orders = (
            SELECT COUNT(*)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        ),
        total_spent = (
            SELECT COALESCE(SUM(total_amount), 0)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        ),
        last_order_date = (
            SELECT MAX(created_at)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        )
    WHERE id = NEW.client_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for client stats update
CREATE TRIGGER update_client_stats_after_order
AFTER INSERT OR UPDATE OF status ON orders
FOR EACH ROW
WHEN (NEW.status = 'delivered')
EXECUTE FUNCTION update_client_stats();

-- Function: Calculate order totals
CREATE OR REPLACE FUNCTION calculate_order_total()
RETURNS TRIGGER AS $$
DECLARE
    v_subtotal DECIMAL(15,2);
BEGIN
    -- Calculate subtotal from items
    SELECT COALESCE(SUM(quantity * unit_price), 0)
    INTO v_subtotal
    FROM order_items
    WHERE order_id = NEW.order_id;

    -- Update order totals
    UPDATE orders
    SET
        subtotal = v_subtotal,
        total_amount = v_subtotal +
                      COALESCE(shipping_cost, 0) +
                      COALESCE(customs_duty, 0) +
                      COALESCE(service_fee, 0) +
                      COALESCE(tax, 0) -
                      COALESCE(discount, 0),
        amount_in_base_currency = (v_subtotal +
                                  COALESCE(shipping_cost, 0) +
                                  COALESCE(customs_duty, 0) +
                                  COALESCE(service_fee, 0) +
                                  COALESCE(tax, 0) -
                                  COALESCE(discount, 0)) * exchange_rate
    WHERE id = NEW.order_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for order total calculation
CREATE TRIGGER calculate_order_total_after_item_change
AFTER INSERT OR UPDATE OR DELETE ON order_items
FOR EACH ROW
EXECUTE FUNCTION calculate_order_total();

-- Function: Generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    NEW.order_number := 'ORD-' || TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' || UPPER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 6));
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for order number generation
CREATE TRIGGER generate_order_number_before_insert
BEFORE INSERT ON orders
FOR EACH ROW
EXECUTE FUNCTION generate_order_number();

-- Function: Auto-create invoice on order delivery
CREATE OR REPLACE FUNCTION create_invoice_on_delivery()
RETURNS TRIGGER AS $$
DECLARE
    v_invoice_number TEXT;
BEGIN
    IF NEW.status = 'delivered' AND OLD.status != 'delivered' THEN
        -- Generate invoice number
        v_invoice_number := 'INV-' || TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' || UPPER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 6));

        -- Create invoice
        INSERT INTO invoices (
            id,
            invoice_number,
            order_id,
            client_id,
            invoice_date,
            due_date,
            subtotal,
            tax,
            total_amount,
            status,
            currency_code,
            exchange_rate,
            billing_address,
            shipping_address,
            created_by,
            updated_by,
            created_at,
            updated_at
        )
        SELECT
            gen_random_uuid(),
            v_invoice_number,
            NEW.id,
            NEW.client_id,
            NEW.created_at,
            NEW.created_at + INTERVAL '30 days',
            NEW.subtotal,
            NEW.tax,
            NEW.total_amount,
            'sent',
            NEW.currency_code,
            NEW.exchange_rate,
            c.billing_address,
            c.shipping_address,
            NEW.created_by,
            NEW.updated_by,
            NOW(),
            NOW()
        FROM clients c
        WHERE c.id = NEW.client_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic invoice creation
CREATE TRIGGER create_invoice_on_delivery_trigger
AFTER UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION create_invoice_on_delivery();

-- Function: Log audit trail
CREATE OR REPLACE FUNCTION log_audit_trail()
RETURNS TRIGGER AS $$
DECLARE
    v_old_values JSONB;
    v_new_values JSONB;
BEGIN
    IF TG_OP = 'INSERT' THEN
        v_old_values := NULL;
        v_new_values := to_jsonb(NEW);
    ELSIF TG_OP = 'UPDATE' THEN
        v_old_values := to_jsonb(OLD);
        v_new_values := to_jsonb(NEW);
    ELSIF TG_OP = 'DELETE' THEN
        v_old_values := to_jsonb(OLD);
        v_new_values := NULL;
    END IF;

    INSERT INTO audit_logs (
        id,
        auditable_type,
        auditable_id,
        user_id,
        event,
        old_values,
        new_values,
        created_at,
        updated_at
    ) VALUES (
        gen_random_uuid(),
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        COALESCE(NEW.updated_by, NEW.created_by, OLD.updated_by, OLD.created_by, NULL),
        LOWER(TG_OP),
        v_old_values,
        v_new_values,
        NOW(),
        NOW()
    );

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Apply audit triggers to main tables
CREATE TRIGGER audit_clients
AFTER INSERT OR UPDATE OR DELETE ON clients
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

CREATE TRIGGER audit_orders
AFTER INSERT OR UPDATE OR DELETE ON orders
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

CREATE TRIGGER audit_products
AFTER INSERT OR UPDATE OR DELETE ON products
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

-- Function: Get monthly revenue
CREATE OR REPLACE FUNCTION get_monthly_revenue(
    p_year INTEGER,
    p_month INTEGER
)
RETURNS TABLE (
    day INTEGER,
    revenue DECIMAL(15,2),
    orders_count BIGINT,
    average_order_value DECIMAL(15,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        EXTRACT(DAY FROM order_date)::INTEGER,
        COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
        COUNT(*)::BIGINT,
        COALESCE(AVG(total_amount), 0)::DECIMAL(15,2)
    FROM orders
    WHERE status = 'delivered'
        AND EXTRACT(YEAR FROM order_date) = p_year
        AND EXTRACT(MONTH FROM order_date) = p_month
    GROUP BY EXTRACT(DAY FROM order_date)
    ORDER BY EXTRACT(DAY FROM order_date);
END;
$$ LANGUAGE plpgsql;

-- Function: Get client lifetime value
CREATE OR REPLACE FUNCTION get_client_lifetime_value(
    p_client_id UUID
)
RETURNS TABLE (
    total_orders BIGINT,
    total_spent DECIMAL(15,2),
    average_order DECIMAL(15,2),
    days_since_last_order INTEGER,
    total_products_purchased INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        COUNT(*)::BIGINT,
        COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
        COALESCE(AVG(total_amount), 0)::DECIMAL(15,2),
        EXTRACT(DAY FROM NOW() - MAX(order_date))::INTEGER,
        COALESCE(SUM(oi.quantity), 0)::INTEGER
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    WHERE o.client_id = p_client_id
        AND o.status = 'delivered';
END;
$$ LANGUAGE plpgsql;
