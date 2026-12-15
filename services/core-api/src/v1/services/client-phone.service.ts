import { ServiceResult, InsertResult, UpdateResult } from '../../types/collection.type.js';
import { Context, UpdateContext } from '../../types/context.type.js';
import RPhone from '../repositories/client-phone.repository.js';
import { ClientPhone } from '../../domain/schema/client-phone.schema.js';
import type { InsertClientPhoneDTO, ClientPhoneResponseDTO, UpdateClientPhoneDTO} from '../dtos/client-phone.dto.js';

const DEFAULT_START = 0;
const DEFAULT_LIMIT = 20;

type Insert <T>= {
    body: T;
    filters?: Context['filters'];
};

export const get = async (query: Context): Promise<ServiceResult<ClientPhoneResponseDTO>> => {
    const pagination = {
        start: query.pagination?.start ?? DEFAULT_START,
        limit: query.pagination?.limit ?? DEFAULT_LIMIT
    };

    let phone = new RPhone();
    const result =  await phone.getAll({ ...query, pagination });

    return { ...result, pagination };
 }

export const insert = async (body: InsertClientPhoneDTO): Promise<InsertResult> => {
   let phone = new RPhone();
   const id = await phone.insert(body);
   return { id };
}

export const update = async ({body, id}: UpdateContext<UpdateClientPhoneDTO>): Promise<UpdateResult> => {
   let phone = new RPhone();
   const affectedRows = await phone.update( body, { id });
   return  { affectedRows } ;
}
