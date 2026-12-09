import { clientPhoneSchemaBase } from "../../domain/schema/client-phone.schema.js";
import { z } from 'zod';

export const clientPhoneResponseDTO = 
    clientPhoneSchemaBase
        .omit({ erased: true })
        .extend({type:z.string().optional()});

export type ClientPhoneResponseDTO = z.output<typeof clientPhoneSchemaBase>

export const clientPhoneListResponseDTO = z.array(clientPhoneResponseDTO);
export type ClientPhoneListResponseDTO = z.output<typeof clientPhoneListResponseDTO>;

export const getClientPhoneParamsDTO = z.object({
    client_id: z.coerce.number().int().positive()
}).strict();

export type GetClientPhoneParamsDTO = z.output<typeof getClientPhoneParamsDTO>;

export const createClientPhoneDTO = clientPhoneSchemaBase
    .pick({
        client_id: true,
        phone_type_id: true,
        number: true,
        main: true,
    })
    .required()
    .strict();

export type CreateClientPhoneDTO = z.output<typeof createClientPhoneDTO>;

export const updateClientPhoneDTO = createClientPhoneDTO.partial({main: true, number: true, phone_type_id: true}).strict();

export type UpdateClientPhoneDTO = z.output<typeof updateClientPhoneDTO>;

//class Phone {
//    constructor(data: PhoneResponseDTO) { }
//}
