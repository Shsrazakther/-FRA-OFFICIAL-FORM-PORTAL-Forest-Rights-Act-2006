import React, { useState, useEffect } from 'react';

interface PrecisionGridHelperProps {
  showGrid?: boolean;
  showBaselines?: boolean;
  showMargins?: boolean;
  showFieldBoxes?: boolean;
  gridSpacing?: '1mm' | '5mm' | '10mm' | '8px' | '12px' | '16px';
  baselineOffset?: number; // micro offset in px
  onBaselineOffsetChange?: (offset: number) => void;
  interactiveInspector?: boolean;
  activeForm?: string;
}

/**
 * High-Precision Grid Helper & Baseline Alignment Overlay
 * Provides millimeter/pixel sub-grid coordinates, statutory margin bounds,
 * and laser baseline guides to ensure text baseline alignment matches official government form spacing.
 */
export const PrecisionGridHelper: React.FC<PrecisionGridHelperProps> = ({
  showGrid = true,
  showBaselines = true,
  showMargins = true,
  showFieldBoxes = false,
  gridSpacing = '5mm',
  baselineOffset = 0,
  onBaselineOffsetChange,
  interactiveInspector = true,
  activeForm = 'Form A'
}) => {
  const [mousePos, setMousePos] = useState<{ x: number; y: number; mmX: number; mmY: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // A4 Standard Dimensions at 96 DPI: 794px width x 1123px height
  // 1mm = 3.7795275591px
  const PX_PER_MM = 3.7795275591;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(794, Math.round(e.clientX - rect.left)));
    const y = Math.max(0, Math.min(1123, Math.round(e.clientY - rect.top)));
    const mmX = Number((x / PX_PER_MM).toFixed(1));
    const mmY = Number((y / PX_PER_MM).toFixed(1));
    setMousePos({ x, y, mmX, mmY });
  };

  const getGridPatternSize = () => {
    switch (gridSpacing) {
      case '1mm':
        return PX_PER_MM;
      case '5mm':
        return PX_PER_MM * 5; // ~18.9px
      case '10mm':
        return PX_PER_MM * 10; // ~37.8px
      case '8px':
        return 8;
      case '12px':
        return 12;
      case '16px':
        return 16;
      default:
        return PX_PER_MM * 5;
    }
  };

  const patternSize = getGridPatternSize();

  return (
    <div
      id="fra-precision-grid-overlay"
      className="absolute inset-0 pointer-events-auto z-40 select-none overflow-hidden"
      style={{ width: '794px', height: '1123px', margin: '0 auto' }}
      onMouseMove={interactiveInspector ? handleMouseMove : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos(null);
      }}
    >
      {/* SVG Precision Grid Layer */}
      {showGrid && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          width="794"
          height="1123"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Fine Sub-grid (1mm / 5mm) */}
            <pattern
              id="precision-subgrid-pattern"
              width={patternSize}
              height={patternSize}
              patternUnits="userSpaceOnUse"
            >
              <rect width={patternSize} height={patternSize} fill="none" />
              <path
                d={`M ${patternSize} 0 L 0 0 0 ${patternSize}`}
                fill="none"
                stroke="rgba(6, 182, 212, 0.18)"
                strokeWidth="0.5"
              />
            </pattern>

            {/* Major Grid (10mm = ~37.8px) */}
            <pattern
              id="precision-majorgrid-pattern"
              width={PX_PER_MM * 10}
              height={PX_PER_MM * 10}
              patternUnits="userSpaceOnUse"
            >
              <rect width={PX_PER_MM * 10} height={PX_PER_MM * 10} fill="url(#precision-subgrid-pattern)" />
              <path
                d={`M ${PX_PER_MM * 10} 0 L 0 0 0 ${PX_PER_MM * 10}`}
                fill="none"
                stroke="rgba(6, 182, 212, 0.45)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="794" height="1123" fill="url(#precision-majorgrid-pattern)" />
        </svg>
      )}

      {/* Statutory Margin Bounds (Left: 42px/45px, Top: 30px/38px, Right: 752px, Bottom: 1099px) */}
      {showMargins && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Statutory Content Zone Border */}
          <div
            className="absolute border border-dashed border-emerald-500/70"
            style={{
              top: '30px',
              left: '42px',
              right: '42px',
              bottom: '24px'
            }}
          >
            <span className="absolute -top-3.5 left-2 bg-emerald-950/90 text-emerald-300 font-mono text-[9px] px-1.5 py-0.2 rounded border border-emerald-500/50">
              Statutory Margin Boundary (Left/Right: 42px ~11mm | Top: 30px ~8mm)
            </span>
          </div>
        </div>
      )}

      {/* Baseline Laser Alignment Guides for Form A Fields */}
      {showBaselines && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Form Title Baseline */}
          <div
            className="absolute left-[42px] right-[42px] border-b border-rose-500/60"
            style={{ top: `${92 + baselineOffset}px` }}
          >
            <span className="absolute right-0 -top-3 font-mono text-[8px] text-rose-500 bg-white/90 px-1">
              Title Baseline (Y: 92px)
            </span>
          </div>

          {/* Particulars Section Baselines */}
          {[
            { label: 'Item 1. Claimant Name', y: 153 },
            { label: 'Item 2. Spouse Name', y: 177 },
            { label: 'Item 3. Father/Mother', y: 201 },
            { label: 'Item 4. Address', y: 225 },
            { label: 'Item 5. Village', y: 249 },
            { label: 'Item 6. Gram Panchayat', y: 273 },
            { label: 'Item 7. Tehsil', y: 297 },
            { label: 'Item 8. District', y: 321 },
            { label: 'Item 9(a). ST Status', y: 349 },
            { label: 'Item 9(b). OTFD Status', y: 382 },
            { label: 'Item 10. Family Members', y: 418 },
            { label: 'Nature 1. Habitation/Cultivation', y: 520 },
            { label: 'Nature 2. Disputed Lands', y: 568 },
            { label: 'Nature 3. Pattas/Grants', y: 602 },
            { label: 'Nature 4. Rehabilitation', y: 636 },
            { label: 'Nature 5. Displaced Land', y: 670 },
            { label: 'Nature 6. Forest Village', y: 704 },
            { label: 'Nature 7. Other Rights', y: 738 },
            { label: 'Nature 8. Evidence (Rule 13)', y: 772 },
            { label: 'Nature 9. Other Info', y: 806 },
            { label: 'Place & Date Line', y: 1042 },
            { label: 'Signature Baseline', y: 1070 }
          ].map((line, idx) => (
            <div
              key={idx}
              className="absolute left-[42px] right-[42px] border-b border-rose-500/40"
              style={{ top: `${line.y + baselineOffset}px` }}
            >
              <span className="absolute left-1 -top-2.5 font-mono text-[7.5px] text-rose-600 bg-rose-50/90 px-1 rounded-xs border border-rose-300/40">
                {line.label} (Y: {line.y + baselineOffset}px)
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Field Bounding Box Outlines */}
      {showFieldBoxes && (
        <style dangerouslySetInnerHTML={{ __html: `
          #fra-precision-grid-overlay ~ * [class*="border-dotted"],
          #fra-precision-grid-overlay ~ * .min-h-\\[16px\\] {
            outline: 1px dashed #f59e0b !important;
            background-color: rgba(245, 158, 11, 0.05) !important;
          }
        ` }} />
      )}

      {/* Real-Time Interactive Coordinate Crosshair Inspector */}
      {interactiveInspector && mousePos && isHovered && (
        <div className="pointer-events-none">
          {/* Vertical Crosshair Line */}
          <div
            className="absolute top-0 bottom-0 border-l border-amber-400/80 z-50"
            style={{ left: `${mousePos.x}px` }}
          />

          {/* Horizontal Crosshair Line */}
          <div
            className="absolute left-0 right-0 border-t border-amber-400/80 z-50"
            style={{ top: `${mousePos.y}px` }}
          />

          {/* Floating Coordinate Pill */}
          <div
            className="absolute z-50 bg-slate-950/95 text-amber-300 font-mono text-[10px] px-2.5 py-1.5 rounded-md border border-amber-500/60 shadow-xl flex flex-col gap-0.5"
            style={{
              left: mousePos.x > 620 ? `${mousePos.x - 170}px` : `${mousePos.x + 15}px`,
              top: mousePos.y > 1000 ? `${mousePos.y - 70}px` : `${mousePos.y + 15}px`
            }}
          >
            <div className="flex items-center justify-between gap-3 font-bold border-b border-amber-500/30 pb-0.5 text-white">
              <span>A4 Position</span>
              <span className="text-emerald-400">Baseline Locked</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <span>Pixel:</span>
              <span className="font-bold text-amber-300">X: {mousePos.x}px | Y: {mousePos.y}px</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <span>Metric:</span>
              <span className="font-bold text-cyan-300">X: {mousePos.mmX}mm | Y: {mousePos.mmY}mm</span>
            </div>
            <div className="text-[9px] text-slate-400 italic pt-0.5">
              Target Margin: {mousePos.x < 42 ? 'Left Margin (Overflow)' : mousePos.x > 752 ? 'Right Margin (Overflow)' : 'Within Margin Zone'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
