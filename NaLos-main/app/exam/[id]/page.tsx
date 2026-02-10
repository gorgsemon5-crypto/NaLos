'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ExamTimer from '@/components/ExamTimer';
import { db } from '@/lib/db';

interface Question {
  id: string;
  text: string;
  type: 'multiple' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer?: string;
}

interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number;
  questions: Question[];
  totalMarks: number;
}

export default function ExamPage() {
  const params = useParams();
  const router = useRouter();
  const examId = params.id as string;

  const [exam, setExam] = useState<Exam | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [studentId, setStudentId] = useState<string | null>(null);

  useEffect(() => {
    const student = localStorage.getItem('student');
    if (!student) {
      router.push('/student-login');
      return;
    }
    setStudentId(JSON.parse(student).id);

    // Load exam from database
    const exams = db.getExams();
    const foundExam = exams.find(e => e.id === examId);
    if (foundExam) {
      setExam(foundExam);
    }
    setLoading(false);
  }, [examId, router]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmit = () => {
    if (!exam || !studentId) return;

    // Calculate score
    let score = 0;
    exam.questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        score += exam.totalMarks / exam.questions.length;
      }
    });

    // Save result
    const result = {
      id: Math.random().toString(36).substr(2, 9),
      examId,
      studentId,
      score: Math.round(score),
      totalMarks: exam.totalMarks,
      answers,
      submittedAt: new Date().toISOString()
    };

    db.addResult(result);
    setSubmitted(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الامتحان...</p>
        </div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">لم يتم العثور على الامتحان</p>
          <button
            onClick={() => router.push('/student/dashboard')}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            العودة للوحة التحكم
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    const score = Object.entries(answers).reduce((acc, [qId, answer]) => {
      const question = exam.questions.find(q => q.id === qId);
      return acc + (answer === question?.correctAnswer ? exam.totalMarks / exam.questions.length : 0);
    }, 0);

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">تم تقديم الامتحان بنجاح</h1>
          <p className="text-gray-600 mb-6">درجتك: <span className="text-2xl font-bold text-green-600">{Math.round(score)}</span> من {exam.totalMarks}</p>
          <button
            onClick={() => router.push('/student/dashboard')}
            className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            العودة للوحة التحكم
          </button>
        </div>
      </div>
    );
  }

  const question = exam.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{exam.title}</h1>
              <p className="text-gray-600 mt-2">{exam.description}</p>
            </div>
            <ExamTimer duration={exam.duration} onTimeUp={handleSubmit} />
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / exam.questions.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            السؤال {currentQuestion + 1} من {exam.questions.length}
          </p>
        </div>

        {/* Question */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">{question.text}</h2>

          {question.type === 'multiple' && (
            <div className="space-y-3">
              {question.options?.map((option, idx) => (
                <label key={idx} className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition">
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="mr-3 text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="space-y-3">
              {['صحيح', 'خاطئ'].map((option) => (
                <label key={option} className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 transition">
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="mr-3 text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          )}

          {question.type === 'short-answer' && (
            <textarea
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              placeholder="اكتب إجابتك هنا..."
              className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none resize-none"
              rows={5}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            السؤال السابق
          </button>

          {currentQuestion === exam.questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
            >
              تقديم الامتحان
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              السؤال التالي
            </button>
          )}
        </div>
      </div>
    </div>
  );
}