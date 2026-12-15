import { z } from 'zod';

const paginationDTO = z.object({
    start: z.number().int().nonnegative(),
    limit: z.number().int().positive(),
});

export const collectionDTO = <T extends z.ZodType>(rowsDTO: T) =>
    z.object({
        total: z.number().int().nonnegative(),
        pagination: paginationDTO.optional(),
        rows: rowsDTO        
    });

export const insertResultDTO = z.object({
    id: z.number().int().nonnegative(),
    extra: z.record(z.string(), z.unknown()).optional(),
});

export const mutationResultDTO = z.object({
    affectedRows: z.number().int().nonnegative(),
    extra: z.record(z.string(), z.unknown()).optional()
});