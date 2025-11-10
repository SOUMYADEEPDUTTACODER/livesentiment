export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-primary border-r-accent rounded-full animate-spin"></div>
        </div>
        <h2 className="text-white text-xl font-semibold mb-2">Connecting to Backend</h2>
        <p className="text-slate-400">Establishing real-time connection...</p>
      </div>
    </div>
  );
}
