// "use client"


// import React, { useState, useCallback } from 'react';
// import { runCommitFormatterAgent } from '../app/service/aiService'; 

// const App = () => {
//   const initialMessage = "Fixed a strange bug where the navigation bar overlapped content on mobile, and cleaned up some unused styles.";
//   const [rawMessage, setRawMessage] = useState(initialMessage);
//   const [formattedCommit, setFormattedCommit] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [debugLog, setDebugLog] = useState([]);

//   const addLog = useCallback((message) => {
//     setDebugLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
//   }, []);

//   const handleFormatCommit = useCallback(async () => {
//     if (!rawMessage.trim()) {
//       setError('Please enter a raw commit message.');
//       return;
//     }
    
//     setLoading(true);
//     setFormattedCommit('');
//     setError(null);
//     setDebugLog([]);

//     try {
//       const finalCommit = await runCommitFormatterAgent(rawMessage, addLog);
//       if (finalCommit && finalCommit.includes('(') && finalCommit.includes('):')) {
//         setFormattedCommit(finalCommit);
//       } else {
//         setError(`Agent responded with an error or explanation: ${finalCommit}`);
//       }
//     } catch (e) {
//       console.error(e);
//       setError(e.message || "An unknown error occurred during the formatting process.");
//     } finally {
//       setLoading(false);
//     }
//   }, [rawMessage, addLog]);

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
//       <script src="https://cdn.tailwindcss.com"></script>
//       <style>{`
//         .log-box::-webkit-scrollbar { width: 6px; }
//         .log-box::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
//       `}</style>
      
//       <div className="max-w-3xl mx-auto space-y-8">
//         <header className="text-center">
//           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//             LangChain Commit Agent 
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Modular agent uses sequential tool calls to structure and format developer messages.
//           </p>
//         </header>

//         <div className="bg-white p-6 rounded-xl shadow-2xl space-y-6 border border-gray-200">
//           <div className="space-y-2">
//             <label htmlFor="raw-message" className="block text-sm font-medium text-gray-700">
//               Raw Commit Message
//             </label>
//             <textarea
//               id="raw-message"
//               rows="4"
//               className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//               value={rawMessage}
//               onChange={(e) => setRawMessage(e.target.value)}
//               placeholder="E.g., I fixed the auth bug, and the user management page looks much better now."
//               disabled={loading}
//             ></textarea>
//           </div>

//           <button
//             onClick={handleFormatCommit}
//             disabled={loading || !rawMessage.trim()}
//             className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition duration-300 transform ${
//               loading
//                 ? 'bg-blue-400 cursor-not-allowed'
//                 : 'bg-blue-600 hover:bg-blue-700 hover:scale-[1.01] active:scale-100 shadow-md'
//             } flex items-center justify-center`}
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Agent Orchestrating Tools...
//               </span>
//             ) : (
//               'Run Two-Step Formatting Agent'
//             )}
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative shadow-md">
//             <strong className="font-bold">Error:</strong>
//             <span className="block sm:inline ml-2">{error}</span>
//           </div>
//         )}

//         {formattedCommit && (
//           <div className="bg-white p-6 rounded-xl shadow-2xl border-t-4 border-t-green-500">
//             <h2 className="text-xl font-bold mb-3 text-gray-800 flex items-center">
//               <span className="text-green-500 mr-2">✓</span> Final Formatted Commit
//             </h2>
//             <code className="block bg-gray-800 text-green-300 p-4 rounded-lg overflow-x-auto text-sm">
//               {formattedCommit}
//             </code>
//           </div>
//         )}

//         <div className="pt-4">
//           <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b pb-1">Agent Log (Sequential Steps)</h3>
//           <div className="log-box bg-white p-4 rounded-xl shadow-inner max-h-60 overflow-y-scroll text-xs font-mono text-gray-600">
//             {debugLog.length === 0 ? (
//               <p className="text-gray-400">Run the formatter to see the step-by-step tool orchestration.</p>
//             ) : (
//               debugLog.map((log, index) => (
//                 <div key={index} className="py-1 border-b border-gray-100 last:border-b-0">
//                   {log}
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;






"use client";

import React, { useState, useCallback } from "react";
import { runCommitFormatterAgent } from "../app/service/aiService";

const App = () => {
  const initialMessage =
    "Fixed a strange bug where the navigation bar overlapped content on mobile, and cleaned up some unused styles.";
  const [rawMessage, setRawMessage] = useState(initialMessage);
  const [formattedCommit, setFormattedCommit] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [debugLog, setDebugLog] = useState([]);

  const addLog = useCallback((message) => {
    setDebugLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] ${message}`,
    ]);
  }, []);

  const handleFormatCommit = useCallback(async () => {
    if (!rawMessage.trim()) {
      setError("Please enter a raw commit message.");
      return;
    }

    setLoading(true);
    setFormattedCommit("");
    setError(null);
    setDebugLog([]);

    try {
      const finalCommit = await runCommitFormatterAgent(rawMessage, addLog);
      if (finalCommit && finalCommit.includes("(") && finalCommit.includes("):")) {
        setFormattedCommit(finalCommit);
      } else {
        setError(`Gemini responded with an explanation or incomplete result: ${finalCommit}`);
      }
    } catch (e) {
      console.error(e);
      setError(e.message || "An unknown error occurred during formatting.");
    } finally {
      setLoading(false);
    }
  }, [rawMessage, addLog]);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50 p-4 sm:p-8 font-sans">
      <style>{`
        .log-box::-webkit-scrollbar { width: 6px; }
        .log-box::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
        .animate-spin-slow { animation: spin 1.5s linear infinite; }
      `}</style>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Gemini Commit Formatter 🚀
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            AI agent powered by Google Gemini — auto-converts raw developer messages into
            structured Conventional Commits.
          </p>
        </header>

        {/* Input Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl space-y-6 border border-gray-200">
          <div className="space-y-2">
            <label
              htmlFor="raw-message"
              className="block text-sm font-semibold text-gray-700"
            >
              Raw Commit Message
            </label>
            <textarea
              id="raw-message"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm sm:text-base"
              value={rawMessage}
              onChange={(e) => setRawMessage(e.target.value)}
              placeholder="E.g., Implemented new login API and fixed session timeout issue."
              disabled={loading}
            ></textarea>
          </div>

          <button
            onClick={handleFormatCommit}
            disabled={loading || !rawMessage.trim()}
            className={`w-full py-3 px-4 rounded-xl text-white font-semibold transition duration-300 transform ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-100 shadow-lg"
            } flex items-center justify-center gap-2`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin-slow h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-30"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-80"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"
                  ></path>
                </svg>
                <span>Gemini is analyzing...</span>
              </>
            ) : (
              "Generate Conventional Commit"
            )}
          </button>
        </div>

        {/* Error Box */}
        {error && (
          <div className="bg-red-50 border border-red-400 text-red-700 px-5 py-3 rounded-xl relative shadow-sm">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Commit Output */}
        {formattedCommit && (
          <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-t-green-500">
            <h2 className="text-xl font-bold mb-3 text-gray-800 flex items-center">
              <span className="text-green-500 mr-2">✓</span> Final Formatted Commit
            </h2>
            <code className="block bg-gray-900 text-green-300 p-4 rounded-lg overflow-x-auto text-sm sm:text-base shadow-inner">
              {formattedCommit}
            </code>
          </div>
        )}

        {/* Debug Logs */}
        <div className="pt-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
            🧠 Agent Logs
          </h3>
          <div className="log-box bg-gray-900 text-gray-200 p-4 rounded-xl shadow-inner max-h-64 overflow-y-auto text-xs sm:text-sm font-mono">
            {debugLog.length === 0 ? (
              <p className="text-gray-500">
                Run the formatter to see step-by-step Gemini reasoning logs.
              </p>
            ) : (
              debugLog.map((log, index) => (
                <div
                  key={index}
                  className="py-1 border-b border-gray-700 last:border-b-0"
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
