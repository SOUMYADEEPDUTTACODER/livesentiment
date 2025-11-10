import { TrendingUp, MessageSquare, BarChart3 } from 'lucide-react';
import MetricCard from './MetricCard';
import SentimentChart from './SentimentChart';
import { SentimentData, SentimentMetrics } from '../types/sentiment';

interface DashboardProps {
  data: SentimentData[];
  metrics: SentimentMetrics;
}

export default function Dashboard({ data, metrics }: DashboardProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return { bg: 'bg-green-500/20', text: 'text-green-400', display: 'Positive' };
      case 'negative':
        return { bg: 'bg-red-500/20', text: 'text-red-400', display: 'Negative' };
      default:
        return { bg: 'bg-slate-500/20', text: 'text-slate-400', display: 'Neutral' };
    }
  };

  const sentimentInfo = getSentimentColor(metrics.current);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard
          title="Current Sentiment"
          value={sentimentInfo.display}
          icon={TrendingUp}
          color="bg-gradient-to-br from-primary to-accent"
          subtitle={`Score: ${metrics.averageScore.toFixed(3)}`}
        />
        <MetricCard
          title="Average Score"
          value={metrics.averageScore.toFixed(3)}
          icon={BarChart3}
          color="bg-gradient-to-br from-accent to-primary"
          subtitle="Overall sentiment trend"
        />
        <MetricCard
          title="Total Messages"
          value={metrics.totalMessages}
          icon={MessageSquare}
          color="bg-gradient-to-br from-primary to-purple-500"
          subtitle="Analyzed in real-time"
        />
      </div>

      <SentimentChart data={data} />

      {data.length === 0 && (
        <div className="mt-8 bg-slate-800/30 border border-slate-700 rounded-xl p-8 text-center">
          <p className="text-slate-400">Waiting for sentiment data from backend...</p>
          <p className="text-sm text-slate-500 mt-2">Make sure the FastAPI server is running on port 8000</p>
        </div>
      )}
    </div>
  );
}
