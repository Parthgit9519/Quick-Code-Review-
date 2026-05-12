import { useState } from "react";
import axios from "axios";
import removeMd from "remove-markdown"; // ✅ Import added

const App = () => {
   const [code, setCode] = useState("");
   const [review, setReview] = useState("");
   const [loading, setLoading] = useState(false);
   const [darkMode, setDarkMode] = useState(false);
   const [copied, setCopied] = useState(false); // ✅ Added state for copy status

   const handleReview = async () => {
      if (!code.trim()) return;
      setLoading(true);

      try {
         const response = await axios.post("http://localhost:4000/ai/get-review", { code });
         console.log("✅ Backend Response:", response.data);

         setReview(
            removeMd(
               response.data.response ||
               response.data.message ||
               JSON.stringify(response.data, null, 2)
            )
         );
      } catch (err) {
         console.error("❌ Error fetching review:", err);
         setReview("❌ Failed to get review. Please try again.");
      } finally {
         setLoading(false);
      }
   };

   const handleCopy = () => {
      if (!review) return;
      navigator.clipboard.writeText(review);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // ✅ Reset after 2s
   };

   const handleClear = () => {
      setCode("");
      setReview("");
   };

   return (
      <div
         className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
            }`}
      >
         {/* Header */}
         <div
            className={`border-b ${darkMode ? "border-gray-700" : "border-gray-200"
               }`}
         >
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
               <div>
                  <h1 className="text-2xl font-bold">Code Review Tool</h1>
                  <p
                     className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                  >
                     Quick feedback for your code
                  </p>
               </div>

               <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`px-4 py-2 rounded-lg border ${darkMode
                     ? "border-gray-600 hover:bg-gray-800"
                     : "border-gray-300 hover:bg-gray-100"
                     }`}
               >
                  {darkMode ? "☀️" : "🌙"}
               </button>
            </div>
         </div>

         <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="grid lg:grid-cols-2 gap-8">
               {/* Code Input */}
               <div
                  className={`rounded-lg border ${darkMode
                     ? "border-gray-700 bg-gray-800"
                     : "border-gray-200 bg-white shadow-md hover:shadow-lg transition-shadow"
                     } overflow-hidden`}
               >
                  <div
                     className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? "border-gray-700" : "border-gray-200"
                        }`}
                  >
                     <h2 className="font-semibold">Your Code</h2>
                     <button
                        onClick={handleClear} // ✅ Fixed
                        className={`text-sm px-3 py-1 rounded ${darkMode
                           ? "text-gray-400 hover:text-red-400"
                           : "text-gray-600 hover:text-red-600"
                           }`}
                     >
                        Clear
                     </button>
                  </div>

                  <div className="p-4">
                     <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder={`// Paste your code here...
function hello(name) {
  return 'Hello ' + name + '!';
}`}
                        className={`w-full h-80 p-3 font-mono text-sm rounded border resize-none ${darkMode
                           ? "bg-gray-900 border-gray-600 text-gray-100 placeholder-gray-500"
                           : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                           } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                     />

                     <div className="mt-4 flex items-center justify-between">
                        <span
                           className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
                              }`}
                        >
                           {code.length} characters
                        </span>

                        <button
                           onClick={handleReview}
                           disabled={!code.trim() || loading}
                           className={`px-6 py-2 rounded font-medium ${!code.trim() || loading
                              ? "bg-gray-400 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                              }`}
                        >
                           {loading ? "Checking..." : "Review Code"}
                        </button>
                     </div>
                  </div>
               </div>

               {/* Review Output */}
               <div
                  className={`rounded-lg border ${darkMode
                     ? "border-gray-700 bg-gray-800"
                     : "border-gray-200 bg-white shadow-md hover:shadow-lg transition-shadow"
                     } overflow-hidden`}
               >
                  <div
                     className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? "border-gray-700" : "border-gray-200"
                        }`}
                  >
                     <h2 className="font-semibold">Review</h2>
                     {review && (
                        <button
                           onClick={handleCopy} // ✅ Fixed
                           className={`text-sm px-3 py-1 rounded ${darkMode
                              ? "text-gray-400 hover:text-blue-400"
                              : "text-gray-600 hover:text-blue-600"
                              }`}
                        >
                           {copied ? "Copied!" : "Copy"} {/* ✅ Feedback */}
                        </button>
                     )}
                  </div>

                  <div className="p-4 h-96 overflow-auto">
                     {loading ? (
                        <div className="flex items-center justify-center h-full">
                           <div className="text-center">
                              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                              <p
                                 className={darkMode ? "text-gray-400" : "text-gray-600"}
                              >
                                 Reading your code...
                              </p>
                           </div>
                        </div>
                     ) : review ? (
                        <div className="space-y-3">
                           <pre
                              className={`whitespace-pre-wrap text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-700"
                                 }`}
                           >
                              {review}
                           </pre>
                        </div>
                     ) : (
                        <div className="flex items-center justify-center h-full text-center">
                           <div>
                              <div className="text-6xl mb-4">🤔</div>
                              <p
                                 className={`text-lg font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"
                                    }`}
                              >
                                 No review yet
                              </p>
                              <p
                                 className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-500"
                                    }`}
                              >
                                 Add some code and hit the review button
                              </p>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center">
               <p
                  className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-400"
                     }`}
               >
                  Made with ❤️ for developers who want quick feedback
               </p>
            </div>
         </div>
      </div>
   );
};

export default App;
