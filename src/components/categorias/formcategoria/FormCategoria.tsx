import { useEffect, useState, type ChangeEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { atualizar, buscar, cadastrar } from "../../../services/Service"

function FormCategoria() {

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

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }

    async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
        e.preventDefault()

        try {

            if (id !== undefined) {
                await atualizar(`/categorias`, categoria)
                alert('Categoria atualizada com sucesso')
            } else {
                await cadastrar(`/categorias`, categoria)
                alert('Categoria cadastrada com sucesso')
            }

            retornar()

        } catch (error: any) {
            alert('Erro ao salvar categoria')
        }
    }

    function retornar() {
        navigate("/categorias")
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">

            <h1 className="text-4xl text-center my-8">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>

            <form
                className="w-1/2 flex flex-col gap-4"
                onSubmit={gerarNovaCategoria}
            >

                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao">Descrição da Categoria</label>

                    <input
                        type="text"
                        placeholder="Descrição"
                        name='descricao'
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.descricao}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />
                </div>

                <button
                    className="rounded text-slate-100 bg-cyan-400 hover:bg-cyan-800 w-1/2 py-2 mx-auto flex justify-center"
                    type="submit"
                >
                    {id === undefined ? 'Cadastrar' : 'Atualizar'}
                </button>

            </form>

        </div>
    )
}

export default FormCategoria