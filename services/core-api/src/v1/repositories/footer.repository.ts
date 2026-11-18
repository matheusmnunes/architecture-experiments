import pool from '../../util/db/mysql.js';
import { SQL, bind, Schema} from 'sql-string-ts' 
import { RowDataPacket } from 'mysql2';
import Repository from './repository.js';
import { clients_footer_templates } from '../../domain/schema/client-footer-template.schema.js';

interface ReportTemplate extends RowDataPacket {
  id  : number;
  html: string;
}
export default class RFooter extends Repository<ReportTemplate>{
    protected schema = clients_footer_templates;
    //private conn = pool;


    //getAll = async (data:any):Promise<ReportTemplate[]> => {
    //    const sql = SQL`SELECT id, html FROM clients_footer_templates WHERE erased = 0 and id = ${bind(data.id)}`;
    //    const [rows] = await this.conn.query<ReportTemplate[]>(sql);
//
    //    return rows;
    //    
    //}

}
