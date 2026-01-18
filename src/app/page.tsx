"use client";

import { useState } from "react";

export default function Home() {
  const [sessionUrl, setSessionUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayNow = async () => {
    setLoading(true);
    setError(null);
    setSessionUrl(null);

    try {
      console.log("Sending init-payment request...");
      const res = await fetch("/api/init-payment");
      const data = await res.json();
      console.log("Received response:", data);

      if (!res.ok) {
        throw new Error(data.error || "Failed to initialize payment");
      }

      if (data.sessionUrl) {
        setSessionUrl(data.sessionUrl);
      } else {
        throw new Error("No session URL received");
      }
    } catch (err: any) {
      console.error("Payment initialization error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 items-center w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800">Kashier Payment Test</h1>
        
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center gap-4 w-full">
          {!sessionUrl ? (
             <div className="text-center py-10">
               <p className="text-gray-600 mb-6">Click the button below to start a test payment session.</p>
               <button
                 onClick={handlePayNow}
                 disabled={loading}
                 className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 {loading ? "Initializing..." : "Pay Now"}
               </button>
               {error && (
                 <div className="mt-4 p-4 text-red-600 bg-red-50 rounded-md">
                   Error: {error}
                 </div>
               )}
             </div>
          ) : (
            <div className="w-full h-full flex flex-col gap-4">
               <div className="flex justify-between items-center">
                 <h2 className="text-xl font-semibold">Payment Session</h2>
                 <button 
                   onClick={() => setSessionUrl(null)}
                   className="text-sm text-gray-500 hover:text-gray-700 underline"
                 >
                   Cancel / Reset
                 </button>
               </div>
               <div className="w-full aspect-[4/3] md:aspect-auto md:h-[600px] border border-gray-200 rounded-lg overflow-hidden bg-gray-100 relative">
                  <iframe 
                    src={sessionUrl} 
                    className="w-full h-full absolute inset-0"
                    title="Kashier Payment"
                    allow="payment"
                  />
               </div>
               <div className="text-xs text-center text-gray-400">
                 Note: If the iframe is blocked or behaves unexpectedly, check console logs.
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
