import { useCallback, useEffect, useState } from "react"
import type { ErrorMessage } from "../component/type/errorMessage"
import { initialErrorMessage } from "../component/type/errorMessage"
import type { Response } from "../component/type/response"
import { initialResponse } from "../component/type/response"
import { api } from "../service/api/api"
import type { Search } from "../component/type/search"

export const useRequest = (url: string, search: Search) => {
    const [response, setResponse] = useState<Response>(initialResponse)
    const [error, setError] = useState<ErrorMessage[]>([initialErrorMessage])

    useEffect(() => {
        const controller = new AbortController();
        request(url, search, controller.signal).catch(()=>{});
        return (() => {
            controller.abort()
        })
    }, [url, search])

    const request = useCallback(async (url: string, search?: Search, signal?: AbortSignal ) => {
        if(search?.page === undefined && search?.size === undefined){
            return await api.get<Response>(`/${url}`)
            .then((response: any) => { setResponse(response.data) })
            .catch(error => { return setError(error) })
        } else if (search?.sort?.order === undefined) {
            return await api.get<Response>(`/${url}?value=${search?.value}`, { params: { page: search?.page, size: search?.size }, signal } )
                .then((response: any) => { setResponse(response.data) })
                .catch(error => { return setError(error) })
            } else {
                return await api.get<Response>(`/${url}?value=${search?.value}`, { params: { page: search?.page, size: search?.size, sort: `${search?.sort?.key},${search?.sort?.order}` }, signal } )
                .then((response: any) => { setResponse(response.data) })
                .catch(error => { return setError(error) })
            }
    }, [url, search])

    return { response, error, request }
}