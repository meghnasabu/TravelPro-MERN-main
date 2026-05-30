import { Route, Routes } from "react-router"
import UseStateHook from "../Basics/UseStateHook/UseStateHook"
import RegistrationUseState from "../Basics/UseStateHook/RegistrationUseState"
import UseEffectHook from "../Basics/UseEffectHook/UseEffectHook"

const BasicRoutes = () => {
    return (
        <Routes>
            <Route path="UseStateHook" element={<UseStateHook />} />
            <Route path="RegistrationUseState" element={<RegistrationUseState/>}/>
            <Route path="UseEffectHook" element={<UseEffectHook />}/>
        </Routes>
    )
}
export default BasicRoutes