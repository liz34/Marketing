const courses = [
  {
    badge: "인기",
    badgeColor: "bg-orange-100 text-orange-700",
    icon: "💻",
    title: "프론트엔드 개발",
    description: "HTML·CSS부터 React·Next.js까지, 취업 포트폴리오 완성",
    duration: "12주",
    level: "입문 → 실무",
    tag: "#React #Next.js #TypeScript",
  },
  {
    badge: "NEW",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: "🤖",
    title: "AI 활용 실무",
    description: "ChatGPT·Claude API 활용부터 AI 서비스 기획·개발까지",
    duration: "8주",
    level: "초급 → 중급",
    tag: "#AI #LLM #자동화",
  },
  {
    badge: "추천",
    badgeColor: "bg-green-100 text-green-700",
    icon: "📊",
    title: "데이터 분석",
    description: "Python·SQL로 데이터를 읽고 비즈니스 인사이트를 도출하는 법",
    duration: "10주",
    level: "입문 → 실무",
    tag: "#Python #SQL #Tableau",
  },
  {
    badge: "",
    badgeColor: "",
    icon: "🎨",
    title: "UX/UI 디자인",
    description: "Figma 기초부터 실제 서비스 디자인 시스템 구축까지",
    duration: "10주",
    level: "입문 → 실무",
    tag: "#Figma #UX리서치 #프로토타입",
  },
];

export default function CoursesSection() {
  return (
    <section id="courses" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            개설 강의
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            원하는 분야를 선택하세요
          </h2>
          <p className="text-gray-500">모든 과정은 현직 전문가가 직접 강의합니다.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((course) => (
            <div
              key={course.title}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                  {course.icon}
                </div>
                {course.badge && (
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${course.badgeColor}`}>
                    {course.badge}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{course.description}</p>
              <div className="space-y-1 border-t border-gray-100 pt-4">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>기간</span>
                  <span className="font-medium text-gray-700">{course.duration}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>난이도</span>
                  <span className="font-medium text-gray-700">{course.level}</span>
                </div>
                <p className="text-xs text-blue-500 pt-1">{course.tag}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          수강 신청 전 무료 상담을 통해 내게 맞는 과정을 추천받으세요.
        </p>
      </div>
    </section>
  );
}
