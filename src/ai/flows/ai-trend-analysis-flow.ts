// AI trend analysis flow stub
interface AnalysisInput {
  spinHistory: number[];
}

interface AnalysisResult {
  summary: string;
}

export async function aiTrendAnalysis(input: AnalysisInput): Promise<AnalysisResult> {
  const { spinHistory } = input;
  
  if (spinHistory.length < 5) {
    return {
      summary: "Insufficient data for AI analysis. Please record at least 5 spins."
    };
  }
  
  // Basic pattern analysis
  const recentSpins = spinHistory.slice(-10);
  const avgValue = recentSpins.reduce((a, b) => a + b, 0) / recentSpins.length;
  
  let insight = `Analysis of last ${recentSpins.length} spins:\n`;
  insight += `Average value: ${avgValue.toFixed(1)}\n`;
  
  // Check for streaks
  const colors = recentSpins.map(n => {
    if (n === 0 || n === 37) return 'G';
    const reds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    return reds.includes(n) ? 'R' : 'B';
  });
  
  const colorStr = colors.join('');
  if (colorStr.includes('RRR')) {
    insight += "Detected red streak pattern.\n";
  } else if (colorStr.includes('BBB')) {
    insight += "Detected black streak pattern.\n";
  }
  
  return {
    summary: insight
  };
}
