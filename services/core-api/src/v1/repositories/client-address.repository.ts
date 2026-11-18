import pool from '../../util/db/mysql.js';
import { 
    clients_addresses as addresses, 
    ClientAddress 
} from '../../domain/schema/client-address.schema.js';
import { address_types } from '../../domain/schema/address-type-param.schema.js';
import { Params } from '../../domain/schema/parameter.schema.js';
import Repository from './repository.js';
import { SQL, selectAll, bind } from 'sql-string-ts';
import { RowDataPacket } from 'mysql2';

type SCHEMA = ClientAddress & RowDataPacket;

export default class RAddress extends Repository<ClientAddress & Pick<Params, 'text'>>{
    protected schema = addresses;

    protected get joinsRaw() {
        console.log(this.data.filters)
        return SQL` 
            INNER JOIN ${address_types}        ON ${address_types.id} = ${addresses.address_type_id}
            INNER JOIN parameter_translation t ON t.i18n_id = ${address_types.i18n_id} AND t.lang = ${bind(this.data.filters?.lang ?? 'pt-BR')}
            INNER JOIN cities_params         c ON c.id = ${addresses.city_id}
            INNER JOIN states_params         s ON s.id = ${addresses.state_id}
            `;
    }
    
    protected get selectFields() {
        return [selectAll(addresses, {as:false}), SQL`t.text AS type, c.text AS city, s.text AS state`];
    }


    async findByClientIds(clientIds: number[], lang: string): Promise<ClientAddress[]> {
            if (clientIds.length === 0) {
                return [];
            }

            const f = selectAll(addresses, {as:false}).concat(SQL`,t.text AS type, c.text AS city, s.text AS state`);
    
            const sql = SQL`SELECT ${f} FROM ${addresses} 
                INNER JOIN ${address_types}                ON ${address_types.id} = ${addresses.address_type_id}
                INNER JOIN parameter_translation         t ON t.i18n_id = ${address_types.i18n_id} AND 
                    t.lang = ${bind(lang)}
                INNER JOIN cities_params                 c ON c.id = ${addresses.city_id}
                INNER JOIN states_params                 s ON s.id = ${addresses.state_id}
                WHERE ${addresses.client_id} IN (${clientIds})`;
            
            const [rows] = await this.conn.query<SCHEMA[]>(sql);
            return rows;
        }

}
