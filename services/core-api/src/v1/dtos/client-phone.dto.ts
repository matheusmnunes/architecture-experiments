import { clientPhoneSchemaBase } from "../../domain/schema/client-phone.schema.js";
import { z } from 'zod';

//====================== GET DTOs ======================

// Valida um telefone na resposta: remove erased e permite o texto traduzido em type.
export const clientPhoneResponseDTO = 
    clientPhoneSchemaBase
        .omit({ erased: true })
        .extend({type:z.string().optional()});

// Tipo estático atualmente derivado do schema base, incluindo erased e sem type.
export type ClientPhoneResponseDTO = z.output<typeof clientPhoneSchemaBase>

// Valida apenas o array de telefones; total e pagination ficam no collectionDTO.
export const clientPhoneListResponseDTO = z.array(clientPhoneResponseDTO);
// Tipo TypeScript da lista validada pelo schema acima.
export type ClientPhoneListResponseDTO = z.output<typeof clientPhoneListResponseDTO>;

// Valida client_id na URL do GET, convertendo a string em um inteiro positivo.
export const getClientPhoneParamsDTO = z.object({
    client_id: z.coerce.number().int().positive(),
}).strict();

// Tipo dos parâmetros após a conversão e validação pelo middleware validate.
export type GetClientPhoneParamsDTO = z.output<typeof getClientPhoneParamsDTO>;


//====================== INSERT DTOs ======================

// Valida o body do POST: exige os quatro campos selecionados e rejeita campos extras.
export const insertClientPhoneDTO = clientPhoneSchemaBase
    .pick({
        client_id: true,
        phone_type_id: true,
        number: true,
        main: true,
    })
    .required()
    .strict();

// Tipo do body validado, usado pelo controller e pelo service na inserção.
export type InsertClientPhoneDTO = z.output<typeof insertClientPhoneDTO>;

//====================== UPDATE DTOs ======================

// Valida o body de atualização: mantém client_id obrigatório e os outros três opcionais.
// Continua rejeitando campos extras; o id do telefone deve ser validado separadamente na rota.
export const updateClientPhoneDTO = insertClientPhoneDTO.partial({main: true, number: true, phone_type_id: true}).omit({client_id: true}).strict();

// Tipo do body após a validação de atualização; não inclui os parâmetros da URL.
export type UpdateClientPhoneDTO = z.output<typeof updateClientPhoneDTO>;

export const clientPhoneIdParamsDTO = z.object({
    id: z.coerce.number().int().positive()
}).strict();

export type ClientPhoneIdParamsDTO =
    z.output<typeof clientPhoneIdParamsDTO>;

//====================== DELETE DTOs ======================

