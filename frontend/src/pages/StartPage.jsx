import { useEffect, useState } from "react";
import axios from "axios";
import ReviewPage from "./ReviewPage.jsx";

const StartPage = () => {
   const [backendReady, setBackendReady] = useState(false);
   const [loadingMessage, setLoadingMessage] = useState("Starting backend...");

   useEffect(() => {
      const checkBackend = async () => {
         try {
            const response = await axios.get("http://localhost:4000/api/connect");
            if (response.data.status === "ready") {
               setBackendReady(true);
            }
         } catch (err) {
            console.log("Backend not ready yet, retrying...");
            setLoadingMessage("Waiting for backend...");
            setTimeout(checkBackend, 2000);
         }
      };

      checkBackend();
   }, []);

   if (!backendReady) {
      return (
         <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
               <div className="text-2xl mb-2 animate-pulse">⏳ {loadingMessage}</div>
               <p className="text-gray-500">Please wait while backend starts...</p>
            </div>
         </div>
      );
   }

   // Backend ready → render main code review page
   return <ReviewPage />;
};

export default StartPage;
