import React from 'react';
import RouteCard from './RouteCard';
import './RouteList.css';

const RouteList = ({ routes }) => {
  if (!routes) {
    return null;
  }

  if (routes.length === 0) {
    return (
      <div className="route-list-empty">
        <p>No valid routes found for the selected currencies.</p>
      </div>
    );
  }

  return (
    <div className="route-list-container">
      <h2>Top Routes</h2>
      <div className="route-list">
        {routes.map((route, index) => (
          <RouteCard key={index} route={route} rank={index + 1} />
        ))}
      </div>
    </div>
  );
};

export default RouteList;
