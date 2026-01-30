import { Suspense } from 'react';

import { RefreshTokenErrorBoundary } from './refresh-token-error-boundary';

export const AuthSuspense = ({
  children,
  fallback,
}: {
  children: React.ReactNode;
  /** Auth Check 및  refreshToken 시의 fallback*/
  fallback: React.ReactNode;
}) => {
  return (
    <RefreshTokenErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </RefreshTokenErrorBoundary>
  );
};
