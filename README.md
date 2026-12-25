# WorldSkills Brasil — Treino Tecnologia Web

Repositório oficial de treinos diários para a modalidade **Tecnologia Web** (Competição: **24 a 29 de janeiro**).

**Stack fechada:** HTML5 Semântico • CSS3 (Flexbox/Grid) • TailwindCSS v4 • JavaScript (ES6+) • React (Vite) • Node.js • Express 5 • Prisma ORM 7 • MySQL • Docker • Cypress • Git

---

## Como funciona a estrutura das pastas

Cada dia segue sempre a mesma organização:

```text
dias/
└── dia-1/
    ├── aulas/      ← Material da aula + DESAFIO.md + arquivos base para VOCÊ programar
    └── resposta/   ← Gabarito final pronto (SÓ abra depois de tentar fazer em aulas/!)
```

> **Regra de ouro:** Sempre programe dentro da pasta `aulas/`. Só olhe a pasta `resposta/` depois que terminar (ou se travar de verdade) para comparar com a sua solução!

---

## Fluxo diário com Git (no seu Notebook)

### 1. Primeira vez (clonar o repositório no notebook)
```bash
git clone https://github.com/LTZER0/worldskills-web-2027.git
cd worldskills-web-2027
```

### 2. Todo dia antes de estudar (puxar o novo dia)
```bash
git pull
```

### 3. Quando terminar o desafio do dia (enviar para correção)
```bash
git add .
git commit -m "Conclui desafio do dia 1"
git push
```
Depois do `git push`, avise no chat: **"Subi o dia X, pode corrigir!"** — vou puxar o seu código, corrigir nos critérios da WorldSkills (*Measurement* + *Judgement*) e já liberar o próximo dia!

---

## Progresso dos Dias

### Fase 1 — Layout, Design, Acessibilidade & Base JS (25% da nota)
- [x] **Dia 1:** HTML5 Semântico + Box Model + Flexbox (`dias/dia-1`)
- [x] **Dia 2:** CSS Grid + Responsividade (Mobile-First) (`dias/dia-2`)
- [ ] **Dia 3:** CSS Avançado, Animações, Gimp & TailwindCSS v4 (`dias/dia-3`)
- [x] **Dia 4:** Validação W3C, SEO & Acessibilidade (WCAG + NVDA) (`dias/dia-4`)
- [x] **Dia 5:** Git CLI + Mini-Prova Módulo A (Design) (`dias/dia-5`)
- [ ] **Dia 6:** JavaScript Moderno + POO/Herança (`extends`/`super`) (`dias/dia-6`)
- [ ] **Dia 7:** DOM, Eventos, `localStorage` & `async`/`await` + `fetch`

### Fase 2 — Back-end Node.js, Express 5, Prisma 7 & MySQL (40% da nota)
- [ ] **Dias 8–17:** Node do zero, Modelagem MySQL, Express 5 + MVC + Bruno, Prisma 7, Auth (bcrypt + JWT + RBAC), Segurança Web, Upload, Projeto Módulo B + Simulado Cronometrado

### Fase 3 — Front-end Moderno, Canvas, Browser APIs & Ollama (25% da nota)
- [ ] **Dias 18–25:** React (Vite) + Tailwind v4, React Router + API, Projeto Módulo C, Vanilla JS + Canvas, Browser APIs (`Geolocation`, `WebSockets`, `Service Workers`), Ollama API + Simulado

### Fase 4 — Docker, Linux/Deploy, Cypress & Speed Tests (10% da nota)
- [ ] **Dias 26–30:** Docker Compose, Linux CLI + SSH/SFTP + Nginx + CI/CD, Cypress E2E, Speed Tests (15–30 min), Treino Offline (DevDocs/Zeal)

### Fase 5 — Simulados Completos Offline (Modo Prova Real)
- [ ] **Dias 31–37:** Simulados sem internet + Tapa-buracos + Checklist final
