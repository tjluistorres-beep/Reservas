import React from "react";
import Login from "./pages/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

// Componente que controla qué vista mostrar (Login o Dashboard)
function AppContent() {
  const { token, user, login, logout } = useAuth();

  // Si no hay token → mostrar Login
  if (!token) {
    return <Login onLogin={(token, userData) => login(token, userData)} />;
  }

  // Si hay token → mostrar Dashboard
  return <Dashboard user={user} onLogout={logout} />;
}

// App envuelve todo dentro del AuthProvider
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}



