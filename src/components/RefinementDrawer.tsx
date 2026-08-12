import React, { useState } from 'react';
import { ScriptInputData } from '../types';
import { Edit3, Sparkles, X, ArrowRight, MessageSquare, History } from 'lucide-react';

interface RefinementDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentScript: string;
  inputs: ScriptInputData;
  onRefineSuccess: (refinedScript: string) => void;
  userApiKey?: string;
}

export const RefinementDrawer: React.FC<RefinementDrawerProps> = ({
  isOpen,
  onClose,
  currentScript,
  inputs,
  onRefineSuccess,
  userApiKey,
}) => {
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    '오프닝 20초 후크 문구를 동종 업종 사회적 증거 중심으로 더 강렬하게 만들어줘',
    '우회적 거절("메일로 보내주세요")의 설득 논리를 더 보완해줘',
    '소프트 클로징에서 부담 없는 15분 온라인 미팅을 제안하도록 수정해줘',
    '문지기 통과 스크립트에서 총무팀 연결 시 표현을 더 깔끔하게 다듬어줘',
    '수치적 성과와 레퍼런스 언급을 전면에 극대화해줘',
  ];

  const handleRefine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/refine-script', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(userApiKey ? { 'x-gemini-api-key': userApiKey } : {})
        },
        body: JSON.stringify({
          currentScript,
          userFeedback: feedback,
          inputs,
          apiKey: userApiKey,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '수정 요청 실패');
      }

      onRefineSuccess(data.script);
      setFeedback('');
      onClose();
    } catch (err: any) {
      alert(err.message || '스크립트 수정 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs transition-opacity font-sans">
      <div className="w-full max-w-lg bg-[#0a0a0a] border-l border-neutral-800 text-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-lg bg-white text-neutral-950 flex items-center justify-center font-black">
                <Edit3 className="w-5 h-5 text-neutral-950" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">AI 스크립트 커스텀 수정</h3>
                <p className="text-xs text-neutral-400">요청사항 반영 후 CHANGE LOG 📝 자동 부착</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Feedback Suggestions */}
          <div className="space-y-2 mb-6">
            <label className="text-xs font-extrabold text-amber-400 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>자주 요청하는 수정 프롬프트:</span>
            </label>
            <div className="space-y-2">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFeedback(prompt)}
                  className="w-full text-left p-3 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-500 text-xs text-neutral-300 font-medium transition line-clamp-2 cursor-pointer"
                >
                  💬 {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleRefine} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-200 mb-1.5">
                수정하고 싶은 구체적인 내용을 적어주세요:
              </label>
              <textarea
                required
                rows={5}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="예시: Phase 1 오프닝에서 예절 표현을 더 강조하고, Phase 4 거절 대응에서 '지금 쓰고 있는 게 있어요'에 대한 추가 반론 스크립트를 보완해줘."
                className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-hidden font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !feedback.trim()}
              className={`w-full py-3.5 px-4 rounded-lg font-black text-sm transition shadow-xl flex items-center justify-center space-x-2 cursor-pointer ${
                isLoading || !feedback.trim()
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : 'bg-white hover:bg-neutral-200 text-neutral-950'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                  <span>스크립트 재구성 및 자가 평가 중...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>수정본 생성하기 (CHANGE LOG 📝 자동 반영)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-neutral-800 text-[11px] text-neutral-400 flex items-center space-x-2 font-medium">
          <History className="w-4 h-4 text-neutral-500" />
          <span>수정할 때마다 이전 스크립트의 강점은 유지되며 변경사항이 기록됩니다.</span>
        </div>

      </div>
    </div>
  );
};

