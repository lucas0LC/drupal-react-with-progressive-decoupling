import React from 'react';

const ChartControls = ({ range, setRange, interval, setInterval, onSubmit }) => {
  const ranges = ['1d', '5d', '1mo', '3mo', '6mo', '1y', '2y', '5y', 'ytd', 'max'];
  const intervals = ['1m', '2m', '5m', '15m', '30m', '1h', '1d', '1wk', '1mo'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <label htmlFor="range-select">Range:</label>
      <select id="range-select" value={range} onChange={(e) => setRange(e.target.value)}>
        {ranges.map(r => <option key={r} value={r}>{r}</option>)}
      </select>

      <label htmlFor="interval-select" style={{ marginLeft: '10px' }}>Interval:</label>
      <select id="interval-select" value={interval} onChange={(e) => setInterval(e.target.value)}>
        {intervals.map(i => <option key={i} value={i}>{i}</option>)}
      </select>

      <button type="submit" style={{ marginLeft: '10px' }}>Atualizar Gráfico</button>
    </form>
  );
};

export default ChartControls;
