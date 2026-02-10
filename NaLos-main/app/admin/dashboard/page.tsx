'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';

interface DashboardStats {
  totalExams: number;
  totalStudents: number;
  totalResults: number;
  averageScore: number;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState<any>(null);

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (!adminData) {
      router.push('/admin-login');
      return;
    }

    setAdmin(JSON.parse(adminData));

    // Calculate stats
    const exams = db.getExams();
    const students = db.getStudentCodes();
    const results = db.getResponses();
    const avgScore = results.length > 0 
      ? Math.round(results.reduce((acc, r) => acc + r.percentage, 0) / results.length)
      : 0;

    setStats({
      totalExams: exams.length,
      totalStudents: students.length,
      totalResults: results.length,
      averageScore: avgScore
    });
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin');
    router.push('/admin-login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100" dir="rtl">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-600">لوحة تحكم المشرف</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-semibold">{admin?.name}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 pt-24">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">أهلاً وسهلاً {admin?.name}</h2>
          <p className="text-gray-600">مرحباً بك في لوحة تحكم إدارة الامتحانات</p>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalExams}</div>
              <p className="text-gray-600">إجمالي الامتحانات</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-3xl font-bold text-green-600 mb-2">{stats.totalStudents}</div>
              <p className="text-gray-600">إجمالي الطلاب</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-3xl font-bold text-orange-600 mb-2">{stats.totalResults}</div>
              <p className="text-gray-600">الامتحانات المكتملة</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-3xl font-bold text-purple-600 mb-2">{stats.averageScore}%</div>
              <p className="text-gray-600">متوسط النسبة المئوية</p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/admin/exams"
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-8 text-white hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-2xl font-bold mb-2">إدارة الامتحانات</h3>
            <p className="text-blue-100">إنشاء وتعديل وحذف الامتحانات</p>
          </Link>

          <Link
            href="/admin/students"
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-8 text-white hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-2xl font-bold mb-2">إدارة الطلاب</h3>
            <p className="text-green-100">إضافة وإدارة بيانات الطلاب</p>
          </Link>

          <Link
            href="/admin/results"
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-8 text-white hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-2">عرض النتائج</h3>
            <p className="text-purple-100">مراجعة نتائج الطلاب والإحصائيات</p>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">الخيارات الإضافية</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/admin/exams"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition"
            >
              <h4 className="font-semibold text-gray-800 mb-2">✏️ إنشاء امتحان جديد</h4>
              <p className="text-gray-600 text-sm">أضف امتحان جديد للطلاب</p>
            </Link>
            <Link
              href="/admin/students"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-400 hover:bg-green-50 transition"
            >
              <h4 className="font-semibold text-gray-800 mb-2">➕ إضافة طالب جديد</h4>
              <p className="text-gray-600 text-sm">أضف طالب جديد للنظام</p>
            </Link>
            <Link
              href="/admin/results"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition"
            >
              <h4 className="font-semibold text-gray-800 mb-2">📈 عرض الإحصائيات</h4>
              <p className="text-gray-600 text-sm">اعرض إحصائيات الأداء الشاملة</p>
            </Link>
            <Link
              href="/admin/exams"
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-400 hover:bg-orange-50 transition"
            >
              <h4 className="font-semibold text-gray-800 mb-2">🔍 إدارة الامتحانات</h4>
              <p className="text-gray-600 text-sm">عدّل أو احذف الامتحانات الموجودة</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}