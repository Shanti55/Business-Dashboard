export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

export const formatPercent = (value) => `${value >= 0 ? '+' : ''}${value}%`;
