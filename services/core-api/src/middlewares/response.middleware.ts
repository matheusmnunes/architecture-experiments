// middlewares/response.middleware.ts
import type { Middleware } from 'koa';
import type { ZodType } from 'zod';

export const success = <T extends object>( schema: ZodType<T>, result: unknown) => ({
    type: 'success' as const,
    data: schema.parse(result),
});

export const response: Middleware = async (ctx, next) => {
    await next();

    const result = ctx.state.response;
    if (!result || result.type !== 'success') return;

    ctx.body = {
        ...result.data,
        success: true,
    };
};