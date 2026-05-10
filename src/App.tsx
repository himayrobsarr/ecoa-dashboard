import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/hooks/useAuth';
import { ProtectedLayout } from '@/components/Layout';
import Login from '@/pages/Login';
import Leads from '@/pages/Leads';
import Chats from '@/pages/Chats';
import Citas from '@/pages/Citas';
import Metricas from '@/pages/Metricas';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/leads" element={<Leads />} />
            <Route path="/chats" element={<Chats />} />
            <Route path="/citas" element={<Citas />} />
            <Route path="/metricas" element={<Metricas />} />
            <Route path="/" element={<Navigate to="/leads" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/leads" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;