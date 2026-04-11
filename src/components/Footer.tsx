export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* 브랜드 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">YJ</span>
              </div>
              <span className="font-bold text-white">YJ Academy</span>
            </div>
            <p className="text-sm leading-relaxed">
              실무 중심 교육으로 커리어 전환을 돕는<br />
              온라인 교육 플랫폼입니다.
            </p>
          </div>

          {/* 링크 */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">바로가기</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">특징</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">강의 소개</a></li>
              <li><a href="#form" className="hover:text-white transition-colors">무료 상담 신청</a></li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">문의</h4>
            <ul className="space-y-2 text-sm">
              <li>이메일: hello@yjacademy.kr</li>
              <li>운영시간: 평일 09:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>© 2026 YJ Academy. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
