# Física na Real — Física para o ENEM

![Página inicial de Física na Real](./portfolio-preview.png)

Uma aplicação de estudo de Física que conecta os conceitos da disciplina a situações concretas. O conteúdo é apresentado em tópicos, com questões e simulações para explorar os fenômenos de forma visual.

## O que a plataforma oferece

- Conteúdo de mecânica, termologia, ondas, óptica, eletricidade e física moderna.
- Questões de revisão com alternativas e resolução passo a passo.
- Simulações interativas de fenômenos, como cinemática, calorimetria, óptica, eletricidade e ondas.
- Mapa de assuntos e ferramentas de apoio ao estudo.
- Registro local das respostas e do progresso do estudante.

## Tecnologias

- React 18
- Vite
- JavaScript (ES Modules)
- Tailwind CSS
- Framer Motion
- KaTeX

## Executar localmente

Requisitos: Node.js e npm.

```bash
git clone https://github.com/LLLuizin/Fisica-enemm.git
cd Fisica-enemm
npm install
npm run dev
```

O Vite disponibiliza a aplicação em [http://localhost:5173](http://localhost:5173).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Organização

- `src/components`: interface, seções de conteúdo e quiz.
- `src/data`: dados dos tópicos.
- `src/sims`: simulações interativas separadas por assunto.
- `src/App.jsx`: composição principal da experiência e estado de progresso.

## Sobre o projeto

O desafio deste projeto é representar ideias da Física de um jeito que o estudante consiga explorar, e não apenas ler. As simulações são componentes independentes, enquanto o progresso da sessão é mantido no navegador.

---

Desenvolvido por [Luizin](https://github.com/LLLuizin).
