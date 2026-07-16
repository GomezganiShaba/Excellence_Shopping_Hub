CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := 'ORD-' || LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION calculate_order_total()
RETURNS TRIGGER AS $$
DECLARE
    subtotal NUMERIC := 0;
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        SELECT COALESCE(SUM(total_price), 0) INTO subtotal
        FROM order_items
        WHERE order_id = NEW.order_id;

        UPDATE orders
        SET subtotal = subtotal,
            total_amount = subtotal + COALESCE(shipping_cost, 0) + COALESCE(tax, 0)
        WHERE id = NEW.order_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION create_invoice_on_delivery()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'delivered' AND OLD.status IS DISTINCT FROM 'delivered' THEN
        INSERT INTO invoices (order_id, invoice_number, total_amount, status, created_at, updated_at)
        VALUES (NEW.id, 'INV-' || NEW.order_number, NEW.total_amount, 'pending', NOW(), NOW());
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
