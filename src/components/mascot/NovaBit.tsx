import { useState, useEffect, useCallback } from 'react';
import type { Emotion } from '../../engine/types';
import { skinById } from './skins';

export interface NovaBitProps {
  emotion: Emotion;
  skinId?: string;
  size?: 'sm' | 'md' | 'lg';
  onTap?: () => void;
  className?: string;
}

const DIM: Record<'sm' | 'md' | 'lg', number> = { sm: 110, md: 170, lg: 250 };
const CONFETTI_COLORS = ['#D97757', '#F5F4EF', '#9C9A92', '#E89070'];

export function NovaBit({ emotion, skinId, size = 'md', onTap, className }: NovaBitProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; color: string; rot: number }>>([]);
  const skin = skinById(skinId ?? 'classic');
  const dim = DIM[size];

  useEffect(() => {
    setPos({
      x: Math.max(8, window.innerWidth - dim - 18),
      y: Math.max(8, window.innerHeight - dim - 70),
    });
  }, [dim]);

  useEffect(() => {
    if (emotion === 'success') {
      const pieces = Array.from({ length: 14 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 70,
        y: (Math.random() - 0.5) * 70,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rot: Math.random() * 360,
      }));
      setConfetti(pieces);
      const t = setTimeout(() => setConfetti([]), 900);
      return () => clearTimeout(t);
    }
    setConfetti([]);
  }, [emotion]);

  const startDrag = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      setDragging(true);
    },
    []
  );

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => {
      setPos({ x: e.clientX - dim / 2, y: e.clientY - dim / 2 });
    };
    const stop = () => setDragging(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, [dragging, dim]);

  useEffect(() => {
    const clampedX = Math.min(Math.max(pos.x, 8), window.innerWidth - dim - 8);
    const clampedY = Math.min(Math.max(pos.y, 8), window.innerHeight - dim - 8);
    if (clampedX !== pos.x || clampedY !== pos.y) setPos({ x: clampedX, y: clampedY });
  }, [pos.x, pos.y, dim]);

  const face = FACE_BY_EMOTION[emotion];
  const accessory = ACCESSORY_BY_TYPE[skin.accessory];

  return (
    <div
      className={className}
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: 60,
        width: dim,
        height: dim,
        touchAction: 'none',
        userSelect: 'none',
      }}
      onPointerDown={startDrag}
      onClick={onTap}
      title="Nova-Bit — arrástralo y tócalo para cambiar emoción"
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ display: 'block' }}>
        {confetti.map((c) => (
          <rect
            key={c.id}
            x={100 + c.x - 4}
            y={20 + c.y - 4}
            width="8"
            height="8"
            fill={c.color}
            transform={`rotate(${c.rot} ${100 + c.x} ${20 + c.y})`}
            style={{ animation: `fall ${0.4 + (c.id % 5) * 0.06}s ${c.id * 0.04}s ease-out forwards` }}
          />
        ))}
        {/* Cuerpo */}
        <rect x="58" y="114" width="84" height="64" rx="16" fill={skin.colors.body} stroke="#262624" strokeWidth="3" />
        {/* Cabeza */}
        <circle cx="100" cy="92" r="44" fill={skin.colors.body} stroke="#262624" strokeWidth="3" />
        {/* Cara (pantalla) */}
        <rect x="66" y="64" width="68" height="52" rx="10" fill="#0A0A08" />
        {face}
        {/* Antena */}
        <line x1="100" y1="50" x2="100" y2="36" stroke="#262624" strokeWidth="4" />
        <circle cx="100" cy="32" r="5.5" fill={skin.colors.accent} />
        {accessory}
      </svg>
      <span
        className="nova-mono text-[10px] text-editorial-secondary uppercase tracking-widest block text-center mt-1"
      >
        Nova-Bit
      </span>
    </div>
  );
}

const FACE_BY_EMOTION: Record<Emotion, React.ReactNode> = {
  idle: (
    <>
      {/* Zzz */}
      <text x="42" y="50" fontFamily="monospace" fontSize="14" fill="#9C9A92" textAnchor="middle">z</text>
      <text x="52" y="46" fontFamily="monospace" fontSize="12" fill="#9C9A92" textAnchor="middle">z</text>
      <text x="60" y="44" fontFamily="monospace" fontSize="10" fill="#9C9A92" textAnchor="middle">z</text>
      <circle cx="86" cy="84" r="4" fill="#262624" />
      <circle cx="114" cy="84" r="4" fill="#262624" />
      <path d="M 86 100 Q 100 106 114 100" fill="none" stroke="#262624" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  thinking: (
    <>
      <circle cx="84" cy="84" r="5" fill="#D97757" />
      <circle cx="116" cy="84" r="5" fill="#D97757" />
      <path d="M 84 102 Q 100 108 116 102" fill="none" stroke="#D97757" strokeWidth="3" strokeLinecap="round" />
      {/* Lupa */}
      <circle cx="142" cy="62" r="11" fill="none" stroke="#9C9A92" strokeWidth="4" />
      <line x1="151" y1="71" x2="164" y2="84" stroke="#9C9A92" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  coding: (
    <>
      <rect x="80" y="80" width="4" height="14" rx="2" fill="#D97757" />
      <rect x="88" y="80" width="4" height="10" rx="2" fill="#9C9A92" opacity={0.5} />
      <circle cx="86" cy="84" r="4" fill="#D97757" />
      <circle cx="114" cy="84" r="4" fill="#D97757" />
      <path d="M 86 102 Q 100 106 114 102" fill="none" stroke="#D97757" strokeWidth="3" strokeLinecap="round" />
      <line x1="62" y1="126" x2="86" y2="134" stroke="#262624" strokeWidth="5" strokeLinecap="round" />
      <line x1="114" y1="134" x2="138" y2="126" stroke="#262624" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  rotating: (
    <>
      <circle cx="76" cy="76" r="6" fill="#D97757" />
      <circle cx="100" cy="70" r="6" fill="#9C9A92" />
      <circle cx="124" cy="76" r="6" fill="#E89070" />
      <circle cx="86" cy="86" r="4" fill="#262624" />
      <circle cx="114" cy="86" r="4" fill="#262624" />
      <path d="M 86 102 Q 100 106 114 102" fill="none" stroke="#9C9A92" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  success: (
    <>
      <polygon points="86,78 90,86 98,82 88,90 94,98 86,92 78,98 84,90 74,82 82,86" fill="#E8B970" />
      <polygon points="114,78 110,86 102,82 112,90 106,98 114,92 122,98 116,90 126,82 118,86" fill="#E8B970" />
      <path d="M 84 102 Q 100 100 116 102" fill="none" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  error: (
    <>
      <line x1="80" y1="78" x2="92" y2="90" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
      <line x1="92" y1="78" x2="80" y2="90" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
      <line x1="108" y1="78" x2="120" y2="90" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
      <line x1="120" y1="78" x2="108" y2="90" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
      <path d="M 86 106 Q 100 100 114 106" fill="none" stroke="#D97757" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

const ACCESSORY_BY_TYPE: Record<string, React.ReactNode> = {
  none: <> </>,
  glasses: (
    <g stroke="#262624" strokeWidth="5" strokeLinecap="round">
      <rect x="72" y="78" width="20" height="10" rx="2" />
      <rect x="108" y="78" width="20" height="10" rx="2" />
      <line x1="92" y1="83" x2="98" y2="83" />
    </g>
  ),
  cap: (
    <path d="M 56 64 Q 100 40 144 64 L 144 72 L 56 72 Z" fill="#262624" />
  ),
  headphones: (
    <g stroke="#262624" strokeWidth="6" strokeLinecap="round">
      <path d="M 44 92 Q 44 70 100 70 Q 156 70 156 92" />
      <circle cx="44" cy="92" r="8" fill="none" />
      <circle cx="156" cy="92" r="8" fill="none" />
    </g>
  ),
  crown: (
    <path d="M 60 66 L 76 50 L 84 66 L 100 48 L 116 66 L 124 50 L 140 66" fill="none" stroke="#E8B970" strokeWidth="5" strokeLinejoin="round" />
  ),
};
