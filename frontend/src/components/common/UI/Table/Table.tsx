import React from 'react';
import classNames from 'classnames';

interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  wrapperClassName?: string;
  striped?: boolean;
  hoverable?: boolean;
}

export const Table: React.FC<TableProps> = ({
  children,
  className,
  wrapperClassName,
  striped = false,
  hoverable = true,
  ...props
}) => {
  return (
    <div className={classNames('w-full overflow-x-auto rounded-xl border border-slate-100 bg-white shadow-sm', wrapperClassName)}>
      <table
        className={classNames(
          'w-full border-collapse text-left text-sm text-slate-500',
          striped && '[&_tbody_tr:nth-child(even)]:bg-slate-50/50',
          hoverable && '[&_tbody_tr:hover]:bg-slate-50/70',
          className
        )}
        {...props}
      >
        {children}
      </table>
    </div>
  );
};

export const Thead: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className, ...props }) => {
  return (
    <thead className={classNames('bg-slate-50/70 border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-500', className)} {...props}>
      {children}
    </thead>
  );
};

export const Tbody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className, ...props }) => {
  return (
    <tbody className={classNames('divide-y divide-slate-100 bg-white text-slate-700', className)} {...props}>
      {children}
    </tbody>
  );
};

export const Tr: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ children, className, ...props }) => {
  return (
    <tr className={classNames('transition-colors duration-150', className)} {...props}>
      {children}
    </tr>
  );
};

export const Th: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({ children, className, ...props }) => {
  return (
    <th className={classNames('px-6 py-4 font-semibold text-slate-700', className)} {...props}>
      {children}
    </th>
  );
};

export const Td: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ children, className, ...props }) => {
  return (
    <td className={classNames('px-6 py-4 whitespace-nowrap align-middle text-sm text-slate-600', className)} {...props}>
      {children}
    </td>
  );
};
