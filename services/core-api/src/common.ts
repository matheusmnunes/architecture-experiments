// Ponto de entrada para helpers de validação e contratos de resposta compartilhados.
export { validate } from './middlewares/validate.middleware.js';
export { success } from './middlewares/response.middleware.js';
export {
    collectionDTO,
    insertResultDTO,
    mutationResultDTO,
} from './v1/dtos/response.dto.js';
