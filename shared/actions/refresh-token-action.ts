'use server';

import { Route } from 'next';
import { updateTag } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import z from 'zod';


import { actionClient } from './action-client';

const inputSchema = z.object({
  returnTo: z.string(),
  shouldRedirectToLogin: z.boolean(),
  tags: z.array(z.string()).optional(),
});

export const refreshTokenAction = actionClient
  .inputSchema(inputSchema)
  .action(
    async ({
      parsedInput: { returnTo, shouldRedirectToLogin, tags },
    }) => {
      const cookieStore = await cookies();
      const refreshToken = cookieStore.get("refreshToken")?.value;

      if (!refreshToken) {
        if (shouldRedirectToLogin) {
          redirect(`/login?returnTo=${returnTo}` as Route);
        }
        return;
      }

      const response = await fetch("http://localhost:3000/api/auth/refresh", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refreshToken: refreshToken,
        }),
      })

      const json = await response.json()
      const newAccessToken = json.data.accessToken;

      if (newAccessToken) {
        cookieStore.set("accessToken", newAccessToken, {
          expires: new Date(Date.now() + 1000 * 60 * 15),
          httpOnly: true,
          path: '/',
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
        });
      } else {
        cookieStore.delete("accessToken");
        cookieStore.delete("refreshToken");
        if (shouldRedirectToLogin) {
          redirect(`/login?returnTo=${returnTo}` as Route);
        }
        return;
      }
      tags?.forEach(tag => updateTag(tag));
    },
  );
