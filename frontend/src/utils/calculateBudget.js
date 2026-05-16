export const calculateBudgetProgress = (budgetAmount, spentAmount) => {
  if (budgetAmount === 0) return 0
  return Math.min(100, (spentAmount / budgetAmount) * 100)
}