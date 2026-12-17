import { z } from 'zod';

export const idParamsDTO = z.object({
    id: z.coerce.number().int().positive()
}).strict();

export type IdParamsDTO =
    z.output<typeof idParamsDTO>;