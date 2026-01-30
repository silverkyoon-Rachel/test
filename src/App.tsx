import React from 'react';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { useAuth } from './hooks/useAuth';

const App: React.FC = () => {
  const auth = useAuth();

  // Show login page if not logged in
  if (!auth.isLoggedIn) {
    return (
      <LoginPage
        username={auth.username}
        password={auth.password}
        loginError={auth.loginError}
        onUsernameChange={auth.setUsername}
        onPasswordChange={auth.setPassword}
        onSubmit={auth.handleLogin}
      />
    );
  }

  // Show dashboard when logged in
  return <DashboardPage onLogout={auth.logout} />;
};

export default App;
