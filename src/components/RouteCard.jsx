import React from 'react';
import './RouteCard.css';

const RouteCard = ({ route, rank }) => {
  const { steps, destAmount, totalFee, totalTimeMinutes } = route;

  return (
    <div className={`route-card ${rank === 1 ? 'best-route' : ''}`}>
      {rank === 1 && <div className="best-badge">Best Rate</div>}
      
      <div className="route-header">
        <div className="receive-amount">
          <span className="label">You Receive</span>
          <span className="amount">{destAmount.toFixed(2)}</span>
          <span className="currency">{steps[steps.length - 1].dest}</span>
        </div>
      </div>

      <div className="route-details">
        <div className="detail-item">
          <span className="icon">⏱️</span>
          <span>~{totalTimeMinutes} mins</span>
        </div>
        <div className="detail-item">
          <span className="icon">💸</span>
          <span>Fee: {totalFee.toFixed(2)} {steps[0].source}</span>
        </div>
      </div>

      <div className="route-steps-container">
        <p className="path-label">Path:</p>
        <div className="route-steps">
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="step-node">
                <span className="step-currency">{step.source}</span>
                <span className="step-anchor" title={step.anchorName}>
                  via {step.anchorName.substring(0, 8)}...
                </span>
              </div>
              <div className="step-arrow">→</div>
              {idx === steps.length - 1 && (
                <div className="step-node last">
                  <span className="step-currency">{step.dest}</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RouteCard;
