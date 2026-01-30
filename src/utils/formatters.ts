// Number formatting utilities

/**
 * Format number with thousands separator
 */
export const formatNumber = (value: number): string => {
  return value.toLocaleString('ko-KR');
};

/**
 * Format currency value with unit
 */
export const formatCurrency = (value: number, unit: string = '백만원'): string => {
  return `${formatNumber(value)}${unit}`;
};

/**
 * Format percentage value
 */
export const formatPercent = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format YOY comparison
 */
export const formatYOY = (value: number): string => {
  if (value >= 100) {
    return `+${value - 100}%`;
  }
  return `${value - 100}%`;
};

/**
 * Get trend indicator class based on value
 */
export const getTrendClass = (value: number, threshold: number = 100): string => {
  if (value >= threshold) {
    return 'text-green-600';
  }
  return 'text-red-600';
};

/**
 * Get trend arrow based on value
 */
export const getTrendArrow = (value: number, threshold: number = 100): string => {
  if (value >= threshold) {
    return '▲';
  }
  return '▼';
};

/**
 * Format date string to Korean format
 */
export const formatDateKorean = (dateString: string): string => {
  const date = new Date(dateString);
  return `${date.getFullYear()}년 ${String(date.getMonth() + 1).padStart(2, '0')}월 ${String(date.getDate()).padStart(2, '0')}일`;
};

/**
 * Format profit rate with sign
 */
export const formatProfitRate = (value: number): string => {
  if (value >= 0) {
    return `+${value.toFixed(1)}%`;
  }
  return `${value.toFixed(1)}%`;
};

/**
 * Parse string to split title and content (for insight cards)
 */
export const parseInsightItem = (item: string): { title: string; content: string } => {
  const colonIndex = item.indexOf(':');
  if (colonIndex === -1) {
    return { title: item, content: '' };
  }
  return {
    title: item.substring(0, colonIndex),
    content: item.substring(colonIndex + 1).trim()
  };
};
