# Pacote de Imagens & Ícones (Estilo WorldSkills)

Todas as imagens aqui ficam disponíveis **100% offline** para você usar em qualquer dia de treino sem precisar baixar nada!

## Imagens (`assets/images/`)
- `hero-summit.jpg` — Banner principal (Hero / Capa de evento)
- `card-frontend.jpg` — Trilha Front-end / UI Design
- `card-backend.jpg` — Trilha Back-end Node / API / Servidores
- `card-docker.jpg` — Trilha Docker / Cloud / Deploy

## Ícones & Avatares (`assets/icons/`)
- `logo-techskills.svg` — Logo vetorial
- `avatar-1.svg`, `avatar-2.svg`, `avatar-3.svg` — Avatares para perfis, depoimentos e dashboards

## Como usar dentro de `dias/dia-X/aulas/`

Como você está 3 pastas abaixo da raiz (`dias` → `dia-1` → `aulas`), use `../../../assets/...`:

```html
<!-- Exemplo no HTML (sempre coloque alt descritivo para Acessibilidade!) -->
<img src="../../../assets/images/card-frontend.jpg" alt="Mesa de desenvolvimento front-end com interfaces modernas">
```

```css
/* Exemplo no CSS (para imagem não distorcer dentro do card!) */
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
}

/* Exemplo de Hero com imagem de fundo + camada escura para manter contraste WCAG */
.hero {
  background:
    linear-gradient(rgba(15, 23, 42, 0.78), rgba(30, 58, 138, 0.78)),
    url("../../../assets/images/hero-summit.jpg") center / cover no-repeat;
}
```
