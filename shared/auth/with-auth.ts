/* eslint-disable @typescript-eslint/no-explicit-any */
import { cookies } from 'next/headers';


class UnauthorizedError extends Error {
  digest = 'UNAUTHORIZED';
  constructor() {
    super('UNAUTHORIZED');
    this.name = 'UnauthorizedError';
  }
}

export function withAuth(
  request: typeof fetch,
  options?: { requireAuth?: boolean },
) {
  return async (...params: Parameters<typeof fetch>): Promise<ReturnType<typeof fetch>> => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    let sliceParams = params.slice(0, -1);
    let lastParam = params[params.length - 1];

    if (lastParam == null || !isRequestInit(lastParam)) {
      sliceParams = params;
      lastParam = {};
    }

    const mergedHeaders = new Headers(lastParam.headers);
    if (accessToken) {
      mergedHeaders.set('Authorization', `Bearer ${accessToken}`);
    }

    const response = await request(...sliceParams, {
      ...lastParam,
      headers: mergedHeaders,
    });

    const { requireAuth = true } = options || {};
    if (requireAuth && response.status === 401) {
      throw new UnauthorizedError();
    }

    return response;
  };
}

const isRequestInit = (obj: unknown): obj is RequestInit => {
  return obj !== null && typeof obj === 'object' && !Array.isArray(obj);
};
