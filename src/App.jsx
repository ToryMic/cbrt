import React, { useState } from 'react';
import RemittanceForm from './components/RemittanceForm';
import RouteList from './components/RouteList';
import { findOptimalRoutes } from './utils/routingEngine';

function App() {
  const [routes, setRoutes] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (source, dest, amount) => {
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      const results = findOptimalRoutes(source, dest, amount);
      setRoutes(results);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Stellar Pathfinder</h1>
        <p>Find the best path for your cross-border transfers via Stellar.</p>
      </header>
      <main className="app-content">
        <RemittanceForm onSearch={handleSearch} loading={loading} />
        <RouteList routes={routes} />
      </main>
    </div>
  );
}

export default App;
