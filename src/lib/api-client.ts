import axios from 'axios'
import { API_BASE_URL } from '@/config/env'

/**
 * Instancia de axios compartida por todos los servicios (`*-service.ts`).
 * Centraliza la baseURL para no repetirla en cada request como en el
 * proyecto viejo (`${API_BASE_URL}/api/...` en cada método).
 *
 * Cuando conectemos Clerk como fuente del token, este es el lugar para
 * agregar un interceptor de request que agregue el header Authorization.
 */
export const apiClient = axios.create({
    baseURL: API_BASE_URL,
})
