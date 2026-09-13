export const PROJECTS_DATA = [
    {
        id: 1,
        title: "Atena ERP",
        desc: {
            pt: "ERP completo com módulos de vendas, finanças e dashboard analítico. Containerizado com Docker e orquestrado com Kubernetes.",
            en: "Complete ERP with sales, finance and analytical dashboard. Fully containerized with Docker and orchestrated with Kubernetes."
        },
        tags: ["Python", "Django", "Docker", "Kubernetes", "PostgreSQL"],
        image: "/projects/atena-erp.png",
        badge: "Destaque",
        link: "https://github.com/PedroMarineli/atena"
    },
    {
        id: 2,
        title: "Burguer Boss",
        desc: {
            pt: "Sistema PDV comercial para lanchonetes. Backend robusto em Java Spring Boot integrado a SPA reativa em React.",
            en: "Commercial POS system for food service. Robust Java Spring Boot backend integrated with a reactive React SPA."
        },
        tags: ["Java", "Spring Boot", "React", "REST API", "PostgreSQL"],
        image: "/projects/burguer-boss.png",
        badge: null,
        link: "https://github.com/PedroMarineli/bb_front-end"
    },
    {
        id: 3,
        title: "GoalBox",
        desc: {
            pt: "Plataforma de produtividade e acompanhamento de metas com interface reativa, métricas visuais e animações fluidas.",
            en: "Productivity tracking platform featuring an ultra-fast reactive UI, visual metrics, and fluid animations."
        },
        tags: ["React", "Node.js", "Tailwind CSS", "GSAP"],
        image: "/projects/goalbox.png",
        badge: null,
        link: "https://github.com/PedroMarineli"
    },
    {
        id: 4,
        title: "Matemagica",
        desc: {
            pt: "Plataforma educacional gamificada para aprendizagem matemática interativa. Backend modular em Express e Frontend dinâmico em Vue.js.",
            en: "Gamified educational platform for interactive math learning. Modular Express backend paired with a dynamic Vue.js frontend."
        },
        tags: ["Vue.js", "Node.js", "Express", "REST APIs"],
        image: "/projects/matemagica.png",
        badge: null,
        link: "https://github.com/PedroMarineli/Matemagica"
    }
];
