import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import { useSentimentStream } from './hooks/useSentimentStream';

function App() {
  const { data, metrics, isLoading, error } = useSentimentStream();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 mx-4 mt-4 rounded-lg">
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
      <Dashboard data={data} metrics={metrics} />
    </div>
  );
}

export default App;
