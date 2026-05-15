import { Link } from "react-router-dom"

function Navbar() {
    return (
        <div className="w-full bg-cyan-900 text-white py-4">
            <div className="container mx-auto flex justify-between text-lg px-8">

                <Link to="/" className="font-bold text-2xl">
                    Farmácia
                </Link>

                <div className='flex gap-4'>

                    <Link to="/categorias">
                        Categorias
                    </Link>

                    <Link to="/cadastrarcategoria">
                        Cadastrar Categoria
                    </Link>

                </div>
            </div>
        </div>
    )
}

export default Navbar