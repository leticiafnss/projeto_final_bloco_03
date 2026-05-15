import { useEffect, useState } from "react"
import type Categoria from "../../../models/Categoria"
import { buscar } from "../../../services/Service"
import CardCategorias from "../cardcategorias/CardCategorias"

function ListaCategorias() {

    const [categorias, setCategorias] = useState<Categoria[]>([])

    async function buscarCategorias() {
        try {
            await buscar("/categorias", setCategorias)
        } catch (error: any) {
            alert("Erro ao listar categorias")
        }
    }

    useEffect(() => {
        buscarCategorias()
    }, [categorias.length])

    return (
        <>
            {categorias.length === 0 && (
                <div className="flex justify-center">
                    <p className="text-3xl my-4">
                        Nenhuma categoria foi encontrada
                    </p>
                </div>
            )}

            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
                {categorias.map((categoria) => (
                    <CardCategorias key={categoria.id} categoria={categoria} />
                ))}
            </div>
        </>
    )
}

export default ListaCategorias