import { schema } from 'sql-string-ts';
import { z } from 'zod';
import { schemaToEnum } from '../../util/schema-helper.util.js';

export const clientFooterTemplateSchemaBase = z.object({
    id    : z.number(),
    html  : z.string(),
    erased: z.number().lte(1).nonnegative()
});

const columns = schemaToEnum(clientFooterTemplateSchemaBase);

export const clients_footer_templates = schema({ table: 'clients_footer_templates', columns: columns, alias: 'c' });



