"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// #region agent log
const debugLog = (location: string, message: string, data: Record<string, unknown>, hypothesisId: string) => {
  fetch('http://127.0.0.1:7242/ingest/fadef27c-4f05-4bb7-84f2-a00413390db7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location,message,data,timestamp:Date.now(),sessionId:'debug-session',hypothesisId})}).catch(()=>{});
};
// #endregion

const BINARY_TEXT = "01010100 01101001 01100101 01101110 01100101 00100000 01100001 01100111 01110101 01101010 01100001 01110011 00100000 01111001 00100000 01101110 01101111 00100000 01110011 01100001 01100010 01100101 00100000 01100011 01101111 01110011 01100101 01110010 00101100 00100000 01110100 01101001 01100101 01101110 01100101 00100000 01101110 11000011 10111010 01101101 01100101 01110010 01101111 01110011 00100000 01111001 00100000 01101110 01101111 00100000 01110011 01100001 01100010 01100101 00100000 01101100 01100101 01100101 01110010 00101110 00100000 11000010 10111111 01010001 01110101 11000011 10101001 00100000 01100101 01110011 00111111";

const CORRECT_ANSWER = "01110010 01100101 01101100 01101111 01101010";

export default function ChallengePage1() {
  // #region agent log
  const isServer = typeof window === 'undefined';
  debugLog('page.tsx:ChallengePage1', 'Component render start', { isServer, env: isServer ? 'SERVER' : 'CLIENT' }, 'A');
  // #endregion
  
  const router = useRouter();
  const [answer, setAnswer] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [displayedBinary, setDisplayedBinary] = useState("");
  const [showHint, setShowHint] = useState(false);
  
  // #region agent log - fix: defer random values to client-only
  const [floatingBinaryElements, setFloatingBinaryElements] = useState<Array<{left: number; top: number; delay: number; duration: number; value: string}>>([]);
  // #endregion

  // #region agent log
  useEffect(() => {
    debugLog('page.tsx:useEffect', 'Client-side useEffect mounted', { isClient: true }, 'B,D');
    
    // FIX: Generate random values only on client side to avoid hydration mismatch
    const elements = [...Array(20)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3,
      value: Math.random() > 0.5 ? '1' : '0'
    }));
    setFloatingBinaryElements(elements);
    debugLog('page.tsx:useEffect', 'Floating binary elements set on client', { elementCount: elements.length, firstElement: elements[0] }, 'A,C,D');
  }, []);
  // #endregion

  // Typewriter effect for binary text
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= BINARY_TEXT.length) {
        setDisplayedBinary(BINARY_TEXT.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 8);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (answer.toLowerCase().trim() === CORRECT_ANSWER) {
      setIsCorrect(true);
      setIsWrong(false);
      // Navigate after a short delay for the success animation
      setTimeout(() => {
        router.push("/challenge-2");
      }, 1500);
    } else {
      setIsWrong(true);
      setIsCorrect(false);
      // Shake animation reset
      setTimeout(() => setIsWrong(false), 600);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated background with matrix-like effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f0a] via-[#0d1a0d] to-[#0a1a1a]">
        {/* Scanlines overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 0, 0.1) 2px, rgba(0, 255, 0, 0.1) 4px)',
          }}
        />
        
        {/* Floating binary numbers background - FIX: only render after client-side hydration */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          {floatingBinaryElements.map((el, i) => (
            <div
              key={i}
              className="absolute text-green-500 font-mono text-xs animate-pulse"
              style={{
                left: `${el.left}%`,
                top: `${el.top}%`,
                animationDelay: `${el.delay}s`,
                animationDuration: `${el.duration}s`,
              }}
            >
              {el.value}
            </div>
          ))}
        </div>
        
        {/* Glow effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl w-full">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-green-500/10 backdrop-blur-sm border border-green-500/30 text-green-400">
            ⟨ CHALLENGE 01 ⟩
          </span>
        </div>
        
        <h1 
          className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-500"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Eres bilingue? 
          <br />
          Si... hablo unos y ceros
        </h1>
        
        <p className="text-lg md:text-xl text-green-300/60 mb-8">
          Sorry... I don't speak human...
        </p>

        {/* Binary code display */}
        <div className="w-full max-w-3xl mx-auto mb-8 p-6 md:p-8 rounded-2xl border border-green-500/30 bg-black/40 backdrop-blur-md relative overflow-hidden">
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-green-500/20">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <span className="ml-4 text-green-500/50 text-xs font-mono">binary_message.txt</span>
          </div>
          
          {/* Binary text with cursor */}
          <div className="font-mono text-sm md:text-base text-green-400 leading-relaxed break-all text-left">
            <span className="opacity-90">{displayedBinary}</span>
            <span className="inline-block w-2 h-5 bg-green-400 ml-1 animate-pulse"></span>
          </div>
          
          {/* Glow effect on the container */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 60px rgba(34, 197, 94, 0.1)' }}></div>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
          <div className="relative mb-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter your answer..."
              disabled={isCorrect}
              className={`
                w-full px-6 py-4 rounded-xl font-mono text-lg
                bg-black/50 backdrop-blur-sm
                border-2 transition-all duration-300
                placeholder:text-green-500/30
                focus:outline-none focus:ring-0
                ${isCorrect 
                  ? 'border-green-500 text-green-400 shadow-[0_0_30px_rgba(34,197,94,0.3)]' 
                  : isWrong 
                    ? 'border-red-500 text-red-400 animate-shake' 
                    : 'border-green-500/30 text-green-300 focus:border-green-500/60'
                }
              `}
              style={{
                caretColor: '#22c55e',
              }}
            />
            
            {/* Status indicator */}
            {isCorrect && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500">
                <svg className="w-6 h-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>

          {/* Error message */}
          {isWrong && (
            <p className="text-red-400 text-sm mb-4 font-mono animate-pulse">
              ⚠ ACCESS DENIED - Try again
            </p>
          )}

          {/* Success message */}
          {isCorrect && (
            <p className="text-green-400 text-sm mb-4 font-mono">
              ✓ ACCESS GRANTED - Redirecting...
            </p>
          )}

          <button
            type="submit"
            disabled={isCorrect || !answer.trim()}
            className={`
              group relative w-full px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300
              ${isCorrect 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,197,94,0.3)]'
              }
              ${!answer.trim() ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600"></span>
            <span className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600 blur-xl opacity-50 group-hover:opacity-80 transition-opacity"></span>
            <span className="relative text-white font-mono flex items-center justify-center gap-2">
              {isCorrect ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ACCESSING...
                </>
              ) : (
                <>
                  SUBMIT
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </span>
          </button>
        </form>

        {/* Hint toggle */}
        <button
          onClick={() => setShowHint(!showHint)}
          className="mt-6 text-green-500/40 hover:text-green-500/70 text-sm font-mono transition-colors"
        >
          {showHint ? '[ HIDE HINT ]' : '[ NEED A HINT? ]'}
        </button>
        
        {showHint && (
          <p className="mt-3 text-green-500/50 text-sm font-mono animate-pulse">
            💡 Binary is a base-2 number system. Each byte (8 bits) represents a character in ASCII...
          </p>
        )}
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        <div className="w-12 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
        <div className="w-12 h-2 rounded-full bg-green-500/20"></div>
        <div className="w-12 h-2 rounded-full bg-green-500/20"></div>
      </div>

      {/* CSS for shake animation */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </main>
  );
}
