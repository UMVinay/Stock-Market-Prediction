
// Mock API to simulate backend stock prediction functionality
// In a real implementation, this would connect to your Flask/Django backend

const generateMockData = (symbol: string) => {
  const basePrice = Math.random() * 200 + 50; // Random base price between $50-$250
  const volatility = 0.02; // 2% daily volatility
  
  // Generate 30 days of historical data
  const historical_prices = [];
  let currentPrice = basePrice;
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Add some realistic price movement
    const change = (Math.random() - 0.5) * 2 * volatility * currentPrice;
    currentPrice += change;
    
    historical_prices.push({
      date: date.toISOString().split('T')[0],
      price: Math.max(currentPrice, 1) // Ensure price doesn't go negative
    });
  }
  
  // Generate 7 days of predictions with slight upward trend
  const predictions = [];
  let predictedPrice = currentPrice;
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    // Add trend and some randomness to predictions
    const trend = 0.001 * predictedPrice; // Small upward trend
    const randomChange = (Math.random() - 0.5) * 0.015 * predictedPrice;
    predictedPrice += trend + randomChange;
    
    predictions.push({
      date: date.toISOString().split('T')[0],
      predicted_price: Math.max(predictedPrice, 1)
    });
  }
  
  return {
    symbol: symbol.toUpperCase(),
    historical_prices,
    predictions,
    accuracy_metrics: {
      mse: Math.random() * 0.01 + 0.001, // Random MSE between 0.001-0.011
      r2_score: Math.random() * 0.2 + 0.8, // Random R² between 0.8-1.0
      mean_error: Math.random() * 3 + 1 // Random error between 1-4%
    }
  };
};

// Mock the fetch function for the prediction API
export const mockFetchStockPrediction = async (symbol: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
  
  // Simulate occasional API errors
  if (Math.random() < 0.1) {
    throw new Error(`Stock symbol ${symbol} not found`);
  }
  
  return generateMockData(symbol);
};
