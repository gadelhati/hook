import { GButton } from "../component/button/GButton"
import { GInput } from "../component/input/GInput"
import { initialUserAuth, type UserAuth } from "../component/type/user"
import { useInput } from "../hook/useInput"
import { login } from "../service/service.crud"

export const PageLogin = () => {
    const { state, setState, handleInput } = useInput<UserAuth>(initialUserAuth)
    const loginUser = async () => {
        console.log(state)
        await login('auth/login', state).then((data: any) => {
            console.log("1")
            console.log(state)
            console.log(data)
            validItem(data)
            // createToast(toastDetails[1], data)
        }).catch((error) => {
            console.log("2")
            console.log(error)
            // createToast(toastDetails[1], error)
        })
    }
    const validItem = (data: any) => {
        if (data?.hasOwnProperty('accessToken')) {
            setState(data)
            // window.location.reload()
        }
    }
    return (
        <>
            <GInput name='username' resource='fas fa-user' value={state.username} onChange={handleInput}></GInput>
            <GInput name='password' resource='fas fa-lock' type='password' value={state.password} onChange={handleInput}></GInput>
            <GInput name='totpKey' resource='fas fa-key' value={state.totpKey} onChange={handleInput}></GInput>
            <GButton type="submit" onClick={() => loginUser()}>Entrar</GButton>
        </>
    )
}