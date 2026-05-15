function Navbar() {
    return (
        <div className="w-full bg-cyan-900 text-white py-4">
            <div className="container mx-auto flex justify-between text-lg px-8">
                <div className="font-bold text-2xl">
                    Farmácia
                </div>

                <div className='flex gap-4'>
                    <div>Categorias</div>
                    <div>Cadastrar categoria</div>
                </div>
            </div>
        </div>
    )
}

export default Navbar