import { BrowserRouter, Routes, Route } from "react-router-dom";
import StartPage from "../pages/StartPage";
import ReviewPage from "../pages/ReviewPage";

const AppRoutes = () => {
   return (
      <BrowserRouter>
         <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/review" element={<ReviewPage />} />
         </Routes>
      </BrowserRouter>
   );
};

export default AppRoutes;
