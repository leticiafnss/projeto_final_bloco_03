import { Link } from "react-router-dom"

function Navbar() {

    return (
        <div className="w-full bg-cyan-900 text-white flex justify-center py-4">

            <div className='container flex justify-between text-lg'>

                <Link to='/' className="text-2xl font-bold">
                    Farmácia
                </Link>

                <div className='flex gap-4'>

                    <Link to='/categorias' className='hover:underline'>
                        Categorias
                    </Link>

                    <Link to='/cadastrarcategoria' className='hover:underline'>
                        Cadastrar Categoria
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default Navbar