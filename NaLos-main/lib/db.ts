// نظام إدارة البيانات - LocalStorage + Mock Backend
import { atom } from 'jotai';

export interface Question {
  id: string;
  text: string;
  type: 'mcq' | 'true-false' | 'essay';
  options?: string[];
  correctAnswer?: string | number;
  marks: number;
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  grade: string;
  duration: number; // بالدقائق
  questions: Question[];
  createdAt: Date;
  createdBy: string;
  showResults: boolean;
}

export interface StudentCode {
  id: string;
  code: string;
  studentName: string;
  grade: string;
  email?: string;
  createdAt: Date;
}

export interface StudentResponse {
  studentId: string;
  studentName: string;
  examId: string;
  answers: Record<string, string | number>;
  startTime: Date;
  endTime: Date;
  score: number;
  totalMarks: number;
}

// Local Storage Keys
const EXAMS_KEY = 'exams_db';
const STUDENT_CODES_KEY = 'student_codes_db';
const RESPONSES_KEY = 'responses_db';
const ADMIN_KEY = 'admin_db';

// Admin Data
export interface AdminUser {
  id: string;
  username: string;
  password: string; // يجب تشفيرها في الإنتاج
  role: 'admin' | 'teacher';
  name: string;
}

// ==================== Exams Management ====================
export const getExams = (): Exam[] => {
  try {
    const data = localStorage.getItem(EXAMS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addExam = (exam: Exam): void => {
  const exams = getExams();
  exams.push(exam);
  localStorage.setItem(EXAMS_KEY, JSON.stringify(exams));
};

export const updateExam = (id: string, exam: Partial<Exam>): void => {
  const exams = getExams();
  const index = exams.findIndex(e => e.id === id);
  if (index !== -1) {
    exams[index] = { ...exams[index], ...exam };
    localStorage.setItem(EXAMS_KEY, JSON.stringify(exams));
  }
};

export const deleteExam = (id: string): void => {
  const exams = getExams().filter(e => e.id !== id);
  localStorage.setItem(EXAMS_KEY, JSON.stringify(exams));
};

export const getExamById = (id: string): Exam | undefined => {
  return getExams().find(e => e.id === id);
};

// ==================== Student Codes Management ====================
export const getStudentCodes = (): StudentCode[] => {
  try {
    const data = localStorage.getItem(STUDENT_CODES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addStudentCode = (studentCode: StudentCode): void => {
  const codes = getStudentCodes();
  codes.push(studentCode);
  localStorage.setItem(STUDENT_CODES_KEY, JSON.stringify(codes));
};

export const verifyStudentCode = (code: string): StudentCode | undefined => {
  return getStudentCodes().find(sc => sc.code === code);
};

export const deleteStudentCode = (id: string): void => {
  const codes = getStudentCodes().filter(c => c.id !== id);
  localStorage.setItem(STUDENT_CODES_KEY, JSON.stringify(codes));
};

export const generateStudentCode = (): string => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

// ==================== Responses Management ====================
export const getResponses = (): StudentResponse[] => {
  try {
    const data = localStorage.getItem(RESPONSES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveResponse = (response: StudentResponse): void => {
  const responses = getResponses();
  const index = responses.findIndex(r => r.studentId === response.studentId && r.examId === response.examId);
  if (index !== -1) {
    responses[index] = response;
  } else {
    responses.push(response);
  }
  localStorage.setItem(RESPONSES_KEY, JSON.stringify(responses));
};

export const getStudentResponses = (studentId: string): StudentResponse[] => {
  return getResponses().filter(r => r.studentId === studentId);
};

export const getExamResponses = (examId: string): StudentResponse[] => {
  return getResponses().filter(r => r.examId === examId);
};

// ==================== Admin Management ====================
export const getAdminUsers = (): AdminUser[] => {
  try {
    const data = localStorage.getItem(ADMIN_KEY);
    return data ? JSON.parse(data) : getDefaultAdmins();
  } catch {
    return getDefaultAdmins();
  }
};

export const getDefaultAdmins = (): AdminUser[] => {
  return [
    {
      id: '1',
      username: 'admin',
      role: 'admin',
      name: 'المشرف الرئيسي'
    },
    {
      id: '2',
      username: 'teacher',
      role: 'teacher',
      name: 'معلم'
    }
  ];
};

export const verifyAdmin = (username: string, password: string): AdminUser | undefined => {
  return getAdminUsers().find(admin => admin.username === username && admin.password === password);
};

export const addAdminUser = (admin: AdminUser): void => {
  const admins = getAdminUsers();
  admins.push(admin);
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admins));
};

// ==================== Jotai Atoms ====================
export const examsAtom = atom<Exam[]>([]);
export const studentCodesAtom = atom<StudentCode[]>([]);
export const responsesAtom = atom<StudentResponse[]>([]);
export const currentUserAtom = atom<AdminUser | null>(null);
export const currentStudentAtom = atom<StudentCode | null>(null);

// ==================== DB Object Export ====================
export const db = {
  getExams,
  addExam,
  updateExam,
  deleteExam,
  getExamById,
  getStudentCodes,
  addStudentCode,
  verifyStudentCode,
  deleteStudentCode,
  generateStudentCode,
  getResponses,
  saveResponse,
  getStudentResponses,
  getExamResponses,
  getAdminUsers,
  getDefaultAdmins,
  verifyAdmin,
  addAdminUser,
};