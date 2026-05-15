import { GithubLogo, LinkedinLogo } from "phosphor-react";

function Footer() {
    return (
        <div className="flex justify-center bg-cyan-900 text-white">
            <div className="container flex flex-col items-center py-4">
                
                <p className='text-xl font-bold'>
                    Farmácia Generation | Copyright: 2025
                </p>

                <p className='text-lg'>
                    Acesse nossas redes sociais
                </p>

                <div className='flex gap-4'>
                    <GithubLogo size={48} weight='bold' />
                    <LinkedinLogo size={48} weight='bold' />
                </div>
            </div>
        </div>
    )
}

export default Footer