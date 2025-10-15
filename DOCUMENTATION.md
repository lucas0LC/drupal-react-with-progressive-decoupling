# Documentação da Integração Drupal + React com ECharts

Este documento descreve a arquitetura e a implementação de uma aplicação interativa de gráficos financeiros dentro de um site Drupal, utilizando React para o frontend.

## 1. Visão Geral da Arquitetura

O objetivo do projeto era criar uma experiência de usuário rica e dinâmica para visualização de dados financeiros, combinando a robustez do Drupal como backend e a interatividade do React no frontend.

O fluxo de dados funciona da seguinte maneira:
1.  Um componente React principal (`MyChart.js`) busca dados de um endpoint customizado no Drupal.
2.  O endpoint Drupal (`/api/dados-financeiros/...`) recebe a requisição, busca dados de uma API externa (Brapi) e os enriquece com conteúdo relacionado do próprio Drupal (notícias). O resultado é cacheado e retornado como JSON.
3.  O componente `MyChart.js` renderiza o gráfico principal e dispara um evento customizado no navegador, contendo os dados recebidos.
4.  Um segundo componente React (`RelatedNews.js`), renderizado em um local diferente da página, "escuta" esse evento, recebe os dados e exibe as notícias relacionadas.

Essa arquitetura nos permite ter componentes interativos e eficientes (com uma única chamada de API) que ainda podem ser gerenciados de forma independente pelo sistema de blocos do Drupal.

## 2. Componentes do Backend (Módulo `finance_api`)

Foi criado um módulo customizado no Drupal para servir como um **BFF (Backend-for-Frontend)**.

-   **Endpoint Customizado**: Foi definida uma rota em `finance_api.routing.yml` para o path `/api/dados-financeiros/{ticker}`.
-   **Controller (`FinanceDataController.php`)**: Este é o cérebro do backend. Ele:
    1.  Aceita parâmetros de query (`range`, `interval`).
    2.  Implementa um sistema de **cache** para evitar chamadas repetidas à API externa, usando o ticker, range e intervalo como chave.
    3.  Faz uma chamada server-to-server para a API da Brapi usando o cliente HTTP do Drupal.
    4.  **Enriquece os dados**: Busca no banco de dados por conteúdos (nós) que estejam associados ao ticker através de um **termo de taxonomia**, e adiciona uma lista de "notícias relacionadas" ao payload.
    5.  Retorna uma `JsonResponse` completa para o frontend.

## 3. Componentes do Frontend (React)

A aplicação React vive dentro do diretório do tema customizado (`/web/themes/custom/custom_theme/react-src`).

-   **`MyChart.js`**: O componente principal. Ele gerencia o estado da aplicação (ticker, range, intervalo) e renderiza:
    -   `TickerList.js`: Uma lista de empresas para seleção.
    -   `ChartControls.js`: Controles para range e intervalo do gráfico.
    -   O gráfico `candlestick` do ECharts.
-   **`RelatedNews.js`**: Um componente "burro" e desacoplado, cuja única função é exibir uma lista de notícias.
-   **`index.js`**: O ponto de entrada que monta os componentes `MyChart` e `RelatedNews` em suas respectivas `divs` na página.

## 4. O Desafio: Comunicação entre Componentes Independentes

O principal desafio técnico foi: **Como fazer o `RelatedNews.js` receber os dados que o `MyChart.js` buscou, se eles não são pai e filho e são montados em locais diferentes do DOM?**

A solução foi implementar um **Event Bus** (sistema de eventos) utilizando a própria API do navegador:

#### O Emissor (`MyChart.js`)

Após o `fetch` dos dados ser concluído com sucesso, o `MyChart.js` despacha um evento customizado no objeto `document`. Essencialmente, ele "anuncia" para toda a página que novos dados estão disponíveis.

```javascript
// Dentro do MyChart.js, após receber os dados da API...

const data = await response.json();

// Dispara um evento global com os dados no "pacote" (detalhe)
document.dispatchEvent(new CustomEvent('financialDataLoaded', { detail: data }));
```

#### O Ouvinte (`RelatedNews.js`)

O componente `RelatedNews.js` não busca dados. Em vez disso, ele usa o hook `useEffect` para se registrar como um "ouvinte" desse evento.

```javascript
// Dentro do RelatedNews.js

useEffect(() => {
  // Função que será executada quando o evento for ouvido
  const handleDataLoaded = (event) => {
    const { detail: data } = event; // Extrai os dados do "pacote"
    setNews(data.related_drupal_content || []);
  };

  // Adiciona o "ouvinte" ao documento
  document.addEventListener('financialDataLoaded', handleDataLoaded);

  // Função de limpeza: remove o ouvinte quando o componente é desmontado
  return () => {
    document.removeEventListener('financialDataLoaded', handleDataLoaded);
  };
}, []);
```

Essa abordagem permitiu que os dois componentes permanecessem completamente desacoplados no DOM, ao mesmo tempo em que compartilham dados de forma eficiente, evitando chamadas de API redundantes.

## 5. Flexibilidade de Layout com Blocos

A consequência final dessa arquitetura é uma grande flexibilidade para o administrador do site. Foram criados dois blocos simples no Drupal:

1.  Um bloco que renderiza `<div id="react-chart-app"></div>` (onde o `MyChart` é montado).
2.  Outro bloco (`CustomSidebarBlock`) que renderiza `<div id="react-sidebar-container"></div>` (onde o `RelatedNews` é montado).

O administrador pode agora ir na interface de **Layout de Blocos** do Drupal e posicionar o gráfico na área de conteúdo principal e as notícias relacionadas em uma barra lateral (ou no rodapé, ou onde quiser), sem precisar de nenhuma alteração no código. Isso une o poder da interatividade do React com a flexibilidade de gerenciamento de layout do Drupal.
