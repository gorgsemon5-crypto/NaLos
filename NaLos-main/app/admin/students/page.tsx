'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminNavbar from '@/components/AdminNavbar';
import { db } from '@/lib/db';

interface Student {
  id: string;
  name: string;
  email: string;
  code: string;
  createdAt: string;
}

export default function StudentsPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<any>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (!adminData) {
      router.push('/admin-login');
      return;
    }
    setAdmin(JSON.parse(adminData));

    const allStudents = db.getStudents();
    setStudents(allStudents);
    setLoading(false);
  }, [router]);

  const generateStudentCode = () => {
    return 'STU' + Math.random().toString(36).substr(2, 9).toUpperCase();
  };

  const handleAddStudent = () => {
    if (!formData.name || !formData.email) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      code: generateStudentCode(),
      createdAt: new Date().toISOString()
    };

    db.addStudent(newStudent);
    setStudents([...students, newStudent]);
    setFormData({ name: '', email: '' });
    setShowForm(false);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
      db.deleteStudent(id);
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">إدارة الطلاب</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? 'إلغاء' : '+ طالب جديد'}
          </button>
        </div>

        {/* Add Student Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">إضافة طالب جديد</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">اسم الطالب</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="أدخل اسم الطالب"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="أدخل البريد الإلكتروني"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                />
              </div>
              <button
                onClick={handleAddStudent}
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
              >
                إضافة الطالب
              </button>
            </div>
          </div>
        )}

        {/* Students List */}
        {students.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">لا يوجد طلاب حالياً</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-200">
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">الاسم</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">البريد الإلكتروني</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">كود الطالب</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">تاريخ الإضافة</th>
                    <th className="text-right py-3 px-4 text-gray-700 font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-800">{student.name}</td>
                      <td className="py-3 px-4 text-gray-800">{student.email}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono text-gray-800">
                            {student.code}
                          </code>
                          <button
                            onClick={() => handleCopyCode(student.code)}
                            className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                          >
                            {copiedCode === student.code ? '✓ تم النسخ' : 'نسخ'}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-sm">
                        {new Date(student.createdAt).toLocaleDateString('ar-SA')}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                        >
                          حذف
                        </button>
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