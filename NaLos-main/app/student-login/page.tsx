'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { verifyStudentCode } from '@/lib/db';
import { saveAuthState } from '@/lib/auth';

export default function StudentLogin() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const student = verifyStudentCode(code.toUpperCase());
      
      if (!student) {
        setError('رمز الطالب غير صحيح. يرجى التحقق والمحاولة مرة أخرى');
        setLoading(false);
        return;
      }

      // Save auth state
      saveAuthState({
        isLoggedIn: true,
        userType: 'student',
        userId: student.id,
        userName: student.studentName,
        studentCode: student.code,
      });

      // Redirect to student dashboard
      router.push('/student/dashboard');
    } catch (err) {
      setError('حدث خطأ. يرجى المحاولة مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowRight size={20} />
          <span>العودة للرئيسية</span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-4">
              <span className="text-2xl">🎓</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">دخول الطالب</h1>
            <p className="text-gray-600 text-sm mt-2">
              ادخل رمز الطالب الخاص بك للبدء
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="code" className="block text-gray-700 font-semibold mb-3">
                رمز الطالب
              </label>
              <input
                id="code"
                type="text"
                placeholder="أدخل رمز الطالب من المعلم"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-lg"
                disabled={loading}
                required
              />
              <p className="text-gray-500 text-xs mt-2">
                الرمز يتكون من 6-12 أحرف وأرقام
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري التحقق...' : 'دخول'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>لا تملك رمز طالب؟ استفسر من معلمك</p>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-xs font-semibold mb-2">🔍 للاختبار:</p>
          <p className="text-blue-700 text-xs">
            استخدم أي رمز من الأكواد التي تم إنشاؤها من لوحة تحكم المشرف
          </p>
        </div>
      </div>
    </div>
  );
}