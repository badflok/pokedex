import { Routes, Route } from "react-router";

import Page from "./components/Page";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

const Router = ()=>{
    return(
        <Routes>
            <Route element={<Page/>} >
                <Route path="/" element={<Home/>} />
                <Route path="/favoritos" element={<Favorites/>} />
            </Route>
        </Routes>
    )
}

export default Router;