'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminNavbar from '@/components/AdminNavbar';
import { db } from '@/lib/db';

interface Result {
  id: string;
  studentId: string;
  studentName: string;
  examId: string;
  examTitle: string;
  score: number;
  totalMarks: number;
  percentage: number;
  completedAt: string;
}

export default function ResultsPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<any>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [filteredResults, setFilteredResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterExam, setFilterExam] = useState('');
  const [exams, setExams] = useState<any[]>([]);

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (!adminData) {
      router.push('/admin-login');
      return;
    }
    setAdmin(JSON.parse(adminData));

    const allResults = db.getResults();
    const allExams = db.getExams();
    
    setResults(allResults);
    setFilteredResults(allResults);
    setExams(allExams);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    if (filterExam) {
      setFilteredResults(results.filter(r => r.examId === filterExam));
    } else {
      setFilteredResults(results);
    }
  }, [filterExam, results]);

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-50';
    if (percentage >= 80) return 'text-blue-600 bg-blue-50';
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-50';
    if (percentage >= 60) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return 'ممتاز';
    if (percentage >= 80) return 'جيد جداً';
    if (percentage >= 70) return 'جيد';
    if (percentage >= 60) return 'مقبول';
    return 'ضعيف';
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      <AdminNavbar admin={admin} />
      
      <div className="max-w-6xl mx-auto p-4 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">نتائج الامتحانات</h1>
          
          {/* Filter */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <label className="block text-gray-700 font-semibold mb-2">تصفية حسب الامتحان</label>
            <select
              value={filterExam}
              onChange={(e) => setFilterExam(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
            >
              <option value="">جميع الامتحانات</option>
              {exams.map(exam => (
                <option key={exam.id} value={exam.id}>{exam.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Stats */}
        {filteredResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{filteredResults.length}</div>
              <p className="text-gray-600">إجمالي النتائج</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {Math.round(filteredResults.reduce((acc, r) => acc + r.percentage, 0) / filteredResults.length)}%
              </div>
              <p className="text-gray-600">متوسط النسبة المئوية</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {Math.max(...filteredResults.map(r => r.percentage))}%
              </div>
              <p className="text-gray-600">أعلى درجة</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {Math.min(...filteredResults.map(r => r.percentage))}%
              </div>
              <p className="text-gray-600">أقل درجة</p>
            </div>
          </div>
        )}

        {/* Results Table */}
        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">لا توجد نتائج حالياً</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-200">
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">اسم الطالب</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">الامتحان</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">الدرجة</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">النسبة المئوية</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">التقدير</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">التاريخ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResults.map(result => (
                    <tr key={result.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-800 font-semibold">{result.studentName}</td>
                      <td className="py-3 px-4 text-gray-800">{result.examTitle}</td>
                      <td className="py-3 px-4 text-gray-800">
                        {result.score} / {result.totalMarks}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full font-semibold ${getGradeColor(result.percentage)}`}>
                          {result.percentage}%
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full font-semibold ${getGradeColor(result.percentage)}`}>
                          {getGradeLabel(result.percentage)}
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
        )}
      </div>
    </div>
  );
}