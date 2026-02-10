'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { getAuthState } from '@/lib/auth';
import { getStudentResponses, getExamById } from '@/lib/db';
import Link from 'next/link';

export default function ExamResultsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const examId = searchParams.get('examId');

  const [user, setUser] = useState<any>(null);
  const [result, setResult] = useState<any>(null);
  const [exam, setExam] = useState<any>(null);

  useEffect(() => {
    const auth = getAuthState();
    if (!auth || auth.userType !== 'student') {
      router.push('/student-login');
      return;
    }
    setUser(auth);

    if (examId && auth.userId) {
      const responses = getStudentResponses(auth.userId);
      const studentResult = responses.find(r => r.examId === examId);
      if (studentResult) {
        setResult(studentResult);
        const examData = getExamById(examId);
        setExam(examData);
      }
    }
  }, [examId, router]);

  if (!user || !result || !exam) {
    return <div className="flex items-center justify-center h-screen">جاري التحميل...</div>;
  }

  const percentage = (result.score / result.totalMarks) * 100;
  let grade = '';
  let gradeBg = '';
  if (percentage >= 90) { grade = 'ممتاز'; gradeBg = 'bg-green-100 text-green-800'; }
  else if (percentage >= 80) { grade = 'جيد جداً'; gradeBg = 'bg-blue-100 text-blue-800'; }
  else if (percentage >= 70) { grade = 'جيد'; gradeBg = 'bg-yellow-100 text-yellow-800'; }
  else if (percentage >= 60) { grade = 'مقبول'; gradeBg = 'bg-orange-100 text-orange-800'; }
  else { grade = 'ضعيف'; gradeBg = 'bg-red-100 text-red-800'; }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link href="/student/dashboard" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
          ← العودة للوحة التحكم
        </Link>

        {/* Result Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center mb-8">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{exam.title}</h1>
          <p className="text-gray-600 mb-8">{exam.subject} - الصف {exam.grade}</p>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-8">
            <div className="mb-4">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                {result.score.toFixed(1)}
              </div>
              <div className="text-2xl text-gray-600">
                من {result.totalMarks} نقطة
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="text-3xl font-bold mb-2">{percentage.toFixed(1)}%</div>
              <span className={`inline-block px-6 py-2 rounded-full font-bold text-lg ${gradeBg}`}>
                {grade}
              </span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-2">عدد الأسئلة</p>
              <p className="text-3xl font-bold text-gray-900">{exam.questions.length}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-2">وقت الامتحان</p>
              <p className="text-3xl font-bold text-gray-900">{exam.duration} دقيقة</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-2">تاريخ</p>
              <p className="text-lg font-bold text-gray-900">
                {new Date(result.endTime).toLocaleDateString('ar-SA')}
              </p>
            </div>
          </div>

          {/* Performance Feedback */}
          <div className={`border-l-4 p-4 rounded mb-8 ${
            percentage >= 90 ? 'bg-green-50 border-green-600 text-green-800' :
            percentage >= 80 ? 'bg-blue-50 border-blue-600 text-blue-800' :
            percentage >= 70 ? 'bg-yellow-50 border-yellow-600 text-yellow-800' :
            percentage >= 60 ? 'bg-orange-50 border-orange-600 text-orange-800' :
            'bg-red-50 border-red-600 text-red-800'
          }`}>
            <p className="text-right font-semibold mb-2">
              {percentage >= 90 ? '🌟 أداء ممتاز جداً!' :
               percentage >= 80 ? '👏 أداء جيد جداً!' :
               percentage >= 70 ? '✓ أداء جيد' :
               percentage >= 60 ? '⚠️ أداء مقبول' :
               '❌ يحتاج مراجعة'}
            </p>
            <p className="text-right">
              {percentage >= 90 ? 'استمر على هذا المستوى الممتاز!' :
               percentage >= 80 ? 'أداء قوي، حاول تحسينه أكثر.' :
               percentage >= 70 ? 'أداء جيد، لكن يمكنك فعل أفضل.' :
               percentage >= 60 ? 'يجب عليك مراجعة المادة بشكل أفضل.' :
               'يرجى مراجعة المادة واستعدك جيداً في المرة القادمة.'}
            </p>
          </div>

          <Link
            href="/student/dashboard"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            العودة للامتحانات
          </Link>
        </div>
      </div>
    </div>
  );
}