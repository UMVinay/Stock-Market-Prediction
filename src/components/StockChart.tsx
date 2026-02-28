
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface StockChartProps {
  data: {
    symbol: string;
    historical_prices: Array<{ 
      date: string; 
      price: number; 
      volume: number; 
      high: number; 
      low: number; 
      open: number; 
      close: number 
    }>;
    predictions: Array<{ date: string; predicted_price: number }>;
    accuracy_metrics: {
      mse: number;
      r2_score: number;
      mean_error: number;
    };
  };
}

export const StockChart = ({ data }: StockChartProps) => {
  // Combine historical and predicted data for the chart
  const chartData = [
    ...data.historical_prices.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-IN'),
      actualPrice: item.close,
      predictedPrice: null,
      high: item.high,
      low: item.low,
      volume: item.volume,
      type: 'historical'
    })),
    ...data.predictions.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-IN'),
      actualPrice: null,
      predictedPrice: item.predicted_price,
      high: null,
      low: null,
      volume: null,
      type: 'prediction'
    }))
  ];

  const formatPrice = (value: number) => `₹${value.toFixed(2)}`;
  const formatVolume = (value: number) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toString();
  };

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-600" />
          <XAxis 
            dataKey="date" 
            stroke="#64748b"
            fontSize={12}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            stroke="#64748b"
            fontSize={12}
            tickFormatter={formatPrice}
            domain={['dataMin - 50', 'dataMax + 50']}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              color: '#1e293b',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value: number, name: string) => {
              if (name === 'actualPrice' || name === 'predictedPrice') {
                return [formatPrice(value), name === 'actualPrice' ? 'Actual Price' : 'Predicted Price'];
              }
              if (name === 'volume') {
                return [formatVolume(value), 'Volume'];
              }
              return [formatPrice(value), name];
            }}
            labelStyle={{ color: '#475569', fontWeight: 'bold' }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
          />
          <Line 
            type="monotone" 
            dataKey="actualPrice" 
            stroke="#059669" 
            strokeWidth={3}
            name="Historical Prices (₹)"
            connectNulls={false}
            dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#059669' }}
          />
          <Line 
            type="monotone" 
            dataKey="predictedPrice" 
            stroke="#dc2626" 
            strokeWidth={3}
            strokeDasharray="8 4"
            name="Predicted Prices (₹)"
            connectNulls={false}
            dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#dc2626' }}
          />
          <Line 
            type="monotone" 
            dataKey="high" 
            stroke="#3b82f6" 
            strokeWidth={1}
            name="High (₹)"
            connectNulls={false}
            dot={false}
            strokeDasharray="2 2"
          />
          <Line 
            type="monotone" 
            dataKey="low" 
            stroke="#8b5cf6" 
            strokeWidth={1}
            name="Low (₹)"
            connectNulls={false}
            dot={false}
            strokeDasharray="2 2"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
