import {
    BrowserRouter,
    Routes,
    Route,
    Router
}
    from "react-router-dom"
import HomeFuncionario from "../pages/HomeFuncionario/HomeFuncionario"

const  AppRouter = () => {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomeFuncionario/>}/>
        </Routes>
        </BrowserRouter>
    )
}
export default AppRouter