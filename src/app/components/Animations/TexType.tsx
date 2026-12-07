"use client";

import {
  type ElementType,
  useEffect,
  useRef,
  useState,
  createElement,
  useMemo,
  useCallback,
} from "react";
import { gsap } from "gsap";

interface TextTypeProps {
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorCharacter?: string | React.ReactNode;
  cursorBlinkDuration?: number;
  cursorClassName?: string;
  text: string | string[];
  highlightClassName?: string;
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  textColors?: string[];
  variableSpeed?: { min: number; max: number };
  onSentenceComplete?: (sentence: string, index: number) => void;
  startOnVisible?: boolean;
  reverseMode?: boolean;
}

interface HighlightRange {
  start: number;
  end: number;
}

function extractPlainAndHighlights(raw: string): {
  plainText: string;
  ranges: HighlightRange[];
} {
  let plainText = "";
  const ranges: HighlightRange[] = [];
  const regex = /\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    plainText += raw.slice(lastIndex, match.index);
    const start = plainText.length;
    const inner = match[1];
    plainText += inner;
    ranges.push({ start, end: plainText.length });
    lastIndex = regex.lastIndex;
  }

  plainText += raw.slice(lastIndex);
  return { plainText, ranges };
}

const TextType = ({
  text,
  as: Component = "div",
  typingSpeed = 60,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = false,
  className = "",
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = "|",
  cursorClassName = "",
  cursorBlinkDuration = 0.5,
  textColors = [],
  highlightClassName = "",
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  ...props
}: TextTypeProps & React.HTMLAttributes<HTMLElement>) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  const textArray = useMemo(
    () => (Array.isArray(text) ? text : [text]),
    [text],
  );

  const parsedPhrases = useMemo(
    () => textArray.map((item) => extractPlainAndHighlights(item)),
    [textArray],
  );

  const getDisplayRanges = useCallback(
    (ranges: HighlightRange[], totalLength: number): HighlightRange[] => {
      if (!reverseMode) return ranges;
      return [...ranges]
        .map((range) => ({
          start: totalLength - range.end,
          end: totalLength - range.start,
        }))
        .sort((a, b) => a.start - b.start);
    },
    [reverseMode],
  );

  const renderHighlightedSlice = useCallback(
    (shown: string, ranges: HighlightRange[], baseClassName: string) => {
      const shownLen = shown.length;
      if (shownLen === 0 || ranges.length === 0) {
        return <span className={baseClassName}>{shown}</span>;
      }

      const nodes: React.ReactNode[] = [];
      let cursor = 0;

      for (const range of ranges) {
        if (range.start >= shownLen) break;
        if (range.start > cursor) {
          nodes.push(
            <span key={`n-${cursor}`} className={baseClassName}>
              {shown.slice(cursor, range.start)}
            </span>,
          );
        }
        const end = Math.min(range.end, shownLen);
        if (end > range.start) {
          nodes.push(
            <span
              key={`h-${range.start}`}
              className={`${baseClassName} ${highlightClassName}`.trim()}
            >
              {shown.slice(range.start, end)}
            </span>,
          );
        }
        cursor = Math.max(cursor, end);
      }

      if (cursor < shownLen) {
        nodes.push(
          <span key={`t-${cursor}`} className={baseClassName}>
            {shown.slice(cursor)}
          </span>,
        );
      }

      return <>{nodes}</>;
    },
    [highlightClassName],
  );

  const getRandomSpeed = useCallback(() => {
    if (!variableSpeed) return typingSpeed;
    const { min, max } = variableSpeed;
    return Math.random() * (max - min) + min;
  }, [variableSpeed, typingSpeed]);

  const getCurrentTextColor = () => {
    if (textColors.length === 0) return "inherit";
    return textColors[currentTextIndex % textColors.length];
  };

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (showCursor && cursorRef.current) {
      gsap.set(cursorRef.current, { opacity: 1 });
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: cursorBlinkDuration,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }
  }, [showCursor, cursorBlinkDuration]);

  useEffect(() => {
    if (!isVisible) return;

    let timeout: ReturnType<typeof setTimeout>;

    const currentPhrase = parsedPhrases[currentTextIndex];
    const currentText = currentPhrase?.plainText || "";
    const processedText = reverseMode
      ? currentText.split("").reverse().join("")
      : currentText;

    const executeTypingAnimation = () => {
      if (isDeleting) {
        if (displayedText === "") {
          setIsDeleting(false);
          if (currentTextIndex === textArray.length - 1 && !loop) {
            return;
          }

          if (onSentenceComplete) {
            onSentenceComplete(currentText, currentTextIndex);
          }

          setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
          setCurrentCharIndex(0);
          timeout = setTimeout(() => {}, pauseDuration);
        } else {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev.slice(0, -1));
          }, deletingSpeed);
        }
      } else {
        if (currentCharIndex < processedText.length) {
          timeout = setTimeout(
            () => {
              setDisplayedText(
                (prev) => prev + processedText[currentCharIndex],
              );
              setCurrentCharIndex((prev) => prev + 1);
            },
            variableSpeed ? getRandomSpeed() : typingSpeed,
          );
        } else if (textArray.length >= 1) {
          if (!loop && currentTextIndex === textArray.length - 1) return;
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
        }
      }
    };

    if (currentCharIndex === 0 && !isDeleting && displayedText === "") {
      timeout = setTimeout(executeTypingAnimation, initialDelay);
    } else {
      executeTypingAnimation();
    }

    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    displayedText,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    textArray,
    currentTextIndex,
    loop,
    initialDelay,
    isVisible,
    reverseMode,
    parsedPhrases,
    variableSpeed,
    onSentenceComplete,
  ]);

  const activeHighlightRanges = useMemo(() => {
    const phrase = parsedPhrases[currentTextIndex];
    if (!phrase) return [];
    return getDisplayRanges(phrase.ranges, phrase.plainText.length);
  }, [parsedPhrases, currentTextIndex, getDisplayRanges]);

  const activeTextLength = parsedPhrases[currentTextIndex]?.plainText.length || 0;

  const shouldHideCursor =
    hideCursorWhileTyping && (currentCharIndex < activeTextLength || isDeleting);

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `inline-block whitespace-pre-wrap tracking-tight ${className}`,
      ...props,
    },
    <span
      className="inline"
      style={{ color: getCurrentTextColor() || "inherit" }}
    >
      {renderHighlightedSlice(displayedText, activeHighlightRanges, "inline")}
    </span>,
    showCursor && (
      <span
        ref={cursorRef}
        className={`ml-1 inline-block opacity-100 ${shouldHideCursor ? "hidden" : ""} ${cursorClassName}`}
      >
        {cursorCharacter}
      </span>
    ),
  );
};

export default TextType;
