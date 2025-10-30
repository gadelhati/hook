import { api } from "./api/api"
import type { ErrorMessage } from "../component/type/errorMessage"
import type { Search } from "../component/type/search"
import { removeToken, setToken } from "./service.token"

// Respostas de informação (100-199),
// Respostas de sucesso (200-299),
// Redirecionamentos (300-399)
// Erros do cliente (400-499)
// Erros do servidor (500-599).

const addError = (error: any):ErrorMessage[] => {
    console.log(error)
    let errorMessage: ErrorMessage[] = []
    if (error.response.data.validationErrors !== undefined){
        error.response.data?.validationErrors?.forEach((element: ErrorMessage) => {
            errorMessage.push({ field: element.field, message: element.message })
        })
    } else {
        errorMessage.push({ field: 'Error', message: 'Internal Error' })
    }
    return errorMessage
}

export const login = async<Auth,>(url: string, object: Auth) => {
    console.log(url, object)
    return await api.post<Auth>(url, object)
        .then(response => {
            setToken(response.data)
            return response.data
        })
        .catch(error => { 
            console.log(error)
            // return addError(error) 
        })
}

export const reset = async<Auth,>(url: string, object: Auth) => {
    return await api.put<Auth>(url, object)
        .then(response => {
            setToken(response.data)
            return response.data
        })
        .catch(error => { return addError(error) })
}

export const logout = () => {
    removeToken()
}

export const changePassword = async<User,>(data: User) => {
    return await api.put<User>(`/user/changePassword`, data)
        .then(response => {
            return response.data
        })
        .catch(error => { 
            return addError(error) })
}

export const create = async<T,>(url: string, object: T) => {
    return await api.post(`/${url}`, object)
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
}

export const createAll = async<T,>(url: string, object: T[]) => {
    return await api.post<T>(`/${url}/createAll`, object)
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
}

export const retrieve = async<T,>(url: string, search?: Search, signal?: AbortSignal ) => {
    if(search?.page === undefined && search?.size === undefined){
        return await api.get<T>(`/${url}`)
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
    } else if (search?.sort?.order === undefined) {
        return await api.get<T>(`/${url}?value=${search?.value}`, { params: { page: search?.page, size: search?.size }, signal } )
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
        } else {
            return await api.get<T>(`/${url}?value=${search?.value}`, { params: { page: search?.page, size: search?.size, sort: `${search?.sort?.key},${search?.sort?.order}` }, signal } )
            .then(response => { return response.data })
            .catch(error => { return addError(error) })
        }
}

export const update = async<T,>(url: string, object: T) => {
    return await api.put<T>(`/${url}`, object)
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
}

export const remove = async<T,>(url: string, id: string) => {
    return await api.delete<T>(`/${url}/${id}`)
        .then(response => { return response.data })
        .catch(error => { return addError(error) })
}

export const removeComposite = async<T,>(url: string, object: Object, one: string, two: string, three: string, four: string) => {
    if(three !== '' && four !== ''){
        return await api.delete<T>(`/${url}`, object)
            .then(response => { return response.data })
            .catch(error => { return addError(error) })
    } else {
        return await api.delete<T>(`/${url}/${one}/${two}`, object)
            .then(response => { return response.data })
            .catch(error => { return addError(error) })
    }
}

export const removeAll = async<T,>(url: string) => {
    return await api.delete<T>(`/${url}`)
        .then(response => { return response.data })
        .catch(error => { return addError(error) });
}