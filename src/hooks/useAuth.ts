import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { AuthState } from '../types';

interface UseAuthReturn extends AuthState {
  setUsername: (username: string) => void;
  setPassword: (password: string) => void;
  handleLogin: (e: React.FormEvent) => void;
  logout: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default to true for demo
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'silver' && password === 'silver') {
      setIsLoggedIn(true);
      setLoginError('');
      toast.success('로그인 성공!');
    } else {
      setLoginError('아이디 또는 비밀번호가 올바르지 않습니다.');
      toast.error('로그인 실패');
    }
  }, [username, password]);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setLoginError('');
  }, []);

  return {
    isLoggedIn,
    username,
    password,
    loginError,
    setUsername,
    setPassword,
    handleLogin,
    logout
  };
};
