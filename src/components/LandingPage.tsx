import React from 'react';
import { 
  PhoneCall, Sparkles, ShieldCheck, Zap, Target, Award, 
  ArrowRight, PlayCircle, Clock, 
  HelpCircle, ShieldAlert, Bot
} from 'lucide-react';
import { ApiKeySection } from './ApiKeySection';

interface LandingPageProps {
  onStartInput: () => void;
  onTrySample: (sampleData?: any) => void;
  userApiKey: string;
  isKeyVerified: boolean;
  onVerifyAndSaveApiKey: (key: string) => Promise<boolean>;
  onClearApiKey: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartInput,
  onTrySample,
  userApiKey,
  isKeyVerified,
  onVerifyAndSaveApiKey,
  onClearApiKey,
}) => {
  const handleProtectedAction = (action: () => void) => {
    if (!isKeyVerified) {
      alert('Gemini API Key 승인이 필요합니다.\n아래 [Gemini API Key 활성화 및 승인] 영역에서 API Key를 입력하고 유효성 승인을 받아주세요.');
      const apiKeyEl = document.getElementById('api-key-section');
      if (apiKeyEl) {
        apiKeyEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    action();
  };

  const samplePresets = [
    {
      title: 'B2B SaaS / IT 솔루션',
      subtitle: '경리·재무팀 대상 영수증 자동화 SW',
      productName: '비즈플로우 (BizFlow ERP)',
      targetPersona: '중견/중소기업 재무팀장 및 CFO',
      callGoal: '15분 온라인 시연(Demo) 미팅 부킹',
      desc: '영수증 수기 작성 업무를 80% 줄여주는 솔루션 제안 스크립트',
      badge: '가장 인기',
      color: 'border-[#3B82F6] hover:border-blue-500 bg-blue-50/30',
    },
    {
      title: 'B2B 마케팅 / 광고 대행',
      subtitle: '제조·유통 기업 대상 퍼포먼스 마케팅',
      productName: '넥스트마케팅 B2B 솔루션',
      targetPersona: '중소기업 마케팅 이사 및 대표이사',
      callGoal: '무료 마케팅 진단 보고서 전달 및 미팅',
      desc: '기존 광고비 대비 리드 획득 비용(CPL) 35% 절감 사례 기반 스크립트',
      badge: '추론 추천',
      color: 'border-emerald-500 hover:border-emerald-600 bg-emerald-50/30',
    },
    {
      title: '기업 HR / 직무 교육',
      subtitle: '팀장급 리더십 & AI 실무 교육',
      productName: '스마트HR 엑셀러레이터',
      targetPersona: '대기업/중견기업 인사팀장 및 HRD 담당자',
      callGoal: '사내 맞춤형 단체 교육 제안서 전달 미팅',
      desc: '신입사원 이탈률 감소 및 실무 생산성 2배 향상 교육 소개 스크립트',
      badge: 'HR 맞춤',
      color: 'border-purple-500 hover:border-purple-600 bg-purple-50/30',
    },
  ];

  return (
    <div className="bg-neutral-950 min-h-screen text-neutral-100 pb-20 font-sans">
      
      {/* HERO SECTION */}
      <section className="bg-[#0a0a0a] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-700 text-xs font-bold mb-8">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>대한민국 최초 한국 B2B 전용 전화 영업 스크립트 AI Engine</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white mb-6">
            콜 거절율 80%를 <span className="text-white underline underline-offset-8 decoration-amber-400 decoration-4">미팅 확정</span>으로 바꾸는<br />
            한국 B2B 세일즈 콜 스크립트 생성기
          </h1>

          {/* Subtitle */}
          <p className="text-neutral-400 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed mb-10 font-medium">
            비서(Gatekeeper) 통과부터 20초 오프닝 후크, 5대 거절 대응, 실전 프롬프터 모드까지!<br />
            <strong className="text-white">Chet Holmes & Daniel Pink 설득 공학</strong> 기반으로 개발된 베테랑 영업 대표의 전화 비밀 노하우.
          </p>

          {/* CTA Button Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={() => handleProtectedAction(onStartInput)}
              className="w-full sm:w-auto bg-white hover:bg-neutral-200 text-neutral-950 font-black text-base px-8 py-4 rounded-lg shadow-2xl transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-neutral-950" />
              <span>지금 스크립트 무료 생성하기</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => handleProtectedAction(() => onTrySample(samplePresets[0]))}
              className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-800 text-neutral-200 font-extrabold text-base px-6 py-4 rounded-lg border border-neutral-700 shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PlayCircle className="w-5 h-5 text-emerald-400" />
              <span>샘플 스크립트 1초 체험</span>
            </button>
          </div>

          {/* Dedicated Gemini API Key Section */}
          <div className="max-w-3xl mx-auto mb-16 text-left">
            <ApiKeySection
              apiKey={userApiKey}
              isVerified={isKeyVerified}
              onVerifyAndSave={onVerifyAndSaveApiKey}
              onClearKey={onClearApiKey}
              onSuccessProceed={onStartInput}
            />
          </div>

          {/* Core Metrics Strip - Circular Progress Rings (Hypno Gauge Style) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-neutral-800 text-center">
            
            <div className="bg-neutral-900/90 p-5 rounded-xl border border-neutral-800 flex flex-col items-center">
              {/* Circular Gauge 93% */}
              <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-neutral-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-white" strokeWidth="3.5" strokeDasharray="93, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute text-sm font-black text-white">93%</span>
              </div>
              <div className="text-xs font-bold text-white mt-1">20초 내</div>
              <div className="text-[11px] text-neutral-400 font-medium mt-0.5">오프닝 고객 호기심 후크</div>
            </div>

            <div className="bg-neutral-900/90 p-5 rounded-xl border border-neutral-800 flex flex-col items-center">
              {/* Circular Gauge 100% */}
              <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-neutral-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-amber-400" strokeWidth="3.5" strokeDasharray="100, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute text-xs font-black text-amber-400">100%</span>
              </div>
              <div className="text-xs font-bold text-white mt-1">100% 방어</div>
              <div className="text-[11px] text-neutral-400 font-medium mt-0.5">한국 5대 거절 패턴 방어</div>
            </div>

            <div className="bg-neutral-900/90 p-5 rounded-xl border border-neutral-800 flex flex-col items-center">
              {/* Circular Gauge 89% */}
              <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-neutral-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-emerald-400" strokeWidth="3.5" strokeDasharray="89, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute text-xs font-black text-emerald-400">3.8x</span>
              </div>
              <div className="text-xs font-bold text-white mt-1">3.8배 상승</div>
              <div className="text-[11px] text-neutral-400 font-medium mt-0.5">미팅 수락율 평균 상승</div>
            </div>

            <div className="bg-neutral-900/90 p-5 rounded-xl border border-neutral-800 flex flex-col items-center">
              {/* Circular Gauge Realtime */}
              <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-neutral-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-purple-400" strokeWidth="3.5" strokeDasharray="95, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute text-[10px] font-black text-purple-300 uppercase">LIVE</span>
              </div>
              <div className="text-xs font-bold text-white mt-1">실시간가이드</div>
              <div className="text-[11px] text-neutral-400 font-medium mt-0.5">텔레프롬프터 통화 가이드</div>
            </div>

          </div>

        </div>
      </section>

      {/* PAIN POINTS: 왜 기존 콜 스크립트는 실패하는가? */}
      <section className="py-20 bg-white text-neutral-900 px-4 sm:px-6 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
              Cold Calling Reality
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-neutral-950 mt-3 tracking-tight">
              왜 기존 영업 스크립트는 매번 "관심 없습니다"로 끝날까요?
            </h2>
            <p className="text-neutral-600 text-sm mt-2 max-w-2xl mx-auto font-medium">
              해외 번역본이나 일방적인 제품 자랑식 콜은 한국 기업 담당자에게 반감만 일으킵니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-200 hover:border-black transition shadow-xs">
              <div className="w-12 h-12 rounded-full bg-neutral-950 text-white font-black text-base flex items-center justify-center mb-6 shadow-md">
                01
              </div>
              <h3 className="font-black text-lg text-neutral-950 mb-3">
                비서(Gatekeeper) 장벽 통과 실패
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                "담당자 계신가요?"라고 묻는 순간 영업 전화임을 감지하고 "이메일로 보내주세요"라며 차단당합니다.
              </p>
            </div>

            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-200 hover:border-black transition shadow-xs">
              <div className="w-12 h-12 rounded-full bg-neutral-950 text-white font-black text-base flex items-center justify-center mb-6 shadow-md">
                02
              </div>
              <h3 className="font-black text-lg text-neutral-950 mb-3">
                거절 시 당황하여 반박함
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                "지금 쓰고 있는 게 있어요"라는 반응에 "저희가 훨씬 좋은인데요"라며 우기다가 고객의 체면을 건드리고 콜이 종료됩니다.
              </p>
            </div>

            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-200 hover:border-black transition shadow-xs">
              <div className="w-12 h-12 rounded-full bg-neutral-950 text-white font-black text-base flex items-center justify-center mb-6 shadow-md">
                03
              </div>
              <h3 className="font-black text-lg text-neutral-950 mb-3">
                전화 연결 후 말문이 막힘
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                담당자가 연결되어도 말하는 속도 조절, 호흡 위치, 다음 단계 질문을 놓쳐 어버버하다가 주도권을 빼앗깁니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES: K-Sales만의 6가지 솔루션 */}
      <section className="py-20 bg-[#111111] text-white border-b border-neutral-800 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-neutral-400 bg-neutral-900 px-3.5 py-1 rounded-full uppercase tracking-widest border border-neutral-700">
              Key Strengths & Features
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-3 tracking-tight">
              K-Sales Call Script Builder의 6가지 핵심 차별점
            </h2>
            <p className="text-neutral-400 text-sm mt-2 max-w-2xl mx-auto font-medium">
              한국 기업 세일즈 환경에 즉시 적용 가능한 베테랑 영업 대표의 실전 스크립트 아키텍처
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <ShieldCheck className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                Phase 0: 문지기 우회 스크립트
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                비서/수신인에게 세일즈처럼 보이지 않고 "담당자님의 기존 업무 관련 전달"처럼 당당하게 연결받는 특수 화법.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <Zap className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                20초 오프닝 후크 (The Hook)
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                첫 20초 안에 상대방 업무의 치명적인 정량적 이슈를 제기하여 수신을 끊지 못하게 호기심을 극대화합니다.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <ShieldAlert className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                한국형 5대 거절 대응 완비
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                "이메일로 먼저 보내주세요", "바쁩니다", "쓰고 있는 게 있어요" 등 5대 거절 패턴에 대한 공감형 전환 화법 제공.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <PlayCircle className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                실전 프롬프터 모드 (Teleprompter)
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                통화 시작과 함께 1초 타이머 작동, 호흡 위치(/)와 억양 강조(★)를 실시간 화면으로 보며 완벽한 콜 수행.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <Bot className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                AI 실시간 스크립트 보완 (Refine)
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                "더 명확한 수치를 추가해줘"와 같은 피드백을 자연어로 전달하면 이전 장점을 유지하며 실시간 보완.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-500 transition shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-white text-neutral-950 flex items-center justify-center mb-4 shadow-sm font-bold">
                <Award className="w-5 h-5 text-neutral-950" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">
                자가 평가표 (Rubric System)
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                생성된 스크립트가 영업 목표에 부합하는지 10점 만점 기준의 자가 검증 보고서를 자동 함께 제공합니다.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SAMPLE PRESETS: 업종별 클릭 한번 체험 */}
      <section className="py-20 bg-white text-neutral-900 px-4 sm:px-6 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-neutral-600 bg-neutral-100 px-3.5 py-1 rounded-full uppercase tracking-widest border border-neutral-200">
              Ready-To-Use B2B Presets
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-neutral-950 mt-3 tracking-tight">
              업종별 템플릿으로 1초 만에 체험해보세요
            </h2>
            <p className="text-neutral-600 text-sm mt-1 font-medium">
              원하는 업종을 클릭하면 인풋이 자동 채워지며 고품질 스크립트를 즉시 생성할 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {samplePresets.map((item, idx) => (
              <div
                key={idx}
                className="bg-neutral-50 rounded-xl p-7 border border-neutral-200 hover:border-neutral-900 shadow-xs flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-neutral-950 text-white">
                      {item.badge}
                    </span>
                    <span className="text-xs font-bold text-neutral-500">{item.title}</span>
                  </div>

                  <h3 className="font-black text-xl text-neutral-950 mb-1">
                    {item.productName}
                  </h3>
                  <p className="text-xs text-neutral-500 mb-5 font-medium">{item.subtitle}</p>

                  <div className="space-y-2 text-xs text-neutral-800 bg-white p-4 rounded-lg border border-neutral-200 mb-6 font-medium shadow-xs">
                    <div><strong>👤 타겟:</strong> {item.targetPersona}</div>
                    <div><strong>🎯 목표:</strong> {item.callGoal}</div>
                    <div className="text-neutral-500 italic mt-2 pt-2 border-t border-neutral-100">"{item.desc}"</div>
                  </div>
                </div>

                <button
                  onClick={() => handleProtectedAction(() => onTrySample(item))}
                  className="w-full bg-neutral-950 hover:bg-black text-white font-bold text-xs py-3.5 rounded-md flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>이 템플릿으로 스크립트 생성</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW: 3단계 사용법 */}
      <section className="py-20 bg-[#0a0a0a] text-white px-4 sm:px-6 border-b border-neutral-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-neutral-400 bg-neutral-900 px-3.5 py-1 rounded-full uppercase tracking-widest border border-neutral-700">
              Simple 3-Step Guide
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-3 tracking-tight">
              쉽고 명확한 3단계 스크립트 활용 가이드
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            <div className="bg-neutral-900/90 p-8 rounded-xl border border-neutral-800 text-center relative">
              <div className="w-14 h-14 rounded-full bg-white text-neutral-950 font-black text-xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                1
              </div>
              <h3 className="font-bold text-lg text-white mb-2">기초 정보 입력</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                제품명, 핵심 고객 타겟층(CFO, 마케팅팀장 등), 전화 통화의 구체적 미팅 목표를 입력합니다.
              </p>
            </div>

            <div className="bg-neutral-900/90 p-8 rounded-xl border border-neutral-800 text-center relative">
              <div className="w-14 h-14 rounded-full bg-white text-neutral-950 font-black text-xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                2
              </div>
              <h3 className="font-bold text-lg text-white mb-2">AI 맞춤 스크립트 검토</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                5개 단계별 실전 대화 카드, 5대 거절 대응, 자가 검증 점수를 확인하고 필요시 피드백을 전달합니다.
              </p>
            </div>

            <div className="bg-neutral-900/90 p-8 rounded-xl border border-neutral-800 text-center relative">
              <div className="w-14 h-14 rounded-full bg-emerald-400 text-neutral-950 font-black text-xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                3
              </div>
              <h3 className="font-bold text-lg text-white mb-2">실전 프롬프터 모드 실행</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-medium">
                '실전 콜 모드' 버튼을 누르고 화면의 호흡과 강조 포인트를 보며 영업 전화 미팅을 성사시킵니다.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-neutral-50 text-neutral-900 px-4 sm:px-6 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-neutral-950 tracking-tight">
              자주 묻는 질문 (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-xs">
              <h3 className="font-bold text-base text-neutral-950 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-neutral-950" />
                <span>해외 템플릿 기반 스크립트와 무엇이 다른가요?</span>
              </h3>
              <p className="text-xs text-neutral-600 mt-2 pl-7 leading-relaxed font-medium">
                해외 스크립트는 다이렉트하고 직설적인 설득을 강조하지만, 한국 기업 환경에서는 비서(Gatekeeper)의 경계와 상급자 보고 명분이 매우 중요합니다. 본 생성기는 한국 B2B 비즈니스 매너와 거절 예방 화법을 기본 장착하고 있습니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-xs">
              <h3 className="font-bold text-base text-neutral-950 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-neutral-950" />
                <span>영업 경험이 없는 신입사원도 바로 활용할 수 있나요?</span>
              </h3>
              <p className="text-xs text-neutral-600 mt-2 pl-7 leading-relaxed font-medium">
                네! '실전 콜 모드(Teleprompter)' 기능이 제공되므로 전화 연결 시 몇 초 동안 어떤 멘트를 해야 하는지, 상대방이 거절할 때 어떤 말을 해야 할지 화면에 즉각 표시되어 신입 영업 대표도 베테랑처럼 콜을 진행할 수 있습니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-xs">
              <h3 className="font-bold text-base text-neutral-950 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-neutral-950" />
                <span>스크립트 생성 후 수정이나 완성이 가능한가요?</span>
              </h3>
              <p className="text-xs text-neutral-600 mt-2 pl-7 leading-relaxed font-medium">
                생성된 문서 화면에서 'AI 스크립트 수정' 버튼을 눌러 원하는 피드백(예: "더 공손한 어조로 수정해줘", "가격 반론에 대한 스크립트 추가해줘")을 자유롭게 요청할 수 있으며 수정 이력이 자동 기록됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL BOTTOM CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-neutral-900 rounded-2xl p-8 sm:p-14 text-white text-center border border-neutral-800 shadow-2xl relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-black mb-4 tracking-tight">
            오늘 콜 영업의 전환율을 바꿔보세요!
          </h2>
          <p className="text-neutral-400 text-xs sm:text-base max-w-xl mx-auto mb-10 font-medium leading-relaxed">
            10초 만에 완벽한 한국형 B2B 세일즈 전화 스크립트를 생성하고, 자신감 있게 미팅을 약속하세요.
          </p>

          <button
            onClick={() => handleProtectedAction(onStartInput)}
            className="bg-white hover:bg-neutral-200 text-neutral-950 font-black text-sm sm:text-base px-8 py-4 rounded-lg shadow-2xl transition transform hover:-translate-y-0.5 inline-flex items-center space-x-2 cursor-pointer"
          >
            <PhoneCall className="w-5 h-5 text-neutral-950" />
            <span>지금 무료 세일즈 스크립트 생성하기</span>
          </button>
        </div>
      </section>

    </div>
  );
};
