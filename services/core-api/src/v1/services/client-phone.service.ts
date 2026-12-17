import { ServiceResult, InsertResult, MutationResult } from '../../types/collection.type.js';
import { Context, InsertContext, UpdateContext } from '../../types/context.type.js';
import RPhone from '../repositories/client-phone.repository.js';
import type { InsertClientPhoneDTO, ClientPhoneResponseDTO, UpdateClientPhoneDTO} from '../dtos/client-phone.dto.js';

const DEFAULT_START = 0;
const DEFAULT_LIMIT = 20;

export const get = async (query: Context): Promise<ServiceResult<ClientPhoneResponseDTO>> => {
    const pagination = {
        start: query.pagination?.start ?? DEFAULT_START,
        limit: query.pagination?.limit ?? DEFAULT_LIMIT
    };

    let phone = new RPhone();
    const result =  await phone.getAll({ ...query, pagination });

    return { ...result, pagination };
 }

export const insertPhone = async ({ body }: InsertContext<InsertClientPhoneDTO>): Promise<InsertResult> => {
   let phone = new RPhone();
   const id = await phone.insert(body);
   return { id };
}

export const updatePhone = async ({body, id}: UpdateContext<UpdateClientPhoneDTO>): Promise<MutationResult> => {
   let phone = new RPhone();
   const affectedRows = await phone.update( body, { id });
   return  { affectedRows } ;
}

export const deletePhone = async (id: number): Promise<MutationResult> => {
   let phone = new RPhone();
   const affectedRows = await phone.softDelete({ id });
   return  { affectedRows } ;
}
