import { Routes, Route, BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/useProvider";
import { PageLogin } from "./pages/pageLogin"
import { PageLoged } from "./pages/pageLoged";
import { GenericComponent } from "./component/GenericComponent";
import { initialRole, initialRoleValidation } from "./component/type/role";
import { initialPrivilege, initialPrivilegeValidation } from "./component/type/privilege";

export const PrivateRoutes = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="*" element={<PageLogin />}></Route>
                    <Route path="/" element={<PageLogin />}></Route>
                    <Route path="/loged" element={<PageLoged />}></Route>
                    {/* <Route path="/viewMap" element={<ViewMap />}></Route> */}
                    <Route path="/role" element={<GenericComponent url={'role'} object={initialRole} validator={initialRoleValidation} />}></Route>
                    <Route path="/privilege" element={<GenericComponent url={'privilege'} object={initialPrivilege} validator={initialPrivilegeValidation} />}></Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}