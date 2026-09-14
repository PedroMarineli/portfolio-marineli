export const PROJECTS_DATA = [
    {
        id: 1,
        slug: "atena-erp",
        number: "01",
        title: "Atena ERP",
        category: {
            pt: "Arquitetura Cloud & ERP Corporativo",
            en: "Cloud Architecture & Enterprise ERP"
        },
        badge: {
            pt: "Cloud Native // Destaque",
            en: "Cloud Native // Featured"
        },
        desc: {
            pt: "ERP corporativo modular com gestão de vendas, controle financeiro e dashboard analítico. Arquitetura em nuvem com alta disponibilidade, microsserviços desacoplados e orquestração de containers.",
            en: "Modular enterprise ERP featuring sales management, financial tracking, and analytical dashboards. Cloud-native architecture with high availability, decoupled services, and container orchestration."
        },
        metrics: [
            { label: { pt: "Disponibilidade", en: "Availability" }, value: "99.9%" },
            { label: { pt: "Orquestração", en: "Orchestration" }, value: "K8s Pods" },
            { label: { pt: "Esteira", en: "Pipeline" }, value: "CI/CD Auto" }
        ],
        tags: ["Python", "Django", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Nginx"],
        image: "/projects/atena-erp.png",
        browserUrl: "https://atena-erp.internal/dashboard",
        link: "https://github.com/PedroMarineli/atena",
        architecture: {
            flow: [
                { step: "01", name: "Client / Ingress", detail: "Nginx Reverse Proxy & SSL Termination" },
                { step: "02", name: "Cluster K8s", detail: "Deployments com HPA Autoscaling & Health Probes" },
                { step: "03", name: "Data & Cache", detail: "PostgreSQL StatefulSet (PVC) + Redis Cache" }
            ],
            bullets: {
                pt: [
                    "Orquestração em Kubernetes com manifests declarativos de Deployments, Services ClusterIP e ConfigMaps segregados por ambiente.",
                    "Containerização otimizada com Docker multi-stage build, reduzindo a superfície de ataque e tamanho final da imagem.",
                    "Persistência de dados em volumes PVC isolados e segredos protegidos via Kubernetes Secrets."
                ],
                en: [
                    "Kubernetes orchestration featuring declarative Deployments, ClusterIP Services, and environment-isolated ConfigMaps.",
                    "Optimized containerization via multi-stage Docker builds, reducing attack surface and final image footprint.",
                    "Data persistence on isolated PVC volumes with sensitive credentials secured via Kubernetes Secrets."
                ]
            }
        },
        uiHighlights: {
            bullets: {
                pt: [
                    "Dashboard analítico em tempo real para consolidação instantânea de receitas e despesas.",
                    "Controle de acesso granular baseado em papéis (RBAC) com trilhas de auditoria para cada ação.",
                    "Layout responsivo e ergonômico focado em alta velocidade de operação diária de caixa."
                ],
                en: [
                    "Real-time analytical dashboard providing instantaneous revenue and expense aggregation.",
                    "Granular Role-Based Access Control (RBAC) maintaining complete audit trails per user action.",
                    "Responsive and ergonomic layout tailored for high-speed day-to-day cashier operations."
                ]
            }
        },
        code: {
            filename: "k8s/deployment.yaml",
            language: "yaml",
            raw: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: atena-api-deployment
  labels:
    app: atena-erp
    tier: backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: atena-erp
  template:
    metadata:
      labels:
        app: atena-erp
    spec:
      containers:
      - name: atena-api
        image: ghcr.io/pedromarineli/atena-api:v2.4.0
        ports:
        - containerPort: 8000
        envFrom:
        - secretRef:
            name: atena-production-secrets
        resources:
          limits:
            cpu: "500m"
            memory: "512Mi"
          requests:
            cpu: "150m"
            memory: "256Mi"
        livenessProbe:
          httpGet:
            path: /healthz/
            port: 8000
          initialDelaySeconds: 15
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready/
            port: 8000
          initialDelaySeconds: 5
          periodSeconds: 5`
        }
    },
    {
        id: 2,
        slug: "burguer-boss",
        number: "02",
        title: "Burguer Boss",
        category: {
            pt: "PDV Comercial & Arquitetura Fullstack",
            en: "Commercial POS & Fullstack Platform"
        },
        badge: {
            pt: "Spring Boot & React",
            en: "Spring Boot & React"
        },
        desc: {
            pt: "Sistema PDV comercial de alta performance para redes de alimentação. Backend robusto em Java Spring Boot com controle transacional rigoroso, integrado a uma SPA reativa e intuitiva em React.",
            en: "High-performance commercial POS system for food services. Robust Java Spring Boot backend with strict transactional control, integrated with a reactive, intuitive React SPA."
        },
        metrics: [
            { label: { pt: "Latência API", en: "API Latency" }, value: "<85ms" },
            { label: { pt: "Persistência", en: "Persistence" }, value: "PostgreSQL" },
            { label: { pt: "Autenticação", en: "Auth Engine" }, value: "JWT + RBAC" }
        ],
        tags: ["Java", "Spring Boot", "React", "PostgreSQL", "REST API", "Docker", "Tailwind CSS"],
        image: "/projects/burguer-boss.png",
        browserUrl: "https://burguerboss.local/pos",
        link: "https://github.com/PedroMarineli/bb_front-end",
        architecture: {
            flow: [
                { step: "01", name: "SPA Frontend", detail: "React SPA com estado desacoplado e feedback instantâneo" },
                { step: "02", name: "Spring Core API", detail: "Serviços RESTful com Spring Security & JWT" },
                { step: "03", name: "Data Persistence", detail: "PostgreSQL relacional com migrações via Flyway" }
            ],
            bullets: {
                pt: [
                    "Arquitetura em camadas com Controller, Service e Repository, garantindo baixo acoplamento e alta testabilidade.",
                    "Operações de checkout e baixa de estoque protegidas por transações atômicas `@Transactional`.",
                    "Containerização via Docker com scripts de inicialização de banco e seed automatizados."
                ],
                en: [
                    "Layered architecture adhering strictly to Controller, Service, and Repository patterns for high testability.",
                    "Order checkout and inventory deductions executed inside atomic `@Transactional` database boundaries.",
                    "Containerized environment with automated database provisioning and migration seeds."
                ]
            }
        },
        uiHighlights: {
            bullets: {
                pt: [
                    "Painel touch-friendly desenvolvido para agilizar a inclusão de itens e fechamento de comandas no balcão.",
                    "Sincronização do status de preparo dos pedidos em tempo real entre salão e cozinha.",
                    "Interface limpa e com atalhos de teclado para operadores experientes."
                ],
                en: [
                    "Touch-optimized UI designed for rapid item addition and fast table checkouts.",
                    "Real-time kitchen ticket synchronization coordinating front-of-house and prep line.",
                    "Clean visual hierarchy with keyboard shortcut support for advanced POS operators."
                ]
            }
        },
        code: {
            filename: "OrderService.java",
            language: "java",
            raw: `@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final KitchenNotifier kitchenNotifier;

    @Transactional
    public OrderResponseDTO processCheckout(OrderRequestDTO request) {
        Order order = new Order();
        order.setStatus(OrderStatus.RECEIVED);
        order.setCreatedAt(Instant.now());

        BigDecimal total = BigDecimal.ZERO;
        for (OrderItemDTO item : request.getItems()) {
            Product product = productRepository.findByIdWithLock(item.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado"));

            product.decrementStock(item.getQuantity());
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
            order.addItem(product, item.getQuantity());
        }

        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);
        kitchenNotifier.dispatchToKitchen(savedOrder);

        return OrderResponseDTO.fromEntity(savedOrder);
    }
}`
        }
    },
    {
        id: 3,
        slug: "goalbox",
        number: "03",
        title: "GoalBox",
        category: {
            pt: "Produtividade & Interface Interativa",
            en: "Productivity Platform & Interactive UI"
        },
        badge: {
            pt: "Performance & UX",
            en: "Performance & UX"
        },
        desc: {
            pt: "Plataforma moderna de gestão de objetivos e acompanhamento de metas. Construída com foco em fluidez visual, microinterações enriquecidas com GSAP e arquitetura de componentes reutilizáveis.",
            en: "Modern goal management and objective tracking platform. Built around silky visual fluidness, GSAP-driven microinteractions, and scalable reusable component architecture."
        },
        metrics: [
            { label: { pt: "Taxa de Quadros", en: "Motion Rate" }, value: "60 FPS" },
            { label: { pt: "Estilização", en: "Styling" }, value: "Tailwind CSS" },
            { label: { pt: "Orquestração UI", en: "UI Engine" }, value: "GSAP Core" }
        ],
        tags: ["React", "Node.js", "Tailwind CSS", "GSAP", "REST API", "Vite"],
        image: "/projects/goalbox.png",
        browserUrl: "https://goalbox.app/workspace",
        link: "https://github.com/PedroMarineli",
        architecture: {
            flow: [
                { step: "01", name: "UI & Motion", detail: "React 19 + GSAP timelines com aceleração GPU" },
                { step: "02", name: "State & Cache", detail: "Gerenciamento de estado otimista e offline-ready" },
                { step: "03", name: "API Gateway", detail: "Endpoints REST leves com payloads JSON compactos" }
            ],
            bullets: {
                pt: [
                    "Renderização ultra-otimizada com timelines GSAP orquestradas e transforms acelerados por GPU.",
                    "Design system coeso baseado em tokens Tailwind, permitindo trocas dinâmicas de tema e contraste.",
                    "Arquitetura modular de componentes desacoplados com separação estrita entre lógica de estado e visual."
                ],
                en: [
                    "High-performance rendering driven by orchestrated GSAP timelines and GPU-accelerated CSS transforms.",
                    "Cohesive design system built on Tailwind tokens, ensuring dynamic themes and precise contrast.",
                    "Modular component architecture with clean separation of business logic and presentation."
                ]
            }
        },
        uiHighlights: {
            bullets: {
                pt: [
                    "Gráficos radiais dinâmicos e barras de progresso refletindo visualmente a evolução das metas.",
                    "Microinterações responsivas ao cursor e gestos táteis com feedback estético refinado.",
                    "Tema escuro imersivo desenvolvido para conforto visual em jornadas de trabalho prolongadas."
                ],
                en: [
                    "Dynamic radial progress gauges reflecting goal milestones and task achievements in real-time.",
                    "Refined micro-interactions responsive to touch and hover with smooth aesthetic feedback.",
                    "Immersive dark theme engineered for ocular comfort during prolonged deep work sessions."
                ]
            }
        },
        code: {
            filename: "useGoalMotion.js",
            language: "javascript",
            raw: `import { useRef } from 'react';
import { gsap } from 'gsap';

export const useGoalMotion = () => {
  const cardRef = useRef(null);

  const triggerCompletion = (onDone) => {
    const el = cardRef.current;
    if (!el) return;

    const tl = gsap.timeline({
      onComplete: onDone,
      defaults: { ease: 'power3.out' }
    });

    tl.to(el, {
      scale: 1.04,
      boxShadow: '0 0 30px rgba(210, 255, 0, 0.45)',
      duration: 0.25
    })
    .to(el.querySelectorAll('.metric-pill'), {
      y: -4,
      stagger: 0.05,
      duration: 0.2
    }, '-=0.15')
    .to(el, {
      scale: 1,
      duration: 0.35,
      ease: 'elastic.out(1, 0.5)'
    });
  };

  return { cardRef, triggerCompletion };
};`
        }
    },
    {
        id: 4,
        slug: "matemagica",
        number: "04",
        title: "Matemagica",
        category: {
            pt: "EdTech Gamificada & Motor Algorítmico",
            en: "Gamified EdTech & Algorithm Engine"
        },
        badge: {
            pt: "EdTech & Vue.js",
            en: "EdTech & Vue.js"
        },
        desc: {
            pt: "Plataforma educacional interativa de matemática gamificada. Backend modular em Node.js/Express para validação de expressões e lógica adaptativa, integrado a uma interface dinâmica e responsiva em Vue.js.",
            en: "Interactive gamified mathematics educational platform. Modular Node.js/Express backend handling expression validation and adaptive difficulty, paired with a dynamic Vue.js frontend."
        },
        metrics: [
            { label: { pt: "Arquitetura", en: "Backend" }, value: "Express API" },
            { label: { pt: "Frontend", en: "Frontend" }, value: "Vue.js 3" },
            { label: { pt: "Validação", en: "Validation" }, value: "Real-time" }
        ],
        tags: ["Vue.js", "Node.js", "Express", "REST API", "JavaScript", "CSS3"],
        image: "/projects/matemagica.png",
        browserUrl: "https://matemagica.edu/play",
        link: "https://github.com/PedroMarineli/Matemagica",
        architecture: {
            flow: [
                { step: "01", name: "Client App", detail: "SPA Vue.js com reatividade bidirecional e sons dinâmicos" },
                { step: "02", name: "Motor de Regras", detail: "Express API gerando desafios e validando soluções" },
                { step: "03", name: "Analytics", detail: "Rastreamento de progresso e curva de aprendizado" }
            ],
            bullets: {
                pt: [
                    "Motor algorítmico no backend para geração procedural de operações e ajuste dinâmico de dificuldade.",
                    "Componentes reativos em Vue.js com validação de input sem recarregamento de página.",
                    "Estrutura modular de rotas REST que permite fácil desacoplamento e extensão para novos módulos didáticos."
                ],
                en: [
                    "Algorithmic backend engine procedurally generating equations with dynamic difficulty scaling.",
                    "Reactive Vue.js component hierarchy with instantaneous input validation without page reloads.",
                    "Modular REST route structure allowing effortless expansion of future learning modules."
                ]
            }
        },
        uiHighlights: {
            bullets: {
                pt: [
                    "Teclado virtual interativo e placar dinâmico com efeitos visuais lúdicos e estimulantes.",
                    "Trilha de evolução gamificada com conquistas desbloqueáveis e incentivo contínuo ao estudo.",
                    "Design responsivo que se adapta com precisão a smartphones, tablets e computadores."
                ],
                en: [
                    "Interactive virtual keypad and dynamic scoreboard featuring engaging gamified animations.",
                    "Progression roadmap with unlockable badges providing continuous positive reinforcement.",
                    "Adaptive layout fitting smartphones, tablets, and desktop workstations seamlessly."
                ]
            }
        },
        code: {
            filename: "challengeEngine.js",
            language: "javascript",
            raw: `export class MathChallengeEngine {
  constructor(difficulty = 1) {
    this.difficulty = difficulty;
    this.operators = ['+', '-', '*'];
  }

  generateProblem() {
    const maxVal = this.difficulty * 12;
    const op = this.operators[Math.floor(Math.random() * (this.difficulty > 2 ? 3 : 2))];
    const a = Math.floor(Math.random() * maxVal) + 1;
    const b = Math.floor(Math.random() * maxVal) + 1;

    let solution = 0;
    switch (op) {
      case '+': solution = a + b; break;
      case '-': solution = Math.max(a, b) - Math.min(a, b); break;
      case '*': solution = a * b; break;
    }

    return {
      equation: op === '-' ? \`\${Math.max(a, b)} - \${Math.min(a, b)}\` : \`\${a} \${op} \${b}\`,
      expected: solution,
      scoreValue: 10 * this.difficulty
    };
  }
}`
        }
    }
];
