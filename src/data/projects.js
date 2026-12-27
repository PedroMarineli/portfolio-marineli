export const PROJECTS_DATA = [
    {
        id: 1,
        slug: "niceclip-v4",
        number: "01",
        title: "NiceClip Studio v4",
        category: {
            pt: "Plataforma de IA & Microsserviços Multimodais",
            en: "AI Platform & Multimodal Microservices"
        },
        badge: {
            pt: "Go 1.22 & AI Engine // Destaque",
            en: "Go 1.22 & AI Engine // Featured"
        },
        desc: {
            pt: "Ecossistema de microsserviços distribuídos para ingestão de lives/VODs, transcrição via Faster-Whisper, curadoria viral multimodal com LLMs (Ollama) e renderização acelerada por GPU de cortes verticais 9:16.",
            en: "Distributed microservices ecosystem for VOD/live ingestion, Faster-Whisper transcription, multimodal viral curation via LLMs (Ollama), and GPU-accelerated 9:16 vertical video rendering."
        },
        metrics: [
            { label: { pt: "Arquitetura", en: "Architecture" }, value: { pt: "8 Serviços", en: "8 Services" } },
            { label: { pt: "Motor Viral", en: "Viral Engine" }, value: "Go + Ollama" },
            { label: { pt: "Render Pipeline", en: "Render Pipeline" }, value: "FFmpeg GPU" }
        ],
        tags: ["Go", "Python", "Whisper", "Ollama", "FFmpeg", "Docker", "PostgreSQL", "Redis", "WebSockets"],
        image: "/projects/niceclip-v4.png",
        browserUrl: "https://niceclip.studio/dashboard",
        link: "https://github.com/PedroMarineli/niceclipv4",
        architecture: {
            flow: [
                {
                    step: "01",
                    name: "Ingest & Transcribe",
                    detail: {
                        pt: "Downloader yt-dlp, extração de áudio 16kHz e Faster-Whisper com VAD",
                        en: "yt-dlp downloader, 16kHz audio extraction, and Faster-Whisper with VAD"
                    }
                },
                {
                    step: "02",
                    name: "Viral Scorer & LLM",
                    detail: {
                        pt: "Motor ViralScorer v4.1 em Go, janelamento multi-escala e Ollama",
                        en: "Go ViralScorer v4.1 engine, multi-scale windowing, and Ollama"
                    }
                },
                {
                    step: "03",
                    name: "Render & Delivery",
                    detail: {
                        pt: "Pipeline FFmpeg GPU com corte 9:16, legendas .ass e WebSocket Hub",
                        en: "GPU FFmpeg pipeline with 9:16 crop, .ass subtitles, and WebSocket Hub"
                    }
                }
            ],
            bullets: {
                pt: [
                    "Arquitetura distribuída em 8 microsserviços desacoplados (Gateway, Curator, Ingest, Render, AI Whisper, Studio Web, Platform Infra e Shared PKG) orquestrados via Go workspace e Docker.",
                    "Motor ViralScorer v4.1 com detecção multimodal de picos de RMS, densidade de fala, NMS (Non-Maximum Suppression) e refinamento semântico por LLM local.",
                    "Pipeline de renderização de alto desempenho em Go + FFmpeg com aceleração por hardware (NVENC/VAAPI), enquadramento dinâmico de Facecam e legendas karaokê (.ass) sincronizadas."
                ],
                en: [
                    "Distributed architecture across 8 decoupled microservices (Gateway, Curator, Ingest, Render, AI Whisper, Studio Web, Platform Infra, and Shared PKG) orchestrated via Go workspace and Docker.",
                    "ViralScorer v4.1 engine featuring multimodal RMS peak detection, speech density metrics, Non-Maximum Suppression (NMS), and local LLM semantic refinement.",
                    "High-throughput Go + FFmpeg rendering pipeline supporting hardware acceleration (NVENC/VAAPI), dynamic Facecam crop framing, and word-level synchronized karaoke subtitles (.ass)."
                ]
            }
        },
        uiHighlights: {
            bullets: {
                pt: [
                    "Studio Web Creator Suite com simulador de viewport 9:16 de smartphone, timeline interativa e preview em tempo real.",
                    "Ferramenta de recorte e enquadramento de Facecam com alinhamento rápido em 4 cantos e Web Audio delay calibrado.",
                    "Dashboard de curadoria com anéis circulares de pontuação viral (Score S/A/B), filtros por live e métricas de sistema em tempo real via WebSockets."
                ],
                en: [
                    "Studio Web Creator Suite featuring realistic 9:16 smartphone viewport simulation, interactive timeline, and real-time preview.",
                    "Interactive Facecam crop tool with 4-corner auto-alignment presets and calibrated Web Audio API live synchronization.",
                    "Curation dashboard with animated circular viral score gauges (S/A/B tiers), live session filtering, and real-time WebSocket metrics."
                ]
            }
        },
        code: {
            filename: "curator/scorer.go",
            language: "go",
            raw: `// Package curator implementa o motor ViralScorer v4.1
package curator

type CandidateWindow struct {
    StartSec    float64
    EndSec      float64
    ClimaxSec   float64
    ViralScore  float64
    Tier        string
    Category    string
    Reasoning   string
    Words       []models.CaptionWord
}

// CalculateViralScore computa métricas multimodais (áudio RMS + fala + LLM)
func (s *Scorer) CalculateViralScore(w *CandidateWindow, weights modeWeights) float64 {
    rmsScore := s.computeRMSScore(w.StartSec, w.EndSec) * weights.peakRMS
    speechScore := s.computeSpeechDensity(w.Words) * weights.speech
    semanticScore := s.evaluateSemanticKeywords(w.RawText) * weights.hook
    
    totalScore := math.Min(100.0, rmsScore + speechScore + semanticScore)
    w.ViralScore = totalScore
    w.Tier = resolveTier(totalScore) // S: >= 85, A: >= 70, B: >= 55
    return totalScore
}`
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
                {
                    step: "01",
                    name: "SPA Frontend",
                    detail: {
                        pt: "React SPA com estado desacoplado e feedback instantâneo",
                        en: "React SPA with decoupled state and instant feedback"
                    }
                },
                {
                    step: "02",
                    name: "Spring Core API",
                    detail: {
                        pt: "Serviços RESTful com Spring Security & JWT",
                        en: "RESTful services with Spring Security & JWT"
                    }
                },
                {
                    step: "03",
                    name: "Data Persistence",
                    detail: {
                        pt: "PostgreSQL relacional com migrações via Flyway",
                        en: "Relational PostgreSQL with Flyway migrations"
                    }
                }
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
                {
                    step: "01",
                    name: "UI & Motion",
                    detail: {
                        pt: "React 19 + GSAP timelines com aceleração GPU",
                        en: "React 19 + GPU-accelerated GSAP timelines"
                    }
                },
                {
                    step: "02",
                    name: "State & Cache",
                    detail: {
                        pt: "Gerenciamento de estado otimista e offline-ready",
                        en: "Optimistic, offline-ready state management"
                    }
                },
                {
                    step: "03",
                    name: "API Gateway",
                    detail: {
                        pt: "Endpoints REST leves com payloads JSON compactos",
                        en: "Lightweight REST endpoints with compact JSON payloads"
                    }
                }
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
                {
                    step: "01",
                    name: "Client App",
                    detail: {
                        pt: "SPA Vue.js com reatividade bidirecional e sons dinâmicos",
                        en: "Vue.js SPA with two-way reactivity and dynamic audio"
                    }
                },
                {
                    step: "02",
                    name: "Motor de Regras",
                    detail: {
                        pt: "Express API gerando desafios e validando soluções",
                        en: "Express API generating challenges and validating solutions"
                    }
                },
                {
                    step: "03",
                    name: "Analytics",
                    detail: {
                        pt: "Rastreamento de progresso e curva de aprendizado",
                        en: "Progress tracking and learning curve analytics"
                    }
                }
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
