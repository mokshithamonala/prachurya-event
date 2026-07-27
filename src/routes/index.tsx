import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Shield, ShieldCheck, Lock, Terminal, Sparkles } from "lucide-react";
import { CyberBackground } from "@/components/prachurya/CyberBackground";
import { PrachuryaLogo } from "@/components/prachurya/PrachuryaLogo";
import { Typewriter } from "@/components/prachurya/Typewriter";
import { Confetti } from "@/components/prachurya/Confetti";

export const Route = createFileRoute("/")({
  component: PrachuryaPortal,
  head: () => ({
    meta: [
      { title: "PRACHURYA — Cyber Mission Access Portal" },
      {
        name: "description",
        content:
          "A classified cyber mission portal. Ignite. Inspire. — Team Prachurya",
      },
      { property: "og:title", content: "PRACHURYA — Cyber Mission Portal" },
      {
        property: "og:description",
        content: "Enter the classified Prachurya Cyber Mission Portal.",
      },
    ],
  }),
});

type Stage = "login" | "loading" | "team" | "welcome" | "congrats";

const CORRECT_PASSWORD = "CIYSPWTPLBSISTA";

const LOADING_LINES = [
  "> Decrypting Secure Database...",
  "> Authenticating Mission Agent...",
  "> Firewall Bypassed...",
  "> Access Level Verified...",
  "> Loading Prachurya Core...",
  "> Mission Completed...",
  "> Access Granted...",
];

const WELCOME_WORDS = [
  "Curiosity",
  "Is",
  "Your",
  "Strongest",
  "Password",
  "Welcome",
  "To",
  "Prachurya",
  "Let's",
  "Build",
  "Secure",
  "Innovative",
  "Solutions",
  "Together",
  "Always",
];

function PrachuryaPortal() {
  const [stage, setStage] = useState<Stage>("login");
  const [teamName, setTeamName] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      <CyberBackground />
      
      {/* Updated Amrita Logo using the new image URL */}
      <a
        href="https://www.amrita.edu/"
        target="_blank"
        rel="noreferrer"
        aria-label="Amrita Vishwa Vidyapeetham"
        className="fixed left-4 top-4 z-40 block rounded-lg bg-slate-950/40 p-2 backdrop-blur-sm ring-1 ring-cyan-400/20 transition-all duration-300 hover:ring-cyan-400/60 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] sm:left-6 sm:top-6"
      >
        <img
          src="https://www.easytourz.com/uploads/Businesslogo/1546835786.png"
          alt="Amrita Vishwa Vidyapeetham"
          className="h-10 w-auto sm:h-12 md:h-14"
          draggable={false}
        />
      </a>

      <AnimatePresence mode="wait">
        {stage === "login" && (
          <LoginStage key="login" onSuccess={() => setStage("loading")} />
        )}
        {stage === "loading" && (
          <LoadingStage key="loading" onDone={() => setStage("team")} />
        )}
        {stage === "team" && (
          <TeamStage
            key="team"
            onContinue={(name) => {
              setTeamName(name);
              setStage("welcome");
            }}
          />
        )}
        {stage === "welcome" && (
          <WelcomeStage
            key="welcome"
            team={teamName}
            onDone={() => setStage("congrats")}
          />
        )}
        {stage === "congrats" && <CongratsStage key="congrats" team={teamName} />}
      </AnimatePresence>
      <Footer />
    </div>
  );
}

/* ---------------- LOGIN ---------------- */

function LoginStage({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.trim().toUpperCase() === CORRECT_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1 }}
      >
        <PrachuryaLogo size={220} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="font-display neon-text mt-8 text-5xl font-black tracking-[0.3em] sm:text-6xl md:text-7xl"
      >
        PRACHURYA
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="cyan-text mt-3 font-display text-sm tracking-[0.5em] sm:text-base"
      >
        IGNITE • INSPIRE
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mt-2 font-mono text-xs uppercase tracking-[0.4em] text-emerald-300/70 sm:text-sm"
      >
        &lt; Cyber Mission Access Portal /&gt;
      </motion.p>

      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="glass mt-12 w-full max-w-md rounded-2xl p-8"
      >
        <div className="mb-6 flex items-center gap-2">
          <Lock className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/80">
            Secure Terminal
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300/70">
              online
            </span>
          </span>
        </div>

        <label className="font-display block text-sm uppercase tracking-[0.3em] text-cyan-300">
          Mission Password
        </label>

        <motion.div
          key={shakeKey}
          animate={error ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="mt-3"
        >
          <input
            ref={inputRef}
            type="password"
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
              setError(false);
            }}
            placeholder="Enter Mission Password..."
            className={`cyber-input w-full rounded-lg px-4 py-3 text-base ${
              error ? "!border-[--danger] !text-[--danger]" : ""
            }`}
            style={
              error
                ? { boxShadow: "0 0 0 3px rgba(255,51,85,.25), 0 0 24px rgba(255,51,85,.4)" }
                : undefined
            }
            autoFocus
          />
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glitch mt-3 font-mono text-sm text-[--danger]"
            >
              ⚠ ACCESS DENIED — Incorrect Mission Password
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          className="neon-btn mt-6 w-full rounded-lg px-6 py-3 text-sm"
        >
          ▸ ACCESS SYSTEM
        </button>

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300/50">
          authorised personnel only
        </p>
      </motion.form>
    </motion.section>
  );
}

/* ---------------- LOADING ---------------- */

function LoadingStage({ onDone }: { onDone: () => void }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  const advance = () => {
    setCompleted((c) => [...c, LOADING_LINES[lineIdx]]);
    if (lineIdx + 1 >= LOADING_LINES.length) {
      setTimeout(onDone, 900);
    } else {
      setTimeout(() => setLineIdx((i) => i + 1), 220);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen items-center justify-center px-6"
    >
      <div className="glass w-full max-w-2xl rounded-2xl p-8">
        <div className="mb-4 flex items-center gap-2 border-b border-cyan-400/20 pb-3">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300/80">
            prachurya://core/boot
          </span>
          <span className="ml-auto flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </span>
        </div>
        <div className="min-h-[280px] space-y-2 font-mono text-sm sm:text-base">
          {completed.map((l, i) => (
            <div key={i} className="text-emerald-400/90">
              {l} <span className="text-cyan-300">[ok]</span>
            </div>
          ))}
          {lineIdx < LOADING_LINES.length && (
            <div className="text-emerald-300">
              <Typewriter text={LOADING_LINES[lineIdx]} speed={30} onDone={advance} />
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

/* ---------------- TEAM ---------------- */

function TeamStage({ onContinue }: { onContinue: (n: string) => void }) {
  const [name, setName] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length > 0) onContinue(trimmed);
  };
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex min-h-screen items-center justify-center px-6"
    >
      <form onSubmit={submit} className="glass w-full max-w-xl rounded-2xl p-10 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-emerald-400" />
        <h2 className="font-display neon-text mt-4 text-2xl uppercase tracking-[0.25em] sm:text-3xl">
          Identify Your Squad
        </h2>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/70">
          Enter your team name to register with Mission Control
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Team Phoenix"
          className="cyber-input mt-8 w-full rounded-lg px-4 py-3 text-center text-lg"
          autoFocus
          maxLength={40}
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="neon-btn mt-6 w-full rounded-lg px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          ▸ CONTINUE MISSION
        </button>
      </form>
    </motion.section>
  );
}

/* ---------------- WELCOME ---------------- */

function WelcomeStage({ team, onDone }: { team: string; onDone: () => void }) {
  // three-line header then word-by-word reveal, then final merged quote
  const headerLines = ["Welcome", team, "To", "PRACHURYA"];
  const [headerIdx, setHeaderIdx] = useState(-1);
  const [wordIdx, setWordIdx] = useState(-1);
  const [merged, setMerged] = useState(false);

  // simple sweep-then-header timeline
  useEffect(() => {
    const t1 = setTimeout(() => setHeaderIdx(0), 1200);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (headerIdx < 0) return;
    if (headerIdx >= headerLines.length) {
      setTimeout(() => setWordIdx(0), 500);
      return;
    }
    const t = setTimeout(() => setHeaderIdx(headerIdx + 1), 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerIdx]);

  useEffect(() => {
    if (wordIdx < 0) return;
    if (wordIdx >= WELCOME_WORDS.length) {
      setTimeout(() => setMerged(true), 400);
      setTimeout(onDone, 4200);
      return;
    }
    const t = setTimeout(() => setWordIdx(wordIdx + 1), 380);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordIdx]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* dark sweep */}
      <motion.div
        initial={{ x: "-120%" }}
        animate={{ x: "120%" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 w-1/3"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(77,255,136,0.45), rgba(56,189,248,0.45), transparent)",
          filter: "blur(30px)",
        }}
      />

      {/* header lines */}
      <div className="flex flex-col items-center gap-2 sm:gap-4">
        {headerLines.map((line, i) => (
          <AnimatePresence key={i}>
            {headerIdx > i && (
              <motion.div
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.6 }}
                className={
                  i === headerLines.length - 1
                    ? "font-display neon-text text-4xl font-black tracking-[0.25em] sm:text-6xl"
                    : i === 1
                      ? "font-display cyan-text text-2xl uppercase tracking-[0.3em] sm:text-4xl"
                      : "font-mono text-sm uppercase tracking-[0.5em] text-emerald-300/80 sm:text-base"
                }
              >
                {line}
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      {/* words */}
      {!merged && wordIdx >= 0 && (
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {WELCOME_WORDS.slice(0, wordIdx + 1).map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45 }}
              className="font-display text-xl uppercase tracking-[0.2em] text-emerald-300 sm:text-2xl"
              style={{ textShadow: "0 0 10px rgba(77,255,136,0.6)" }}
            >
              {w}
            </motion.span>
          ))}
        </div>
      )}

      {merged && (
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="glass mt-14 max-w-3xl rounded-2xl p-8 font-display text-xl leading-relaxed tracking-wide text-emerald-100 sm:text-2xl"
        >
          <span className="cyan-text">"Curiosity is your strongest password.</span>
          <br />
          <span className="neon-text">Welcome to Prachurya.</span>
          <br />
          Let's build secure innovative solutions together — always."
        </motion.blockquote>
      )}
    </motion.section>
  );
}

/* ---------------- CONGRATS ---------------- */

function CongratsStage({ team }: { team: string }) {
  const shieldPulse = useMemo(
    () => Array.from({ length: 3 }, (_, i) => i * 0.6),
    [],
  );
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16"
    >
      <Confetti />
      <div className="glass relative w-full max-w-3xl rounded-3xl p-10 text-center sm:p-14">
        {/* pulsing rings around shield */}
        <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
          {shieldPulse.map((d, i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-emerald-400/60 animate-pulse-ring"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
          <div
            className="relative flex h-24 w-24 items-center justify-center rounded-full"
            style={{
              background: "linear-gradient(135deg,#38bdf8,#4dff88)",
              boxShadow: "0 0 40px rgba(77,255,136,0.7)",
            }}
          >
            <ShieldCheck className="h-12 w-12 text-slate-950" strokeWidth={2.5} />
          </div>
        </div>

        <h2 className="font-display neon-text mt-8 text-3xl font-black uppercase tracking-[0.15em] sm:text-4xl">
          🎉 Congratulations {team}!
        </h2>

        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-left font-sans text-sm leading-relaxed text-cyan-100/90 sm:text-base">
          <p>
            You successfully defended <span className="cyan-text">Prachurya</span>{" "}
            from the cyber attack. Welcome to our amazing tech community.
          </p>
          <p>
            Today's challenge was only the beginning of your cybersecurity journey
            with Prachurya. Your curiosity, dedication, teamwork, and analytical
            thinking have unlocked the next level.
          </p>
          <p>
            We believe you have the potential to become future cybersecurity
            innovators.
          </p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-center text-base font-medium leading-relaxed text-emerald-50/95 sm:text-lg"
          >
            Stay tuned for more exciting challenges 💻, events 🎯, and
            innovations 💡 from Prachurya.
          </motion.p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {["Keep Learning.", "Keep Building.", "Keep Securing."].map((t) => (
            <span
              key={t}
              className="glass font-display rounded-full px-4 py-2 text-xs uppercase tracking-[0.25em] text-emerald-300"
            >
              {t}
            </span>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.4em] text-cyan-300/80">
          <Shield className="h-4 w-4" /> Good Luck, Agents.
        </p>
      </div>
    </motion.section>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="relative z-10 border-t border-cyan-400/10 py-6 text-center">
      <div className="font-display neon-text text-sm tracking-[0.4em]">PRACHURYA</div>
      <div className="font-mono mt-1 text-[10px] uppercase tracking-[0.4em] text-cyan-300/70">
        Ignite • Inspire
      </div>
      <div className="mt-2 text-xs text-emerald-200/60">
        Made with <span className="text-rose-400">❤</span> by Team Prachurya
      </div>
    </footer>
  );
}