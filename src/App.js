import React, { useState, useEffect } from 'react';

function App() {
  const [stocks, setStocks] = useState([
    { symbol: 'AAPL', price: 178.45, change: 2.34 },
    { symbol: 'MSFT', price: 412.78, change: -1.22 },
    { symbol: 'TSLA', price: 242.67, change: 5.89 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev =>
        prev.map(stock => ({
          ...stock,
          price: (stock.price + (Math.random() - 0.5) * 5).toFixed(2),
          change: ((Math.random() - 0.5) * 5).toFixed(2),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', background: '#0f172a', color: 'white', minHeight: '100vh' }}>
      <h1>MARKET MONITOR PRO</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {stocks.map((stock, i) => (
          <div key={i} style={{ background: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid #475569' }}>
            <h2 style={{ margin: '0 0 10px 0' }}>{stock.symbol}</h2>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>${stock.price}</div>
            <div style={{ color: stock.change >= 0 ? '#10b981' : '#ef4444', fontSize: '18px', marginTop: '10px' }}>
              {stock.change >= 0 ? '+' : ''}{stock.change}%
            </div>
          </div>
        ))}
      </div>
      
      <footer style={{ marginTop: '40px', textAlign: 'center', color: '#94a3b8' }}>
        <p>Market Monitor Pro - Live Tracking</p>
      </footer>
    </div>
  );
}

export default App;
