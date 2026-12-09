# Campeonato de Sábado

Aplicação web estática (React + Vite) para controle de tabela e sequência de jogos de futebol, com persistência automática no `localStorage` do navegador (sem necessidade de banco de dados).

## Funcionalidades

- **Tela Inicial**: Escolha a quantidade de times (2 a 12), nomeados automaticamente (`Time A`, `Time B`, ...) com seletor de cor para cada equipe.
- **Persistência Automática**: O estado do campeonato fica salvo no `localStorage`. Se a página for fechada e reaberta, tudo continua exatamente de onde parou.
- **Tabela de Classificação**: Pontos (`V = +3`, `E = +1`, `D = 0`), jogos, vitórias, empates, derrotas, gols pró, gols contra e saldo de gols.
- **Sequência de Jogos (Ida e Volta)**: Algoritmo Round-Robin alternado para evitar sequências longas do mesmo time em campo, com campos para lançar e editar placares.
- **Encerramento**: Botão com confirmação ("Tem certeza de que quer encerrar o campeonato?"), anúncio do vencedor e retorno à tela inicial.

## Como rodar localmente

```bash
npm install
npm run dev
```

## Como publicar no Netlify

1. Suba esta pasta para um repositório no GitHub (ou gere a pasta `dist` com `npm run build` e arraste no Netlify Drop).
2. No Netlify, o arquivo `netlify.toml` já configura automaticamente o comando `npm run build` e a pasta de publicação `dist`.
