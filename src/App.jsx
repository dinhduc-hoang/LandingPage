import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ActivitiesNewsPage from "./pages/ActivitiesNewsPage";
import MembersPage from "./pages/MembersPage";
import GalleryPage from "./pages/GalleryPage";
import "./index.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/gioi-thieu" element={<AboutPage />} />
      <Route path="/hoat-dong-tin-tuc" element={<ActivitiesNewsPage />} />
      <Route path="/thanh-vien" element={<MembersPage />} />
      <Route path="/thu-vien" element={<GalleryPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
