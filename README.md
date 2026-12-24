# MicroArome — dossiê conceitual

Versão React do projeto de portfólio de Michaela Galbiati, preservando o tema histórico de aromas frutais e microbiologia industrial, integrado à abordagem de um dossiê conceitual de leitura crítica. Não representa laboratório, atividade científica, empresa, substância, produto disponível, validação experimental ou oferta comercial.

## Navegação

Treze rotas de conteúdo independentes por hash, com acesso direto em hospedagem estática:

- `#/` — índice e apresentação.
- `#/projeto`, `#/pesquisa`, `#/conceito` — origem, leitura conceitual e ficha de intenção.
- `#/aplicacoes` — três contextos; detalhe em `#/aplicacoes/ambientes`, `#/aplicacoes/alimentos` e `#/aplicacoes/fragrancias`.
- `#/comparar` — seleção de 2–3 contextos e três perspectivas: perguntas, delimitação e evidências necessárias. Permite baixar registro TXT e pré-selecionar contexto de uma página de detalhe.
- `#/mercado`, `#/desafios`, `#/glossario`, `#/sobre` — hipóteses de contexto, perguntas em aberto, glossário buscável e autoria/limites.

O comparador organiza textos e perguntas. Não calcula pontuações, rankings, risco, resultado, segurança, eficácia, propriedade ou viabilidade. O arquivo de texto é gerado no navegador; nenhum dado pessoal, envio, coleta ou armazenamento permanente. Não há protocolos, métodos, manipulação de organismos, extração, preparo, formulação, parâmetros, recomendações de uso, orientações médicas ou alegações de benefícios. Não são usadas fontes externas, imagens, músicas, vídeos ou serviços. As composições SVG/CSS são abstratas, não dados científicos. Arquivos históricos permanecem no Git, mas não são carregados na nova experiência.

## Desenvolvimento

React/CRA e dependências existentes.

```sh
npm ci
npm start
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

Publique apenas `build/`.

- `src/App.js`: conteúdo, rotas, componentes, comparador, glossário.
- `src/App.css`: interface editorial industrial, responsividade e teclado.
- `src/index.js`: ponto de entrada.
- `src/App.test.js`: testes de navegação, comparação e exportação.
- `public/index.html`: metadados em português.
