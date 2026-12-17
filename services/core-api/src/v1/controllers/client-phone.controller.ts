import type { RouterContext } from '@koa/router';
import { success } from '../../middlewares/response.middleware.js';
import { collectionDTO, insertResultDTO, mutationResultDTO } from '../dtos/response.dto.js';
import type { IdParamsDTO } from '../dtos/request.dto.js';
import { 
    clientPhoneListResponseDTO, type GetClientPhoneParamsDTO,
    type InsertClientPhoneDTO,
    type UpdateClientPhoneDTO
 } from '../dtos/client-phone.dto.js';
import {
    get,
    insertPhone as insertPhoneService,
    updatePhone as updatePhoneService,
    deletePhone as deletePhoneService,
} from '../services/client-phone.service.js';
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

    const result = await insertPhoneService({ body });

    ctx.status = 201;
    ctx.state.response =  success(insertResultDTO, result);
}

export const updatePhone = async (ctx: RouterContext): Promise<void> => {
    const params = ctx.state.input.params as IdParamsDTO;
    const body  = ctx.state.input.body as UpdateClientPhoneDTO;
    const query = (ctx.state.input.query ?? {}) as Context;

    const result = await updatePhoneService({
        body,
        id: params.id,
        filters: query.filters,
    });

    ctx.status = 200;
    ctx.state.response =  success(mutationResultDTO, result);
}

export const deletePhone = async (ctx: RouterContext): Promise<void> => {
    const params = ctx.state.input.params as IdParamsDTO;

    const result = await deletePhoneService(params.id);

    ctx.status = 200;
    ctx.state.response =  success(mutationResultDTO, result);
}

