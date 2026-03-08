import { getAvailablePairs } from '../services/anchorService';

// Find permutations up to a depth (e.g., fiat -> crypto -> fiat)
export const findOptimalRoutes = (sourceCurrency, destCurrency, amount) => {
  const pairs = getAvailablePairs();
  const validRoutes = [];
  const parsedAmount = parseFloat(amount);

  if (isNaN(parsedAmount) || parsedAmount <= 0) return [];

  // 1-hop routes (Direct Fiat -> Fiat, rare but possible)
  const directPairs = pairs.filter(p => p.source === sourceCurrency && p.dest === destCurrency);
  directPairs.forEach(p => {
    const fee = (parsedAmount * (p.feePercent / 100)) + p.fixedFee;
    const destAmount = parsedAmount - fee;
    validRoutes.push({
      steps: [p],
      totalFee: fee,
      destAmount: destAmount,
      totalTimeMinutes: p.timeMinutes,
      hops: 1
    });
  });

  // 2-hop routes (Fiat -> Crypto -> Fiat)
  const cryptoIntermediaries = ['USDC', 'XLM'];
  
  cryptoIntermediaries.forEach(crypto => {
    // Find hop 1 (Source -> Crypto)
    const firstHops = pairs.filter(p => p.source === sourceCurrency && p.dest === crypto);
    // Find hop 2 (Crypto -> Dest)
    const secondHops = pairs.filter(p => p.source === crypto && p.dest === destCurrency);

    firstHops.forEach(hop1 => {
      secondHops.forEach(hop2 => {
        // Calculate step 1
        const fee1 = (parsedAmount * (hop1.feePercent / 100)) + hop1.fixedFee;
        const amountAfterHop1 = parsedAmount - fee1;

        // Calculate step 2
        const fee2 = (amountAfterHop1 * (hop2.feePercent / 100)) + hop2.fixedFee;
        const totalDestAmount = amountAfterHop1 - fee2;
        const totalFee = fee1 + fee2;

        validRoutes.push({
          steps: [hop1, hop2],
          totalFee: totalFee,
          destAmount: totalDestAmount,
          totalTimeMinutes: hop1.timeMinutes + hop2.timeMinutes,
          hops: 2
        });
      });
    });
  });

  // Sort by highest destination amount (lowest fees)
  return validRoutes.sort((a, b) => b.destAmount - a.destAmount);
};
