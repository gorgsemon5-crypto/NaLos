// نظام المصادقة والتحقق

export interface AuthState {
  isLoggedIn: boolean;
  userType: 'student' | 'admin' | null;
  userId: string | null;
  userName: string | null;
  studentCode?: string;
}

const AUTH_KEY = 'auth_state';

export const saveAuthState = (state: AuthState): void => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(state));
};

export const getAuthState = (): AuthState | null => {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const logout = (): void => {
  localStorage.removeItem(AUTH_KEY);
};

export const isAuthenticated = (): boolean => {
  const auth = getAuthState();
  return auth?.isLoggedIn ?? false;
};

export const getCurrentUserType = (): 'student' | 'admin' | null => {
  const auth = getAuthState();
  return auth?.userType ?? null;
};

export const isAdmin = (): boolean => {
  return getCurrentUserType() === 'admin';
};

export const isStudent = (): boolean => {
  return getCurrentUserType() === 'student';
};

// Validation Functions
export const validateStudentCode = (code: string): boolean => {
  return code.length >= 6 && code.length <= 12;
};

export const validateUsername = (username: string): boolean => {
  return username.length >= 3 && username.length <= 20;
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateStudentName = (name: string): boolean => {
  return name.length >= 2 && name.length <= 100;
};