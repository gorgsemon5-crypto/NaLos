'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, GraduationCap, LogIn } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <BookOpen size={40} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            منصة الامتحانات الذكية
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            إدارة شاملة للامتحانات المدرسية بسهولة وأمان
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Student Card */}
          <div 
            onClick={() => router.push('/student-login')}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 cursor-pointer transform hover:scale-105 border-t-4 border-blue-500"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6">
              <GraduationCap size={32} className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">دخول الطالب</h2>
            <p className="text-gray-600 mb-6">
              ادخل كرمز الطالب الخاص بك للوصول إلى الامتحانات والإجابة عليها
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">استخدم رمز الطالب الخاص بك</span>
              <LogIn size={20} className="text-blue-600" />
            </div>
          </div>

          {/* Teacher Card */}
          <div 
            onClick={() => router.push('/admin-login')}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 cursor-pointer transform hover:scale-105 border-t-4 border-green-500"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-6">
              <BookOpen size={32} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">دخول المشرف</h2>
            <p className="text-gray-600 mb-6">
              إنشاء وإدارة الامتحانات، توليد أكواد الطلاب، ومتابعة النتائج
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">اسم مستخدم وكلمة مرور</span>
              <LogIn size={20} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">المميزات الرئيسية</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">⏱️</div>
              <h4 className="font-semibold text-gray-900 mb-2">عداد وقت دقيق</h4>
              <p className="text-sm text-gray-600">عداد تنازلي حي لكل امتحان</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🔒</div>
              <h4 className="font-semibold text-gray-900 mb-2">أمان عالي</h4>
              <p className="text-sm text-gray-600">حماية بيانات الطلاب والامتحانات</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📊</div>
              <h4 className="font-semibold text-gray-900 mb-2">إحصاءات مفصلة</h4>
              <p className="text-sm text-gray-600">تقارير شاملة للنتائج</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p>© 2024 منصة الامتحانات الذكية. جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}