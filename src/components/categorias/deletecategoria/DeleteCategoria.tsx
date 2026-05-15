import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { buscar, deletar } from "../../../services/Service"

function DeleteCategoria() {

    const navigate = useNavigate()

    const { id } = useParams<{ id: string }>()

    const [categoria, setCategoria] = useState<Categoria>({
        id: 0,
        descricao: ''
    })

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            alert('Categoria não encontrada')
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function apagarCategoria() {
        try {
            await deletar(`/categorias/${id}`)

            alert('Categoria apagada com sucesso')

        } catch (error: any) {
            alert('Erro ao apagar categoria')
        }

        retornar()
    }

    function retornar() {
        navigate("/categorias")
    }

    return (
        <div className='container w-1/3 mx-auto'>

            <h1 className='text-4xl text-center my-4'>
                Deletar categoria
            </h1>

            <p className='text-center font-semibold mb-4'>
                Você tem certeza de que deseja apagar a categoria a seguir?
            </p>

            <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>

                <header className='py-2 px-6 bg-red-600 text-white font-bold text-2xl'>
                    Categoria
                </header>

                <p className='p-8 text-3xl bg-slate-200 h-full'>
                    {categoria.descricao}
                </p>

                <div className="flex">

                    <button
                        className='text-slate-100 bg-slate-400 hover:bg-slate-800 w-full py-2'
                        onClick={retornar}
                    >
                        Não
                    </button>

                    <button
                        className='w-full text-slate-100 bg-red-400 hover:bg-red-700 py-2'
                        onClick={apagarCategoria}
                    >
                        Sim
                    </button>

                </div>
            </div>
        </div>
    )
}

export default DeleteCategoria