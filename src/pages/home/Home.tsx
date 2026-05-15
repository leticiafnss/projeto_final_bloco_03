function Home() {
    return (
        <>
            <div className="bg-white flex justify-center">
                <div className='container grid grid-cols-2 text-cyan-900'>

                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            Seja Bem Vindo!
                        </h2>

                        <p className='text-xl'>
                            Encontre medicamentos e produtos para sua saúde
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <img
                            src="https://ik.imagekit.io/4lrikwzdn/image_2024-07-31_115925573.png"
                            alt="Imagem Home"
                            className='w-2/3'
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home