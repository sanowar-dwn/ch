import React from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { HomePage } from "../pages/HomePage";
import { AboutPage } from "../pages/AboutPage";
import { AcademicsPage } from "../pages/AcademicsPage";
import { AcademicProgramDetailPage } from "../pages/AcademicProgramDetailPage";
import { CreativeITPage } from "../pages/CreativeITPage";
import { CreativeITCourseDetailPage } from "../pages/CreativeITCourseDetailPage";
import { FacultyPage } from "../pages/FacultyPage";
import { CampusLifePage } from "../pages/CampusLifePage";
import { AchievementsPage } from "../pages/AchievementsPage";
import { AdmissionsPage } from "../pages/AdmissionsPage";
import { ContactPage } from "../pages/ContactPage";
import { NotFoundPage } from "../pages/NotFoundPage";

const LegacyITCourseRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/it-training/${slug}` : "/it-training"} replace />;
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/academics" element={<AcademicsPage />} />
      <Route path="/academics/:slug" element={<AcademicProgramDetailPage />} />
      <Route path="/it-training" element={<CreativeITPage />} />
      <Route path="/it-training/:slug" element={<CreativeITCourseDetailPage />} />
      <Route path="/creative-it" element={<Navigate to="/it-training" replace />} />
      <Route path="/creative-it/:slug" element={<LegacyITCourseRedirect />} />
      <Route path="/faculty" element={<FacultyPage />} />
      <Route path="/campus-life" element={<CampusLifePage />} />
      <Route path="/achievements" element={<AchievementsPage />} />
      <Route path="/admissions" element={<AdmissionsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
