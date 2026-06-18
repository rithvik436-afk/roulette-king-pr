// Roulette prediction engine
export interface Prediction {
  top3: number[];
  backup6: number[];
  recommendedDozen: number;
  recommendedColumn: number;
}

export interface Stats {
  hotNumbers: Array<{ number: number; count: number }>;
  coldNumbers: Array<{ number: number; count: number }>;
  lastSeen: Map<number, number>;
  totalSpins: number;
  hot: number[];
  dozenFreq: number[];
  columnFreq: number[];
}

export function getPrediction(history: number[]): Prediction | null {
  if (history.length < 3) {
    return null;
  }
  
  // Basic frequency-based prediction
  const frequency = new Map<number, number>();
  history.forEach(num => {
    frequency.set(num, (frequency.get(num) || 0) + 1);
  });
  
  const sorted = Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([num]) => num);
    
  const top3 = sorted.slice(0, 3);
  const backup6 = sorted.slice(3, 9);
  
  // Calculate recommended dozen (1-12, 13-24, 25-36)
  const dozenCounts = [0, 0, 0];
  history.slice(-10).forEach(num => {
    if (num >= 1 && num <= 12) dozenCounts[0]++;
    else if (num >= 13 && num <= 24) dozenCounts[1]++;
    else if (num >= 25 && num <= 36) dozenCounts[2]++;
  });
  const recommendedDozen = dozenCounts.indexOf(Math.max(...dozenCounts)) + 1;
  
  // Calculate recommended column
  const colCounts = [0, 0, 0];
  history.slice(-10).forEach(num => {
    if (num > 0) colCounts[(num - 1) % 3]++;
  });
  const recommendedColumn = colCounts.indexOf(Math.max(...colCounts)) + 1;
    
  return {
    top3: top3.length >= 3 ? top3 : [7, 14, 21],
    backup6: backup6.length >= 6 ? backup6 : [1, 2, 3, 4, 5, 6],
    recommendedDozen,
    recommendedColumn
  };
}

export function getStats(history: number[]): Stats {
  const frequency = new Map<number, number>();
  const lastSeen = new Map<number, number>();
  
  history.forEach((num, index) => {
    frequency.set(num, (frequency.get(num) || 0) + 1);
    lastSeen.set(num, history.length - index);
  });
  
  const sorted = Array.from(frequency.entries()).sort((a, b) => b[1] - a[1]);
  
  // Calculate dozen frequencies (1-12, 13-24, 25-36)
  const dozenFreq = [0, 0, 0];
  history.forEach(num => {
    if (num >= 1 && num <= 12) dozenFreq[0]++;
    else if (num >= 13 && num <= 24) dozenFreq[1]++;
    else if (num >= 25 && num <= 36) dozenFreq[2]++;
  });
  
  // Calculate column frequencies
  const columnFreq = [0, 0, 0];
  history.forEach(num => {
    if (num > 0 && num <= 36) {
      columnFreq[(num - 1) % 3]++;
    }
  });
  
  return {
    hotNumbers: sorted.slice(0, 5).map(([number, count]) => ({ number, count })),
    coldNumbers: sorted.slice(-5).map(([number, count]) => ({ number, count })),
    lastSeen,
    totalSpins: history.length,
    hot: sorted.slice(0, 5).map(([number]) => number),
    dozenFreq,
    columnFreq
  };
}

export function getNumberColor(num: number): 'red' | 'black' | 'green' {
  if (num === 0 || num === 37) return 'green';
  const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  return redNumbers.includes(num) ? 'red' : 'black';
}
