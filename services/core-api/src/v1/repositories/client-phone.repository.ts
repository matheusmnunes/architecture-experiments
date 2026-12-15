import { clients_phones, ClientPhone, ClientPhoneInsert, ClientPhoneUpdate } from '../../domain/schema/client-phone.schema.js';
import { Params } from '../../domain/schema/parameter.schema.js';
import Repository from './repository.js';
import { translator, next_i18nID } from '../../util/translation.util.js';
import { SQL, bind, select } from 'sql-string-ts';
import type {  RowDataPacket } from 'mysql2/promise';
import { set } from 'sql-string-ts';
import { parameterTranslation } from '../../domain/schema/parameter-translation.schema.js';

type SCHEMA = ClientPhone & RowDataPacket;

export default class RPhone extends Repository<
    ClientPhone & { type: Params['text'] }, ClientPhoneInsert, ClientPhoneUpdate
> {
    protected schema = clients_phones;

    //protected schema = Object.assign(
    //    set(clients_phones, {}),
    //    { type: set(parameterTranslation, { alias: 't' }).text },
    //);

    protected get joinsRaw() {
        return SQL` INNER JOIN phone_type_params p ON p.id = ${clients_phones.phone_type_id}
            INNER JOIN parameter_translation t ON t.i18n_id = p.i18n_id AND t.lang = ${bind(this.data.filters?.lang ?? 'pt-BR')}`;
    }

    protected get selectFields() {
        return [SQL`t.text AS type`];
    }
   
    //temporario
    async findByClientIds(clientIds: number[], lang: string): Promise<SCHEMA[]> {
        if (clientIds.length === 0) {
            return [];
        }

        const sql = SQL`SELECT cp.*, t.text AS type FROM clients_phones cp
                    INNER JOIN phone_type_params pt ON pt.id = cp.phone_type_id
                    INNER JOIN parameter_translation t ON t.i18n_id = pt.i18n_id AND t.lang = ${bind(lang)}
                    WHERE cp.client_id IN (${clientIds})`;

        const [rows] = await this.conn.query<SCHEMA[]>(sql);
        return rows;
    }
}


