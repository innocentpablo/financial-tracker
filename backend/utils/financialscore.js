export const calculateFinancialScore = (income, expense, savings, debts) => {
  let score = 100;
  if (expense > income * 0.7) score -= 20;
  if (savings < income * 0.1) score -= 15;
  if (debts > income * 0.5) score -= 25;
  return Math.max(0, score);
};