/* eslint-disable @typescript-eslint/no-explicit-any */
import { dropRight, isNil, last, merge } from 'es-toolkit';
import { Route } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { refreshAccessToken } from '@doodlin/api';

import { authTokens } from '@/src/consts/auth-tokens';

/**
 * @description 서버액션에 header추가와 401 에러시 refresh token과 리다이렉트를 수행합니다
 */
export function withAuthAction<F extends (...params: any[]) => Promise<any>>(
  request: F,
) {
  return async (...params: Parameters<F>): Promise<ReturnType<F>> => {
    const cookiesStore = await cookies();

    let sliceParams = dropRight(params, 1);
    let lastParam = last(params);

    if (isNil(lastParam) || !isRequestInit(lastParam)) {
      sliceParams = params;
      lastParam = {};
    }

    const response = await request(
      ...sliceParams,
      merge(lastParam, {
        headers: {
          Authorization: cookiesStore.get(authTokens.ACCESS_TOKEN)?.value,
        },
      }),
    );

    if (response?.status === 401) {
      const refreshToken = cookiesStore.get(authTokens.REFRESH_TOKEN)?.value;

      if (!refreshToken) {
        redirect(`/a/return-to` as Route);
      }

      const refreshResponse = await refreshAccessToken({
        refreshToken,
      });

      const newAccessToken = refreshResponse.data.data?.accessToken;
      if (newAccessToken) {
        cookiesStore.set(authTokens.ACCESS_TOKEN, newAccessToken, {
          expires: new Date(Date.now() + 1000 * 60 * 15), // 15분
          httpOnly: false,
          path: '/',
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
        });

        //* 새로운 쿠키로 재요청
        const response = await request(
          ...sliceParams,
          merge(lastParam, {
            headers: {
              Authorization: cookiesStore.get(authTokens.ACCESS_TOKEN)?.value,
            },
          }),
        );

        return response;
      } else {
        cookiesStore.delete(authTokens.ACCESS_TOKEN);
        cookiesStore.delete(authTokens.REFRESH_TOKEN);
        redirect(`/a/return-to` as Route);
      }
    }

    return response;
  };
}

const isRequestInit = (obj: unknown): obj is RequestInit => {
  if (obj === null || typeof obj !== 'object') return false;
  return REQUEST_INIT_KEYS.some(key => key in obj);
};

/**
 * @see https://github.com/nodejs/undici/blob/main/types/fetch.d.ts#L121
 */
const REQUEST_INIT_KEYS = [
  'body',
  'cache',
  'credentials',
  'dispatcher',
  'duplex',
  'headers',
  'integrity',
  'keepalive',
  'method',
  'mode',
  'redirect',
  'referrer',
  'referrerPolicy',
  'signal',
  'window',
  'next',
] as const;
