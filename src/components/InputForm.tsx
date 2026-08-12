import React, { useState } from 'react';
import { ScriptInputData } from '../types';
import { PRESET_TEMPLATES } from '../data/presets';
import { Sparkles, HelpCircle, ArrowRight, Zap, Target, ShieldAlert, Flag, Volume2, CheckCircle2, RotateCcw } from 'lucide-react';

interface InputFormProps {
  onSubmit: (inputs: ScriptInputData) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<ScriptInputData>({
    productInfo: '',
    targetPersona: '',
    top3Objections: '',
    callGoal: '30분 미팅 예약 (또는 온라인 데모 시연)',
    brandTone: '신뢰감 있는 전문 컨설턴트형 (차분하고 격식 갖춘 톤)',
  });

  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  const handleSelectPreset = (presetId: string) => {
    const found = PRESET_TEMPLATES.find((p) => p.id === presetId);
    if (found) {
      setFormData(found.inputs);
      setActivePresetId(presetId);
    }
  };

  const handleChange = (field: keyof ScriptInputData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setActivePresetId(null);
  };

  const handleReset = () => {
    setFormData({
      productInfo: '',
      targetPersona: '',
      top3Objections: '',
      callGoal: '30분 미팅 예약 (또는 온라인 데모 시연)',
      brandTone: '신뢰감 있는 전문 컨설턴트형 (차분하고 격식 갖춘 톤)',
    });
    setActivePresetId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productInfo.trim() || !formData.targetPersona.trim() || !formData.top3Objections.trim()) {
      alert('필수 정보(제품 정보, 타겟 페르소나, 주요 거절 패턴)를 모두 입력해 주세요.');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      
      {/* Top Banner & Preset Chips */}
      <div className="bg-[#0a0a0a] rounded-xl p-6 text-white border border-neutral-800 shadow-2xl mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-white text-neutral-950 uppercase tracking-wider">
                빠른 시작 템플릿
              </span>
              <h2 className="text-lg font-bold text-white tracking-tight">기초 정보 수집 (Presets)</h2>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              아래 템플릿을 클릭하면 베테랑 세일즈 스크립트 작성을 위한 예시 데이터가 자동으로 세팅됩니다.
            </p>
          </div>

          {activePresetId && (
            <button
              onClick={handleReset}
              className="flex items-center space-x-1 text-xs text-neutral-300 hover:text-white bg-neutral-900 px-3 py-1.5 rounded border border-neutral-700 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>입력 초기화</span>
            </button>
          )}
        </div>

        {/* Preset Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {PRESET_TEMPLATES.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`text-left p-3.5 rounded-lg border transition-all text-xs flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-white text-neutral-950 border-white ring-2 ring-neutral-400 shadow-lg font-bold'
                    : 'bg-neutral-900/90 border-neutral-800 text-neutral-200 hover:border-neutral-500 hover:bg-neutral-800'
                }`}
              >
                <div>
                  <div className={`font-black text-sm mb-0.5 flex items-center justify-between ${isSelected ? 'text-neutral-950' : 'text-white'}`}>
                    <span>{preset.title.split(' ')[0]}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-neutral-950" />}
                  </div>
                  <div className={`text-[11px] font-medium line-clamp-1 ${isSelected ? 'text-neutral-800' : 'text-neutral-300'}`}>{preset.title}</div>
                  <div className={`text-[10px] mt-1 line-clamp-2 ${isSelected ? 'text-neutral-600' : 'text-neutral-400'}`}>{preset.subtitle}</div>
                </div>
                <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded w-fit border ${isSelected ? 'bg-neutral-950 text-white border-neutral-900' : 'bg-neutral-950 text-neutral-300 border-neutral-800'}`}>
                  {preset.category}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl border border-neutral-200 p-6 sm:p-8 space-y-8 text-neutral-900">
        <div className="border-b border-neutral-200 pb-4">
          <h2 className="text-xl font-black text-neutral-950 flex items-center space-x-2 tracking-tight">
            <Zap className="w-6 h-6 text-neutral-950" />
            <span>기초 정보 수집 (Input)</span>
          </h2>
          <p className="text-xs text-neutral-600 mt-1 font-medium">
            한국 B2B 세일즈 심리학에 맞춰 문지기 통과, 5대 거절 대응, 소프트 클로징을 정교하게 설계하기 위한 필수 항목입니다.
          </p>
        </div>

        {/* 1. 제품 및 서비스 정보 */}
        <div className="space-y-2">
          <label className="flex items-center justify-between font-extrabold text-neutral-900 text-sm">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded bg-neutral-950 text-white font-black text-xs flex items-center justify-center">1</span>
              <span>제품 및 서비스 정보 <span className="text-rose-600 font-extrabold">* (필수)</span></span>
            </div>
            <span className="text-xs text-neutral-500 font-normal">경제적/시간적 이득 및 국내 레퍼런스</span>
          </label>
          <div className="relative">
            <textarea
              required
              rows={4}
              value={formData.productInfo}
              onChange={(e) => handleChange('productInfo', e.target.value)}
              placeholder={`예시:\n법인용 HR 업무 자동화 소프트웨어 'Auto-Flow'\n- 가장 큰 이득: 근태관리, 급여정산 연동으로 업무시간 월 40% 단축 및 오류 0%\n- 보유 국내 레퍼런스: OOO제약, OOO물류 등 국내 중견기업 120개사 도입 완료`}
              className="w-full px-4 py-3 rounded border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition font-medium"
            />
          </div>
          <p className="text-xs text-neutral-500 flex items-center space-x-1 font-medium">
            <HelpCircle className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
            <span>팁: 수치화된 성과(예: 40% 시간 단축)와 동종 업종 유명 납품 사례를 포함하면 가치 제안 파워가 극대화됩니다.</span>
          </p>
        </div>

        {/* 2. 타겟 페르소나 */}
        <div className="space-y-2">
          <label className="flex items-center justify-between font-extrabold text-neutral-900 text-sm">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded bg-neutral-950 text-white font-black text-xs flex items-center justify-center">2</span>
              <span>타겟 페르소나 <span className="text-rose-600 font-extrabold">* (필수)</span></span>
            </div>
            <span className="text-xs text-neutral-500 font-normal">통화상대 직책/업종/고민거리/결재권자</span>
          </label>
          <textarea
            required
            rows={3}
            value={formData.targetPersona}
            onChange={(e) => handleChange('targetPersona', e.target.value)}
            placeholder={`예시:\n- 주요 통화 상대: 중견기업 인사팀/총무팀 과장 또는 차장\n- 주요 고민거리: 수작업 급여 정산 오류, 수작업 근태 집계 피로감\n- 최종 결재권자: 인사팀장 및 경영지원본부장`}
            className="w-full px-4 py-3 rounded border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition font-medium"
          />
          <p className="text-xs text-neutral-500 flex items-center space-x-1 font-medium">
            <Target className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
            <span>팁: 실무자와 결재권자가 다를 경우, 실무 담당자의 내부 보고 부담을 덜어주는 스크립트가 설계됩니다.</span>
          </p>
        </div>

        {/* 3. 한국형 주요 거절 패턴 TOP 3 */}
        <div className="space-y-2">
          <label className="flex items-center justify-between font-extrabold text-neutral-900 text-sm">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded bg-neutral-950 text-white font-black text-xs flex items-center justify-center">3</span>
              <span>한국형 주요 거절 패턴 TOP 3 <span className="text-rose-600 font-extrabold">* (필수)</span></span>
            </div>
            <span className="text-xs text-neutral-500 font-normal">현장에서 실제로 가장 많이 듣는 거절</span>
          </label>
          <textarea
            required
            rows={3}
            value={formData.top3Objections}
            onChange={(e) => handleChange('top3Objections', e.target.value)}
            placeholder={`예시:\n1) "메일로 관련 자료 보내주시면 검토해 볼게요"\n2) "지금 쓰고 있는 다른 시스템이 있어서 괜찮습니다"\n3) "상반기 예산이 없어서 도입이 어려워요"`}
            className="w-full px-4 py-3 rounded border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition font-medium"
          />
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-[11px] font-bold text-neutral-600">자주 쓰이는 거절 예시:</span>
            {['"메일로 보내주세요"', '"지금 예산이 없어요"', '"쓰는 게 있어요"', '"바빠서요"', '"담당자 없어요"'].map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!formData.top3Objections.includes(sample)) {
                    const updated = formData.top3Objections ? `${formData.top3Objections}\n${sample}` : sample;
                    handleChange('top3Objections', updated);
                  }
                }}
                className="text-[11px] bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold px-2.5 py-1 rounded border border-neutral-200 transition cursor-pointer"
              >
                + {sample}
              </button>
            ))}
          </div>
        </div>

        {/* 4. 통화 목표 & 5. 브랜드 톤 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* 통화 목표 */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 font-bold text-neutral-900 text-sm">
              <Flag className="w-4 h-4 text-neutral-900" />
              <span>4. 통화 목표 (선택 / 기본값 준수)</span>
            </label>
            <select
              value={formData.callGoal}
              onChange={(e) => handleChange('callGoal', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-950 text-sm text-neutral-900 outline-none font-medium"
            >
              <option value="30분 미팅 예약 (또는 온라인 화면 공유 데모)">30분 미팅 예약 (또는 온라인 화면 공유 데모)</option>
              <option value="무료 현장 진단 및 컨설팅 약속">무료 현장 진단 및 컨설팅 약속</option>
              <option value="맞춤 무료 샘플/체험판 제공 및 안내 전화 확정">맞춤 무료 샘플/체험판 제공 및 안내 전화 확정</option>
              <option value="핵심 자료 발송 후 2차 통화 날짜 확정">핵심 자료 발송 후 2차 통화 날짜 확정</option>
              <option value="직접 가입 또는 수주 연결">직접 가입 또는 수주 연결</option>
            </select>
          </div>

          {/* 브랜드 톤 */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 font-bold text-neutral-900 text-sm">
              <Volume2 className="w-4 h-4 text-neutral-900" />
              <span>5. 브랜드 톤 (선택 / 기본값 준수)</span>
            </label>
            <select
              value={formData.brandTone}
              onChange={(e) => handleChange('brandTone', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-neutral-950 text-sm text-neutral-900 outline-none font-medium"
            >
              <option value="신뢰감 있는 전문 컨설턴트형 (차분하고 격식 갖춘 톤)">신뢰감 있는 전문 컨설턴트형 (차분/격식/신뢰)</option>
              <option value="활기차고 친근한 해결사형 (밝고 센스 있는 대화형 톤)">활기차고 친근한 해결사형 (밝고 에너지 있는 대화형)</option>
              <option value="데이터 중심의 분석가형 (수치와 사례 중심의 리스크 선제시)">데이터 중심의 분석가형 (수치/사례/Challenger approach)</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-neutral-200">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-lg text-sm font-black text-white transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer ${
              isLoading
                ? 'bg-neutral-800 cursor-wait'
                : 'bg-neutral-950 hover:bg-black shadow-neutral-900/20'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>한국 B2B 세일즈 스크립트 작성 중... (문지기 통과 & 5대 거절 분석 중)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>한국형 세일즈 전화 스크립트 생성하기</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>

        {/* Korean Sales Method Info Card */}
        <div className="bg-neutral-900 text-neutral-200 rounded-lg p-5 border border-neutral-800 text-xs space-y-2">
          <div className="font-bold text-white flex items-center space-x-1.5 text-sm">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>💡 베테랑 가이드: 한국 B2B 전화 영업 4대 설계 원칙</span>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-neutral-300 font-medium">
            <li><strong>사회적 증거 선행</strong>: "저희가 같은 업종 OO사·OO사와 함께 진행하고 있는데..." 오프닝 즉시 배치</li>
            <li><strong>Challenger 접근</strong>: 미처 인식하지 못한 업계 트렌드 및 과중 리스크 선제시</li>
            <li><strong>공감 선행 원칙</strong>: "맞습니다, 많은 분들이 그렇게 말씀하십니다" 체면 보호 후 설득 전환</li>
            <li><strong>소프트 클로징</strong>: "30분 미팅", "15분 화면공유", "자료 발송" 등 부담 없는 다음 단계 제안</li>
          </ul>
        </div>
      </form>
    </div>
  );
};

