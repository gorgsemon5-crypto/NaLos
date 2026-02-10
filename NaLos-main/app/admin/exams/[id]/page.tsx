'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminNavbar from '@/components/AdminNavbar';
import { db } from '@/lib/db';

interface Question {
  id: string;
  text: string;
  type: 'multiple' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer?: string;
  marks: number;
}

interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number;
  questions: Question[];
  totalMarks: number;
}

export default function EditExamPage() {
  const router = useRouter();
  const params = useParams();
  const examId = params.id as string;
  
  const [admin, setAdmin] = useState<any>(null);
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [questionForm, setQuestionForm] = useState({
    text: '',
    type: 'multiple' as const,
    options: ['', '', '', ''],
    correctAnswer: '',
    marks: 1
  });

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (!adminData) {
      router.push('/admin-login');
      return;
    }
    setAdmin(JSON.parse(adminData));

    const exams = db.getExams();
    const foundExam = exams.find(e => e.id === examId);
    if (foundExam) {
      setExam(foundExam);
    }
    setLoading(false);
  }, [router, examId]);

  const handleAddQuestion = () => {
    if (!exam || !questionForm.text) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      text: questionForm.text,
      type: questionForm.type,
      options: questionForm.type === 'multiple' ? questionForm.options.filter(o => o) : undefined,
      correctAnswer: questionForm.correctAnswer,
      marks: questionForm.marks
    };

    const updatedExam = {
      ...exam,
      questions: [...exam.questions, newQuestion],
      totalMarks: exam.totalMarks + questionForm.marks
    };

    db.updateExam(updatedExam);
    setExam(updatedExam);
    setQuestionForm({
      text: '',
      type: 'multiple',
      options: ['', '', '', ''],
      correctAnswer: '',
      marks: 1
    });
    setShowAddQuestion(false);
  };

  const handleDeleteQuestion = (questionId: string) => {
    if (!exam) return;
    
    const question = exam.questions.find(q => q.id === questionId);
    if (!question) return;

    const updatedExam = {
      ...exam,
      questions: exam.questions.filter(q => q.id !== questionId),
      totalMarks: exam.totalMarks - question.marks
    };

    db.updateExam(updatedExam);
    setExam(updatedExam);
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

  if (!exam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">الامتحان غير موجود</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      <AdminNavbar admin={admin} />
      
      <div className="max-w-4xl mx-auto p-4 pt-24">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{exam.title}</h1>
            <p className="text-gray-600 mt-2">{exam.description}</p>
          </div>
          <button
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            رجوع
          </button>
        </div>

        {/* Exam Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-600 text-sm">المدة</p>
              <p className="text-2xl font-bold text-blue-600">{exam.duration} دقيقة</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">إجمالي الدرجات</p>
              <p className="text-2xl font-bold text-green-600">{exam.totalMarks}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">عدد الأسئلة</p>
              <p className="text-2xl font-bold text-purple-600">{exam.questions.length}</p>
            </div>
          </div>
        </div>

        {/* Add Question Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowAddQuestion(!showAddQuestion)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            {showAddQuestion ? 'إلغاء' : '+ إضافة سؤال'}
          </button>
        </div>

        {/* Add Question Form */}
        {showAddQuestion && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">إضافة سؤال جديد</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">نص السؤال</label>
                <textarea
                  value={questionForm.text}
                  onChange={(e) => setQuestionForm({ ...questionForm, text: e.target.value })}
                  placeholder="أدخل نص السؤال"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none resize-none"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">نوع السؤال</label>
                  <select
                    value={questionForm.type}
                    onChange={(e) => setQuestionForm({ ...questionForm, type: e.target.value as any })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                  >
                    <option value="multiple">اختيار من متعدد</option>
                    <option value="true-false">صح أو خطأ</option>
                    <option value="short-answer">إجابة قصيرة</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الدرجات</label>
                  <input
                    type="number"
                    value={questionForm.marks}
                    onChange={(e) => setQuestionForm({ ...questionForm, marks: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              {questionForm.type === 'multiple' && (
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الخيارات</label>
                  <div className="space-y-2">
                    {questionForm.options.map((option, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...questionForm.options];
                          newOptions[idx] = e.target.value;
                          setQuestionForm({ ...questionForm, options: newOptions });
                        }}
                        placeholder={`الخيار ${idx + 1}`}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-gray-700 font-semibold mb-2">الإجابة الصحيحة</label>
                <input
                  type="text"
                  value={questionForm.correctAnswer}
                  onChange={(e) => setQuestionForm({ ...questionForm, correctAnswer: e.target.value })}
                  placeholder="أدخل الإجابة الصحيحة"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                />
              </div>

              <button
                onClick={handleAddQuestion}
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
              >
                إضافة السؤال
              </button>
            </div>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {exam.questions.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600 text-lg">لا توجد أسئلة حالياً</p>
            </div>
          ) : (
            exam.questions.map((question, idx) => (
              <div key={question.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      السؤال {idx + 1}: {question.text}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      النوع: {question.type === 'multiple' ? 'اختيار من متعدد' : question.type === 'true-false' ? 'صح أو خطأ' : 'إجابة قصيرة'} | الدرجات: {question.marks}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    حذف
                  </button>
                </div>

                {question.options && (
                  <div className="mb-4">
                    <p className="text-gray-700 font-semibold mb-2">الخيارات:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {question.options.map((option, idx) => (
                        <li key={idx} className="text-gray-600">{option}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-gray-700">
                  <span className="font-semibold">الإجابة الصحيحة:</span> {question.correctAnswer}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}