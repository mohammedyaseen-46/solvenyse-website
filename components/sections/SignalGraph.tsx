/**
 * Signature visual motif: a node-and-connection network, styled like a
 * signal/circuit diagram. Used full-bleed behind the hero. Purely
 * decorative (aria-hidden) — nodes pulse via a CSS animation that's
 * disabled globally under prefers-reduced-motion (see app/globals.css).
 */
export default function SignalGraph({ className = "" }: { className?: string }) {
  const nodes = [
    { x: 120, y: 90 }, { x: 340, y: 60 }, { x: 560, y: 130 },
    { x: 760, y: 70 }, { x: 940, y: 150 }, { x: 200, y: 260 },
    { x: 460, y: 300 }, { x: 680, y: 260 }, { x: 880, y: 320 },
    { x: 100, y: 400 }, { x: 380, y: 430 }, { x: 620, y: 400 },
    { x: 850, y: 440 }, { x: 1000, y: 380 },
  ];

  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7], [7, 8],
    [2, 6], [3, 7], [5, 9], [6, 10], [7, 11], [8, 12], [10, 11],
    [11, 12], [12, 13], [4, 8], [9, 10],
  ];

  return (
    <svg
      viewBox="0 0 1080 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="signal-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="signal-node" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#7C3CDE" />
        </radialGradient>
      </defs>

      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#signal-line)"
          strokeWidth="1"
        />
      ))}

      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i % 3 === 0 ? 3.5 : 2.5}
          fill="url(#signal-node)"
          className="animate-pulse-node"
          style={{ animationDelay: `${(i % 6) * 0.45}s` }}
        />
      ))}
    </svg>
  );
}
