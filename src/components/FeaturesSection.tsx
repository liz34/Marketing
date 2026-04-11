const features = [
  {
    icon: "🎯",
    title: "실무 중심 커리큘럼",
    description: "현직 개발자·디자이너가 직접 설계한 과정으로, 실제 현장에서 바로 쓸 수 있는 기술을 배웁니다.",
  },
  {
    icon: "👨‍🏫",
    title: "1:1 멘토링",
    description: "수강 기간 내내 전담 멘토가 학습 방향과 커리어 고민을 함께 해결해드립니다.",
  },
  {
    icon: "💼",
    title: "취업 연계 지원",
    description: "파트너사 100곳 이상과 연계한 채용 공고 우선 안내 및 이력서·포트폴리오 첨삭을 지원합니다.",
  },
  {
    icon: "🔄",
    title: "평생 수강권",
    description: "한 번 등록하면 콘텐츠 업데이트 포함 평생 무제한으로 재수강할 수 있습니다.",
  },
  {
    icon: "🏆",
    title: "수료증 발급",
    description: "과정 수료 시 공식 수료증을 발급해드려, 이력서와 포트폴리오에 바로 활용할 수 있습니다.",
  },
  {
    icon: "💬",
    title: "커뮤니티 네트워크",
    description: "동기 수강생 및 선배 졸업생과 이어지는 커뮤니티로 지속적인 성장 환경을 제공합니다.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            왜 YJ Academy인가요?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            수강생 성공을 위한<br />모든 것을 준비했습니다
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            단순한 강의를 넘어, 커리어 전환의 전 과정을 함께합니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
