import { router } from '../trpc';

/**
 * @summary
 * Main application router
 *
 * @router app
 * @description Combines all feature routers into main app router
 * Provides type-safe API for frontend consumption
 */
export const appRouter = router({});

export type AppRouter = typeof appRouter;
