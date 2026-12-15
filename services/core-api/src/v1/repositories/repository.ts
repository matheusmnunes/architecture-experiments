import pool from '../../util/db/mysql.js';
import { SQL, empty, selectAll, type Schema } from 'sql-string-ts';
import type { Pool, PoolConnection, RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import { CollectionResult, CollectionInsert } from '../../types/collection.type.js';
import { Context } from '../../types/context.type.js';
import { selectBuilder, insertBuilder, updateBuilder, type EnumType, type Join, type Fragment } from 'query-fragments';

type SCHEMA<T> = T & RowDataPacket;
type CountRow = RowDataPacket & { total: number; };
export default abstract class Repository<T, TInsert extends EnumType, TUpdate extends EnumType, TColumns extends EnumType = EnumType> {

    protected abstract schema: Schema<TColumns>;
    protected conn: Pool | PoolConnection;
    protected joins: Join[] = [];
    protected data: Context = {filters: {lang: 'pt-BR'}};

    constructor(conn: Pool | PoolConnection | null = null) {
       this.conn = conn ?? pool;
    }

    protected get selectFields(): Fragment[] { return []; }

    protected get joinsRaw(): Fragment { return empty; }

    getAll = async (data: Context): Promise<CollectionResult<T>> => {
        this.data = data;
        
        const getSQL = (...f:Fragment[]) => {

            return selectBuilder()
                .select(...f)
                .from(this.schema)
                .joins(this.joins)
                    .raw(this.joinsRaw)
                    .end()
                .where(this.schema, this.data.filters)
                    .end()
                .build();
        }     

        const sqlT = getSQL(SQL`COUNT(*) AS total`);
        const [total] = await this.conn.query<CountRow[]>(sqlT);

        const sql = getSQL(selectAll(this.schema, { as: false }), ...this.selectFields);     
        const [rows] = await this.conn.query<SCHEMA<T>[]>(sql);
        
        return { rows, total: Number(total[0]?.total ?? 0) };
    }

    insert = async ( body: TInsert ): Promise<number> => {
        
        const sql = insertBuilder()
            .into(this.schema)
            .values(body)
            .build();
        
        const [result] = await this.conn.query<ResultSetHeader>(sql);
        return result.insertId ;
    }

    update = async (body: TUpdate, filters: EnumType): Promise<number> => {
        
        const sql = updateBuilder()
            .table(this.schema)
            .set(body)
            .where(filters)
                .end()
            .build();
        
        const [result] = await this.conn.query<ResultSetHeader>(sql);
        return result.affectedRows;
    }

    /*async findByIds(clientIds: number[], lang: string): Promise<SCHEMA[]> {
        if (clientIds.length === 0) {
            return [];
        }

        const sql = SQL`SELECT cp.*, t.text AS type FROM clients_phones cp
                    INNER JOIN phone_type_params pt ON pt.id = cp.phone_type_id
                    INNER JOIN parameter_translation t ON t.i18n_id = pt.i18n_id AND t.lang = ${bind(lang)}
                    WHERE cp.client_id IN (${clientIds})`;

        const [rows] = await this.conn.query<PHONE[]>(sql);
        return rows;
    }*/

}
