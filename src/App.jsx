import React, { useState, useEffect, useRef } from 'react';

// --- Icons (내장형 아이콘 - 설치 불필요) ---
const IconBase = ({ size = 24, className = "", children }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const Play = (props) => <IconBase {...props}><polygon points="5 3 19 12 5 21 5 3"/></IconBase>;
const Pause = (props) => <IconBase {...props}><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></IconBase>;
const RotateCcw = (props) => <IconBase {...props}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 5v7h7"/></IconBase>;
const Brain = (props) => <IconBase {...props}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></IconBase>;
const Type = (props) => <IconBase {...props}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></IconBase>;
const CheckCircle = (props) => <IconBase {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></IconBase>;
const Sparkles = (props) => <IconBase {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 5H5"/></IconBase>;
const Loader2 = (props) => <IconBase {...props}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></IconBase>;
const BookOpen = (props) => <IconBase {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></IconBase>;
const AlertCircle = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></IconBase>;
const ArrowRight = (props) => <IconBase {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></IconBase>;
const Maximize = (props) => <IconBase {...props}><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></IconBase>;
const Minimize = (props) => <IconBase {...props}><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></IconBase>;
const Plus = (props) => <IconBase {...props}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></IconBase>;
const Minus = (props) => <IconBase {...props}><line x1="5" y1="12" x2="19" y2="12"/></IconBase>;
const Info = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></IconBase>;

const Card = ({ children, className = "" }) => (
  <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 ${className}`}>
    {children}
  </div>
);

const Button = ({ onClick, children, variant = "primary", className = "", disabled = false, title = "" }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-400 disabled:cursor-not-allowed",
    secondary: "bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed",
    outline: "border-2 border-slate-200 hover:border-blue-500 text-slate-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed",
    ghost: "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600",
    magic: "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-md disabled:opacity-70 disabled:cursor-not-allowed",
    icon: "p-2 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      title={title}
    >
      {children}
    </button>
  );
};

// --- SettingsPanel Component (Defined outside to fix focus issues) ---
const SettingsPanel = ({ 
  text, 
  setText, 
  aiTopic, 
  setAiTopic, 
  handleGenerateText, 
  isAiLoading, 
  trainCount, 
  setTrainCount, 
  displayTime, 
  setDisplayTime, 
  questionCount, 
  setQuestionCount 
}) => (
  <div className="mb-6 space-y-6">
    <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600">
      <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-slate-700 dark:text-slate-200">
        <Type size={18} /> 1. 훈련 단어 입력
      </h3>
      <p className="text-sm text-slate-500 mb-2">훈련할 글자나 단어를 공백으로 구분하여 입력하세요.</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-24 p-3 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
        placeholder="사과 배 포도..."
        style={{ fontSize: '1em' }}
      />
      
      {/* AI Tools */}
      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-500">
         <div className="flex flex-col md:flex-row gap-2 items-center">
           <div className="flex-1 flex gap-2 w-full">
              <input 
                type="text" 
                value={aiTopic} 
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="예: 과일 이름, 동물, 속담..."
                className="flex-1 px-3 py-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-800 text-sm"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerateText()}
              />
              <Button variant="magic" onClick={handleGenerateText} disabled={isAiLoading || !aiTopic.trim()} className="whitespace-nowrap px-3">
                {isAiLoading ? <Loader2 className="animate-spin" size={14}/> : <Sparkles size={14}/>} AI 생성
              </Button>
           </div>
         </div>
      </div>
    </div>

    <div className="grid md:grid-cols-3 gap-4">
      <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">
        <label className="font-bold text-slate-700 dark:text-slate-200 block mb-2">2. 훈련 글자 수</label>
        <div className="flex items-center gap-3">
          <input 
            type="number" 
            min="1" 
            max="10" 
            value={trainCount} 
            onChange={(e) => setTrainCount(Number(e.target.value))}
            className="w-20 p-2 border rounded dark:bg-slate-700 text-center"
            style={{ fontSize: '1em' }}
          />
          <span className="text-sm text-slate-500">개 제시</span>
        </div>
      </div>

      <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">
        <label className="font-bold text-slate-700 dark:text-slate-200 block mb-2">3. 표시 시간(초)</label>
        <div className="flex items-center gap-3">
          <input 
            type="number" 
            min="0.1" 
            max="10" 
            step="0.1"
            value={displayTime} 
            onChange={(e) => setDisplayTime(Number(e.target.value))}
            className="w-20 p-2 border rounded dark:bg-slate-700 text-center"
            style={{ fontSize: '1em' }}
          />
          <span className="text-sm text-slate-500">초 동안 보여줌</span>
        </div>
      </div>

      <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600">
        <label className="font-bold text-slate-700 dark:text-slate-200 block mb-2">4. 문항 수</label>
        <div className="flex items-center gap-3">
           <input 
            type="number" 
            min="1" 
            max="50" 
            value={questionCount} 
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            className="w-20 p-2 border rounded dark:bg-slate-700 text-center"
            style={{ fontSize: '1em' }}
          />
          <span className="text-sm text-slate-500">문제 출제</span>
        </div>
      </div>
    </div>
  </div>
);

export default function ReadingTrainer() {
  const [mode, setMode] = useState('menu'); // menu, memory
  const [text, setText] = useState("사과 배 포도 수박 딸기 바나나 키위 망고 파인애플 오렌지 귤 레몬 자몽 라임 체리 블루베리 복숭아 자두 살구 감");
  
  // UI Settings State
  const [baseFontSize, setBaseFontSize] = useState(16); // Base font size in pixels
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toast, setToast] = useState(null); // Toast notification state

  // --- Specific Settings for Memory Trainer ---
  const [trainCount, setTrainCount] = useState(3); // 2. 훈련 시 화면에 제시할 글자 수
  const [displayTime, setDisplayTime] = useState(3); // 3. 화면에 보여지는 시간(초)
  const [questionCount, setQuestionCount] = useState(5); // 4. 출제 문항 수

  // AI Features State
  const [aiTopic, setAiTopic] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  // Memory Training Logic State
  const [memCurrentRound, setMemCurrentRound] = useState(1);
  const [memCorrectCount, setMemCorrectCount] = useState(0);
  const [memPhase, setMemPhase] = useState('idle'); // idle, memorize, input, result, end
  const [memQuestionItems, setMemQuestionItems] = useState([]);
  const [memTargetIndex, setMemTargetIndex] = useState(-1);
  const [memUserAnswer, setMemUserAnswer] = useState("");
  const [memResultMsg, setMemResultMsg] = useState(null);

  const timerRef = useRef(null);
  const words = text.split(/\s+/).filter(w => w.length > 0);

  // --- UI Control Logic ---
  
  // Toast Auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        // Check if fullscreen is supported/allowed before trying
        if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
             throw new Error("Fullscreen API not supported");
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setIsFullscreen(false);
      }
    } catch (err) {
      // Gracefully handle the error
      console.warn("Fullscreen toggle prevented:", err);
      setToast({ type: 'warning', message: "현재 환경에서는 전체화면 모드를 지원하지 않습니다." });
    }
  };

  const adjustFontSize = (delta) => {
    setBaseFontSize(prev => Math.min(Math.max(12, prev + delta), 32)); // Min 12px, Max 32px
  };

  // --- Gemini API Logic ---
  const callGemini = async (prompt) => {
    setIsAiLoading(true);
    setAiError(null);
    const apiKey = "AIzaSyBLKc6P8ODdoYyKaMjldOPl7F1ZNFVeZ5o"; 
    
    try {
      const makeRequest = async (retryCount = 0) => {
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
              })
            }
          );

          if (!response.ok) throw new Error(`API Error: ${response.status}`);
          const data = await response.json();
          return data.candidates?.[0]?.content?.parts?.[0]?.text;
        } catch (error) {
          if (retryCount < 3) {
            await new Promise(r => setTimeout(r, 1000 * Math.pow(2, retryCount)));
            return makeRequest(retryCount + 1);
          }
          throw error;
        }
      };

      const result = await makeRequest();
      if (result) {
        setText(result.trim());
      } else {
        throw new Error("No content generated");
      }
    } catch (err) {
      setAiError("AI 요청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerateText = () => {
    if (!aiTopic.trim()) return;
    const prompt = `Write a list of Korean words or short phrases related to: "${aiTopic}". 
    Separate them by spaces. Provide about 30 items. Suitable for memory training.`;
    callGemini(prompt);
  };

  // Cleanup timer
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  // --- Memory Logic ---
  const startMemoryTraining = () => {
    if (words.length < trainCount) {
      alert(`텍스트의 단어 수가 부족합니다. 최소 ${trainCount}개 이상의 단어가 필요합니다.`);
      return;
    }
    setMode('memory');
    setMemCurrentRound(1);
    setMemCorrectCount(0);
    setMemPhase('idle');
    setMemResultMsg(null);
    startMemoryRound(1);
  };

  const startMemoryRound = (round) => {
    setMemCurrentRound(round);
    setMemPhase('memorize');
    setMemUserAnswer("");
    setMemResultMsg(null);
    
    const currentItems = [];
    for(let i=0; i < trainCount; i++) {
      const rand = Math.floor(Math.random() * words.length);
      currentItems.push(words[rand]);
    }
    setMemQuestionItems(currentItems);
    setMemTargetIndex(Math.floor(Math.random() * trainCount));

    setTimeout(() => {
      setMemPhase('input');
    }, displayTime * 1000);
  };

  const checkMemoryAnswer = (e) => {
    e.preventDefault();
    const correctAnswer = memQuestionItems[memTargetIndex];
    const isCorrect = memUserAnswer.trim() === correctAnswer;

    if (isCorrect) {
      setMemCorrectCount(prev => prev + 1);
      setMemResultMsg({ type: 'success', text: "정답입니다! 참 잘했어요." });
    } else {
      setMemResultMsg({ type: 'error', text: `오답입니다. 정답은 '${correctAnswer}' 입니다.` });
    }
    setMemPhase('result');
  };

  const nextMemoryRound = () => {
    if (memCurrentRound >= questionCount) {
      setMemPhase('end');
    } else {
      startMemoryRound(memCurrentRound + 1);
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-4 md:p-8 font-sans transition-colors duration-300 relative"
      style={{ fontSize: `${baseFontSize}px` }}
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4">
           <div className={`flex items-center gap-2 px-6 py-3 rounded-full shadow-lg text-white font-medium ${toast.type === 'warning' ? 'bg-orange-500' : 'bg-blue-600'}`}>
             <Info size={18} />
             {toast.message}
           </div>
        </div>
      )}

      <header className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
            <BookOpen className="text-blue-600" size={32}/> Reading Flow Trainer
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">맞춤형 기억력 및 읽기 유창성 훈련</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
          <Button variant="icon" onClick={() => adjustFontSize(-2)} title="글자 크기 작게">
            <Minus size={20} /> <span className="text-xs">가</span>
          </Button>
          <span className="text-xs font-mono text-slate-400 w-8 text-center">{baseFontSize}px</span>
          <Button variant="icon" onClick={() => adjustFontSize(2)} title="글자 크기 크게">
            <Plus size={20} /> <span className="text-sm font-bold">가</span>
          </Button>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <Button variant="icon" onClick={toggleFullscreen} title="전체화면">
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </Button>
        </div>

        {mode !== 'menu' && (
          <Button variant="outline" onClick={() => { setMode('menu'); }}>
            설정 메뉴로 돌아가기
          </Button>
        )}
      </header>

      <main className="max-w-4xl mx-auto">
        {mode === 'menu' && (
          <>
            <SettingsPanel 
              text={text} 
              setText={setText}
              aiTopic={aiTopic}
              setAiTopic={setAiTopic}
              handleGenerateText={handleGenerateText}
              isAiLoading={isAiLoading}
              trainCount={trainCount}
              setTrainCount={setTrainCount}
              displayTime={displayTime}
              setDisplayTime={setDisplayTime}
              questionCount={questionCount}
              setQuestionCount={setQuestionCount}
            />
            
            <div className="mt-8 grid md:grid-cols-1 gap-6">
               <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-xl">
                 <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Brain className="text-purple-500" /> 훈련 시작하기
                    </h2>
                    <p className="mb-6 text-slate-600 dark:text-slate-300">
                      위 설정에 따라 훈련을 시작합니다.<br/>
                      <strong>{trainCount}개</strong>의 단어가 <strong>{displayTime}초</strong> 동안 보인 후, 
                      빈칸(<strong>?</strong>)에 들어갈 단어를 맞추는 훈련이 <strong>{questionCount}회</strong> 진행됩니다.
                    </p>
                    <Button onClick={startMemoryTraining} className="w-full py-4 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                      <Play fill="currentColor" /> 5. 훈련 시작
                    </Button>
                 </div>
               </div>
            </div>
          </>
        )}

        {/* --- Custom Memory Training Mode --- */}
        {mode === 'memory' && (
          <Card className="min-h-[500px] flex flex-col relative overflow-hidden">
            {/* HUD */}
            <div className="absolute top-4 left-4 bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-full font-mono text-sm font-bold flex gap-4">
               <span>문항: <span className="text-blue-600 dark:text-blue-400">{memCurrentRound}</span> / {questionCount}</span>
               <span>정답: <span className="text-green-600 dark:text-green-400">{memCorrectCount}</span></span>
            </div>

            {/* Game Content */}
            <div className="flex-1 flex flex-col items-center justify-center py-12">
               
               {/* 1. Memorize Phase */}
               {memPhase === 'memorize' && (
                 <div className="w-full text-center">
                   <div className="mb-8 text-xl font-medium text-slate-500 animate-pulse">
                     기억하세요! ({displayTime}초)
                   </div>
                   <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4">
                     {memQuestionItems.map((item, idx) => (
                       <div key={idx} className="bg-blue-50 dark:bg-slate-700 border-2 border-blue-200 dark:border-blue-800 rounded-xl px-6 py-4 text-3xl md:text-4xl font-bold shadow-sm">
                         {item}
                       </div>
                     ))}
                   </div>
                   {/* Progress bar for timer */}
                   <div className="w-64 h-2 bg-slate-200 rounded-full mt-12 mx-auto overflow-hidden">
                      <div className="h-full bg-blue-500 animate-[width_linear_both]" style={{ animationDuration: `${displayTime}s`, animationName: 'shrinkWidth' }} />
                   </div>
                   <style>{`
                     @keyframes shrinkWidth { from { width: 100%; } to { width: 0%; } }
                   `}</style>
                 </div>
               )}

               {/* 2. Input Phase */}
               {memPhase === 'input' && (
                 <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-300">
                   <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 px-4">
                     {memQuestionItems.map((item, idx) => (
                       <div key={idx} className={`
                         rounded-xl px-6 py-4 text-3xl md:text-4xl font-bold shadow-sm flex items-center justify-center min-w-[3rem]
                         ${idx === memTargetIndex 
                           ? 'bg-yellow-100 border-2 border-yellow-400 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100 dark:border-yellow-600' 
                           : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 opacity-50 text-slate-400'}
                       `}>
                         {idx === memTargetIndex ? '?' : item}
                       </div>
                     ))}
                   </div>

                   <form onSubmit={checkMemoryAnswer} className="w-full max-w-md flex flex-col gap-4 px-4">
                     <label className="text-center font-medium text-slate-600 dark:text-slate-300">
                       <span className="text-yellow-500 font-bold">'?'</span> 에 들어갈 단어는?
                     </label>
                     <input
                       type="text"
                       autoFocus
                       value={memUserAnswer}
                       onChange={(e) => setMemUserAnswer(e.target.value)}
                       className="w-full p-4 text-center text-2xl border-2 border-slate-300 dark:border-slate-600 rounded-xl focus:border-blue-500 outline-none dark:bg-slate-800"
                       placeholder="정답 입력"
                       style={{ fontSize: '1.25em' }}
                     />
                     <Button type="submit" className="py-3 text-lg mt-2">
                       제출 (7)
                     </Button>
                   </form>
                 </div>
               )}

               {/* 3. Result Phase */}
               {memPhase === 'result' && (
                 <div className="text-center animate-in slide-in-from-bottom-4">
                   <div className={`text-6xl mb-6 flex justify-center ${memResultMsg.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                     {memResultMsg.type === 'success' ? <CheckCircle size={80} /> : <AlertCircle size={80} />}
                   </div>
                   <h2 className="text-2xl font-bold mb-2">{memResultMsg.text}</h2>
                   <p className="text-slate-500 mb-8">
                     {memCurrentRound < questionCount ? "다음 문제로 넘어갑니다." : "모든 문제가 종료되었습니다."}
                   </p>
                   
                   <Button onClick={nextMemoryRound} className="mx-auto px-8 py-3 text-lg">
                     {memCurrentRound < questionCount ? <>다음 문제 <ArrowRight/></> : "결과 보기"}
                   </Button>
                 </div>
               )}

               {/* 4. End Phase */}
               {memPhase === 'end' && (
                 <div className="text-center">
                   <h2 className="text-3xl font-bold mb-6">훈련 종료!</h2>
                   <div className="bg-slate-100 dark:bg-slate-700 p-8 rounded-2xl mb-8 inline-block">
                     <div className="text-sm text-slate-500 mb-2">최종 점수</div>
                     <div className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                       {memCorrectCount} <span className="text-2xl text-slate-400">/ {questionCount}</span>
                     </div>
                   </div>
                   <div className="flex justify-center">
                     <Button onClick={() => setMode('menu')} variant="secondary">
                       <RotateCcw size={18}/> 다시 설정하기
                     </Button>
                   </div>
                 </div>
               )}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}