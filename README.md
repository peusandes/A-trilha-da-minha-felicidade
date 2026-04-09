# A Trilha da Minha Felicidade ♡

Um presentinho pra Bela — site interativo com 10 razões de amor, 10 desafios e uma jornada do Pedro (personagem) até a princesa Bela (no castelo no fim).

## Como abrir

Duplo-clique em `index.html` (abre direto no navegador). Funciona offline.

**Pra melhor resultado**, se quiser rodar um servidorzinho local:
```bash
cd "Site Bela"
python3 -m http.server 8000
# abra http://localhost:8000
```

## Como editar os textos (importante!)

Todos os textos que precisam ser preenchidos por você estão marcados com `[EDITE AQUI: ...]`. São exatamente dois arquivos pra mexer:

### 1. `script.js` — razões de amor e perguntas do quiz
Abra o arquivo e procure pelo array `SPOTS` (começa bem no topo). Cada spot tem:
- `reason`: a razão pela qual você ama a Bela (aparece no modal)
- `quiz.question`: a pergunta do desafio
- `quiz.options`: as 3 alternativas
- `quiz.correctIndex`: **0, 1 ou 2** — qual alternativa é a certa (0 = primeira, 2 = terceira)

Exemplo:
```js
{
  id: 1,
  photo: "assets/photos/spot-01.jpeg",
  label: "o começo",
  reason: "Amo o jeito que você ri quando eu faço piada ruim.",
  quiz: {
    question: "Onde a gente se viu pela primeira vez?",
    options: ["Na faculdade", "Num aniversário", "Numa festa"],
    correctIndex: 1,  // a resposta certa é "Num aniversário"
  },
},
```

### 2. `index.html` — mensagem final
Procure por `id="victoryMessage"` (perto do fim do arquivo). Troque o texto que começa com `[EDITE AQUI — MENSAGEM FINAL LONGA: ...]` pela sua declaração mais sincera.

## Estrutura
```
Site Bela/
├── index.html           ← estrutura + mensagem final
├── styles.css           ← visual (parchment, rosa, sage, dourado)
├── script.js            ← SPOTS + motor do jogo (EDITAR AQUI os textos)
├── README.md
└── assets/
    ├── photos/          ← spot-01..10.jpeg + princess.jpeg
    └── characters/      ← pedro.svg + bela.svg
```

## Trocar as fotos

Se quiser trocar uma foto de algum spot, substitua o arquivo em `assets/photos/` mantendo o mesmo nome (`spot-01.jpeg`, `spot-02.jpeg` etc). A foto final da princesa é `princess.jpeg`.

## Subindo online (pra mandar o link pra Bela)

- **Netlify Drop**: arrasta a pasta `Site Bela` inteira em https://app.netlify.com/drop → gera um link na hora.
- **Vercel**: `npx vercel` dentro da pasta.
- **GitHub Pages**: cria um repo e sobe os arquivos na branch `main`.

## Dicas

- Teste antes de mandar: responda cada pergunta e garante que marcou o `correctIndex` certo.
- O progresso fica salvo no navegador (localStorage), então se a Bela pausar e voltar, ela continua de onde parou. Pra resetar, tem o botãozinho redondo no canto inferior direito.
- Funciona no celular — e provavelmente é onde a Bela vai abrir.

Feito com muito amor ♡
