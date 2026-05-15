import { Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import ListaCategorias from "../components/categorias/listacategorias/ListaCategorias";
import FormCategoria from "../components/categorias/formcategoria/FormCategoria";
import DeleteCategoria from "../components/categorias/deletecategoria/DeleteCategoria";

function Router() {
    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/categorias" element={<ListaCategorias />} />

            <Route path="/cadastrarcategoria" element={<FormCategoria />} />

            <Route path="/editarcategoria/:id" element={<FormCategoria />} />

            <Route path="/deletarcategoria/:id" element={<DeleteCategoria />} />

        </Routes>
    )
}

export default Router