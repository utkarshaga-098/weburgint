"use client";

import { useEffect, useRef, useCallback } from "react";

const cards = [
  {
    id: 1,
    frontLabel: "LANGUAGE: Python",
    frontTitle: "Hackathons",
    frontIcon: "fa-solid fa-code fa-3x",
    frontPreview: `"Code with purpose- tackle real-world challenges with technology that matters"`,
    backTitle: "First Line of Code",
    backContent: `I remember the thrill of typing my first 'Hello, World!' in Python. It was simple, yet it opened a portal to endless possibilities. The interpreter executed the command flawlessly, and I knew this was just the beginning.`,
    backLocation: "console: ~",
    backTime: "09:00:00",
  },
  {
    id: 2,
    frontLabel: "FRAMEWORK: ReactJS",
    frontTitle: "Cultural Events",
    frontIcon: "fa-solid fa-bug fa-3x",
    frontPreview: `"Celebrate the rhythm of tradition, the best of talent, and the soul of expression."`,
    backTitle: "Workshops",
    backContent: "Unleash your creativity",
    backLocation: "localhost:3000",
    backTime: "14:30:15",
  },
  {
    id: 3,
    frontLabel: "CONCEPT: Algorithms",
    frontTitle: "The Algorithm Library",
    frontIcon: "fa-solid fa-book-open fa-3x",
    frontPreview: "Endless tomes of sorting, searching, and optimization...",
    backTitle: "The Algorithm Library",
    backContent: `Endless shelves containing every possible solution. I found my own data structures there—pages still being written as I coded. The Librarian told me I was never supposed to reinvent the wheel. Now I'm writing outside the margins.`,
    backLocation: "Stack Overflow",
    backTime: "11:05:40",
  },
  {
    id: 4,
    frontLabel: "PARADIGM: Abstraction",
    frontTitle: "Social Impact and awareness",
    frontIcon: "fa-solid fa-atom fa-3x",
    frontPreview: "Empowering communities through awareness, empathy, and action",
    backTitle: "The Abstract Void",
    backContent: `Nothing concrete exists here, yet I feel the underlying logic. The Abstract Void is the space between concrete implementations, a quantum foam of design patterns. I stayed too long designing and began to dissolve into pure theory.`,
    backLocation: "design patterns.md",
    backTime: "--:--:--",
  },
  {
    id: 5,
    frontLabel: "TOOL: Git",
    frontTitle: "The Version Control Mirror",
    frontIcon: "fa-solid fa-code-branch fa-3x",
    frontPreview: "I saw my code, but not as it is now; multiple branches reflecting...",
    backTitle: "The Version Control Mirror",
    backContent: `I saw my code, but not as it is now. The mirror of Git showed all my possible branches across different commits. Some were stable, some experimental. All were my work.`,
    backLocation: "github.com/my-repo",
    backTime: "18:55:20",
  },
  {
    id: 6,
    frontLabel: "PROCESS: Deployment",
    frontTitle: "Seminars",
    frontIcon: "fa-solid fa-rocket fa-3x",
    frontPreview: `"A platform to explore new perspectives, engage with expert insights, and transform learning into real-world understanding"`,
    backTitle: "The Deployment Dream",
    backContent: `I'm trying to send my application live, but which environment is real? Every server feels familiar yet subtly different. The boundaries between staging and production are thinning.`,
    backLocation: "cloud-server:port",
    backTime: "NOW",
  },
];

const TOTAL = cards.length;
const ANGLE_PER_CARD = 360 / TOTAL;
// Each card gets this many pixels of scroll travel
const PX_PER_CARD = 300;
const TOTAL_SCROLL_PX = TOTAL * PX_PER_CARD;

export default function CardCarousel() {
  
  const wrapperRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const radiusRef = useRef(
    typeof window !== "undefined" && window.innerWidth <= 768 ? 250 : 400
  );
  // manual drag (horizontal)
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragBaseRef = useRef(0); // theta at drag start
  const flippedRef = useRef<Set<number>>(new Set());

  const updateDots = useCallback((activeIdx: number) => {
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return;
      dot.style.opacity = i === activeIdx ? "1" : "0.3";
      dot.style.transform = i === activeIdx ? "scale(1.4)" : "scale(1)";
    });
  }, []);

  const arrangeCards = useCallback(() => {
    if (!carouselRef.current) return;
    const r = radiusRef.current;
    carouselRef.current
      .querySelectorAll<HTMLDivElement>(".memory-card")
      .forEach((card, i) => {
        card.style.transform = `rotateY(${ANGLE_PER_CARD * i}deg) translateZ(${r}px)`;
        card.dataset.index = String(i);
      });
  }, []);

  // Core: map scroll progress → carousel rotation
  const onScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const wrapper = wrapperRef.current;
      const carousel = carouselRef.current;
      if (!wrapper || !carousel) return;

      const rect = wrapper.getBoundingClientRect();
      // How far the top of the wrapper has scrolled above the viewport top
      const scrolledPx = -rect.top;

      // Clamp to [0, TOTAL_SCROLL_PX]
      const clamped = Math.max(0, Math.min(scrolledPx, TOTAL_SCROLL_PX));

      // Map to rotation angle (scrolling down = negative theta = forward rotation)
      const theta = -(clamped / PX_PER_CARD) * ANGLE_PER_CARD;
      carousel.style.transform = `rotateY(${theta}deg)`;

      // Active card index
      const activeIdx = Math.round(clamped / PX_PER_CARD) % TOTAL;
      updateDots(activeIdx);
    });
  }, [updateDots]);

  const flipCard = useCallback((cardEl: HTMLDivElement, cardIndex: number) => {
    const inner = cardEl.querySelector<HTMLDivElement>(".card-inner");
    if (!inner) return;
    const flipped = flippedRef.current;
    if (flipped.has(cardIndex)) {
      flipped.delete(cardIndex);
      inner.style.transform = "";
    } else {
      flipped.add(cardIndex);
      inner.style.transform = "rotateY(180deg)";
    }
  }, []);

  useEffect(() => {
    arrangeCards();

    const handleResize = () => {
      radiusRef.current = window.innerWidth <= 768 ? 250 : 400;
      arrangeCards();
      onScroll();
    };

    // Horizontal drag to manually spin
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      dragStartXRef.current = e.pageX;
      // capture current theta from carousel transform
      const m = carouselRef.current?.style.transform.match(/rotateY\(([^d]+)deg\)/);
      dragBaseRef.current = m ? parseFloat(m[1]) : 0;
    };
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !carouselRef.current) return;
      const diff = e.pageX - dragStartXRef.current;
      carouselRef.current.style.transform = `rotateY(${dragBaseRef.current + diff * 0.4}deg)`;
    };
    const handleMouseUp = () => { isDraggingRef.current = false; };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    const carousel = carouselRef.current;
    if (carousel) carousel.addEventListener("mousedown", handleMouseDown);

    // Initial paint
    onScroll();

    return () => {
      
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      if (carousel) carousel.removeEventListener("mousedown", handleMouseDown);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [arrangeCards, onScroll]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Chakra+Petch:wght@400;600&display=swap');

        /*
          Outer wrapper: tall enough so the sticky panel is pinned
          for exactly TOTAL cards worth of scroll, then releases naturally.
          Height = viewport (for the sticky snap-in) + scroll travel.
        */
        .cc-wrapper {
          position: relative;
          height: calc(100vh + ${TOTAL_SCROLL_PX}px);
        }

        /* Sticky inner — pins to top while wrapper is taller than viewport */
        .cc-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #050510;
          overflow: hidden;
        }

        /* star layer */
        .cc-sticky::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.55), transparent),
            radial-gradient(1px 1px at 55% 60%, rgba(255,255,255,0.55), transparent),
            radial-gradient(2px 2px at 80% 20%, rgba(255,255,255,0.35), transparent),
            radial-gradient(2px 2px at 10% 80%, rgba(255,255,255,0.35), transparent);
          background-size: 200px 200px, 300px 300px, 400px 400px, 600px 600px;
          background-repeat: repeat;
          animation: cc-twinkle 10s linear infinite;
          pointer-events: none;
          z-index: 0;
        }

        @keyframes cc-twinkle {
          0%   { background-position: 0 0, 0 0, 0 0, 0 0; }
          100% { background-position: 200px 200px, 300px 300px, 400px 400px, 600px 600px; }
        }

        /* scroll hint */
        .cc-hint {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Orbitron', sans-serif;
          font-size: 0.65rem;
          color: rgba(184,184,255,0.55);
          letter-spacing: 2px;
          text-transform: uppercase;
          animation: cc-blink 2s ease-in-out infinite alternate;
          z-index: 5;
          white-space: nowrap;
          pointer-events: none;
        }
        @keyframes cc-blink {
          from { opacity: 0.25; }
          to   { opacity: 1; }
        }

        /* progress dots */
        .cc-dots {
          position: absolute;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 5;
        }
        .cc-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #9d00ff;
          opacity: 0.3;
          transition: opacity 0.3s, transform 0.3s;
          box-shadow: 0 0 6px rgba(157,0,255,0.6);
        }

        /* carousel */
        .cc-carousel-container {
          position: relative;
          width: 100%;
          height: 500px;
          perspective: 1000px;
          transform-style: preserve-3d;
          display: flex;
          justify-content: center;
          align-items: center;
          touch-action: pan-y;
          z-index: 1;
        }

        .cc-carousel {
          position: relative;
          width: 400px;
          height: 400px;
          transform-style: preserve-3d;
          /* NO transition here — scroll drives it directly, smooth via rAF */
        }

        /* cards */
        .memory-card {
          position: absolute;
          width: 300px;
          height: 420px;
          left: 50%;
          top: 50%;
          margin-left: -150px;
          margin-top: -210px;
          transform-style: preserve-3d;
          cursor: pointer;
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .memory-card:hover .card-inner { transform: translateZ(20px); }

        .card-front, .card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 0 20px rgba(0,0,0,0.5);
        }

        .card-front {
          background: linear-gradient(135deg, rgba(30,30,60,0.8), rgba(20,20,40,0.9));
          border: 1px solid rgba(157,0,255,0.3);
          transform-style: preserve-3d;
        }

        .card-back {
          background: linear-gradient(135deg, rgba(20,20,40,0.9), rgba(30,30,60,0.8));
          border: 1px solid rgba(0,229,255,0.3);
          transform: rotateY(180deg);
        }

        .card-content {
          padding: 20px;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .memory-date {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          color: #ff00e5;
          margin-bottom: 10px;
          text-shadow: 0 0 5px rgba(255,0,229,0.7);
        }

        .memory-card h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 15px;
          color: #ffffff;
          text-shadow: 0 0 10px rgba(255,255,255,0.5);
        }

        .memory-image {
          width: 100%;
          height: 150px;
          margin-bottom: 15px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background: rgba(0,0,0,0.3);
        }

        .memory-image i {
          color: #9d00ff;
          font-size: 4rem;
          text-shadow: 0 0 10px rgba(157,0,255,0.7), 0 0 20px rgba(157,0,255,0.5);
          animation: cc-pulse 3s infinite alternate;
          z-index: 2;
          position: relative;
        }

        .glitch-effect {
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent 65%, rgba(157,0,255,0.3) 70%, transparent 75%);
          background-size: 200% 200%;
          animation: cc-glitch 3s linear infinite;
          z-index: 1;
        }

        @keyframes cc-glitch {
          0%   { background-position: 0 0; }
          25%  { background-position: 100% 0; }
          50%  { background-position: 100% 100%; }
          75%  { background-position: 0 100%; }
          100% { background-position: 0 0; }
        }

        .memory-preview {
          font-size: 0.9rem;
          color: #b8b8ff;
          margin-bottom: 15px;
          flex-grow: 1;
        }

        .card-back .card-content p {
          font-size: 0.9rem;
          color: #b8b8ff;
          margin-bottom: 20px;
          line-height: 1.5;
          flex-grow: 1;
        }

        .memory-coordinates {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.8rem;
          color: #00e5ff;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .cc-time-stamp { color: #ff00e5; }

        .card-glow {
          position: absolute;
          inset: 0;
          border-radius: 15px;
          pointer-events: none;
          background: radial-gradient(circle at 50% 50%, rgba(157,0,255,0.1), transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .memory-card:hover .card-glow { opacity: 1; }

        @keyframes cc-pulse {
          0%, 100% { opacity: 0.8; }
          50%       { opacity: 1; }
        }

        @media (max-width: 768px) {
          .cc-carousel-container { height: 400px; }
          .cc-carousel { width: 300px; height: 300px; }
          .memory-card { width: 250px; height: 350px; margin-left: -125px; margin-top: -175px; }
          .memory-card h3 { font-size: 1.2rem; }
          .memory-image { height: 120px; }
          .cc-dots { right: 10px; }
        }

        @media (max-width: 576px) {
          .cc-carousel-container { height: 350px; }
          .cc-carousel { width: 250px; height: 250px; }
          .memory-card { width: 220px; height: 320px; margin-left: -110px; margin-top: -160px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-sticky::before, .glitch-effect, .memory-image i, .cc-hint { animation: none; }
        }
      `}</style>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      {/* Wrapper is tall enough that sticky panel stays pinned for the full scroll travel */}
      <div className="cc-wrapper" ref={wrapperRef}>
        <div className="cc-sticky">

          {/* Progress dots */}
          <div className="cc-dots">
            {cards.map((_, i) => (
              <div key={i} className="cc-dot" ref={(el) => { dotsRef.current[i] = el; }} />
            ))}
          </div>

          <div className="cc-hint">↓ scroll to explore all cards</div>

          <div className="cc-carousel-container">
            <div className="cc-carousel" ref={carouselRef}>
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="memory-card"
                  data-memory-id={card.id}
                  onClick={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    flipCard(el, parseInt(el.dataset.index ?? "0"));
                  }}
                >
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="card-content">
                        <div className="memory-date">{card.frontLabel}</div>
                        <h3>{card.frontTitle}</h3>
                        <div className="memory-image">
                          <i className={card.frontIcon} />
                          <div className="glitch-effect" />
                        </div>
                        <p className="memory-preview">{card.frontPreview}</p>
                        <div className="card-glow" />
                      </div>
                    </div>

                    <div className="card-back">
                      <div className="card-content">
                        <h3>{card.backTitle}</h3>
                        <p>{card.backContent}</p>
                        <div className="memory-coordinates">
                          <span>
                            <i className="fa-solid fa-location-dot" /> {card.backLocation}
                          </span>
                          <span className="cc-time-stamp">
                            <i className="fa-regular fa-clock" /> {card.backTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}