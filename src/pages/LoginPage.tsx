import React from 'react';
import { Lock, User } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Toaster } from 'sonner';

interface LoginPageProps {
  username: string;
  password: string;
  loginError: string;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  username,
  password,
  loginError,
  onUsernameChange,
  onPasswordChange,
  onSubmit
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <Toaster position="top-center" richColors />

      <div className="w-full max-w-md">
        {/* 로고 및 타이틀 */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-2xl mb-3">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-2">F&F</h1>
          <p className="text-blue-200 text-[28px]">경영실적 AI 대시보드</p>
        </div>

        {/* 로그인 카드 */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">로그인</h2>

          <form onSubmit={onSubmit} className="space-y-4">
            {/* 아이디 입력 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                아이디
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => onUsernameChange(e.target.value)}
                  placeholder="아이디를 입력하세요"
                  className="pl-10 h-10 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* 비밀번호 입력 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                비밀번호
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="pl-10 h-10 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* 에러 메시지 */}
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-sm">
                {loginError}
              </div>
            )}

            {/* 로그인 버튼 */}
            <Button
              type="submit"
              className="w-full h-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              SSO 로그인
            </Button>
          </form>

          {/* 추가 정보 */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              접근 권한이 필요합니다. 관리자에게 문의하세요.
            </p>
          </div>
        </div>

        {/* 푸터 */}
        <div className="text-center mt-4">
          <p className="text-sm text-blue-200">© Fashion&Forward. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
