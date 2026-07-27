import { useEffect, useState } from "react";

export function Typewriter({
  text,
  speed = 35,
  onDone,
  className = "",
}: {
  text: string;
  speed?: number;
  onDone?: () => void;
  className?: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
  }, [text]);
  useEffect(() => {
    if (i >= text.length) {
      onDone?.();
      return;
    }
    const t = setTimeout(() => setI(i + 1), speed);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, text]);
  return (
    <span className={`font-mono ${className} ${i < text.length ? "caret" : ""}`}>
      {text.slice(0, i)}
    </span>
  );
}
