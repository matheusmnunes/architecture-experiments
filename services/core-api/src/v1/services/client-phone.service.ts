import { ServiceResult, InsertResult } from '../../types/collection.type.js';
import { Context, InsertContext } from '../../types/context.type.js';
import RPhone from '../repositories/client-phone.repository.js';
import { ClientPhone } from '../../domain/schema/client-phone.schema.js';
import type { CreateClientPhoneDTO, ClientPhoneResponseDTO} from '../dtos/client-phone.dto.js';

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

export const insert = async ({body, filters}: InsertContext<CreateClientPhoneDTO>): Promise<InsertResult> => {
   let phone = new RPhone();
   const id = await phone.insert(body);
   return { id };
}

export const update = async (data: any) => {
   let phone = new RPhone();
   return await phone.update(data);
}
