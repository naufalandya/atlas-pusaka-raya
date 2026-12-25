import React, { useMemo } from 'react';
import { getQrCode } from '../lib/qr';

interface QrSymbolProps {
  value: string;
  /** Rendered pixel size (square). */
  size?: number;
  /** Paint the three finder eyes in heritage amber. */
  branded?: boolean;
  className?: string;
}

/**
 * A real, scannable QR symbol drawn as a single SVG path.
 * Generation is cached in `lib/qr`, so re-opening a modal costs nothing.
 */
export const QrSymbol: React.FC<QrSymbolProps> = ({
  value,
  size = 176,
  branded = true,
  className = ''
}) => {
  const qr = useMemo(() => getQrCode(value, { ecc: 'M', margin: 2 }), [value]);
  const { margin, moduleCount, viewBoxSize, path } = qr;

  // Finder patterns: top-left, top-right, bottom-left (7x7 modules each)
  const eyes = branded
    ? [
        { x: margin, y: margin },
        { x: margin + moduleCount - 7, y: margin },
        { x: margin, y: margin + moduleCount - 7 }
      ]
    : [];

  return (
    <svg
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      width={size}
      height={size}
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Kode QR menuju ${value}`}
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
      <path d={path} fill="#1C1917" />
      {eyes.map((eye) => (
        <rect
          key={`${eye.x}-${eye.y}`}
          x={eye.x + 2}
          y={eye.y + 2}
          width={3}
          height={3}
          fill="#B45309"
        />
      ))}
    </svg>
  );
};

export default QrSymbol;
