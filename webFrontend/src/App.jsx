import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import HomePage from "./pages/HomePage";
import LessonPage from "./pages/LessonPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage"
import AdminDashboard from "./pages/AdminDashboard"; 
import EditLessonPage from "./pages/EditLessonPage"; 
import AllLessonsPage from './pages/AllLessonsPage';
import AboutSchoolPage from './pages/AboutSchoolPage';
import AITeacherPage from './pages/AITeacherPage';
import BeginnerCoursePage from './pages/BeginnerCoursePage';


function App() {
  return (
    <Routes>
        {/* --- ПУБЛИЧНЫЕ МАРШРУТЫ --- */}
      <Route path="/login" element={<LoginPage />} />
      {/* 3. ВСЕ ОСТАЛЬНЫЕ ПУБЛИЧНЫЕ МАРШРУТЫ (внутри Layout) */}
      <Route 
        path="/" 
        element={<Layout><HomePage /></Layout>} 
      />
      <Route 
        path="/lessons" 
        element={<Layout><AllLessonsPage /></Layout>} 
      />
      <Route 
        path="/lesson/:slug" 
        element={<Layout><LessonPage /></Layout>} 
      />
      <Route 
        path="/about-school" 
        element={<Layout><AboutSchoolPage /></Layout>} 
      />
      <Route
      path="/courses/beginner"
      element={<Layout><BeginnerCoursePage /></Layout>}
/>
      
      <Route 
        path="/ai-teacher" 
        element={<Layout><AITeacherPage /></Layout>} 
      />


        {/* АДМИН-МАРШРУТЫ */}
        <Route 
        path="/admin" 
        element={
          <Layout>
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          </Layout>
        } 
      />
      <Route 
        path="/admin/new" 
        element={
          <Layout>
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          </Layout>
        } 
      />
      <Route 
        path="/admin/edit/:slug" 
        element={
          <Layout>
            <ProtectedRoute>
              <EditLessonPage />
            </ProtectedRoute>
          </Layout>
        } 
      />
    </Routes>
  );
}
export default App