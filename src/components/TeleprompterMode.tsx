import React, { useState, useEffect } from 'react';
import { GeneratedScript, ObjectionItem } from '../types';
import { 
  Play, Pause, RotateCcw, ChevronLeft, ChevronRight, 
  ShieldAlert, PhoneCall, CheckCircle2, Clock, Volume2, Sparkles, MessageSquare
} from 'lucide-react';

interface TeleprompterModeProps {
  script: GeneratedScript;
  onClose: () => void;
}

export const TeleprompterMode: React.FC<TeleprompterModeProps> = ({ script, onClose }) => {
  const [activeStage, setActiveStage] = useState<number>(1); // 0: Phase 0, 1: Phase 1, 2: Phase 2, 3: Phase 3, 4: Phase 4, 5: Phase 5
  const [selectedObjection, setSelectedObjection] = useState<ObjectionItem | null>(null);

  // Call timer state
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = () => {
    setIsTimerRunning(true);
  };

  const handlePauseCall = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
  };

  const stages = [
    { title: 'Phase 0: 문지기 통과', short: 'Phase 0 문지기', content: script.parsedPhases.phase0Gatekeeper },
    { title: 'Phase 1: 오프닝 후크', short: 'Phase 1 오프닝', content: script.parsedPhases.phase1Hook },
    { title: 'Phase 2: 페인포인트 진단', short: 'Phase 2 진단', content: script.parsedPhases.phase2Discovery },
    { title: 'Phase 3: 가치 제안', short: 'Phase 3 피치', content: script.parsedPhases.phase3Pitch },
    { title: 'Phase 4: 5대 거절 대응', short: 'Phase 4 거절대응', content: null }, // Handled specially
    { title: 'Phase 5: 소프트 클로징', short: 'Phase 5 클로징', content: script.parsedPhases.phase5Closing },
  ];

  // Helper to format teleprompter text by highlighting '/' as breathing pauses and '★' as emphasis callouts
  const renderFormattedTeleprompterText = (text?: string) => {
    if (!text) return <p className="text-slate-400 italic">내용을 불러오는 중입니다...</p>;

    const lines = text.split('\n');
    return (
      <div className="space-y-4 font-sans">
        {lines.map((line, lIdx) => {
          if (!line.trim()) return null;

          // Headers
          if (line.startsWith('#') || line.startsWith('**[Phase')) {
            return (
              <h3 key={lIdx} className="text-lg font-bold text-blue-300 border-b border-slate-700 pb-1 mt-4">
                {line.replace(/#/g, '').replace(/\*\*/g, '').trim()}
              </h3>
            );
          }

          return (
            <p key={lIdx} className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed bg-[#1E293B] p-4 rounded-lg border border-slate-700 shadow-sm">
              {line.split(' ').map((word, wIdx) => {
                if (word === '/') {
                  return (
                    <span key={wIdx} className="inline-flex items-center px-2 py-0.5 mx-1 rounded text-xs font-black bg-slate-700 text-blue-300 border border-slate-600">
                      / (숨 고르기)
                    </span>
                  );
                }
                if (word.includes('★')) {
                  return (
                    <span key={wIdx} className="font-black text-amber-300 bg-slate-800 px-1.5 py-0.5 rounded border border-amber-500/50 mx-0.5 shadow-xs">
                      {word}
                    </span>
                  );
                }
                return word + ' ';
              })}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 pb-12 font-sans">
      
      {/* Top Teleprompter Live Header */}
      <div className="bg-[#0a0a0a] border-b border-neutral-800 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-xs text-neutral-300 font-bold border border-neutral-800 transition cursor-pointer"
            >
              ← 문서 보기로 돌아가기
            </button>
            <div className="h-4 w-px bg-neutral-800" />
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h2 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                실전 콜 모드 (Live Teleprompter)
              </h2>
            </div>
          </div>

          {/* Call Timer Bar */}
          <div className="flex items-center space-x-3 bg-neutral-900 px-4 py-1.5 rounded-lg border border-neutral-800">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-base font-bold text-emerald-400">{formatTimer(timerSeconds)}</span>

            {!isTimerRunning ? (
              <button
                onClick={handleStartCall}
                className="flex items-center space-x-1 text-xs bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-black px-2.5 py-1 rounded transition cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>통화 시작</span>
              </button>
            ) : (
              <button
                onClick={handlePauseCall}
                className="flex items-center space-x-1 text-xs bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black px-2.5 py-1 rounded transition cursor-pointer"
              >
                <Pause className="w-3 h-3 fill-current" />
                <span>일시정지</span>
              </button>
            )}

            <button
              onClick={handleResetTimer}
              className="p-1 text-neutral-400 hover:text-white transition cursor-pointer"
              title="타이머 리셋"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Phase Stage Tabs Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-none pb-2 pt-1 border-t border-neutral-800">
          <div className="flex items-center space-x-2 min-w-max">
            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStage(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-white text-neutral-950 shadow-md font-black'
                      : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  <span className={`w-5 h-5 rounded text-[10px] flex items-center justify-center font-black ${isActive ? 'bg-neutral-950 text-white' : 'bg-neutral-950 text-neutral-400'}`}>
                    {idx}
                  </span>
                  <span>{stage.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Teleprompter Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
        
        {/* Quick Objection Top Finder Bar */}
        {script.parsedPhases.phase4Objections && script.parsedPhases.phase4Objections.length > 0 && (
          <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 mb-6 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>통화 중 즉시 거절 대응 Quick Finder</span>
              </div>
              <span className="text-[11px] text-slate-400">고객이 거절 시 해당 버튼을 클릭하세요</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {script.parsedPhases.phase4Objections.map((obj, idx) => {
                const isSelected = selectedObjection?.pattern === obj.pattern;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedObjection(isSelected ? null : obj);
                      setActiveStage(4); // Jump to phase 4
                    }}
                    className={`p-2.5 rounded border text-left text-xs font-bold transition ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-300 ring-2 ring-amber-400'
                        : 'bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-500 hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-[10px] text-slate-400 font-semibold">{obj.pattern}</div>
                    <div className="text-xs truncate font-extrabold mt-0.5">{obj.koreanExpression}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Objection Detailed Floating Alert Box */}
        {selectedObjection && (
          <div className="bg-slate-900 border-2 border-amber-500/80 rounded-xl p-5 mb-6 shadow-2xl text-amber-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700 mb-3">
              <div className="flex items-center space-x-2">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-2 py-0.5 rounded">
                  {selectedObjection.pattern}
                </span>
                <span className="font-extrabold text-base text-amber-200">
                  고객 표현: "{selectedObjection.koreanExpression}"
                </span>
              </div>
              <button
                onClick={() => setSelectedObjection(null)}
                className="text-xs text-amber-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700"
              >
                닫기 ✕
              </button>
            </div>

            <div className="text-xs text-amber-300 font-semibold mb-2">
              🧠 심리적 의미: {selectedObjection.psychology}
            </div>

            <div className="bg-[#1E293B] border border-amber-500/40 rounded p-4 text-base sm:text-lg font-bold text-white leading-relaxed">
              <span className="text-amber-400 font-black block text-xs mb-1">★ 심리적 공감 후 전환 스크립트:</span>
              {selectedObjection.script}
            </div>
          </div>
        )}

        {/* Stage Content Card */}
        <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6 sm:p-10 shadow-2xl min-h-[400px] flex flex-col justify-between">
          
          <div>
            {/* Stage Title */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-700 mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center space-x-3">
                <span className="w-8 h-8 rounded bg-[#3B82F6] text-white flex items-center justify-center text-sm font-black shadow-sm">
                  {activeStage}
                </span>
                <span>{stages[activeStage].title}</span>
              </h2>

              <div className="text-xs text-slate-400 flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-[#3B82F6]" />
                <span>격식 있는 예절과 명확한 톤 유지</span>
              </div>
            </div>

            {/* Stage Content */}
            {activeStage === 4 ? (
              /* Phase 4 Special Objections Render */
              <div className="space-y-4">
                <div className="bg-blue-950/60 border border-blue-800/50 p-4 rounded text-xs text-blue-200 mb-4">
                  💡 <strong>공감 선행 원칙 (Empathy First)</strong>: 거절 시 절대 반박하지 말고 "맞습니다, 많은 분들이 그렇게 말씀하십니다"로 시작하여 고객의 체면을 보호한 뒤 자연스럽게 전환하세요.
                </div>

                <div className="space-y-3">
                  {script.parsedPhases.phase4Objections?.map((obj, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-700 rounded-lg p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800 mb-2">
                        <span className="font-extrabold text-amber-400 text-sm">{obj.pattern} — "{obj.koreanExpression}"</span>
                        <span className="text-xs text-slate-400 font-medium">심리: {obj.psychology}</span>
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-slate-100 leading-relaxed pt-1">
                        {obj.script}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Normal Teleprompter Stage Text */
              renderFormattedTeleprompterText(stages[activeStage].content)
            )}
          </div>

          {/* Bottom Stage Navigation Buttons */}
          <div className="pt-8 border-t border-slate-700 flex items-center justify-between mt-8">
            <button
              disabled={activeStage === 0}
              onClick={() => setActiveStage((prev) => Math.max(0, prev - 1))}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded font-bold text-xs sm:text-sm transition ${
                activeStage === 0
                  ? 'bg-slate-900 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>이전 단계</span>
            </button>

            <span className="text-xs text-slate-400 font-semibold hidden sm:inline">
              단계 {activeStage + 1} / {stages.length}
            </span>

            <button
              disabled={activeStage === stages.length - 1}
              onClick={() => setActiveStage((prev) => Math.min(stages.length - 1, prev + 1))}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded font-bold text-xs sm:text-sm transition ${
                activeStage === stages.length - 1
                  ? 'bg-slate-900 text-slate-600 cursor-not-allowed'
                  : 'bg-[#3B82F6] hover:bg-blue-600 text-white shadow-md'
              }`}
            >
              <span>다음 단계 ({stages[Math.min(stages.length - 1, activeStage + 1)].short})</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

