import { inferAsyncReturnType } from '@trpc/server';
import { CreateExpressContextOptions } from '@trpc/server/adapters/express';

/**
 * @summary
 * Creates request context for tRPC procedures
 *
 * @module context
 * @description Request context creation without authentication
 * Contains request/response objects for procedure access
 */
export async function createContext({ req, res }: CreateExpressContextOptions) {
  return {
    req,
    res,
  };
}

export type Context = inferAsyncReturnType<typeof createContext>;
