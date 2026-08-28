import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './pages/HomePage';
import { AdminsManualPage } from './pages/AdminsManualPage';
import { UsuariosManualPage } from './pages/UsuariosManualPage';
import { UsuarioSecundarioManualPage } from './pages/UsuarioSecundarioManualPage';
import { GuardiaManualPage } from './pages/GuardiaManualPage';
import { InvitadosManualPage } from './pages/InvitadosManualPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="admins" element={<AdminsManualPage />} />
          <Route path="usuarios" element={<UsuariosManualPage />} />
          <Route path="usuario-secundario" element={<UsuarioSecundarioManualPage />} />
          <Route path="guardia" element={<GuardiaManualPage />} />
          <Route path="invitados" element={<InvitadosManualPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
