import { BrowserRouter, Route, Routes } from "react-router-dom"

import Home from "./pages/home/Home"
import Navbar from "./components/navbar/Navbar"
import Footer from "./components/footer/Footer"

import ListaCategorias from "./components/categorias/listacategorias/ListaCategorias"
import FormCategoria from "./components/categorias/formcategoria/FormCategoria"
import DeleteCategoria from "./components/categorias/deletecategoria/DeleteCategoria"

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <div className="min-h-[80vh]">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/categorias"
            element={<ListaCategorias />}
          />

          <Route
            path="/cadastrarcategoria"
            element={<FormCategoria />}
          />

          <Route
            path="/editarcategoria/:id"
            element={<FormCategoria />}
          />

          <Route
            path="/deletarcategoria/:id"
            element={<DeleteCategoria />}
          />

        </Routes>

      </div>

      <Footer />

    </BrowserRouter>
  )
}

export default App