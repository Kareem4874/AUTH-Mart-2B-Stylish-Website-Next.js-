export default function Loading() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
            <div className="text-center">
                {/* Spinner */}
                <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
                </div>

                {/* Loading Text */}
                <h2 className="text-2xl font-bold text-white mb-2">Loading...</h2>
                <p className="text-slate-400">Please wait a moment</p>
            </div>
        </div>
    );
}
