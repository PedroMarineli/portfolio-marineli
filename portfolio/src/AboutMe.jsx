import introImage from './assets/intro.png'; 

const AboutMe = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-base-200 p-8 gap-4'>
            <h2 className='self-start text-4xl my-4'>About Me</h2>
            <div className='flex flex-row items-start gap-4 m-right-8 pr-50'>
                <img src={introImage} alt="my photo" className='mask mask-squircle'/>
                <div className='flex flex-col gap'>
                    <h2 className='text-3xl font-bold'>Pedro Henrique Marineli de Oliveira</h2>
                    <h3 className='text-sm'>Engenheiro de Software | DevSecOps & Cloud</h3>
                    <div className='gap-4 flex flex-col mt-4'>
                        <p className='text-xl text-justify'>Sou um desenvolvedor apaixonado por construir e proteger soluções de software robustas e escaláveis. Como estudante finalista de Análise e Desenvolvimento de Sistemas na FATEC, construí uma base sólida em desenvolvimento full-stack, criando projetos com Java/Spring e JavaScript/React.</p>
                        <p className='text-xl text-justify'>Minha experiência na Compass UOL me permitiu mergulhar no universo DevSecOps, onde apliquei conhecimentos práticos em Jenkins e Kubernetes em um ambiente corporativo dinâmico. Com a certificação AWS Cloud Practitioner, me sinto confortável para atuar em ambientes de nuvem e sou proficiente no uso de Git para garantir a integridade e a eficiência no ciclo de desenvolvimento.</p>
                        <p className='text-xl text-justify'>Meu objetivo agora é encontrar uma posição onde eu possa aplicar minhas habilidades para resolver problemas complexos e colaborar ativamente com a equipe. Vamos nos conectar?</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;
