import React from 'react';
import { GeneratedScript } from '../types';
import { History, PlayCircle, Eye, Trash2, Calendar, Target, Flag } from 'lucide-react';

interface HistoryListProps {
  history: GeneratedScript[];
  onSelectScript: (script: GeneratedScript) => void;
  onOpenTeleprompter: (script: GeneratedScript) => void;
  onDeleteScript: (id: string) => void;
  onNewScript: () => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({
  history,
  onSelectScript,
  onOpenTeleprompter,
  onDeleteScript,
  onNewScript,
}) => {
  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-xl bg-neutral-900 text-white flex items-center justify-center mx-auto mb-4 border border-neutral-800 shadow-xl">
          <History className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black text-white mb-2 tracking-tight">저장된 세일즈 스크립트가 없습니다</h3>
        <p className="text-sm text-neutral-400 mb-6 max-w-md mx-auto font-medium">
          첫 번째 B2B 세일즈 스크립트를 작성하여 영업팀의 전화 상담 성공률을 높여보세요.
        </p>
        <button
          onClick={onNewScript}
          className="bg-white hover:bg-neutral-200 text-neutral-950 font-black px-6 py-3 rounded-lg shadow-xl transition cursor-pointer"
        >
          새 세일즈 스크립트 작성하기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      <div className="flex items-center justify-between pb-6 border-b border-neutral-800 mb-6">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center space-x-2 tracking-tight">
            <History className="w-7 h-7 text-white" />
            <span>생성된 세일즈 스크립트 보관함 ({history.length}개)</span>
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            이전에 생성한 스크립트를 언제든지 다시 확인하고 실전 콜 모드로 연습할 수 있습니다.
          </p>
        </div>

        <button
          onClick={onNewScript}
          className="bg-white hover:bg-neutral-200 text-neutral-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow-xl transition cursor-pointer"
        >
          + 새 스크립트 생성
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="bg-[#0a0a0a] rounded-xl border border-neutral-800 p-5 shadow-xl hover:border-neutral-700 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                </span>
                <button
                  onClick={() => onDeleteScript(item.id)}
                  className="p-1 text-neutral-500 hover:text-rose-400 transition cursor-pointer"
                  title="삭제"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-black text-base text-white mb-2 line-clamp-1">
                [{item.productName}] 세일즈 스크립트
              </h3>

              <div className="space-y-1.5 text-xs text-neutral-300 mb-4 bg-neutral-900/90 p-3.5 rounded-lg border border-neutral-800 font-medium">
                <div className="flex items-center space-x-1.5">
                  <Flag className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate"><strong>목표:</strong> {item.callGoal}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Target className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate"><strong>타겟:</strong> {item.targetPersona}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-neutral-800">
              <button
                onClick={() => onSelectScript(item)}
                className="flex-1 bg-white hover:bg-neutral-200 text-neutral-950 font-black text-xs py-2.5 rounded-lg flex items-center justify-center space-x-1 transition cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>문서 보기</span>
              </button>

              <button
                onClick={() => onOpenTeleprompter(item)}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-black text-xs py-2.5 rounded-lg flex items-center justify-center space-x-1 transition shadow-xs cursor-pointer"
              >
                <PlayCircle className="w-3.5 h-3.5 text-neutral-950" />
                <span>실전 콜 모드</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

