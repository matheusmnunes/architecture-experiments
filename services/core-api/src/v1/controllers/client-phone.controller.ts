import type { RouterContext } from '@koa/router';
import { success } from '../../middlewares/response.middleware.js';
import { collectionDTO, insertResultDTO, mutationResultDTO } from '../dtos/response.dto.js';
import { 
    clientPhoneListResponseDTO, type GetClientPhoneParamsDTO,
    type InsertClientPhoneDTO,
    type UpdateClientPhoneDTO,
    type ClientPhoneIdParamsDTO
 } from '../dtos/client-phone.dto.js';
import { get, insert, update} from '../services/client-phone.service.js';
import { Context } from '../../types/context.type.js';

export const listPhones = async (ctx: RouterContext): Promise<void> => {
    const params = ctx.state.input.params as GetClientPhoneParamsDTO;
    const query  = (ctx.state.input.query ?? {}) as Context;
    
    const result = await get({
        ...query,

        filters: {
          ...query.filters,
          client_id: params.client_id,
        },
    });

    ctx.state.response = success(collectionDTO(clientPhoneListResponseDTO), result);
};

export const insertPhone = async (ctx: RouterContext): Promise<void> => {
    const body  = ctx.state.input.body as InsertClientPhoneDTO;

    const result = await insert( body );

    ctx.status = 201;
    ctx.state.response =  success(insertResultDTO, result);
}

export const updatePhone = async (ctx: RouterContext): Promise<void> => {
    const params = ctx.state.input.params as ClientPhoneIdParamsDTO;
    const body  = ctx.state.input.body as UpdateClientPhoneDTO;
    const query = (ctx.state.input.query ?? {}) as Context;

    const result = await update({
        body,
        id: params.id,
        filters: query.filters,
    });

    ctx.status = 201;
    ctx.state.response =  success(mutationResultDTO, result);
}

const getClientById = async (ctx: RouterContext,): Promise<void> => {
    const params = ctx.state.input.params as GetClientPhoneParamsDTO;

    const result = await get({
        filters: {
            id: params.client_id
        },
        pagination: {
            start: 0,
            limit: 1
        }
    });

    ctx.state.response = success(clientPhoneListResponseDTO, result);
};

