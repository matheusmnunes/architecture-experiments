import { validate } from '../../middlewares/validate.middleware.js';
import { getClientPhoneParamsDTO, insertClientPhoneDTO, updateClientPhoneDTO, clientPhoneIdParamsDTO } from '../dtos/client-phone.dto.js';
import { listPhones, insertPhone, updatePhone } from '../controllers/client-phone.controller.js';

const phone = (router: any) => 
    router
        //.get('/phone/:clientId/phones', validate({ params: getClientPhoneParamsDTO }), listPhones)
        .get('/phone/:client_id/phones', validate({ params: getClientPhoneParamsDTO }), listPhones)
        .post('/phone', validate({ body: insertClientPhoneDTO }), insertPhone)
        .put('/phone/:id', validate({ 
            body: updateClientPhoneDTO, 
            params: clientPhoneIdParamsDTO 
        }), updatePhone)

export default phone;
