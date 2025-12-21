"use client"; 

import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Avatar } from './Avatar'; // Verifique se o caminho está certo

const Hero = () => {
    
    return (
        <div className="hero min-h-screen relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 35}} eventSource={document.body} eventPrefix="client">
                    <ambientLight intensity={2} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />
                    <Avatar 
                        position={[0, 0.2, 0]} 
                        scale={0.4} 
                        rotation={[0.1, Math.PI, 0]} 
                    />
                    <Environment preset="night"/>
                </Canvas>
            </div>

            <div className="hero-content text-center z-10 relative pointer-events-none"> 
                <div className="flex flex-col gap-8 items-center w-full">
                    <div className="h-[300px] w-full"></div>
                    <div className="pointer-events-auto"> 
                        <p className="font-questrial text-2xl md:text-3xl drop-shadow-md">
                            Eu me especializo em <br />
                            <span className="text-rotate duration-7000 font-bold">
                                <span className="justify-items-center">
                                    <span>Amazon Web Services</span>
                                    <span>CI/CD</span>
                                    <span>Kubernetes</span>
                                    <span>DevSecOps</span>
                                    <span>Monitoramento</span>
                                    <span>Automação</span>
                                </span>
                            </span>
                            <br />para levar seu projeto ao próximo nível.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;