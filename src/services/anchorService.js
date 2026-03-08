// Mock data representing Stellar Anchors

export const anchors = [
  {
    id: 'anchor_a',
    name: 'StellarRamp',
    pairs: [
      { source: 'USD', dest: 'USDC', feePercent: 0.5, fixedFee: 1.0, timeMinutes: 5 },
      { source: 'USDC', dest: 'USD', feePercent: 0.5, fixedFee: 1.0, timeMinutes: 5 },
    ]
  },
  {
    id: 'anchor_b',
    name: 'EuroConnect',
    pairs: [
      { source: 'EUR', dest: 'USDC', feePercent: 0.8, fixedFee: 1.5, timeMinutes: 10 },
      { source: 'USDC', dest: 'EUR', feePercent: 0.7, fixedFee: 1.0, timeMinutes: 10 },
      { source: 'EUR', dest: 'XLM', feePercent: 1.0, fixedFee: 0.5, timeMinutes: 5 },
    ]
  },
  {
    id: 'anchor_c',
    name: 'GlobalPay',
    pairs: [
      { source: 'USD', dest: 'XLM', feePercent: 1.2, fixedFee: 0.0, timeMinutes: 2 },
      { source: 'XLM', dest: 'EUR', feePercent: 1.5, fixedFee: 0.0, timeMinutes: 2 },
      { source: 'GBP', dest: 'USDC', feePercent: 0.9, fixedFee: 2.0, timeMinutes: 15 },
      { source: 'USDC', dest: 'GBP', feePercent: 1.0, fixedFee: 1.5, timeMinutes: 15 },
    ]
  }
];

// In phase 2, this will be replaced with real API calls to Horizon and Anchor SEP-24/31 endpoints.
export const getAvailablePairs = () => {
  const allPairs = [];
  anchors.forEach(anchor => {
    anchor.pairs.forEach(pair => {
      allPairs.push({
        ...pair,
        anchorId: anchor.id,
        anchorName: anchor.name
      });
    });
  });
  return allPairs;
};
