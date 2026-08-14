import React from 'react';
import { useAuth } from '../../hooks/useAuth';

interface PermissionGuardProps {
  roles: string[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  roles,
  children,
  fallback = null,
}) => {
  const { user } = useAuth();

  if (!user || !roles.includes(user.role || '')) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};
