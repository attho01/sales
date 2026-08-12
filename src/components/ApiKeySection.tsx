import React, { useState } from 'react';
import { Key, CheckCircle2, AlertCircle, Lock, Eye, EyeOff, Loader2, Sparkles, ShieldCheck, RefreshCw } from 'lucide-react';

interface ApiKeySectionProps {
  apiKey: string;
  isVerified: boolean;
  onVerifyAndSave: (key: string) => Promise<boolean>;
  onClearKey: () => void;
  onSuccessProceed?: () => void;
}

export const ApiKeySection: React.FC<ApiKeySectionProps> = ({
  apiKey,
  isVerified,
  onVerifyAndSave,
  onClearKey,
  onSuccessProceed,
}) => {
  const [inputKey, setInputKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info' | null;
    text: string;
  }>({
    type: isVerified ? 'success' : null,
    text: isVerified ? 'Gemini API Key가 활성화되었습니다. 모든 서비스를 이용하실 수 있습니다.' : '',
  });

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputKey.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Gemini API Key를 입력해 주세요.',
      });
      return;
    }

    setIsVerifying(true);
    setStatusMessage({ type: 'info', text: '서버와 통신하여 API Key의 유효성을 안전하게 검증하는 중입니다...' });

    try {
      const success = await onVerifyAndSave(inputKey.trim());
      if (success) {
        setStatusMessage({
          type: 'success',
          text: 'Gemini API Key 승인 완료! K-Sales Call Script의 모든 기능을 사용할 준비가 되었습니다.',
        });
        if (onSuccessProceed) {
          setTimeout(() => {
            onSuccessProceed();
          }, 800);
        }
      } else {
        setStatusMessage({
          type: 'error',
          text: '유효하지 않거나 권한이 없는 API Key입니다. Google AI Studio에서 발급받은 Key인지 확인해 주세요.',
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err.message || 'API Key 승인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleReset = () => {
    setInputKey('');
    onClearKey();
    setStatusMessage({
      type: 'info',
      text: 'API Key 승인이 해제되었습니다. 새로운 Key를 입력하실 수 있습니다.',
    });
  };

  return (
    <div id="api-key-section" className="bg-[#0a0a0a] rounded-2xl p-6 sm:p-8 border border-neutral-800 shadow-2xl relative overflow-hidden font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-white text-neutral-950 flex items-center justify-center font-black shadow-md shrink-0">
            <Key className="w-5 h-5 text-neutral-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                Gemini API Key 활성화 및 승인
              </h2>
              {isVerified ? (
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>승인 완료</span>
                </span>
              ) : (
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>인증 필요</span>
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-medium">
              직접 발급받은 Google Gemini API Key를 등록하여 안전하게 스크립트를 생성하고 AI 수정을 이용하세요.
            </p>
          </div>
        </div>

        {isVerified && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start sm:self-auto flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700 text-xs font-bold transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-neutral-400" />
            <span>Key 승인 해제</span>
          </button>
        )}
      </div>

      {/* Form Area */}
      <form onSubmit={handleVerify} className="pt-6 space-y-4">
        <div>
          <label className="block text-xs font-bold text-neutral-200 mb-2 flex items-center justify-between">
            <span>Gemini API Key (비밀번호 형식)</span>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-amber-400 hover:text-amber-300 underline font-semibold flex items-center space-x-1"
            >
              <span>🔑 Google AI Studio에서 무료 Key 발급 받기</span>
            </a>
          </label>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
              <Key className="w-4 h-4" />
            </div>

            <input
              type={showKey ? 'text' : 'password'}
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              disabled={isVerified || isVerifying}
              placeholder="AIzaSy..."
              className={`w-full pl-10 pr-12 py-3.5 rounded-xl bg-neutral-900 border text-sm text-white placeholder:text-neutral-600 outline-none transition font-mono ${
                isVerified
                  ? 'border-emerald-500/50 bg-emerald-950/10 text-emerald-200 font-bold'
                  : 'border-neutral-700 focus:border-white focus:ring-1 focus:ring-white'
              }`}
            />

            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition cursor-pointer"
              title={showKey ? 'API Key 가리기' : 'API Key 표시하기'}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Action Button */}
        {!isVerified && (
          <button
            type="submit"
            disabled={isVerifying || !inputKey.trim()}
            className={`w-full py-3.5 px-6 rounded-xl font-black text-sm transition shadow-xl flex items-center justify-center space-x-2 cursor-pointer ${
              isVerifying || !inputKey.trim()
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-700'
                : 'bg-white hover:bg-neutral-200 text-neutral-950'
            }`}
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 text-neutral-950 animate-spin" />
                <span>서버 대 서버 유효성 확인 중...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>유효성 확인 및 승인</span>
              </>
            )}
          </button>
        )}

        {/* Status Message Alert Area */}
        {statusMessage.type && (
          <div
            className={`p-4 rounded-xl border text-xs font-medium flex items-start space-x-3 transition-all ${
              statusMessage.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                : statusMessage.type === 'error'
                ? 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                : 'bg-neutral-900 border-neutral-700 text-neutral-300'
            }`}
          >
            {statusMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
            {statusMessage.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
            {statusMessage.type === 'info' && <Loader2 className="w-5 h-5 text-amber-400 animate-spin shrink-0 mt-0.5" />}
            
            <div className="flex-1">
              <div className="font-bold mb-0.5">
                {statusMessage.type === 'success' && '승인 성공'}
                {statusMessage.type === 'error' && '승인 실패 / 오류'}
                {statusMessage.type === 'info' && '검증 진행 중'}
              </div>
              <p className="leading-relaxed">{statusMessage.text}</p>
            </div>
          </div>
        )}

        {/* Security Notice */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center space-x-2 text-[11px] text-neutral-400 font-medium">
          <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>🔒 입력하신 API Key는 서버나 DB에 저장되지 않으며, 세션 종료 시 즉시 파기됩니다.</span>
        </div>

      </form>
    </div>
  );
};
