import React, { useState } from 'react';
import './RemittanceForm.css';

const currencies = ['USD', 'EUR', 'GBP'];

const RemittanceForm = ({ onSearch, loading }) => {
  const [source, setSource] = useState('USD');
  const [dest, setDest] = useState('EUR');
  const [amount, setAmount] = useState('100');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (source === dest) {
      alert("Source and destination must be different.");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    onSearch(source, dest, amount);
  };

  return (
    <div className="remittance-form-card">
      <h2>Find Optimal Route</h2>
      <form onSubmit={handleSubmit} className="remittance-form">
        <div className="form-group row">
          <div className="input-group">
            <label>Send</label>
            <div className="currency-input">
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="0.01"
              />
              <select value={source} onChange={(e) => setSource(e.target.value)}>
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
        
        <div className="swap-icon">
          <span>↓</span>
        </div>

        <div className="form-group row">
          <div className="input-group">
            <label>Receive</label>
            <div className="currency-input dest-input">
              <select value={dest} onChange={(e) => setDest(e.target.value)}>
                {currencies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Searching Paths...' : 'Find Best Route'}
        </button>
      </form>
    </div>
  );
};

export default RemittanceForm;
