
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Success Message */}
      <div className="fixed top-0 left-0 right-0 bg-green-500 text-white p-4 text-center">
        ✅ تم بناء منصة الامتحانات الذكية بنجاح!
      </div>

      <div className="pt-20">
        {/* Main message is in app/page.tsx */}
      </div>
    </div>
  );
}