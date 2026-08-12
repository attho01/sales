import React from 'react';
import { PhoneCall, FileText, Sparkles, History, PlayCircle, ShieldCheck, HelpCircle, Key, CheckCircle2, Lock } from 'lucide-react';

interface HeaderProps {
  activeTab: 'landing' | 'input' | 'document' | 'teleprompter' | 'history';
  setActiveTab: (tab: 'landing' | 'input' | 'document' | 'teleprompter' | 'history') => void;
  hasScript: boolean;
  productName?: string;
  isKeyVerified?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasScript,
  productName,
  isKeyVerified,
}) => {
  const handleNavClick = (tab: 'landing' | 'input' | 'document' | 'teleprompter' | 'history') => {
    if (tab !== 'landing' && !isKeyVerified) {
      alert('Gemini API Key 승인이 필요합니다.\n[소개 및 가이드] 화면의 API Key 입력창에서 승인을 완료해 주시면 모든 메뉴를 이용하실 수 있습니다.');
      setActiveTab('landing');
      setTimeout(() => {
        const apiKeyEl = document.getElementById('api-key-section');
        if (apiKeyEl) {
          apiKeyEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    setActiveTab(tab);
  };

  return (
    <header className="bg-[#0a0a0a] border-b border-neutral-800 text-white sticky top-0 z-40 shadow-2xl font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between py-3.5 gap-4">
          
          {/* Logo & Brand Info - Click to Go Home/Landing */}
          <button 
            onClick={() => handleNavClick('landing')}
            className="flex items-center space-x-3 text-left focus:outline-none group cursor-pointer"
          >
            <div className="bg-white p-2.5 rounded-lg shadow-md group-hover:bg-neutral-200 transition">
              <PhoneCall className="w-6 h-6 text-neutral-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black tracking-tight text-white group-hover:text-neutral-300 transition">
                  K-Sales Call Script Builder
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-900 text-neutral-300 border border-neutral-700 uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3 mr-1 text-emerald-400" />
                  베테랑 모드
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 uppercase tracking-widest leading-tight mt-0.5 font-bold">
                Expert Inside-Sales Representative System
              </p>
            </div>
          </button>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-2">
            {/* API Key Status Pill */}
            <button
              onClick={() => handleNavClick('landing')}
              className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border cursor-pointer ${
                isKeyVerified
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
              }`}
              title="Gemini API Key 상태 확인 및 변경"
            >
              <Key className="w-3.5 h-3.5" />
              <span>{isKeyVerified ? 'API Key 승인됨' : 'API Key 승인 필요'}</span>
              {isKeyVerified ? (
                <CheckCircle2 className="w-3 h-3 text-emerald-400 ml-0.5" />
              ) : (
                <Lock className="w-3 h-3 text-amber-400 ml-0.5" />
              )}
            </button>

            <nav className="flex items-center bg-neutral-900/90 p-1.5 rounded-lg border border-neutral-800 overflow-x-auto scrollbar-none">
            <button
              onClick={() => handleNavClick('landing')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'landing'
                  ? 'bg-white text-neutral-950 shadow-sm font-black'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-neutral-400" />
              <span>소개 및 가이드</span>
            </button>

            <button
              onClick={() => handleNavClick('input')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                !isKeyVerified
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : activeTab === 'input'
                  ? 'bg-white text-neutral-950 shadow-sm font-black'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
              title={!isKeyVerified ? 'API Key 승인이 필요합니다' : '1. 스크립트 작성'}
            >
              {!isKeyVerified ? (
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-400" />
              )}
              <span>1. 스크립트 작성</span>
            </button>

            <button
              onClick={() => handleNavClick('document')}
              disabled={!isKeyVerified || !hasScript}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                !isKeyVerified || !hasScript
                  ? 'text-neutral-600 cursor-not-allowed opacity-60'
                  : activeTab === 'document'
                  ? 'bg-white text-neutral-950 shadow-sm font-black cursor-pointer'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer'
              }`}
              title={!isKeyVerified ? 'API Key 승인이 필요합니다' : !hasScript ? '생성된 스크립트가 없습니다' : '2. 스크립트 문서'}
            >
              {!isKeyVerified ? (
                <Lock className="w-3.5 h-3.5 text-neutral-500" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
              <span>2. 스크립트 문서</span>
            </button>

            <button
              onClick={() => handleNavClick('teleprompter')}
              disabled={!isKeyVerified || !hasScript}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                !isKeyVerified || !hasScript
                  ? 'text-neutral-600 cursor-not-allowed opacity-60'
                  : activeTab === 'teleprompter'
                  ? 'bg-emerald-400 text-neutral-950 font-black shadow-sm animate-pulse cursor-pointer'
                  : 'text-emerald-400 hover:text-emerald-300 hover:bg-neutral-800 cursor-pointer'
              }`}
              title={!isKeyVerified ? 'API Key 승인이 필요합니다' : !hasScript ? '생성된 스크립트가 없습니다' : '3. 실전 콜 모드'}
            >
              {!isKeyVerified ? (
                <Lock className="w-3.5 h-3.5 text-neutral-500" />
              ) : (
                <PlayCircle className="w-4 h-4 text-emerald-400" />
              )}
              <span>3. 실전 콜 모드</span>
            </button>

            <button
              onClick={() => handleNavClick('history')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                !isKeyVerified
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : activeTab === 'history'
                  ? 'bg-white text-neutral-950 shadow-sm font-black'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
              title={!isKeyVerified ? 'API Key 승인이 필요합니다' : '보관함'}
            >
              {!isKeyVerified ? (
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <History className="w-4 h-4" />
              )}
              <span>보관함</span>
            </button>
          </nav>
        </div>
      </div>

        {/* Current Active Product Banner if loaded */}
        {productName && hasScript && (
          <div className="pb-2.5 flex items-center justify-between text-xs text-neutral-400 border-t border-neutral-800 pt-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-semibold text-neutral-300">현재 활성화된 스크립트:</span>
              <span className="text-white font-bold bg-neutral-900 px-2.5 py-0.5 rounded border border-neutral-700">
                {productName}
              </span>
            </div>
            <div className="hidden sm:flex items-center space-x-3 text-neutral-400 text-[11px]">
              <span>★ 강조 포인트</span>
              <span>/ 호흡 위치</span>
              <span>5대 거절 대응 완비</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};


