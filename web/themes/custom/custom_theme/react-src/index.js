import React from 'react';
import { createRoot } from 'react-dom/client';
import MyChart from './MyChart.js';
import RelatedNews from './RelatedNews.js';
import Contador from './Contador.js';


const chartContainer = document.getElementById('react-chart-container');
if (chartContainer) {
  const chartRoot = createRoot(chartContainer);
  chartRoot.render(<MyChart />);
}

const sidebarContainer = document.getElementById('react-sidebar-container');
if (sidebarContainer) {
  const sidebarRoot = createRoot(sidebarContainer);
  sidebarRoot.render(<RelatedNews />);
}

const contadorContainer = document.getElementById('react-contador-app');
if (contadorContainer) {
  const valorInicial = parseInt(contadorContainer.dataset.valorInicial, 10) || 0;
  const root = createRoot(contadorContainer);
  root.render(<Contador valorInicial={valorInicial} />);
}
