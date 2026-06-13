/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface SparklineProps {
  type: 'none' | 'up' | 'down' | 'wave' | 'peak';
  color?: string;
  height?: number;
}

export function Sparkline({ type, color = '#3b82f6', height = 44 }: SparklineProps) {
  if (type === 'none') return null;

  // Render svg path based on sparkline type
  let points: string = '';
  let fillPath: string = '';

  const w = 180;
  const h = height;

  switch (type) {
    case 'up':
      // Soaring graph: starts low (0, h-8), peaks high (w, 6)
      points = `M 0,${h - 8} Q ${w * 0.25},${h - 10} ${w * 0.5},${h * 0.55} T ${w},6`;
      fillPath = `${points} L ${w},${h} L 0,${h} Z`;
      break;
    case 'down':
      // Downwards: starts high (0, 6) ends low (w, h-6)
      points = `M 0,6 Q ${w * 0.25},${h * 0.2} ${w * 0.5},${h * 0.45} T ${w},${h - 6}`;
      fillPath = `${points} L ${w},${h} L 0,${h} Z`;
      break;
    case 'wave':
      // Wave oscilation: up - down - up
      points = `M 0,${h * 0.6} C ${w * 0.25},${h * 0.1} ${w * 0.5},${h * 0.9} ${w * 0.75},${h * 0.2} ${w},${h * 0.5}`;
      fillPath = `${points} L ${w},${h} L 0,${h} Z`;
      break;
    case 'peak':
      // Mid peak / breakout: steady -> spike -> settle
      points = `M 0,${h - 10} L ${w * 0.4},${h - 10} L ${w * 0.52},6 L ${w * 0.64},${h - 12} L ${w},${h - 10}`;
      fillPath = `${points} L ${w},${h} L 0,${h} Z`;
      break;
    default:
      return null;
  }

  return (
    <div className="w-full mt-2 h-[44px] relative" style={{ height: `${height}px` }}>
      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id={`sparkline-grad-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.00" />
          </linearGradient>
        </defs>
        {/* Shaded Area Under Curve */}
        <path d={fillPath} fill={`url(#sparkline-grad-${type})`} />
        {/* Main Line */}
        <path
          d={points}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          // Adding a clean glow effect path in SVG
          style={{
            filter: `drop-shadow(0px 1px 3px ${color}44)`
          }}
        />
      </svg>
    </div>
  );
}
