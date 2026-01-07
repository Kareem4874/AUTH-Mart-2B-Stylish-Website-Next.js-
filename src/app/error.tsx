'use client';

import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-slate-900 flex items-center justify-center p-6">
            <div className="max-w-md w-full">
                {/* Error Card */}
                <div className="relative group">
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-all duration-500"></div>

                    {/* Card Content */}
                    <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl">
                        {/* Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="p-4 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl">
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-white text-center mb-4">
                            Oops! Something went wrong
                        </h2>

                        {/* Description */}
                        <p className="text-slate-300 text-center mb-6">
                            We encountered an unexpected error. Do not worry, you can try again.
                        </p>

                        {/* Error Message (في التطوير فقط) */}
                        {process.env.NODE_ENV === 'development' && (
                            <div className="mb-6 p-4 bg-slate-800/60 border border-slate-600/50 rounded-xl">
                                <p className="text-xs text-red-400 font-mono break-all">
                                    {error.message}
                                </p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={reset}
                                className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-red-500/25 hover:shadow-red-500/40"
                            >
                                Try Again
                            </button>

                            <Link
                                href="/"
                                className="block w-full h-12 border-2 border-slate-600 text-slate-200 font-semibold rounded-2xl hover:border-red-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 flex items-center justify-center"
                            >
                                Go Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
