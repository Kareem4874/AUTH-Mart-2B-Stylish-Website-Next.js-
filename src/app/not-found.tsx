import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center">
                {/* 404 Number */}
                <div className="mb-8">
                    <h1 className="text-9xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        404
                    </h1>
                </div>

                {/* Message */}
                <h2 className="text-3xl font-bold text-white mb-4">
                    Page Not Found
                </h2>
                <p className="text-slate-300 mb-8">
                    The page you are looking for does not exist or has been moved.
                </p>

                {/* Action Button */}
                <Link
                    href="/"
                    className="inline-flex items-center justify-center px-8 h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
