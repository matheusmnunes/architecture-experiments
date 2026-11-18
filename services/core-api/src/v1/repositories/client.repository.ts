import { clients, Client } from '../../domain/schema/client.schema.js';
import Repository from './repository.js';

export default class RClient extends Repository<Client> {
    protected schema = clients;
}

/*type CLIENT = Client & RowDataPacket;
type CountRow = RowDataPacket & { total: number; };

export default class RClient {

    private conn = pool;

    constructor(conn = null) {

        if (conn) this.conn = conn;
        else this.conn = pool;

    }

    getAll = async (data: Context): Promise<CollectionResult<Client>> => {

        const sqlT = selectBuilder()
            .select(SQL`COUNT(*) AS total`)
            .from(clients)
            .where(clients, data.filters)
                .end()
            .build();

        const [total] = await this.conn.query<CountRow[]>(sqlT);

        const sql = selectBuilder()
            .select(selectAll(clients, {as:false}))
            .from(clients)
            .where(clients, data.filters)
                .end()
            .build();

        const [rows] = await this.conn.query<CLIENT[]>(sql);

        return { rows, total: Number(total[0]?.total ?? 0) };
    }

}*/
