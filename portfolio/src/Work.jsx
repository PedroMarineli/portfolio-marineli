const Work = () => {
    return (
        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical bg-base-200 min-h-screen flex flex-col items-center p-8 gap-4 justify-center">
            <h1 className="self-start text-4xl my-4">Work experiences</h1>
            <li>
                <div className="timeline-middle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5"
                >
                    <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"  
                    />
                </svg>
                </div>
                <div className="timeline-start mb-10 md:text-end">
                <time className="font-mono italic">2023-2025</time>
                <div className="text-lg font-black">Suporte técnico</div>
                Com uma abordagem focada no suporte ao usuário, atuei na resolução direta de incidentes de hardware e software para garantir a continuidade das operações dos departamentos. Minhas responsabilidades incluíam a manutenção completa de desktops e notebooks, desde a formatação e instalação de sistemas operacionais até a substituição de componentes, além do gerenciamento de problemas de rede local (LAN) e da manutenção de impressoras para assegurar a conectividade e a disponibilidade dos recursos.
                </div>
                <hr />
            </li>
            <li>
                <hr />
                <div className="timeline-middle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5"
                >
                    <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                    />
                </svg>
                </div>
                <div className="timeline-end md:mb-10">
                <time className="font-mono italic">2025</time>
                <div className="text-lg font-black">Estágio em Cloud & DevSecOps</div>
                Atuei na automação de CI/CD, implementando e mantendo pipelines de Integração e Entrega Contínua com Jenkins para automatizar tarefas e otimizar o fluxo de trabalho. Utilizei serviços da AWS para dar suporte à infraestrutura e ao deploy de aplicações e trabalhei diretamente com Kubernetes (K8s) para gerenciar o ciclo de vida de aplicações em contêineres, incluindo a configuração de deployments, services e a monitoração do ambiente. Fomentando a cultura DevOps, também utilizei ferramentas como Git para versionamento e colaborei para a melhoria contínua da infraestrutura e dos processos de desenvolvimento.
                </div>
                <hr />
            </li>       
        </ul>
    );
};

export default Work;
