import React from 'react';

export interface PrintContainerProps {
  id?: string;
  children: React.ReactNode;
  zoomLevel?: number;
  className?: string;
  forceWhiteBackground?: boolean;
  debugMode?: boolean;
}

/**
 * PrintContainer:
 * A unified statutory print and PDF export wrapper component for Forest Rights Act (FRA)
 * Government Gazette forms (Form A, Form B, Form C, and statutory notices).
 *
 * Explicitly strips all Tailwind dark theme utility classes, dark backgrounds, overlays,
 * and box-shadows, ensuring Form A (IFR), Form B (CR), and Form C (CFR) maintain exact
 * official Government Gazette layouts, pristine #ffffff backgrounds, and dark ink typography.
 */
export const PrintContainer: React.FC<PrintContainerProps> = ({
  id = 'printable-official-fra-form',
  children,
  zoomLevel = 100,
  className = '',
  forceWhiteBackground = true,
  debugMode = false
}) => {
  return (
    <div
      className={`fra-print-viewport-wrapper flex justify-center w-full ${className}`}
      data-fra-print-wrapper="true"
      style={{
        // Ensure viewport wrapper isolates from dark surroundings
        backgroundColor: 'transparent'
      }}
    >
      <div
        className="fra-print-zoom-layer transition-transform duration-150"
        style={{
          transform: `scale(${zoomLevel / 100})`,
          transformOrigin: 'top center'
        }}
      >
        {/* Scoped statutory print & PDF master reset stylesheet */}
        <style dangerouslySetInnerHTML={{ __html: `
          #${id},
          #${id} * {
            box-sizing: border-box !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-scheme: light !important;
          }

          /* Force complete stripping of dark mode backgrounds, glows, and dark box-shadows */
          #${id} {
            background-color: #ffffff !important;
            background-image: none !important;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            text-shadow: none !important;
            filter: none !important;
            -webkit-filter: none !important;
            backdrop-filter: none !important;
            width: 794px !important;
            max-width: 794px !important;
            min-width: 794px !important;
            margin: 0 auto !important;
            overflow: visible !important;
            font-family: "Times New Roman", Times, "Noto Serif", "Noto Sans Devanagari", Georgia, serif !important;
            line-height: 1.45 !important;
            font-size: 11pt !important;
          }

          #${id} .official-a4-page {
            width: 794px !important;
            max-width: 794px !important;
            min-width: 794px !important;
            min-height: 1123px !important;
            max-height: 1123px !important;
            background-color: #ffffff !important;
            background-image: none !important;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            filter: none !important;
            -webkit-filter: none !important;
            backdrop-filter: none !important;
            margin: 0 auto !important;
            padding: 36px 44px 30px 44px !important;
            box-sizing: border-box !important;
            position: relative !important;
            page-break-after: always !important;
            break-after: page !important;
          }

          /* Ensure all tables retain statutory black border & pure white fills */
          #${id} table {
            border-collapse: collapse !important;
            width: 100% !important;
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #000000 !important;
            margin-top: 6px !important;
            margin-bottom: 6px !important;
          }

          #${id} th {
            background-color: #f8fafc !important;
            background: #f8fafc !important;
            color: #000000 !important;
            border: 1px solid #000000 !important;
            font-weight: bold !important;
            padding: 4px 6px !important;
            font-size: 10pt !important;
          }

          #${id} td {
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #000000 !important;
            border: 1px solid #000000 !important;
            padding: 4px 6px !important;
            font-size: 10pt !important;
          }

          /* Dotted field underline alignment optimization */
          #${id} .border-dotted,
          #${id} .border-b-dotted,
          #${id} [class*="border-b"][class*="dotted"] {
            border-bottom: 1px dotted #000000 !important;
            padding-bottom: 1px !important;
          }

          /* Page break avoidance for signatures & statutory blocks */
          #${id} .print-avoid-break,
          #${id} .fra-major-section,
          #${id} .fra-form-signatures,
          #${id} tr {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          ${debugMode ? `
            #${id} .official-a4-page {
              outline: 2px dashed #06b6d4 !important;
              outline-offset: -2px;
            }
          ` : ''}

          /* High contrast print mode override */
          @media print {
            body {
              background-color: #ffffff !important;
              color: #000000 !important;
            }
            #${id} {
              box-shadow: none !important;
              border: none !important;
            }
            .official-a4-page {
              box-shadow: none !important;
              border: none !important;
              page-break-after: always !important;
              break-after: page !important;
            }
          }
        ` }} />

        {/* Master Print Container Element */}
        <div
          id={id}
          data-fra-print-container="true"
          data-statutory-form="true"
          className="flex flex-col items-center space-y-8 bg-white text-black"
          style={{
            width: '794px',
            maxWidth: '794px',
            minWidth: '794px',
            backgroundColor: forceWhiteBackground ? '#ffffff' : undefined,
            color: '#000000',
            boxShadow: 'none',
            fontFamily: '"Times New Roman", Times, "Noto Serif", "Noto Sans Devanagari", Georgia, serif'
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
