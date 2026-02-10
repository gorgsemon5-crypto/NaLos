'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';

interface StudentDashboardData {
  student: any;
  exams: any[];
  results: any[];
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (!studentData) {
      router.push('/student-login');
      return;
    }

    const student = JSON.parse(studentData);
    const allExams = db.getExams();
    const allResults = db.getResults();
    const studentResults = allResults.filter(r => r.studentId === student.id);

    setData({
      student,
      exams: allExams,
      results: studentResults
    });
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('student');
    router.push('/student-login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">حدث خطأ ما</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">منصة الامتحانات</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-semibold">{data.student.name}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-4 pt-24">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">أهلاً وسهلاً {data.student.name}</h2>
          <p className="text-gray-600">رمز الطالب: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{data.student.code}</span></p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-blue-600 mb-2">{data.exams.length}</div>
            <p className="text-gray-600">إجمالي الامتحانات</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-green-600 mb-2">{data.results.length}</div>
            <p className="text-gray-600">الامتحانات المكتملة</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {data.results.length > 0 
                ? Math.round(data.results.reduce((acc, r) => acc + r.percentage, 0) / data.results.length)
                : 0}%
            </div>
            <p className="text-gray-600">متوسط النسبة المئوية</p>
          </div>
        </div>

        {/* Available Exams */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">الامتحانات المتاحة</h3>
          {data.exams.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600 text-lg">لا توجد امتحانات متاحة حالياً</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.exams.map(exam => {
                const result = data.results.find(r => r.examId === exam.id);
                return (
                  <div key={exam.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{exam.title}</h4>
                    <p className="text-gray-600 mb-4">{exam.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-gray-600">المدة: {exam.duration} دقيقة</span>
                      <span className="text-sm text-gray-600">الدرجات: {exam.totalMarks}</span>
                    </div>
                    {result ? (
                      <div className="bg-green-50 rounded-lg p-4 mb-4">
                        <p className="text-green-700 font-semibold mb-2">✓ تم إكمال الامتحان</p>
                        <p className="text-gray-700">الدرجة: {result.score} / {result.totalMarks}</p>
                        <p className="text-gray-700">النسبة المئوية: {result.percentage}%</p>
                      </div>
                    ) : (
                      <Link
                        href={`/exam/${exam.id}`}
                        className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-semibold"
                      >
                        ابدأ الامتحان
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Results History */}
        {data.results.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">سجل النتائج</h3>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b-2 border-gray-200">
                      <th className="text-right py-3 px-4 text-gray-700 font-semibold">الامتحان</th>
                      <th className="text-right py-3 px-4 text-gray-700 font-semibold">الدرجة</th>
                      <th className="text-right py-3 px-4 text-gray-700 font-semibold">النسبة المئوية</th>
                      <th className="text-right py-3 px-4 text-gray-700 font-semibold">التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.results.map(result => (
                      <tr key={result.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-800">{result.examTitle}</td>
                        <td className="py-3 px-4 text-gray-800">{result.score} / {result.totalMarks}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full font-semibold ${
                            result.percentage >= 80 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                          }`}>
                            {result.percentage}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-sm">
                          {new Date(result.completedAt).toLocaleDateString('ar-SA')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}