import { validate } from '../../middlewares/validate.middleware.js';
import { getClientPhoneParamsDTO, insertClientPhoneDTO, updateClientPhoneDTO } from '../dtos/client-phone.dto.js';
import { listPhones, insertPhone, updatePhone, deletePhone } from '../controllers/client-phone.controller.js';
import { idParamsDTO } from '../dtos/request.dto.js';

const phone = (router: any) => 
    router
        //.get('/phone/:clientId/phones', validate({ params: getClientPhoneParamsDTO }), listPhones)
        .get('/phone/:client_id/phones', validate({ params: getClientPhoneParamsDTO }), listPhones)
        .post('/phone', validate({ body: insertClientPhoneDTO }), insertPhone)
        .put('/phone/:id', validate({ 
            body: updateClientPhoneDTO, 
            params: idParamsDTO 
        }), updatePhone)
        .delete('/phone/:id', validate({ params: idParamsDTO }), deletePhone);

export default phone;
