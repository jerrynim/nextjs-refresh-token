'use client';

import { useAction } from 'next-safe-action/hooks';
import { useLayoutEffect } from 'react';

import { refreshTokenAction } from '../actions/refresh-token-action';
import { useReturnTo } from '../hooks/use-return-to';

const refreshSuccessListeners = new Set<() => void>();
let refreshPromise: null | Promise<void> = null;

export const RefreshTokenClient = ({
  fallback,
  reset,
  shouldRedirectToLogin = true,
  tags,
}: {
  fallback: React.ReactNode;
  reset: () => void;
  shouldRedirectToLogin?: boolean;
  tags?: string[];
}) => {
  const returnTo = useReturnTo();

  const { executeAsync } = useAction(refreshTokenAction);

  useLayoutEffect(() => {
    refreshSuccessListeners.add(reset);

    if (!refreshPromise) {
      refreshPromise = executeAsync({
        returnTo,
        shouldRedirectToLogin,
        tags,
      })
        .then(result => {
          if (result !== undefined) {
            // 모든 RefreshTokenErrorBoundary reset
            refreshSuccessListeners.forEach(listener => listener());
          }
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    return () => {
      refreshSuccessListeners.delete(reset);
    };
  }, [executeAsync, reset, returnTo, shouldRedirectToLogin, tags]);

  return fallback;
};
