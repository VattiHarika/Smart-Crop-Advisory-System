import React, { useState, useEffect } from 'react';
import api from '../api';
import { CloudRain, TrendingUp } from 'lucide-react';

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [weatherRes, marketRes] = await Promise.all([
          api.get('/weather?city=Delhi'),
          api.get('/market')
        ]);
        setWeather(weatherRes.data);
        setMarkets(marketRes.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to connect to the server. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="animate-fade">Loading dashboard...</div>;
  
  if (error) {
    return (
      <div className="animate-fade" style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', marginTop: '2rem', border: '1px solid var(--danger)' }}>
        <h2>Connection Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="animate-fade">
      <h1 style={{ marginBottom: '2rem' }}>Farm Dashboard</h1>
      
      <div className="grid-2">
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <CloudRain color="var(--primary)" />
            <h2>Weather: {weather?.location}</h2>
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>
            {weather?.temp}°C
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            {weather?.condition} | Humidity: {weather?.humidity}% | Wind: {weather?.windSpeed} m/s
          </p>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <TrendingUp color="var(--primary)" />
            <h2>Market Trends</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {markets.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                <span>{item.crop}</span>
                <span style={{ color: item.trend === 'up' ? 'var(--primary)' : item.trend === 'down' ? 'var(--danger)' : 'white' }}>
                  ${item.currentPrice} ({item.trend === 'up' ? '+' : item.trend === 'down' ? '-' : ''}{item.change}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
