"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const BASE64_TEXT = "VGVuZ28gY2l1ZGFkZXMsIHBlcm8gbm8gY2FzYXMuDQpUZW5nbyByw61vcywgcGVybyBubyBhZ3VhLg0KVGVuZ28gbW9udGHDsWFzLCBwZXJvIG5vIMOhcmJvbGVzLg0Kwr9RdcOpIHNveT8=";

const CORRECT_ANSWER = "bWFwYQ==";

export default function ChallengePage2() {
  const router = useRouter();
  const [answer, setAnswer] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [glitchText, setGlitchText] = useState(BASE64_TEXT);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= BASE64_TEXT.length) {
        setDisplayedText(BASE64_TEXT.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, []);

  // Glitch effect on the text
  useEffect(() => {
    const glitchChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const chars = BASE64_TEXT.split('');
        const randomIndex = Math.floor(Math.random() * chars.length);
        chars[randomIndex] = glitchChars[Math.floor(Math.random() * glitchChars.length)];
        setGlitchText(chars.join(''));
        setTimeout(() => setGlitchText(BASE64_TEXT), 100);
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (answer.trim() === CORRECT_ANSWER) {
      setIsCorrect(true);
      setIsWrong(false);
      setTimeout(() => {
        router.push("/tickets");
      }, 1500);
    } else {
      setIsWrong(true);
      setIsCorrect(false);
      setTimeout(() => setIsWrong(false), 600);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated background with cipher theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#0a1a2e]">
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Floating Base64 characters */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-purple-400 font-mono text-lg animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            >
              {"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="[Math.floor(Math.random() * 65)]}
            </div>
          ))}
        </div>
        
        {/* Glow effects */}
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-fuchsia-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl w-full">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/10 backdrop-blur-sm border border-purple-500/30 text-purple-300">
            ⟨ CHALLENGE 02 ⟩
          </span>
        </div>
        
        <h1 
          className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-300 to-violet-400"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          En código, por favor...
        </h1>
        
        <p className="text-lg md:text-xl text-purple-300/60 mb-8">
          Sé un buen Nazi y encriptemos nuestra conversación... 
        </p>

        {/* Encoded message display */}
        <div className="w-full max-w-3xl mx-auto mb-8 p-6 md:p-8 rounded-2xl border border-purple-500/30 bg-black/40 backdrop-blur-md relative overflow-hidden">
          {/* Header with encryption icon */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-purple-500/20">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <span className="text-purple-400/70 text-sm font-mono">encrypted_message.b64</span>
            <div className="ml-auto flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
              <span className="text-purple-500/50 text-xs font-mono">BASE64</span>
            </div>
          </div>
          
          {/* Encoded text with glitch effect */}
          <div className="font-mono text-sm md:text-base text-purple-300 leading-relaxed break-all text-left relative">
            <span className="opacity-90">{displayedText}</span>
            <span className="inline-block w-2 h-5 bg-purple-400 ml-1 animate-pulse"></span>
            
            {/* Glitch overlay */}
            <div 
              className="absolute inset-0 text-fuchsia-400 opacity-0 pointer-events-none"
              style={{ 
                clipPath: 'inset(40% 0 60% 0)',
                animation: 'glitch 3s infinite',
              }}
            >
              {glitchText}
            </div>
          </div>
          
          {/* Decorative corner elements */}
          <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-purple-500/40"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-purple-500/40"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-purple-500/40"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-purple-500/40"></div>
          
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 60px rgba(147, 51, 234, 0.1)' }}></div>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
          <div className="relative mb-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter encoded answer..."
              disabled={isCorrect}
              className={`
                w-full px-6 py-4 rounded-xl font-mono text-lg
                bg-black/50 backdrop-blur-sm
                border-2 transition-all duration-300
                placeholder:text-purple-500/30
                focus:outline-none focus:ring-0
                ${isCorrect 
                  ? 'border-purple-500 text-purple-300 shadow-[0_0_30px_rgba(147,51,234,0.4)]' 
                  : isWrong 
                    ? 'border-red-500 text-red-400 animate-shake' 
                    : 'border-purple-500/30 text-purple-200 focus:border-purple-500/60'
                }
              `}
              style={{
                caretColor: '#a855f7',
              }}
            />
            
            {/* Status indicator */}
            {isCorrect && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400">
                <svg className="w-6 h-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>

          {/* Error message */}
          {isWrong && (
            <p className="text-red-400 text-sm mb-4 font-mono animate-pulse">
              ⚠ DECRYPTION FAILED - Invalid response
            </p>
          )}

          {/* Success message */}
          {isCorrect && (
            <p className="text-purple-400 text-sm mb-4 font-mono">
              ✓ DECRYPTION SUCCESSFUL - Unlocking tickets...
            </p>
          )}

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isCorrect || !answer.trim()}
              className={`
                group relative px-10 py-4 rounded-xl font-mono text-base overflow-hidden transition-all duration-300
                ${isCorrect 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(147,51,234,0.4)]'
                }
                ${!answer.trim() ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-violet-600"></span>
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-violet-600 blur-xl opacity-50 group-hover:opacity-80 transition-opacity"></span>
              <span className="relative text-white flex items-center justify-center gap-2">
                {isCorrect ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    UNLOCKING...
                  </>
                ) : (
                  <>
                    DECRYPT
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </div>
        </form>

        {/* Hint toggle */}
        <button
          onClick={() => setShowHint(!showHint)}
          className="mt-6 text-purple-500/40 hover:text-purple-500/70 text-sm font-mono transition-colors"
        >
          {showHint ? '[ HIDE HINT ]' : '[ NEED A HINT? ]'}
        </button>
        
        {showHint && (
          <div className="mt-3 text-purple-500/50 text-sm font-mono space-y-2">
            <p className="animate-pulse">
              💡 This is Base64 encoding. Decode the message, solve the riddle...
            </p>
            <p className="text-purple-500/40">
              ...then encode your answer back to Base64!
            </p>
          </div>
        )}
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        <div className="w-12 h-2 rounded-full bg-purple-500/30"></div>
        <div className="w-12 h-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400 shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
        <div className="w-12 h-2 rounded-full bg-purple-500/20"></div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        @keyframes glitch {
          0%, 90%, 100% { opacity: 0; }
          92%, 94%, 96%, 98% { opacity: 0.8; transform: translateX(2px); }
          93%, 95%, 97%, 99% { opacity: 0; transform: translateX(-2px); }
        }
      `}</style>
    </main>
  );
}
