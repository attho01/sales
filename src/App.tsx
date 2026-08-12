import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { InputForm } from './components/InputForm';
import { ScriptViewer } from './components/ScriptViewer';
import { TeleprompterMode } from './components/TeleprompterMode';
import { HistoryList } from './components/HistoryList';
import { RefinementDrawer } from './components/RefinementDrawer';
import { GeneratedScript, ScriptInputData } from './types';
import { parseScriptMarkdown } from './utils/scriptParser';

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'input' | 'document' | 'teleprompter' | 'history'>('landing');
  const [currentScript, setCurrentScript] = useState<GeneratedScript | null>(null);
  const [history, setHistory] = useState<GeneratedScript[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefineOpen, setIsRefineOpen] = useState(false);

  // Gemini API Key in-memory state (never saved to localStorage/DB)
  const [userApiKey, setUserApiKey] = useState<string>('');
  const [isKeyVerified, setIsKeyVerified] = useState<boolean>(false);

  // Verify API Key with backend
  const handleVerifyAndSaveApiKey = async (keyToVerify: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/verify-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: keyToVerify }),
      });

      const data = await response.json();
      if (response.ok && data.valid) {
        setUserApiKey(keyToVerify);
        setIsKeyVerified(true);
        return true;
      } else {
        setIsKeyVerified(false);
        throw new Error(data.error || 'Gemini API Key 유효성 검증 실패');
      }
    } catch (err: any) {
      setIsKeyVerified(false);
      throw err;
    }
  };

  const handleClearApiKey = () => {
    setUserApiKey('');
    setIsKeyVerified(false);
  };

  // Protect tabs if key is not verified
  useEffect(() => {
    if (!isKeyVerified && activeTab !== 'landing') {
      setActiveTab('landing');
    }
  }, [isKeyVerified, activeTab]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('korean_sales_scripts_v1');
      if (stored) {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
        if (parsed.length > 0) {
          setCurrentScript(parsed[0]);
        }
      }
    } catch (e) {
      console.error('Failed to load history from localStorage', e);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newHistory: GeneratedScript[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem('korean_sales_scripts_v1', JSON.stringify(newHistory));
    } catch (e) {
      console.error('Failed to save history to localStorage', e);
    }
  };

  // Generate Script Handler
  const handleGenerateScript = async (inputs: ScriptInputData) => {
    if (!isKeyVerified) {
      alert('Gemini API Key 승인이 필요합니다.\n소개 및 가이드 화면의 API Key 입력창에서 유효성 승인을 완료해 주세요.');
      setActiveTab('landing');
      const apiKeyEl = document.getElementById('api-key-section');
      if (apiKeyEl) apiKeyEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setIsLoading(true);
    setActiveTab('input'); // Switch to input view so user sees loading state if from landing
    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(userApiKey ? { 'x-gemini-api-key': userApiKey } : {})
        },
        body: JSON.stringify({
          ...inputs,
          apiKey: userApiKey,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '세일즈 스크립트 생성에 실패했습니다.');
      }

      const markdown = data.script;
      const parsed = parseScriptMarkdown(markdown);

      const newScript: GeneratedScript = {
        id: `script_${Date.now()}`,
        createdAt: new Date().toISOString(),
        productName: parsed.productName,
        callGoal: inputs.callGoal || parsed.callGoal,
        targetPersona: inputs.targetPersona || parsed.targetPersona,
        expectedDuration: parsed.expectedDuration,
        fullMarkdown: markdown,
        parsedPhases: parsed.parsedPhases,
        changelog: parsed.changelog,
        inputs,
      };

      setCurrentScript(newScript);
      const updatedHistory = [newScript, ...history];
      saveHistory(updatedHistory);

      setActiveTab('document');
    } catch (err: any) {
      alert(err.message || '오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // Try Sample Preset
  const handleTrySample = (sample?: any) => {
    if (!sample) {
      setActiveTab('input');
      return;
    }
    const sampleInputs: ScriptInputData = {
      productInfo: `${sample.productName} (${sample.subtitle}) - ${sample.desc}`,
      targetPersona: sample.targetPersona,
      top3Objections: '1. 이메일로 제안서 먼저 보내주세요\n2. 지금 사용 중인 시스템/업체가 있습니다\n3. 담당자 바빠서 나중에 다시 연락주세요',
      callGoal: sample.callGoal,
      brandTone: '전문적이고 신뢰감 넘치는 공손한 B2B 컨설턴트 톤',
    };
    handleGenerateScript(sampleInputs);
  };

  // Refine Success Handler
  const handleRefineSuccess = (refinedMarkdown: string) => {
    if (!currentScript) return;

    const parsed = parseScriptMarkdown(refinedMarkdown);

    const updatedScript: GeneratedScript = {
      ...currentScript,
      fullMarkdown: refinedMarkdown,
      productName: parsed.productName || currentScript.productName,
      parsedPhases: parsed.parsedPhases,
      changelog: parsed.changelog.length > 0 ? parsed.changelog : currentScript.changelog,
    };

    setCurrentScript(updatedScript);

    // Update in history list
    const updatedHistory = history.map((item) =>
      item.id === currentScript.id ? updatedScript : item
    );
    saveHistory(updatedHistory);
  };

  // Select Script from History
  const handleSelectScript = (script: GeneratedScript) => {
    setCurrentScript(script);
    setActiveTab('document');
  };

  // Teleprompter Launcher
  const handleOpenTeleprompter = (script?: GeneratedScript) => {
    if (script) setCurrentScript(script);
    setActiveTab('teleprompter');
  };

  // Delete Script from History
  const handleDeleteScript = (id: string) => {
    if (confirm('이 세일즈 스크립트를 삭제하시겠습니까?')) {
      const filtered = history.filter((h) => h.id !== id);
      saveHistory(filtered);
      if (currentScript?.id === id) {
        setCurrentScript(filtered[0] || null);
        if (filtered.length === 0) setActiveTab('input');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased flex flex-col">
      {/* Header */}
      {activeTab !== 'teleprompter' && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          hasScript={!!currentScript}
          productName={currentScript?.productName}
          isKeyVerified={isKeyVerified}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onStartInput={() => setActiveTab('input')}
            onTrySample={handleTrySample}
            userApiKey={userApiKey}
            isKeyVerified={isKeyVerified}
            onVerifyAndSaveApiKey={handleVerifyAndSaveApiKey}
            onClearApiKey={handleClearApiKey}
          />
        )}

        {activeTab === 'input' && (
          <InputForm onSubmit={handleGenerateScript} isLoading={isLoading} />
        )}

        {activeTab === 'document' && currentScript && (
          <ScriptViewer
            script={currentScript}
            onOpenTeleprompter={() => setActiveTab('teleprompter')}
            onOpenRefineDrawer={() => setIsRefineOpen(true)}
          />
        )}

        {activeTab === 'teleprompter' && currentScript && (
          <TeleprompterMode
            script={currentScript}
            onClose={() => setActiveTab('document')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryList
            history={history}
            onSelectScript={handleSelectScript}
            onOpenTeleprompter={handleOpenTeleprompter}
            onDeleteScript={handleDeleteScript}
            onNewScript={() => setActiveTab('input')}
          />
        )}
      </main>

      {/* Refinement AI Drawer Modal */}
      {currentScript && (
        <RefinementDrawer
          isOpen={isRefineOpen}
          onClose={() => setIsRefineOpen(false)}
          currentScript={currentScript.fullMarkdown}
          inputs={currentScript.inputs}
          onRefineSuccess={handleRefineSuccess}
          userApiKey={userApiKey}
        />
      )}

      {/* Subtle Footer */}
      {activeTab !== 'teleprompter' && (
        <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-400 font-sans">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-semibold text-slate-300">
              한국 B2B 세일즈 전화 스크립트 생성기 — (Sales Call Script)
            </p>
            <p className="mt-1 text-slate-400 font-medium">
              Chet Holmes 전략 및 Daniel Pink 공감 설득 기반 한국형 세일즈 스크립트 엔진
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

