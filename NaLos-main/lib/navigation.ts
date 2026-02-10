// نظام إدارة المشاهدة والواجهة

export interface MenuItem {
  label: string;
  href: string;
  icon: string;
  requiresAuth: boolean;
  userType?: 'admin' | 'student';
}

export const navigationItems: MenuItem[] = [
  // الصفحات العامة
  {
    label: 'الرئيسية',
    href: '/',
    icon: '🏠',
    requiresAuth: false,
  },
  // صفحات الطلاب
  {
    label: 'لوحة التحكم',
    href: '/student/dashboard',
    icon: '📊',
    requiresAuth: true,
    userType: 'student',
  },
  // صفحات المشرفين
  {
    label: 'لوحة التحكم',
    href: '/admin/dashboard',
    icon: '📋',
    requiresAuth: true,
    userType: 'admin',
  },
  {
    label: 'الامتحانات',
    href: '/admin/exams',
    icon: '📝',
    requiresAuth: true,
    userType: 'admin',
  },
  {
    label: 'الطلاب',
    href: '/admin/students',
    icon: '👨‍🎓',
    requiresAuth: true,
    userType: 'admin',
  },
  {
    label: 'النتائج',
    href: '/admin/results',
    icon: '📊',
    requiresAuth: true,
    userType: 'admin',
  },
];

export const routeDescriptions = {
  '/': 'الصفحة الرئيسية - اختيار نوع المستخدم',
  '/student-login': 'تسجيل دخول الطالب برمز',
  '/admin-login': 'تسجيل دخول المشرف',
  '/student/dashboard': 'لوحة تحكم الطالب - الامتحانات المتاحة والنتائج',
  '/admin/dashboard': 'لوحة تحكم المشرف - الإحصاءات والملخص',
  '/admin/exams': 'إدارة الامتحانات والأسئلة',
  '/admin/students': 'إدارة بيانات الطلاب وتوليد الأكواس',
  '/admin/results': 'عرض النتائج والإحصاءات التفصيلية',
  '/exam/[id]': 'واجهة الامتحان التفاعلية',
  '/exam/results': 'عرض نتائج الامتحان للطالب',
};