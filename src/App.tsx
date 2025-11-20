import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { OpportunityProvider } from './context/OpportunityContext';
import Layout from './components/Layout';

import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminPostPage from './pages/AdminPostPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import OpportunityDetailPage from './pages/OpportunityDetailPage';
import VolunteerDashboardPage from './pages/VolunteerDashboardPage';
import FeedbackPage from './pages/FeedbackPage';
import LoginPage from './pages/LoginPage';

// Placeholder Pages
const HomePage = () => (
  <div style={{
    backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '600px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
    padding: '1rem'
  }}>
    <div style={{ maxWidth: '800px' }}>
      <h1 className="text-2xl" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>
        Empower Youth, <br /> Transform Lives.
      </h1>
      <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>
        Join the Magic Bus volunteering movement. Connect with opportunities that match your skills and make a real impact.
      </p>
      <div className="flex-center" style={{ gap: '1rem' }}>
        <a href="/opportunities" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
          Start Volunteering
        </a>
        <a href="/login" className="btn" style={{ backgroundColor: 'white', color: 'black', padding: '1rem 2rem', fontSize: '1.125rem' }}>
          Partner with Us
        </a>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <OpportunityProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="opportunities" element={<OpportunitiesPage />} />
              <Route path="opportunity/:id" element={<OpportunityDetailPage />} />
              <Route path="login" element={<LoginPage />} />

              {/* Admin Routes */}
              <Route path="admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="admin/post" element={<AdminPostPage />} />
              <Route path="admin/opportunity/:id" element={<OpportunityDetailPage />} />

              {/* Volunteer Routes */}
              <Route path="dashboard" element={<VolunteerDashboardPage />} />
              <Route path="feedback" element={<FeedbackPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </OpportunityProvider>
    </AuthProvider>
  );
}

export default App;
