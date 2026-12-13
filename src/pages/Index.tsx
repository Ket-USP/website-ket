import { Link } from "react-router-dom";

export default function Index() {
    return (
        <>
        
            <section className="flex gap-6 lg:flex-row flex-col justify-between items-center lg:mt-16 mt-2 mb-32">
                <div>
                    <img src="/images/KetLogoTitle.png" className="w-[15rem]"/>
                    <p className="w-[80%] pl-6 font-semibold text-lg text-white/70">Somos um Grupo dos institutos ICMC-USP e IFSC-USP, voltados para aprendizado e divulgação sobre temas relacionados a Computação Quântica. Para conseguir ensinar e melhorar nosso aprenidizado, criamos aulas, palestras e grupos de estudos, sempre buscamos divulgar informação da melhor forma possível</p>
                </div>
                <img src="/images/grupo.png" alt="foto dos membros do grupo" className="block lg:w-[42.5rem] w-[85%] rounded-md border-1 border-solid border-white/80"/>
            </section>

            <section className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-32">
                <img src="/images/grupo.png" alt="Membros do grupo" className="block lg:w-[42.5rem] w-[85%] rounded-md border border-solid border-white/80" />
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">O que fazemos</h2>
                    <p className=" pl-6 font-semibold text-lg text-white/70">Organizamos aulas, palestras e grupos de estudo para aprender e divulgar conhecimentos sobre computação quântica.</p>
                </div>
            </section>

            <section className="flex flex-col lg:flex-row gap-6 justify-between items-center">
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">Aprenda conosco</h2>
                    <Link to="/ensino" className="inline-block rounded-md border border-white/80 px-6 py-3 font-semibold hover:bg-white/10">Ver aulas</Link>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">Interessado?</h2>
                    <p className="font-semibold text-lg text-white/70">Fique de olho para mais novidades e processos seletivos.</p>
                </div>
            </section>

        </>
    );
}
