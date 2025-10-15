import React from 'react';

const TickerList = ({ onTickerClick, selectedTicker }) => {
  const companies = [
    { ticker: 'PETR4', name: 'Petrobras PN' },
    { ticker: 'MGLU3', name: 'Magazine Luiza ON' },
    { ticker: 'VALE3', name: 'Vale ON' },
    { ticker: 'ITUB4', name: 'Itaú Unibanco PN' },
  ];

  const itemStyle = (ticker) => ({
    padding: '8px',
    cursor: 'pointer',
    fontWeight: selectedTicker === ticker ? 'bold' : 'normal',
    backgroundColor: selectedTicker === ticker ? '#e0e0e0' : 'transparent',
    borderRadius: '4px',
  });

  return (
    <div style={{ marginBottom: '20px' }}>
      <h4>Empresas</h4>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {companies.map(company => (
          <li 
            key={company.ticker} 
            onClick={() => onTickerClick(company.ticker)}
            style={itemStyle(company.ticker)}
          >
            {company.name} ({company.ticker})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TickerList;
