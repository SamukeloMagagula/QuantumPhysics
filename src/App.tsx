import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import ModulePage from './pages/ModulePage';
import CertificatesPage from './pages/CertificatesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses/:courseId" element={<CoursePage />} />
          <Route path="/courses/:courseId/modules/:moduleId" element={<ModulePage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
