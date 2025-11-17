import { publicProcedure } from '../trpc';

/**
 * @summary
 * Public procedure builder for endpoints without authentication
 *
 * @module procedures/public
 * @description Exports public procedure builder for use in routers
 */
export const publicProc = publicProcedure;
