"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/hooks";

interface CounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export default function Counter({ end, prefix = "", suffix = "", duration = 1800 }: CounterProps) {
  const [ref, visible] = useInView(0.3);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setVal(end);
        clearInterval(timer);
      } else {
        setVal(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [visible, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}
