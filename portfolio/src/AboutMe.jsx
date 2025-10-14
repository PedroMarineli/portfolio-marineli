import introImage from './assets/intro.png'; 

const AboutMe = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-base-200 p-8 gap-4'>
            <h2 className='self-start'>About Me</h2>
            <div className='flex flex-row items-center gap-4'>
                <img src={introImage} alt="my photo" />
                <div>
                    <h2>Pedro Henrique Marineli de Oliveira</h2>
                    <h3>Engenheiro de Software | DevSecOps & Cloud</h3>
                    <p>Sou um desenvolvedor apaixonado por construir e proteger soluções de software robustas e escaláveis. Como estudante finalista de Análise e Desenvolvimento de Sistemas na FATEC, construí uma base sólida em desenvolvimento full-stack, criando projetos com Java/Spring e JavaScript/React.

Minha experiência na Compass UOL me permitiu mergulhar no universo DevSecOps, onde apliquei conhecimentos práticos em Jenkins e Kubernetes em um ambiente corporativo dinâmico. Com a certificação AWS Cloud Practitioner, me sinto confortável para atuar em ambientes de nuvem e sou proficiente no uso de Git para garantir a integridade e a eficiência no ciclo de desenvolvimento.

Meu objetivo agora é encontrar uma posição onde eu possa aplicar minhas habilidades para resolver problemas complexos e colaborar ativamente com a equipe. Vamos nos conectar?</p>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;
