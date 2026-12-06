import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lock, Unlock } from 'lucide-react';
import type { WaveDescriptorNode } from '../../types/portfolio';

interface WavyUnlockSliderProps {
  descriptors: WaveDescriptorNode[];
  onUnlock: () => void;
}

const SVG_WIDTH = 1000;
const SVG_HEIGHT = 176;
const WAVE_PATH_D =
  'M 40 94 C 86 38, 178 38, 224 94 S 362 150, 408 94 S 546 38, 592 94 S 730 150, 776 94 S 914 38, 960 94';
const TEXT_GUIDE_PATH_D =
  'M 40 62 C 86 6, 178 6, 224 62 S 362 118, 408 62 S 546 6, 592 62 S 730 118, 776 62 S 914 6, 960 62';

interface Point2D {
  x: number;
  y: number;
}

const FourPointStarIcon: React.FC<{ className?: string }> = ({
  className = 'h-5 w-5',
}) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
    <path
      d="M16 2 C17.2 10.4, 21.6 14.8, 30 16 C21.6 17.2, 17.2 21.6, 16 30 C14.8 21.6, 10.4 17.2, 2 16 C10.4 14.8, 14.8 10.4, 16 2 Z"
      fill="currentColor"
    />
  </svg>
);

export const WavyUnlockSlider: React.FC<WavyUnlockSliderProps> = ({
  descriptors,
  onUnlock,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const springFrameRef = useRef<number | null>(null);
  const unlockTriggeredRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pathLength, setPathLength] = useState(1060);
  const [handlePoint, setHandlePoint] = useState<Point2D>({ x: 40, y: 94 });
  const [nodePoints, setNodePoints] = useState<Array<WaveDescriptorNode & Point2D>>([]);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const totalLen = pathEl.getTotalLength();
    setPathLength(totalLen);

    const startPt = pathEl.getPointAtLength(0);
    setHandlePoint({ x: startPt.x, y: startPt.y });

    const computedNodes = descriptors.map((node) => {
      const pt = pathEl.getPointAtLength(node.progressThreshold * totalLen);
      return {
        ...node,
        x: pt.x,
        y: pt.y,
      };
    });
    setNodePoints(computedNodes);
  }, [descriptors]);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const pt = pathEl.getPointAtLength(clamped * pathLength);
    setHandlePoint({ x: pt.x, y: pt.y });
  }, [progress, pathLength]);

  const triggerUnlock = useCallback(() => {
    if (unlockTriggeredRef.current) return;
    unlockTriggeredRef.current = true;
    setProgress(1);
    setIsUnlocked(true);
    setIsDragging(false);

    window.setTimeout(() => {
      onUnlock();
    }, 340);
  }, [onUnlock]);

  const springBackToStart = useCallback((fromProgress: number) => {
    if (springFrameRef.current) {
      cancelAnimationFrame(springFrameRef.current);
    }

    const startTime = performance.now();
    const duration = 360;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = fromProgress * (1 - eased);
      setProgress(nextVal);
      if (t < 1) {
        springFrameRef.current = requestAnimationFrame(animate);
      } else {
        setProgress(0);
        springFrameRef.current = null;
      }
    };

    springFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    return () => {
      if (springFrameRef.current) {
        cancelAnimationFrame(springFrameRef.current);
      }
    };
  }, []);

  const updateProgressFromClientX = useCallback(
    (clientX: number) => {
      const container = containerRef.current;
      if (!container || unlockTriggeredRef.current) return;

      const rect = container.getBoundingClientRect();
      const startPixel = rect.left + (40 / SVG_WIDTH) * rect.width;
      const endPixel = rect.left + (960 / SVG_WIDTH) * rect.width;
      const span = Math.max(1, endPixel - startPixel);
      const raw = (clientX - startPixel) / span;
      const clamped = Math.max(0, Math.min(1, raw));

      setProgress(clamped);

      if (clamped >= 0.965) {
        triggerUnlock();
      }
    },
    [triggerUnlock]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (event: PointerEvent) => {
      updateProgressFromClientX(event.clientX);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      if (!unlockTriggeredRef.current) {
        setProgress((current) => {
          if (current >= 0.965) {
            triggerUnlock();
            return 1;
          }
          springBackToStart(current);
          return current;
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, springBackToStart, triggerUnlock, updateProgressFromClientX]);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (isUnlocked) return;
    if (springFrameRef.current) {
      cancelAnimationFrame(springFrameRef.current);
      springFrameRef.current = null;
    }
    event.preventDefault();
    setIsDragging(true);
    updateProgressFromClientX(event.clientX);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isUnlocked) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(1, progress + 0.14);
      setProgress(next);
      if (next >= 0.965) triggerUnlock();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setProgress((prev) => Math.max(0, prev - 0.14));
    } else if (event.key === 'End' || event.key === 'Enter') {
      event.preventDefault();
      triggerUnlock();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setProgress(0);
    }
  };

  const progressPercent = Math.round(progress * 100);
  const strokeDashoffset = useMemo(
    () => Math.max(0, pathLength * (1 - progress)),
    [pathLength, progress]
  );

  const handleLeftPercent = (handlePoint.x / SVG_WIDTH) * 100;
  const handleTopPercent = (handlePoint.y / SVG_HEIGHT) * 100;

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--wh-dark-80)]">
          {isUnlocked ? (
            <Unlock className="h-4 w-4 text-[var(--wh-accent)]" aria-hidden="true" />
          ) : (
            <Lock className="h-4 w-4 text-[var(--wh-dark-50)]" aria-hidden="true" />
          )}
          <span>
            {isUnlocked
              ? 'Portfolio unlocked — entering'
              : 'Drag the star along the wave to the endpoint to unlock portfolio'}
          </span>
        </div>
        <div className="font-mono-tabular text-xs font-semibold tracking-wider text-[var(--wh-dark-50)]">
          {progressPercent}%
        </div>
      </div>

      <div
        ref={containerRef}
        className="wavy-slider-shell rounded-2xl px-3 py-4 sm:px-6 sm:py-5"
      >
        <div className="relative w-full">
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="block h-36 w-full overflow-visible sm:h-44"
            role="presentation"
          >
            <defs>
              <linearGradient id="wh-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#111111" stopOpacity="0.92" />
                <stop offset="65%" stopColor="#111111" stopOpacity="1" />
                <stop offset="100%" stopColor="#eb4d6d" stopOpacity="1" />
              </linearGradient>
              <path id="wh-wave-text-guide" d={TEXT_GUIDE_PATH_D} fill="none" />
            </defs>

            <text
              fill="rgba(17, 17, 17, 0.45)"
              fontSize="13"
              fontWeight="600"
              letterSpacing="0.08em"
              className="font-mono-tabular uppercase"
            >
              <textPath href="#wh-wave-text-guide" startOffset="4%">
                AI Engineer · Competitive Programmer · Python & ML · Data Analysis · Technical Leader
              </textPath>
            </text>

            <path
              ref={pathRef}
              d={WAVE_PATH_D}
              fill="none"
              stroke="rgba(17, 17, 17, 0.16)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d={WAVE_PATH_D}
              fill="none"
              stroke="url(#wh-wave-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={strokeDashoffset}
            />

            {nodePoints.map((node) => {
              const reached = progress >= node.progressThreshold - 0.02;
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={reached ? 6.5 : 4.5}
                    fill={reached ? '#eb4d6d' : '#faf7f3'}
                    stroke={reached ? '#111111' : 'rgba(17, 17, 17, 0.35)'}
                    strokeWidth="2"
                  />
                  <text
                    x={node.x}
                    y={node.y + 27}
                    textAnchor="middle"
                    fill={reached ? '#111111' : 'rgba(17, 17, 17, 0.5)'}
                    fontSize="11.5"
                    fontWeight={reached ? '700' : '500'}
                    className="font-body hidden sm:block"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            <g transform="translate(960, 94)">
              <circle
                r="16"
                fill={isUnlocked ? 'rgba(235, 77, 109, 0.18)' : 'rgba(17, 17, 17, 0.04)'}
                stroke={isUnlocked ? '#eb4d6d' : 'rgba(17, 17, 17, 0.35)'}
                strokeWidth="1.5"
                strokeDasharray={isUnlocked ? 'none' : '3 3'}
              />
              <circle
                r="5"
                fill={isUnlocked ? '#eb4d6d' : 'rgba(17, 17, 17, 0.48)'}
              />
            </g>
          </svg>

          {/* Draggable 4-Point Star Handle */}
          <button
            type="button"
            role="slider"
            aria-label="Drag the star along the wavy line to unlock Joseph Botros portfolio"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            onPointerDown={handlePointerDown}
            onKeyDown={handleKeyDown}
            style={{
              left: `${handleLeftPercent}%`,
              top: `${handleTopPercent}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className={`wavy-handle-btn absolute z-10 flex h-12 w-12 items-center justify-center rounded-full border shadow-lg sm:h-13 sm:w-13 ${
              isUnlocked
                ? 'border-[#faf7f3] bg-[#eb4d6d] text-[#faf7f3]'
                : isDragging
                ? 'is-dragging border-[#eb4d6d] bg-[#111111] text-[#faf7f3]'
                : 'border-[var(--wh-dark)] bg-[#111111] text-[#faf7f3] hover:border-[#eb4d6d] hover:text-[#eb4d6d]'
            }`}
          >
            {isUnlocked ? (
              <Check className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FourPointStarIcon className="h-6 w-6" />
            )}
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[var(--wh-dark-50)] sm:hidden">
          {descriptors.map((node, index) => {
            const reached = progress >= node.progressThreshold - 0.02;
            return (
              <React.Fragment key={node.id}>
                <span className={reached ? 'font-semibold text-[#111111]' : ''}>
                  {node.label}
                </span>
                {index < descriptors.length - 1 && <span aria-hidden="true">·</span>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
