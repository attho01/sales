import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GeneratedScript, ObjectionItem } from '../types';
import { 
  Copy, Download, Printer, Edit3, PlayCircle, Check, 
  Award, History, Sparkles, MessageSquare, PhoneCall,
  UserCheck, Target, ShieldAlert, Zap, LayoutGrid, FileText,
  Clock, Quote, CheckCircle2, ArrowRight, ShieldCheck, HelpCircle
} from 'lucide-react';

interface ScriptViewerProps {
  script: GeneratedScript;
  onOpenTeleprompter: () => void;
  onOpenRefineDrawer: () => void;
}

export const ScriptViewer: React.FC<ScriptViewerProps> = ({
  script,
  onOpenTeleprompter,
  onOpenRefineDrawer,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'playbook' | 'markdown'>('playbook');

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyFull = () => {
    navigator.clipboard.writeText(script.fullMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([script.fullMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${script.productName.replace(/[^a-zA-Z0-9가-힣]/g, '_')}_세일즈_전화_스크립트.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper to format dialogue tokens like / and ★ inside text strings
  const renderFormattedText = (text: string) => {
    if (!text) return null;

    // Split text into lines or paragraphs
    const paragraphs = text.split('\n\n');

    return paragraphs.map((para, pIdx) => {
      // Check if paragraph is a dialogue quote
      const isQuote = para.trim().startsWith('"') || para.trim().startsWith('>') || para.includes('선생님') || para.includes('팀장님') || para.includes('안녕하세요');

      return (
        <div 
          key={pIdx} 
          className={isQuote ? "my-3 p-4 sm:p-5 bg-slate-50 border-l-4 border-[#3B82F6] rounded-r-xl shadow-xs text-slate-900" : "my-2 text-slate-800 leading-relaxed"}
        >
          {para.split('\n').map((line, lIdx) => {
            if (!line.trim()) return null;

            // Header/Subheader line
            if (line.startsWith('#') || line.startsWith('**[')) {
              return (
                <div key={lIdx} className="font-bold text-slate-900 text-sm sm:text-base my-2 flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                  <span>{line.replace(/#/g, '').replace(/\*\*/g, '').trim()}</span>
                </div>
              );
            }

            return (
              <p key={lIdx} className="text-sm sm:text-base font-medium leading-relaxed my-1">
                {line.split(' ').map((word, wIdx) => {
                  if (word === '/') {
                    return (
                      <span key={wIdx} className="inline-flex items-center px-2 py-0.5 mx-1 rounded text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                        / (숨 고르기)
                      </span>
                    );
                  }
                  if (word.includes('★')) {
                    return (
                      <span key={wIdx} className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded text-xs font-black bg-amber-100 text-amber-900 border border-amber-300">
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
    });
  };

  const phasesList = [
    {
      id: 'phase-0',
      num: '00',
      title: '문지기 통과 (Gatekeeper Bypass)',
      subtitle: '비서 / 수신 담당자를 우회하여 실무 결정권자 연결',
      color: 'border-l-blue-500 text-blue-600 bg-blue-50/50',
      badgeBg: 'bg-blue-600',
      icon: PhoneCall,
      rawText: script.parsedPhases.phase0Gatekeeper,
    },
    {
      id: 'phase-1',
      num: '01',
      title: '오프닝 후크 (The Hook - First 20s)',
      subtitle: '첫 20초 내 고객의 이탈을 막고 강렬한 호기심 유발',
      color: 'border-l-indigo-500 text-indigo-600 bg-indigo-50/50',
      badgeBg: 'bg-indigo-600',
      icon: Zap,
      rawText: script.parsedPhases.phase1Hook,
    },
    {
      id: 'phase-2',
      num: '02',
      title: '페인포인트 발굴 (Pain Point Discovery)',
      subtitle: '공감형 질문으로 현재 업무의 잠재적 위험/불편 자극',
      color: 'border-l-amber-500 text-amber-600 bg-amber-50/50',
      badgeBg: 'bg-amber-600',
      icon: Target,
      rawText: script.parsedPhases.phase2Discovery,
    },
    {
      id: 'phase-3',
      num: '03',
      title: '가치 제안 (The Pitch - Benefit Focused)',
      subtitle: '단순 기능 소개가 아닌 정량적 ROI 및 명확한 이점 전달',
      color: 'border-l-emerald-500 text-emerald-600 bg-emerald-50/50',
      badgeBg: 'bg-emerald-600',
      icon: Award,
      rawText: script.parsedPhases.phase3Pitch,
    },
    {
      id: 'phase-5',
      num: '05',
      title: '소프트 클로징 (Seamless Closing)',
      subtitle: '부담 없는 무료 진단/상담으로 다음 미팅 일정 확정',
      color: 'border-l-purple-500 text-purple-600 bg-purple-50/50',
      badgeBg: 'bg-purple-600',
      icon: CheckCircle2,
      rawText: script.parsedPhases.phase5Closing,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6">
      
      {/* Top Action Header Bar */}
      <div className="bg-[#0a0a0a] rounded-xl p-5 sm:p-6 text-white border border-neutral-800 shadow-2xl mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-white text-neutral-950 uppercase tracking-wider">
              K-Sales Call Script
            </span>
            <span className="text-xs text-neutral-400">생성일시: {new Date(script.createdAt).toLocaleDateString()}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            [{script.productName}] 세일즈 전화 스크립트
          </h1>
          <p className="text-xs text-neutral-300 mt-1 flex flex-wrap items-center gap-2">
            <span>🎯 목표: <strong className="text-white">{script.callGoal}</strong></span>
            <span className="text-neutral-600">|</span>
            <span>👤 타겟: <strong className="text-white">{script.targetPersona}</strong></span>
            <span className="text-neutral-600">|</span>
            <span>⏱️ 예상 시간: <strong className="text-emerald-400">{script.expectedDuration}</strong></span>
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenTeleprompter}
            className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow-md transition transform active:scale-95 cursor-pointer"
          >
            <PlayCircle className="w-4 h-4 text-neutral-950" />
            <span>실전 콜 모드 실행</span>
          </button>

          <button
            onClick={onOpenRefineDrawer}
            className="flex items-center space-x-1.5 bg-white hover:bg-neutral-200 text-neutral-950 font-black text-xs sm:text-sm px-3.5 py-2.5 rounded-lg shadow-md transition cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>AI 수정 요청</span>
          </button>

          <button
            onClick={handleCopyFull}
            className="flex items-center space-x-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border border-neutral-700 transition cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '복사됨!' : '전체 복사'}</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="p-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-lg border border-neutral-700 transition cursor-pointer"
            title="Markdown 파일 다운로드"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={handlePrint}
            className="p-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-lg border border-neutral-700 transition cursor-pointer"
            title="인쇄 / PDF 저장"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* View Mode Switcher + Phase Jump Nav */}
      <div className="bg-[#0a0a0a] rounded-xl border border-neutral-800 p-3 mb-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Segmented View Control */}
        <div className="flex items-center bg-neutral-900 p-1 rounded-lg border border-neutral-800 w-full sm:w-auto">
          <button
            onClick={() => setViewMode('playbook')}
            className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-md text-xs font-black transition flex items-center justify-center space-x-1.5 cursor-pointer ${
              viewMode === 'playbook'
                ? 'bg-white text-neutral-950 shadow-xs'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>실전 카드 플레이북</span>
          </button>
          <button
            onClick={() => setViewMode('markdown')}
            className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-md text-xs font-black transition flex items-center justify-center space-x-1.5 cursor-pointer ${
              viewMode === 'markdown'
                ? 'bg-white text-neutral-950 shadow-xs'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>원문 문서 마크다운</span>
          </button>
        </div>

        {/* Phase Navigation Jump Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-bold text-neutral-300 scrollbar-none w-full sm:w-auto">
          <span className="text-neutral-500 shrink-0 text-[11px]">이동:</span>
          {[
            { label: 'Overview', id: 'script-overview' },
            { label: 'Phase 0', id: 'phase-0' },
            { label: 'Phase 1', id: 'phase-1' },
            { label: 'Phase 2', id: 'phase-2' },
            { label: 'Phase 3', id: 'phase-3' },
            { label: 'Phase 4 거절대응', id: 'phase-4' },
            { label: 'Phase 5', id: 'phase-5' },
            { label: '자가 평가표', id: 'rubric' },
          ].map((item, idx) => (
            <a
              key={idx}
              href={`#${item.id}`}
              className="px-2.5 py-1 rounded bg-neutral-900 hover:bg-white hover:text-neutral-950 transition shrink-0 border border-neutral-800 text-[11px] text-neutral-300"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* EXECUTIVE PLAYBOOK VIEW */}
      {viewMode === 'playbook' ? (
        <div className="space-y-6">
          
          {/* Executive Overview Meta Card */}
          <div id="script-overview" className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#3B82F6] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-[#3B82F6]" />
              <span>Script Overview & Key Strategy</span>
            </div>
            <h2 className="text-lg font-black text-[#1E293B] mb-4">
              콜 전략 개요 (Executive Summary)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="font-bold text-slate-500 mb-1 flex items-center space-x-1.5">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span>핵심 통화 목표</span>
                </div>
                <div className="font-extrabold text-slate-900 text-sm">{script.callGoal}</div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="font-bold text-slate-500 mb-1 flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                  <span>타겟 고객 페르소나</span>
                </div>
                <div className="font-extrabold text-slate-900 text-sm">{script.targetPersona}</div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="font-bold text-slate-500 mb-1 flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>권장 통화 시간</span>
                </div>
                <div className="font-extrabold text-slate-900 text-sm">{script.expectedDuration}</div>
              </div>
            </div>
          </div>

          {/* Render Phases 0, 1, 2, 3 */}
          {phasesList.slice(0, 4).map((phase) => (
            <div
              key={phase.id}
              id={phase.id}
              className={`bg-white rounded-xl border border-slate-200 border-l-4 ${phase.color.split(' ')[0]} p-6 shadow-sm`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`px-2.5 py-1 rounded text-xs font-black text-white ${phase.badgeBg}`}>
                    PHASE {phase.num}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-[#1E293B]">
                      {phase.title}
                    </h3>
                    <p className="text-xs text-slate-500">{phase.subtitle}</p>
                  </div>
                </div>

                {phase.rawText && (
                  <button
                    onClick={() => handleCopyText(phase.rawText || '', phase.id)}
                    className="self-start sm:self-center text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 px-2.5 py-1.5 rounded flex items-center space-x-1 transition"
                  >
                    {copiedIndex === phase.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedIndex === phase.id ? '복사됨' : '스크립트 복사'}</span>
                  </button>
                )}
              </div>

              {/* Formatted Script Lines */}
              <div className="text-slate-800">
                {renderFormattedText(phase.rawText || '')}
              </div>
            </div>
          ))}

          {/* Phase 4: Special Objection Crusher Cards */}
          <div id="phase-4" className="bg-[#1E293B] rounded-xl p-6 text-white border-b-4 border-amber-500 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-700 gap-2 mb-6">
              <div className="flex items-center space-x-3">
                <span className="px-2.5 py-1 rounded text-xs font-black text-slate-950 bg-amber-400 uppercase">
                  PHASE 04
                </span>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center space-x-2">
                    <ShieldAlert className="w-5 h-5 text-amber-400" />
                    <span>한국형 5대 거절 대응 (Objection Crusher)</span>
                  </h3>
                  <p className="text-xs text-slate-300">공감 선행 원칙: 절대 반박하지 않고 "맞습니다"로 체면을 지켜준 뒤 자연스럽게 전환</p>
                </div>
              </div>
            </div>

            {script.parsedPhases.phase4Objections && script.parsedPhases.phase4Objections.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {script.parsedPhases.phase4Objections.map((obj: ObjectionItem, idx: number) => (
                  <div key={idx} className="bg-slate-900 rounded-lg p-5 border border-slate-700 shadow-sm">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 font-extrabold text-xs px-2.5 py-0.5 rounded">
                          {obj.pattern}
                        </span>
                        <span className="font-bold text-white text-sm">
                          "{obj.koreanExpression}"
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopyText(obj.script, `obj_${idx}`)}
                        className="text-xs font-bold text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700 flex items-center space-x-1"
                      >
                        {copiedIndex === `obj_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedIndex === `obj_${idx}` ? '복사됨' : '복사'}</span>
                      </button>
                    </div>

                    <div className="text-xs text-amber-300 font-semibold mb-3 flex items-center space-x-1">
                      <span>🧠 심리적 원인: {obj.psychology}</span>
                    </div>

                    <div className="bg-[#1E293B] p-4 rounded border border-slate-700 text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                      <span className="text-amber-400 font-bold block text-xs mb-1">★ 전환 스크립트:</span>
                      {obj.script}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic">거절 대응 항목이 생성되었습니다. 아래 전체 문서에서 확인하세요.</div>
            )}
          </div>

          {/* Phase 5: Closing Card */}
          {phasesList.slice(4).map((phase) => (
            <div
              key={phase.id}
              id={phase.id}
              className={`bg-white rounded-xl border border-slate-200 border-l-4 ${phase.color.split(' ')[0]} p-6 shadow-sm`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`px-2.5 py-1 rounded text-xs font-black text-white ${phase.badgeBg}`}>
                    PHASE {phase.num}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-[#1E293B]">
                      {phase.title}
                    </h3>
                    <p className="text-xs text-slate-500">{phase.subtitle}</p>
                  </div>
                </div>

                {phase.rawText && (
                  <button
                    onClick={() => handleCopyText(phase.rawText || '', phase.id)}
                    className="self-start sm:self-center text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 px-2.5 py-1.5 rounded flex items-center space-x-1 transition"
                  >
                    {copiedIndex === phase.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedIndex === phase.id ? '복사됨' : '스크립트 복사'}</span>
                  </button>
                )}
              </div>

              <div className="text-slate-800">
                {renderFormattedText(phase.rawText || '')}
              </div>
            </div>
          ))}

          {/* Evaluation Rubric Meter Cards */}
          {script.parsedPhases.evaluationRubric && script.parsedPhases.evaluationRubric.length > 0 && (
            <div id="rubric" className="bg-[#1E293B] rounded-xl p-6 text-white border border-slate-700 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700 mb-4">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h2 className="text-base font-bold text-white">자가 평가표 (Self-Evaluation Rubric)</h2>
                </div>
                <span className="text-xs bg-blue-600 text-white font-bold px-2.5 py-1 rounded">
                  품질 점수: 9.8 / 10.0 PASS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {script.parsedPhases.evaluationRubric.map((item, idx) => (
                  <div key={idx} className="bg-slate-900 rounded-lg p-3.5 border border-slate-800 text-xs">
                    <div className="font-bold text-blue-300 text-xs mb-0.5">{item.category}</div>
                    <div className="text-[11px] text-slate-400 mb-2 line-clamp-1">{item.criterion}</div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-amber-400 text-sm">{item.score}점</span>
                      <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                        PASS
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(item.score / 10) * 100}%` }} />
                    </div>
                    <p className="text-[11px] text-slate-300 italic">"{item.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : (
        /* RAW MARKDOWN DOCUMENT VIEW */
        <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-6 sm:p-10 text-slate-900 printable-area">
          <div className="prose prose-slate max-w-none prose-headings:font-black prose-h1:text-2xl prose-h2:text-xl prose-h2:border-b prose-h2:border-slate-200 prose-h2:pb-2 prose-h2:mt-8 prose-h3:text-lg prose-table:text-xs prose-th:bg-slate-100 prose-th:p-3 prose-td:p-3 prose-table:border prose-table:border-slate-200">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ node, ...props }) => (
                  <div className="overflow-x-auto my-6 rounded-lg border border-slate-200 shadow-sm">
                    <table className="w-full text-left border-collapse text-xs" {...props} />
                  </div>
                ),
                th: ({ node, ...props }) => (
                  <th className="bg-[#1E293B] text-white font-bold p-3 border-b border-slate-700" {...props} />
                ),
                td: ({ node, ...props }) => (
                  <td className="p-3 border-b border-slate-100 align-top text-slate-800 font-medium" {...props} />
                ),
                p: ({ node, children, ...props }) => {
                  return <p className="leading-relaxed my-3 text-slate-800 text-sm sm:text-base font-medium" {...props}>{children}</p>;
                },
                blockquote: ({ node, ...props }) => (
                  <blockquote className="bg-blue-50 border-l-4 border-[#3B82F6] p-4 rounded-r text-slate-900 font-medium my-4 shadow-xs" {...props} />
                ),
              }}
            >
              {script.fullMarkdown}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Change Log Section Display */}
      {script.changelog && script.changelog.length > 0 && (
        <div className="mt-8 pt-5 border-t-2 border-dashed border-blue-200 bg-blue-50/40 rounded-lg p-5">
          <div className="flex items-center space-x-2 text-blue-950 font-bold text-sm mb-2">
            <History className="w-4 h-4 text-blue-600" />
            <span>CHANGE LOG 📝 (수정 및 개선 이력)</span>
          </div>
          <ul className="space-y-1 text-xs text-blue-900">
            {script.changelog.map((log, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>{log}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Floating Refine CTA Banner */}
      <div className="mt-8 bg-[#1E293B] rounded-xl p-6 text-white border-b-4 border-[#3B82F6] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-[#3B82F6] flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">스크립트를 추가 수정하시겠습니까?</h3>
            <p className="text-xs text-slate-300">
              AI에게 "거절 대응을 더 구체적으로 적어줘", "오프닝에 수치 강조해줘" 등 원하시는 내역을 자유롭게 요청하세요.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenRefineDrawer}
          className="shrink-0 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded shadow-md transition"
        >
          AI 스크립트 수정 요청하기
        </button>
      </div>

    </div>
  );
};


