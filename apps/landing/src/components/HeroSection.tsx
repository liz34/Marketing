export default function HeroSection() {
  return (
    <section className="pt-32 pb-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 텍스트 */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
              🎓 2026 신규 과정 오픈
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              당신의 커리어를<br />
              <span className="text-blue-600">다음 레벨</span>로<br />
              끌어올리세요
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              현직 전문가가 설계한 실무 중심 커리큘럼으로<br />
              취업부터 이직까지 확실하게 지원합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#form"
                className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors text-center"
              >
                무료 상담 신청하기
              </a>
              <a
                href="#courses"
                className="border border-gray-300 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:border-blue-400 hover:text-blue-600 transition-colors text-center"
              >
                강의 둘러보기
              </a>
            </div>
            {/* 소셜 프루프 */}
            <div className="mt-10 flex items-center gap-6">
              <div>
                <p className="text-2xl font-bold text-gray-900">12,000+</p>
                <p className="text-sm text-gray-500">누적 수강생</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div>
                <p className="text-2xl font-bold text-gray-900">94%</p>
                <p className="text-sm text-gray-500">취업 성공률</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div>
                <p className="text-2xl font-bold text-gray-900">4.9★</p>
                <p className="text-sm text-gray-500">평균 만족도</p>
              </div>
            </div>
          </div>

          {/* 이미지 카드 */}
          <div className="relative hidden md:block">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-lg">👨‍💻</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">프론트엔드 개발 부트캠프</p>
                  <p className="text-xs text-gray-400">12주 완성 과정</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                {["HTML/CSS 기초부터 실전까지", "React & Next.js 심화", "포트폴리오 프로젝트 3개", "취업 코칭 1:1 제공"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-blue-500">✓</span>
                    {item}
                  </div>
                ))}
              </div>
              <div className="bg-blue-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">다음 기수 시작까지</p>
                <p className="text-xl font-bold text-blue-600 mt-1">D-14</p>
              </div>
            </div>
            {/* 플로팅 배지 */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-2 rounded-xl shadow-md">
              🔥 조기마감 임박
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 flex items-center gap-2">
              <span className="text-green-500 text-lg">✓</span>
              <div>
                <p className="text-xs font-semibold text-gray-800">방금 상담 신청!</p>
                <p className="text-xs text-gray-400">서울 · 1분 전</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
