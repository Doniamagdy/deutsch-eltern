
import { useEffect, useMemo, useRef, useState } from "react";
import snowmanImg from "../../assets/x.png";

const SENTENCES = [
  "Es ist Winter.",
  "Es schneit.",
  "Das ist ein Schneemann.",
  "Sein Schal ist orange und seine Mütze ist blau.",
];

const FLAKE_COUNT = 100;

export default function SchneemannScene({ image = snowmanImg }) {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(-1);

  const runRef = useRef(0);
  const voiceRef = useRef(null);
  const timerRef = useRef(null);

  // German voice
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    const pickVoice = () => {
      const voices = synth.getVoices();
      voiceRef.current =
        voices.find((v) => v.lang === "de-DE") ||
        voices.find((v) => v.lang.startsWith("de")) ||
        null;
    };

    pickVoice();
    synth.addEventListener("voiceschanged", pickVoice);

    return () => {
      synth.removeEventListener("voiceschanged", pickVoice);
      runRef.current++;
      clearTimeout(timerRef.current);
      synth.cancel();
    };
  }, []);

  // Snowflakes
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKE_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 7,
        duration: 5 + Math.random() * 8,
        delay: -Math.random() * 14,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.6 + Math.random() * 0.4,
      })),
    []
  );

  // Speech
  const speakFrom = (start) => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    synth.cancel();
    clearTimeout(timerRef.current);

    const run = ++runRef.current;

    const speak = (n) => {
      if (run !== runRef.current) return;

      if (n >= SENTENCES.length) {
        setPlaying(false);
        setIndex(-1);
        return;
      }

      setIndex(n);

      const utterance = new SpeechSynthesisUtterance(SENTENCES[n]);
      utterance.lang = "de-DE";

      if (voiceRef.current) {
        utterance.voice = voiceRef.current;
      }

      utterance.rate = 0.85;

      utterance.onend = () => {
        if (run !== runRef.current) return;

        timerRef.current = setTimeout(() => {
          speak(n + 1);
        }, 900);
      };

      utterance.onerror = () => {
        if (run === runRef.current) {
          setPlaying(false);
        }
      };

      synth.speak(utterance);
    };

    setPlaying(true);
    speak(start);
  };

  const pause = () => {
    runRef.current++;
    clearTimeout(timerRef.current);
    window.speechSynthesis?.cancel();
    setPlaying(false);
  };

  const handleClick = () => {
    if (playing) {
      pause();
    } else {
      speakFrom(index >= 0 ? index : 0);
    }
  };

  const label = playing
    ? "Pause"
    : index >= 0
      ? "Weiter"
      : "Start";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">

      {/* Snow Animation */}
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10vh, 0);
          }
          100% {
            transform: translate3d(var(--drift), 110vh, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .flake {
            animation: none !important;
          }
        }
      `}</style>

      {/* Snow across the entire screen */}
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        {flakes.map((f) => (
          <span
            key={f.id}
            className="flake absolute rounded-full bg-sky-200"
            style={{
              left: `${f.left}%`,
              top: "-10%",
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              "--drift": `${f.drift}px`,
              animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 py-6">

        {/* Snowman Image */}
        <div className="flex flex-1 items-center justify-center">
          <img
            src={image}
            alt="Schneemann"
            className="h-[65vh] max-h-[680px] w-auto max-w-[90vw] object-contain"
          />
        </div>

        {/* German Text - Below Image */}
        <div
          className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-3 px-2 text-center"
          dir="ltr"
          lang="de"
        >
          {SENTENCES.map((sentence, i) => (
            <span
              key={sentence}
              className={`text-lg font-bold transition-all duration-300 md:text-xl lg:text-2xl ${
                i === index
                  ? "text-orange-600"
                  : "text-slate-700"
              }`}
            >
              {sentence}
            </span>
          ))}
        </div>

        {/* Start Button */}
        <button
          onClick={handleClick}
          className="relative z-30 mt-6 rounded-full bg-orange-500 px-10 py-3 text-lg font-bold text-white shadow-md transition hover:scale-105 hover:bg-orange-600 focus-visible:ring-4 focus-visible:ring-orange-200"
        >
          {playing ? "⏸ Pause" : `▶ ${label}`}
        </button>

      </div>
    </div>
  );
}
