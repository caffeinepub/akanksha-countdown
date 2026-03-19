import { useCallback, useEffect, useRef, useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
type PageId =
  | "home"
  | "countdown"
  | "day7"
  | "day6"
  | "day5"
  | "day4"
  | "day3"
  | "day2"
  | "day1"
  | "final"
  | "end";

// ── Calendar-based unlock ─────────────────────────────────────────────────
const DATE_TO_PAGE: Record<string, PageId> = {
  "2026-03-19": "countdown",
  "2026-03-20": "day6",
  "2026-03-21": "day5",
  "2026-03-22": "day4",
  "2026-03-23": "day3",
  "2026-03-24": "day2",
  "2026-03-25": "day1",
  "2026-03-26": "final",
};

function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getPageForToday(): PageId {
  const today = getTodayKey();
  const todayDate = new Date(today);
  const startDate = new Date("2026-03-19");
  const birthdayDate = new Date("2026-03-26");

  if (todayDate < startDate) return "home";
  if (todayDate > birthdayDate) return "end";
  return DATE_TO_PAGE[today] ?? "home";
}

const STORAGE_KEY = "akanksha_countdown_visited";

// Soft romantic piano instrumental tracks (royalty-free)
const MUSIC_PLAYLIST = [
  "https://cdn.pixabay.com/audio/2024/02/28/audio_736c3f3ef0.mp3",
  "https://cdn.pixabay.com/audio/2023/11/13/audio_c8f69d5c65.mp3",
  "https://cdn.pixabay.com/audio/2022/10/30/audio_f16cda2827.mp3",
  "https://cdn.pixabay.com/audio/2023/05/20/audio_c39df87f3a.mp3",
  "https://cdn.pixabay.com/audio/2022/03/10/audio_2b5a70c9d4.mp3",
];

// ── Page data ──────────────────────────────────────────────────────────────
const PAGE_DATA: Record<
  PageId,
  { image: string; dayLabel?: string; message: string }
> = {
  home: {
    image: "/assets/uploads/IMG_4369-3.jpeg",
    message:
      "Akanksha…\naaj se ek chhoti si journey start ho rahi hai…\nsirf tere liye ❤️",
  },
  countdown: {
    image: "/assets/uploads/IMG_5841-1.jpeg",
    message: "",
  },
  day7: {
    image: "/assets/uploads/IMG_5841-1.jpeg",
    dayLabel: "7 Days To Go",
    message:
      "7 din baaki hain…\n\nAur ye journey abhi start hoti hai\n\nMain zyada drama nahi karunga\npar ek cheez sach hai\n\nTu meri life me aai\naur kuch cheezein automatically better ho gayin\n\nNot because everything is perfect\nbalki isliye\nki tu hoti hai toh sab thoda real lagta hai\n\nIs journey ko start karte hain\nsirf tere liye ❤️",
  },
  day6: {
    image: "/assets/uploads/IMG_5840-2.jpeg",
    dayLabel: "Day 6",
    message:
      "6 din baaki hain…\n\nKota same hai… roads same, routine same\nsab kuch apni jagah par hai\n\nMain apna kaam kar raha hu\nsab normal chal raha hai\n\nPar ek feel missing hai\njo explain karna easy nahi hai\n\nTu ho toh sab simple lagta hai\naur tu nahi ho toh sab thoda plain lagta hai\n\nShayad isliye\nkyuki tu meri life me sirf present nahi hai\n\nTu meri daily feeling ka part ban chuki hai 💫",
  },
  day5: {
    image: "/assets/uploads/IMG_5165-4.jpeg",
    dayLabel: "Day 5",
    message:
      "5 din baaki hain…\n\nMain zyada express nahi karta\npar kuch cheezein hoti hain jo bolne ki zarurat nahi padti\n\nTera khayal rakhna, tujhe pyaar karna bhi waisa hi hai\n\nTu khana khayi ya nahi\ntujhe baat baat pe kissi karna aur pareshan karna\ntu theek hai ya nahi\n\nYe sab main sochta nahi hu\nye sab apne aap aata hai\n\nAur shayad isi liye\nye sab itna real lagta hai\n\nKyuki ye effort nahi hai\nye feeling hai ❤️",
  },
  day4: {
    image: "/assets/uploads/IMG_0034-5.jpeg",
    dayLabel: "Day 4",
    message:
      "4 din baaki hain…\n\nTu jab mere saath hoti hai na\ntoh life thodi easy lagti hai\n\nProblems wahi hoti hain\nsituations bhi same hoti hain\n\nPar unka weight kam lagta hai\n\nShayad isliye nahi\nki sab perfect hai\n\nBalki isliye\nkyuki tu saath hoti hai\n\nAur honestly\nmujhe perfect nahi chahiye\n\nMujhe bas tera saath chahiye 💕",
  },
  day3: {
    image: "/assets/uploads/IMG_5025-6.jpeg",
    dayLabel: "Day 3",
    message:
      "3 din baaki hain…\n\nAur ab sochta hu\nki jo time hume milne wala hai\n\nwo normal nahi hai\n\nEk mahina saath rehna\nsirf time nahi hota\naur ab jab tu Mumbai me hai\ntoh time ki importance aur samajh aa rahi hai\n\nYe hi moments hote hain\njo baad me yaad rehte hain\n\nIsliye main bas ye chahta hu\nki hum is time ko lightly na le\n\nZyada plan nahi…\nbas sahi feel ke saath\n\ntaaki baad me jab yaad aaye\ntoh lage ki humne isse sahi tarah se jiya ❤️",
  },
  day2: {
    image: "/assets/uploads/IMG_5138-7.jpeg",
    dayLabel: "Day 2",
    message:
      "2 din baaki hain…\n\nTu wapas aa rahi hai\n\nAur honestly\nmain bas wait kar raha hu\n\nUs moment ka\njab main tujhe saamne dekhunga\n\nBina phone ke\nbina distance ke\n\nSimple si baat hai\npar uska feel alag hi hota hai 💫",
  },
  day1: {
    image: "/assets/uploads/IMG_4215-8.jpeg",
    dayLabel: "Day 1",
    message:
      "1 din baaki hai…\n\nAur ab bas ek hi cheez dimaag me hai\n\nKi kal tu saamne hogi\n\nAur sab phir se normal lagne lagega\n\nPar is baar main ye ensure karunga\nki har moment thoda aur special ho\n\nZyada kuch nahi\nbas jo time mile\n\nwo yaad rahe ❤️",
  },
  final: {
    image: "/assets/uploads/IMG_0101-9.jpeg",
    dayLabel: "Happy Birthday ❤️",
    message:
      "Akanksha…\n\nMain zyada bolne wala banda nahi hu\npar jo feel karta hu wo clear hai\n\nTu meri life me important hai\naur sirf aaj ke liye nahi\n\nConsistently\n\nMain tera khayal rakhna chahta hu\nnaturally, bina force ke\n\nChahe tu paas ho ya door\n\nHappy Birthday ❤️\n\nAur haan…\ntu meri life ka wo part hai\njise main lightly nahi leta 💕",
  },
  end: {
    image: "/assets/uploads/IMG_5335-10.jpeg",
    message: "Tu hai…\naur mere liye\nabhi ke liye bas wahi kaafi hai ❤️",
  },
};

// ── Music Player Hook ─────────────────────────────────────────────────────
function useMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndex = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.13;
    audioRef.current = audio;

    const onEnded = () => {
      trackIndex.current = (trackIndex.current + 1) % MUSIC_PLAYLIST.length;
      audio.src = MUSIC_PLAYLIST[trackIndex.current];
      audio.load();
      audio.play().catch(() => {});
    };
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audio.src = "";
    };
  }, []);

  const start = useCallback(() => {
    if (started.current || !audioRef.current) return;
    started.current = true;
    const audio = audioRef.current;
    audio.src = MUSIC_PLAYLIST[0];
    audio.load();
    audio.play().catch(() => {
      setTimeout(() => audio.play().catch(() => {}), 500);
    });
  }, []);

  return { start };
}

// ── Typing Effect Hook ────────────────────────────────────────────────────
function useTypingEffect(text: string, speed = 40) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    setShowCursor(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setShowCursor(false), 2000);
    return () => clearTimeout(t);
  }, [done]);

  return { displayed, showCursor };
}

// ── Typed Text Component ──────────────────────────────────────────────────
function TypedText({
  text,
  className,
  style,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { displayed, showCursor } = useTypingEffect(text, 40);

  const renderWithBreaks = (str: string) => {
    const parts = str.split("\n");
    const result: React.ReactNode[] = [];
    for (let i = 0; i < parts.length; i++) {
      result.push(parts[i]);
      if (i < parts.length - 1) {
        // biome-ignore lint/suspicious/noArrayIndexKey: positional line breaks
        result.push(<br key={`br-${i}`} />);
      }
    }
    return result;
  };

  return (
    <span className={className} style={style}>
      {renderWithBreaks(displayed)}
      {showCursor && <span className="typing-cursor">|</span>}
    </span>
  );
}

// ── Floating Hearts ────────────────────────────────────────────────────────
function FloatingHearts() {
  const hearts = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: `${5 + i * 7}%`,
    delay: `${i * 0.9}s`,
    duration: `${6 + (i % 5)}s`,
    size: `${0.9 + (i % 3) * 0.4}rem`,
  }));

  return (
    <div className="hearts-container">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

// ── Not Yet Page ──────────────────────────────────────────────────────────
function NotYetPage() {
  return (
    <div className="page-container">
      <div
        className="bg-image"
        style={{ backgroundImage: "url('/assets/uploads/IMG_4369-3.jpeg')" }}
      />
      <div className="bg-overlay" />
      <div className="page-content fade-in">
        <p className="hero-title fade-in-slow">
          Akanksha…{"\n"}
          abhi tera wait shuru nahi hua{"\n"}
          19 March se aana ❤️
        </p>
        <div className="romantic-divider fade-in-delay" />
        <p
          style={{
            color: "rgba(245,245,245,0.5)",
            fontSize: "0.85rem",
            fontFamily: "'Poppins', sans-serif",
            marginTop: "1rem",
          }}
        >
          19 March 2026 se start hoga…
        </p>
      </div>
    </div>
  );
}

// ── Start Slide (Home) ────────────────────────────────────────────────────
function StartSlide({ onStart }: { onStart: () => void }) {
  const data = PAGE_DATA.home;
  return (
    <div className="page-container">
      <div
        className="bg-image"
        style={{ backgroundImage: `url('${data.image}')` }}
      />
      <div className="bg-overlay" />
      <div className="page-content fade-in">
        <TypedText text={data.message} className="hero-title" />
        <div className="romantic-divider fade-in-delay" />
        <button
          type="button"
          className="btn-start fade-in-delay-2"
          onClick={onStart}
          data-ocid="home.primary_button"
        >
          Start →
        </button>
      </div>
    </div>
  );
}

// ── Countdown Slide (March 19) ────────────────────────────────────────────
function CountdownSlide({ onContinue }: { onContinue: () => void }) {
  const data = PAGE_DATA.countdown;

  useEffect(() => {
    const today = getTodayKey();
    localStorage.setItem(STORAGE_KEY, today);
  }, []);

  return (
    <div className="page-container">
      <div
        className="bg-image"
        style={{ backgroundImage: `url('${data.image}')` }}
      />
      <div className="bg-overlay" />
      <div className="page-content fade-in">
        <p className="day-label pulse-glow">The Journey Begins</p>
        <div className="romantic-divider" />
        <div className="countdown-hero">
          <span className="countdown-big-number">7</span>
          <span className="countdown-big-label">days to go 🎂</span>
        </div>
        <div className="romantic-divider fade-in-delay" />
        <button
          type="button"
          className="btn-start fade-in-delay-2"
          onClick={onContinue}
          data-ocid="countdown.primary_button"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}

// ── Day Page ──────────────────────────────────────────────────────────────
function DayPage({
  pageId,
  nextLabel,
}: {
  pageId: PageId;
  nextLabel: "birthday" | "end" | "done";
}) {
  const data = PAGE_DATA[pageId];

  const buttonText =
    nextLabel === "birthday"
      ? "To the birthday message →"
      : nextLabel === "end"
        ? "→"
        : "Come back tomorrow ❤️";

  const isLastAction = nextLabel === "end";

  useEffect(() => {
    const today = getTodayKey();
    localStorage.setItem(STORAGE_KEY, today);
  }, []);

  return (
    <div className="page-container">
      <div
        className="bg-image"
        style={{ backgroundImage: `url('${data.image}')` }}
      />
      <div className="bg-overlay" />
      <div className="page-content">
        {data.dayLabel && (
          <p className="day-label fade-in pulse-glow">{data.dayLabel}</p>
        )}
        <div className="romantic-divider fade-in" />
        <TypedText text={data.message} className="message-text" />
        <div className="romantic-divider fade-in-delay-2" />
        {isLastAction ? (
          <button
            type="button"
            className="btn-accent fade-in-delay-3"
            onClick={() => localStorage.setItem(`${STORAGE_KEY}_end`, "true")}
            data-ocid="day.primary_button"
          >
            {buttonText}
          </button>
        ) : (
          <p
            className="fade-in-delay-3"
            style={{
              color: "rgba(245,245,245,0.45)",
              fontSize: "0.85rem",
              fontFamily: "'Poppins', sans-serif",
              marginTop: "1.5rem",
            }}
          >
            Come back tomorrow ❤️
          </p>
        )}
      </div>
    </div>
  );
}

// ── End Page ──────────────────────────────────────────────────────────────
function EndPage() {
  const data = PAGE_DATA.end;
  return (
    <div className="page-container">
      <div
        className="bg-image"
        style={{ backgroundImage: `url('${data.image}')` }}
      />
      <div className="bg-overlay" />
      <div className="page-content fade-in-slow">
        <div className="romantic-divider fade-in" />
        <TypedText
          text={data.message}
          className="message-text"
          style={{
            fontSize: "1.4rem",
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        />
        <div className="romantic-divider fade-in-delay-2" />
      </div>
      <FloatingHearts />
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [started, setStarted] = useState<boolean>(() => {
    return localStorage.getItem(`${STORAGE_KEY}_started`) === "true";
  });

  const [countdownSeen, setCountdownSeen] = useState<boolean>(() => {
    return localStorage.getItem(`${STORAGE_KEY}_countdown_seen`) === "true";
  });

  const { start: startMusic } = useMusicPlayer();

  // Ensure music starts on first user interaction anywhere on the page
  useEffect(() => {
    const handler = () => startMusic();
    document.addEventListener("click", handler, { once: true });
    document.addEventListener("touchstart", handler, { once: true });
    return () => {
      document.removeEventListener("click", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [startMusic]);

  const handleStart = useCallback(() => {
    localStorage.setItem(`${STORAGE_KEY}_started`, "true");
    setStarted(true);
    startMusic();
  }, [startMusic]);

  const handleCountdownContinue = useCallback(() => {
    localStorage.setItem(`${STORAGE_KEY}_countdown_seen`, "true");
    setCountdownSeen(true);
  }, []);

  const todayPage = getPageForToday();
  const today = getTodayKey();
  const todayDate = new Date(today);
  const startDate = new Date("2026-03-19");
  const birthdayDate = new Date("2026-03-26");

  if (!started) {
    return (
      <>
        <StartSlide onStart={handleStart} />
        <Footer />
      </>
    );
  }

  if (todayDate < startDate) {
    return (
      <>
        <NotYetPage />
        <Footer />
      </>
    );
  }

  if (todayDate > birthdayDate) {
    return (
      <>
        <EndPage />
        <Footer />
      </>
    );
  }

  if (todayPage === "final") {
    return (
      <>
        <DayPage pageId="final" nextLabel="end" />
        <Footer />
      </>
    );
  }

  if (todayPage === "day1") {
    return (
      <>
        <DayPage pageId="day1" nextLabel="birthday" />
        <Footer />
      </>
    );
  }

  if (todayPage === "countdown") {
    if (!countdownSeen) {
      return (
        <>
          <CountdownSlide onContinue={handleCountdownContinue} />
          <Footer />
        </>
      );
    }
    return (
      <>
        <DayPage pageId="day7" nextLabel="done" />
        <Footer />
      </>
    );
  }

  if (todayPage !== "home" && todayPage !== "end") {
    return (
      <>
        <DayPage pageId={todayPage} nextLabel="done" />
        <Footer />
      </>
    );
  }

  return (
    <>
      <StartSlide onStart={handleStart} />
      <Footer />
    </>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer
      style={{
        position: "fixed",
        bottom: "1rem",
        left: 0,
        right: 0,
        textAlign: "center",
        zIndex: 50,
        fontFamily: "'Poppins', sans-serif",
        fontSize: "0.65rem",
        color: "rgba(245,245,245,0.3)",
        letterSpacing: "0.05em",
        pointerEvents: "none",
      }}
    >
      © {year}.{" "}
      <a
        href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "rgba(245,245,245,0.3)",
          pointerEvents: "all",
          textDecoration: "none",
        }}
      >
        Built with ❤️ using caffeine.ai
      </a>
    </footer>
  );
}
