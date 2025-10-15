import React, { useState, useEffect, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import ChartControls from './ChartControls';
import TickerList from './TickerList';

const MyChart = () => {
  const [option, setOption] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [ticker, setTicker] = useState('PETR4');
  const [range, setRange] = useState('1mo');
  const [interval, setInterval] = useState('1d');

  const fetchData = useCallback(async () => {
    if (!ticker) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/dados-financeiros/${ticker}?range=${range}&interval=${interval}`);
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || `HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      if (!data.historicalDataPrice) {
        throw new Error('historicalDataPrice is not available in the API response for the selected range/interval.');
      }

      // Dispatch the event with the fetched data
      document.dispatchEvent(new CustomEvent('financialDataLoaded', { detail: data }));

      const dates = data.historicalDataPrice.map(item => {
        const d = new Date(item.date * 1000);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      });

      const values = data.historicalDataPrice.map(item => [item.open, item.close, item.low, item.high]);

      setOption({
        title: { text: `Candlestick Chart for ${data.symbol}` },
        tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
        xAxis: { type: 'category', data: dates },
        yAxis: { scale: true },
        series: [{ type: 'candlestick', data: values }],
        dataZoom: [
          { type: 'inside', start: 0, end: 100 },
          { show: true, type: 'slider', top: '90%', start: 0, end: 100 }
        ],
      });

    } catch (e) {
      setError(e.message);
      setOption({});
      // Dispatch an error event
      document.dispatchEvent(new CustomEvent('financialDataError', { detail: { error: e.message } }));
    } finally {
      setLoading(false);
    }
  }, [ticker, range, interval]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleTickerSelect = (newTicker) => {
    setTicker(newTicker);
  };

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ width: '20%', paddingRight: '20px' }}>
        <TickerList onTickerClick={handleTickerSelect} selectedTicker={ticker} />
      </div>
      <div style={{ width: '80%' }}>
        <ChartControls 
          range={range} 
          setRange={setRange} 
          interval={interval} 
          setInterval={setInterval}
          onSubmit={fetchData} 
        />
        
        {loading && <div>Loading...</div>}
        {error && <div style={{ color: 'red' }}>Error: {error}</div>}
        
        {!loading && !error && 
          <ReactECharts option={option} style={{ height: '500px', width: '100%' }} />
        }
      </div>
    </div>
  );
};

export default MyChart;