import { useRequest } from "../hook/useRequest"
import { initialSearch, type Search } from "../component/type/search"
import { DataTable, type DataTableContent } from "./table/DataTable";
import { useInput } from "../hook/useInput";
// import '../template/inputgroup.css'
import type { Identifiable } from "./type/identifiable";
import { useState } from "react";
import { initialPrivilege, initialPrivilegeValidation } from "../component/type/privilege";
import { initialRole, initialRoleValidation } from "../component/type/role";
// import './generic.component.css'

interface Data<T extends Object, V extends Object> {
    url: string,
    object: T,
    validator: V,
}

export const GenericComponent = <T extends Identifiable, V extends Object>(generic: Data<T, V>) => {
    
    const { state , handleInput } = useInput<Search>(initialSearch)
    const [ data, setData ] = useState<DataTableContent<Identifiable, Object>>(({url: generic.url, object: generic.object, validator: initialPrivilege, search: state, onChangeSearch: handleInput }))
    const { response, request } = useRequest(data.url, state )

    const setObject = (name: string) => {
        setOptions(name)
        setData(prev => ({...prev, request: request, response: response }));
    }
    const setOptions = (name: string) => {
        switch(name) {
            case 'privilege': setData(prev => ({...prev, 
                url: 'privilege', object: initialPrivilege, validator: initialPrivilegeValidation}));
                break;
            case 'role': setData(prev => ({...prev, 
                url: 'role', object: initialRole, validator: initialRoleValidation}));
                break;
        }
        return data
    }
    return (
        <>
            <select id="header" value={data.url} onChange={(event)=>setObject(event.target.value)}>
                <option value={'chart'}>Chart</option>
                <option value={'chartArea'}>Chart Area</option>
                <option value={'city'}>City</option>
                <option value={'country'}>Country</option>
                <option value={'gaugeStation'}>Gauge Station</option>
                <option value={'maritimeArea'}>Maritime Area</option>
                <option value={'privilege'}>Privilege</option>
                <option value={'role'}>Role</option>
                <option value={'state'}>State</option>
                <option value={'user'}>User</option>
            </select>
            <DataTable url={data.url} object={data.object} validator={data.validator} search={state} onChangeSearch={handleInput} response={response} request={request} />
        </>
    )
}