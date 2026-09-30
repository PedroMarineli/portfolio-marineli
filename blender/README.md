# Pipeline Blender MCP - Portfolio Marineli

Este diretório contém os arquivos fonte, scripts de automação e modelos 3D do portfólio, integrados via **Blender MCP**.

---

## 📁 Estrutura de Arquivos

```
blender/
├── models/
│   ├── penguin_avatar.blend          # Arquivo mestre 3D com Armature, pesos e NLA Tracks
│   ├── penguin_new_preview.png       # Preview estático do modelo gerado
│   └── penguin_wave_preview.png      # Preview do keyframe da animação de aceno (Wave)
├── scripts/
│   ├── build_penguin.py              # Script mestre: gera rig, asas, materiais, clipes e exporta GLB
│   ├── render_new_preview.py         # Renderizador de preview em alta resolução (Idle)
│   └── render_wave_preview.py        # Renderizador de preview do aceno (Wave)
└── README.md                         # Documentação deste pipeline
```

---

## 🚀 Como Executar o Pipeline

### 1. Reconstruir e Exportar o Mascote Pinguim:
Para reconstruir o modelo, atualizar o rig, gerar as ações de animação e exportar diretamente para `public/penguin_avatar.glb`:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" --background --python blender/scripts/build_penguin.py
```

### 2. Renderizar Previews:
Para renderizar novos snapshots em PNG das poses do modelo:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" --background --python blender/scripts/render_new_preview.py
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" --background --python blender/scripts/render_wave_preview.py
```

---

## 🎬 Clipes de Animação Embutidos no GLB

1. **`Idle`** (Loop de 60 frames / 2.0s):
   - Respiração contínua no torso e peito (`Spine`).
   - Balanço sutil e natural das asas e cabeça.
2. **`Wave`** (Disparado no clique do usuário):
   - Asa direita se ergue em aceno entusiasmado com cabeça inclinada em curiosidade.
   - Retorno suave à pose de repouso e transição automática de volta para o `Idle`.

---

## ⚡ Integração Frontend (R3F)

No arquivo `src/Avatar.jsx`:
- `useAnimations(animations, group)` controla os clipes `Idle` e `Wave`.
- Alinhamento nativo com o eixo +Z (elimina compensações angulares manuais).
- Rastreamento dinâmico do cursor do mouse (`useFrame`) em tempo real.
- Piscar orgânico periódico em intervalos aleatórios.
