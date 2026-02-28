
// Mock API to simulate Indian stock market prediction functionality

const indianCompaniesData = {
  "RELIANCE.NS": {
    name: "Reliance Industries Ltd",
    industry: "Oil & Gas",
    market_cap: "₹17,89,456 Cr",
    description: "Reliance Industries Limited is an Indian multinational conglomerate, headquartered in Mumbai. It has diverse businesses including energy, petrochemicals, natural gas, retail, telecommunications, and mass media.",
    base_price: 2450
  },
  "TCS.NS": {
    name: "Tata Consultancy Services",
    industry: "Information Technology",
    market_cap: "₹12,45,789 Cr",
    description: "Tata Consultancy Services is an Indian multinational information technology services and consulting company. It is one of the largest IT services companies in the world.",
    base_price: 3420
  },
  "INFY.NS": {
    name: "Infosys Ltd",
    industry: "Information Technology",
    market_cap: "₹6,78,934 Cr",
    description: "Infosys Limited is an Indian multinational corporation that provides business consulting, information technology and outsourcing services.",
    base_price: 1650
  },
  "HDFCBANK.NS": {
    name: "HDFC Bank Ltd",
    industry: "Banking",
    market_cap: "₹8,92,456 Cr",
    description: "HDFC Bank Limited is an Indian banking and financial services company headquartered in Mumbai. It is India's largest private sector bank by assets and market capitalization.",
    base_price: 1580
  },
  "ICICIBANK.NS": {
    name: "ICICI Bank Ltd",
    industry: "Banking",
    market_cap: "₹6,45,123 Cr",
    description: "ICICI Bank Limited is an Indian multinational bank and financial services company headquartered in Mumbai with its registered office in Vadodara.",
    base_price: 920
  },
  "SBIN.NS": {
    name: "State Bank of India",
    industry: "Banking",
    market_cap: "₹4,67,890 Cr",
    description: "State Bank of India is an Indian multinational public sector bank and financial services statutory body. It is the largest bank in India with a 23% market share in assets.",
    base_price: 520
  }
};

const generateMockIndianStockData = (symbol: string, startDate?: Date, endDate?: Date) => {
  const company = indianCompaniesData[symbol as keyof typeof indianCompaniesData] || {
    name: symbol.replace('.NS', ''),
    industry: "Diversified",
    market_cap: "₹1,00,000 Cr",
    description: "A leading Indian company with strong fundamentals and growth prospects.",
    base_price: Math.random() * 2000 + 500
  };

  const volatility = 0.025; // 2.5% daily volatility
  const days = startDate && endDate ? 
    Math.max(1, Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))) : 
    30;
  
  // Generate historical data
  const historical_prices = [];
  let currentPrice = company.base_price;
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    if (startDate) {
      date.setTime(startDate.getTime() + (days - 1 - i) * 24 * 60 * 60 * 1000);
    } else {
      date.setDate(date.getDate() - i);
    }
    
    // Generate realistic OHLC data
    const change = (Math.random() - 0.5) * 2 * volatility * currentPrice;
    const open = currentPrice;
    const close = Math.max(open + change, 1);
    const high = Math.max(open, close) * (1 + Math.random() * 0.03);
    const low = Math.min(open, close) * (1 - Math.random() * 0.03);
    const volume = Math.floor(Math.random() * 5000000 + 500000);
    
    historical_prices.push({
      date: date.toISOString().split('T')[0],
      price: close,
      open: open,
      close: close,
      high: high,
      low: low,
      volume: volume
    });
    
    currentPrice = close;
  }
  
  // Generate 7 days of predictions with slight upward trend
  const predictions = [];
  let predictedPrice = currentPrice;
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    // Add trend and some randomness to predictions
    const trend = 0.002 * predictedPrice; // Small upward trend
    const randomChange = (Math.random() - 0.5) * 0.02 * predictedPrice;
    predictedPrice += trend + randomChange;
    
    predictions.push({
      date: date.toISOString().split('T')[0],
      predicted_price: Math.max(predictedPrice, 1)
    });
  }
  
  return {
    symbol: symbol,
    company_name: company.name,
    historical_prices,
    predictions,
    accuracy_metrics: {
      mse: Math.random() * 0.015 + 0.005, // Random MSE between 0.005-0.02
      r2_score: Math.random() * 0.15 + 0.85, // Random R² between 0.85-1.0
      mean_error: Math.random() * 2.5 + 1.2 // Random error between 1.2-3.7%
    },
    company_info: {
      industry: company.industry,
      market_cap: company.market_cap,
      description: company.description,
      current_price: currentPrice
    }
  };
};

// Mock the fetch function for the Indian stock prediction API
export const mockFetchIndianStockPrediction = async (symbol: string, startDate?: Date, endDate?: Date) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1500));
  
  // Simulate occasional API errors
  if (Math.random() < 0.05) {
    throw new Error(`Stock symbol ${symbol} not found on NSE/BSE`);
  }
  
  return generateMockIndianStockData(symbol, startDate, endDate);
};
