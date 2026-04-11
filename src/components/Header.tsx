export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">YJ</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">YJ Academy</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">특징</a>
          <a href="#courses" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">강의</a>
          <a href="#form" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">상담 신청</a>
        </nav>
        <a
          href="#form"
          className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          무료 상담 신청
        </a>
      </div>
    </header>
  );
}
