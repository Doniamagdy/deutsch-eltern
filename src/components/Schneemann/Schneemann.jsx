import { useEffect, useRef, useState } from "react";
import img1 from "../../assets/gloves.png";
import img2 from "../../assets/mutze.png";
import img3 from "../../assets/snowman.png";
import img4 from "../../assets/scarf.png";
import img5 from "../../assets/hose.png";
import img6 from "../../assets/boots.png";
import img7 from "../../assets/cozy-sweater-clipart-vector-perfect-creative-projects-winterthemed-designs_1280610-2100.png";


const CARDS = [
  { emoji: img3, sentence: "Das ist ein Schneemann.", word: "der Schneemann", colors: [] },
  { emoji: img4, sentence: "Der Schal ist weiß und rot.", word: "der Schal", colors: ["#ffffff", "#e53935"] },
  { emoji: img5, sentence: "Die Hose ist orange.", word: "die Hose", colors: ["#fb8c00"] },
  { emoji: img2, sentence: "Die Wollmütze ist lila.", word: "die Wollmütze", colors: ["#8e44ad"] },
  { emoji: img6, sentence: "Die Stiefel sind gelb und rosa.", word: "die Stiefel", colors: ["#fdd835", "#f48fb1"] },
  { emoji: img1, sentence: "Die Handschuhe sind blau.", word: "die Handschuhe", colors: ["#1e88e5"] },
  { emoji: img7, sentence: "Der Pulli ist bunt.", word: "der Pulli", colors: ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5"] },
];

function Snowfall({ count = 90 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 4,
      speed: 0.6 + Math.random() * 1.4,
      drift: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.strokeStyle = "rgba(120,170,220,0.55)";
      ctx.lineWidth = 1;
      flakes.forEach((f) => {
        if (!reduce) {
          f.drift += 0.01;
          f.y += f.speed;
          f.x += Math.sin(f.drift) * 0.6;
          if (f.y > h + 5) {
            f.y = -5;
            f.x = Math.random() * w;
          }
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20" />;
}

function SpeakerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

export default function Schneemann() {
  const [playing, setPlaying] = useState(null);

  const speak = (text, i) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    const v = window.speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith("de"));
    if (v) u.voice = v;
    u.rate = .5;
    u.onstart = () => setPlaying(i);
    u.onend = () => setPlaying(null);
    u.onerror = () => setPlaying(null);
    window.speechSynthesis.speak(u);
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-50 via-sky-100 to-white px-4 py-10"
      style={{ fontFamily: '"Lilita One", "Baloo 2", "Arial Rounded MT Bold", system-ui, sans-serif' }}
    >
      <Snowfall />

      <h1 className="relative z-10 mb-10 text-center text-2xl font-bold uppercase tracking-[0.25em] text-orange-500 sm:text-3xl">
        Das ist ein Schneemann! ⛄
      </h1>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => (
          <article key={c.sentence} className="flex overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-black/5">
            <div className="relative flex w-2/5 shrink-0 items-center justify-center bg-gray-100">
              <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-teal-700 shadow">DE</span>
              {c.img ? (
                <img src={c.img} alt={c.word} className="h-full w-full object-contain p-2" />
              ) : (
                <img src={c.emoji} alt={c.word} className="py-10 text-7xl" />
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-sm uppercase tracking-wide text-orange-500">Deutsch für Kinder</p>
              <h2 className="mt-2 text-2xl leading-tight text-gray-900">{c.sentence}</h2>
              <p className="mt-3 text-sm text-gray-800">{c.word}</p>

              {c.colors.length > 0 && (
                <div className="mt-2 flex gap-1.5">
                  {c.colors.map((col) => (
                    <span key={col} className="h-5 w-5 rounded-full border border-gray-300" style={{ backgroundColor: col }} />
                  ))}
                </div>
              )}

              <div className="mt-auto border-t border-gray-100 pt-4">
                <button
                  onClick={() => speak(c.sentence, i)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-white shadow transition active:scale-95 ${
                    playing === i ? "bg-orange-600" : "bg-orange-500 hover:bg-orange-600"
                  }`}
                >
                  <SpeakerIcon />
                  Hör zu!
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}