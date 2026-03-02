// A simple LoadingOverlay component
function LoadingOverlay ({ loading, children }: { loading: boolean; children: React.ReactNode }){
    return (
  <div className="relative">
    {loading && (
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] cursor-wait">
        <div className="flex flex-col items-center">
          {/* Your Bank's Spinner */}
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest">Securing Connection...</p>
        </div>
      </div>
    )}
    <div className={loading ? "pointer-events-none" : ""}>
      {children}
    </div>
  </div>
)};
export default LoadingOverlay