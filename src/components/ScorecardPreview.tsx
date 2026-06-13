/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { ScorecardConfig, ScorecardMetric, FontFamily } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { Sparkline } from './Sparkline';

interface ScorecardPreviewProps {
  config: ScorecardConfig;
  onChangeConfig?: (updated: Partial<ScorecardConfig>) => void;
  activeMetricId: string | null;
  onSelectMetric: (id: string) => void;
  onUpdateMetric: (id: string, updated: Partial<ScorecardMetric>) => void;
  onDeleteMetric: (id: string) => void;
  onMoveMetric: (id: string, direction: 'up' | 'down') => void;
  previewRef: React.RefObject<HTMLDivElement | null>;
  isExporting: boolean;
}

// Color utility to determine text color contrast automatically
export function isDarkColor(hex: string): boolean {
  if (!hex || hex.startsWith('rgba') || !hex.startsWith('#')) return false;
  const cleanHex = hex.replace('#', '');
  if (cleanHex.length !== 3 && cleanHex.length !== 6) return false;
  
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else {
    r = parseInt(cleanHex.slice(0, 2), 16);
    g = parseInt(cleanHex.slice(2, 4), 16);
    b = parseInt(cleanHex.slice(4, 6), 16);
  }
  
  // Luma formula
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luma < 148;
}

export function ScorecardPreview({
  config,
  onChangeConfig,
  activeMetricId,
  onSelectMetric,
  onUpdateMetric,
  onDeleteMetric,
  onMoveMetric,
  previewRef,
  isExporting
}: ScorecardPreviewProps) {
  const isBgDark = isDarkColor(config.bgColor);
  const isCardDark = isDarkColor(config.cardBgColor);

  // Get CSS Font Family class
  const getFontClass = (font: FontFamily) => {
    switch (font) {
      case 'display': return 'font-display';
      case 'outfit': return 'font-outfit';
      case 'serif': return 'font-serif';
      case 'mono': return 'font-mono';
      default: return 'font-sans';
    }
  };

  const getRoundedClass = (rounded: string) => {
    switch (rounded) {
      case 'none': return 'rounded-none';
      case 'sm': return 'rounded-sm';
      case 'md': return 'rounded-md';
      case 'lg': return 'rounded-lg';
      case 'xl': return 'rounded-xl';
      case '2xl': return 'rounded-2xl';
      case '3xl': return 'rounded-3xl';
      default: return 'rounded-xl';
    }
  };

  const getShadowClass = (shadow: string) => {
    switch (shadow) {
      case 'none': return 'shadow-none';
      case 'soft': return 'shadow-md shadow-black/5 dark:shadow-black/20';
      case 'hard': return 'border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]';
      case 'neon-teal': return 'shadow-[0_0_20px_rgba(6,182,212,0.3)] border-cyan-500/20';
      case 'neon-rose': return 'shadow-[0_0_20px_rgba(244,63,94,0.3)] border-rose-500/20';
      case 'neon-amber': return 'shadow-[0_0_20px_rgba(251,191,36,0.3)] border-amber-500/20';
      case 'glow': return 'shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-black/5';
      default: return 'shadow-md';
    }
  };

  // Build grid sizing based on main layout columns config
  const getGridColsClass = (layout: string) => {
    switch (layout) {
      case 'grid-1': return 'grid-cols-1';
      case 'grid-2': return 'grid-cols-1 md:grid-cols-2';
      case 'grid-3': return 'grid-cols-1 md:grid-cols-3';
      case 'grid-4': return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4';
      default: return 'grid-cols-1 md:grid-cols-3';
    }
  };

  // Convert custom colSpan settings safely to style classes
  const getColSpanClass = (span: number, totalCols: string) => {
    // If layout is grid-1, make everything 1 col
    if (totalCols === 'grid-1') return 'col-span-1';
    
    // Cap columns based on grid settings
    const maxSpan = totalCols === 'grid-2' ? 2 : totalCols === 'grid-3' ? 3 : 4;
    const actualSpan = Math.min(span, maxSpan);

    switch (actualSpan) {
      case 2: return 'col-span-1 md:col-span-2';
      case 3: return 'col-span-1 md:col-span-3';
      case 4: return 'col-span-1 sm:col-span-2 md:col-span-4';
      default: return 'col-span-1';
    }
  };

  // Parse background styles
  const getBackgroundStyle = () => {
    const isGradient = config.backgroundStyle === 'gradient';
    const hasGradientEnds = config.bgColor && config.bgColor !== config.cardBgColor;
    
    const style: React.CSSProperties = {
      backgroundColor: config.bgColor,
      color: config.textColor,
    };

    if (isGradient) {
      const start = config.bgColor;
      // Subtract background or blend with accent for gradients
      const end = isBgDark ? '#020617' : '#ffffff';
      style.background = `linear-gradient(135deg, ${start} 0%, ${config.accentColor}15 50%, ${end} 100%)`;
    }

    return style;
  };

  const isFlipped = !!config.flipConfig?.isFlipped;
  const toggleFlip = () => {
    if (onChangeConfig && config.flipConfig) {
      onChangeConfig({
        flipConfig: {
          ...config.flipConfig,
          isFlipped: !isFlipped,
        }
      });
    }
  };

  return (
    <div id="scorecard-container-wrapper" className="w-full h-full flex items-center justify-center p-2 bg-slate-900/30 rounded-2xl border border-white/5 relative overflow-hidden backdrop-blur-sm">
      
      {/* Dynamic Background Blurs for Frosted Glass Effect */}
      {config.backgroundStyle === 'glass' && !isExporting && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
          <div 
            className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-[100px] animate-pulse" 
            style={{ backgroundColor: `${config.accentColor}77` }}
          />
          <div 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px]" 
            style={{ backgroundColor: `${config.accentColor}44` }}
          />
        </div>
      )}

      {/* Main Scorecard Node */}
      <div
        ref={previewRef}
        id="scorecard-capture-root"
        className={`w-full max-w-[900px] transition-all duration-300 relative select-none shadow-2xl ${getFontClass(config.fontFamily)} ${config.aspectRatio === 'square' ? 'aspect-square flex flex-col justify-between overflow-hidden' : ''}`}
        style={{
          ...getBackgroundStyle(),
          borderColor: config.borderColor,
          borderWidth: `${config.borderWidth}px`,
          borderRadius: config.roundedStyle === 'none' ? '0px' : 
                        config.roundedStyle === 'sm' ? '6px' :
                        config.roundedStyle === 'md' ? '12px' :
                        config.roundedStyle === 'lg' ? '18px' :
                        config.roundedStyle === 'xl' ? '24px' :
                        config.roundedStyle === '2xl' ? '32px' : '40px',
          padding: config.aspectRatio === 'square' ? '2rem' : '2.5rem',
          aspectRatio: config.aspectRatio === 'square' ? '1 / 1' : 'auto',
          transform: !isExporting && config.flipConfig?.enabled && isFlipped ? 'rotateY(180deg)' : 'none',
          transformStyle: !isExporting && config.flipConfig?.enabled ? 'preserve-3d' : 'flat' as any,
        }}
      >
        {/* Pattern overlays */}
        {config.backgroundStyle === 'dots' && (
          <div className={`absolute inset-0 z-0 opacity-100 pointer-events-none rounded-[inherit] ${isBgDark ? 'grid-dots-dark' : 'grid-dots'}`} />
        )}
        {config.backgroundStyle === 'lines' && (
          <div className={`absolute inset-0 z-0 opacity-100 pointer-events-none rounded-[inherit] ${isBgDark ? 'grid-lines-dark' : 'grid-lines'}`} />
        )}

        {config.flipConfig?.enabled ? (
          /* Custom interactive 3D flippable card body */
          <div 
            className="relative z-10 flex flex-col h-full justify-between gap-6 min-h-[380px] cursor-pointer"
            onClick={toggleFlip}
            style={{
              transform: !isExporting && isFlipped ? 'rotateY(180deg)' : 'none',
              transformStyle: !isExporting ? 'preserve-3d' : 'flat' as any,
            }}
          >
              {/* Header block with front/back status info */}
              <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: `${config.borderColor}80` }}>
                <div className="flex-1">
                  <span 
                    className="text-[10px] font-bold uppercase tracking-widest block mb-1.5 font-mono px-2.5 py-0.5 rounded-full inline-block"
                    style={{ 
                      backgroundColor: `${config.accentColor}18`, 
                      color: config.accentColor 
                    }}
                  >
                    {isFlipped ? 'MẶT SAU • BACK SIDE' : 'MẶT TRƯỚC • FRONT SIDE'}
                  </span>
                  <h1 className="text-xl md:text-2xl font-extrabold tracking-tight mt-1" style={{ color: config.textColor }}>
                    {isFlipped ? (config.flipConfig.backTitle || 'TIÊU ĐỀ MẶT SAU') : (config.flipConfig.frontTitle || 'TIÊU ĐỀ MẶT TRƯỚC')}
                  </h1>
                  <p className="text-xs font-semibold mt-1 opacity-75" style={{ color: config.secondaryTextColor }}>
                    {isFlipped ? (config.flipConfig.backSubtitle || 'Mô tả ngắn mặt sau...') : (config.flipConfig.frontSubtitle || 'Mô tả ngắn mặt trước...')}
                  </p>
                </div>

                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-inner shrink-0 border uppercase"
                  style={{ 
                    backgroundColor: `${config.accentColor}18`, 
                    borderColor: `${config.accentColor}40`, 
                    color: config.accentColor 
                  }}
                >
                  <DynamicIcon name={isFlipped ? (config.flipConfig.backIcon || 'Lightbulb') : (config.flipConfig.frontIcon || 'GraduationCap')} size={20} />
                </div>
              </div>

              {/* Main centered interactive card value */}
              <div className="flex-1 flex flex-col items-center justify-center text-center py-6 gap-3">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-display" style={{ color: config.textColor }}>
                  {isFlipped ? config.flipConfig.backValue : config.flipConfig.frontValue}
                </h2>
                
                <p 
                  className="text-xs md:text-sm max-w-[550px] mx-auto leading-relaxed font-semibold whitespace-pre-wrap px-4"
                  style={{ color: config.secondaryTextColor }}
                >
                  {isFlipped ? config.flipConfig.backDescription : config.flipConfig.frontDescription}
                </p>
              </div>

              {/* Interactive guidelines footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs border-t pt-4" style={{ borderColor: `${config.borderColor}80`, color: config.secondaryTextColor }}>
                <span className="font-semibold flex items-center gap-1.5 opacity-90 text-[11px] uppercase tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  {isFlipped ? (config.flipConfig.backFooterText || 'Nhấp vào thẻ để xoay mặt trước') : (config.flipConfig.frontFooterText || 'Nhấp vào thẻ để xoay mặt sau')}
                </span>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFlip(); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 active:scale-95 transition-all outline-none border border-white/10 shrink-0 text-white cursor-pointer"
                >
                  <DynamicIcon name="RotateCw" size={12} />
                  Xoay mặt thẻ
                </button>
              </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
          
          {/* Header Row (Title, Subtitle, Avatar/Logo) */}
          <div className="flex items-start justify-between gap-4 border-b pb-6" style={{ borderColor: `${config.borderColor}80` }}>
            <div className="flex-1">
              <span 
                className="text-xs font-bold uppercase tracking-widest block mb-1 font-mono px-2 py-0.5 rounded-full inline-block"
                style={{ 
                  backgroundColor: `${config.accentColor}18`, 
                  color: config.accentColor 
                }}
              >
                PRO METRICS REPORT
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1 leading-tight" style={{ color: config.textColor }}>
                {config.title || 'Mẫu Tiêu Đề Scorecard'}
              </h1>
              <p className="text-sm mt-1.5 line-clamp-2 md:line-clamp-none font-medium" style={{ color: config.secondaryTextColor }}>
                {config.subtitle || 'Hãy mô tả nội dung tóm tắt của báo cáo của bạn ở đây...'}
              </p>
            </div>

            {config.showAvatar && (
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg shadow-inner shrink-0 border uppercase font-display"
                style={{ 
                  backgroundColor: `${config.accentColor}20`, 
                  borderColor: `${config.accentColor}50`, 
                  color: config.accentColor 
                }}
              >
                {config.avatarText || 'KPI'}
              </div>
            )}
          </div>

          {/* Sports Match Scoreboard Component (renders only if enabled) */}
          {config.sportsConfig?.enabled && (
            <div 
              className={`w-full p-6 md:p-8 flex flex-col justify-between items-center relative overflow-hidden text-center select-none border transition-all ${getShadowClass(config.shadowStyle)}`}
              style={{
                backgroundColor: config.cardBgColor,
                borderColor: config.borderColor,
                borderWidth: '1px',
                borderRadius: config.roundedStyle === 'none' ? '0px' : 
                              config.roundedStyle === 'sm' ? '6px' :
                              config.roundedStyle === 'md' ? '12px' :
                              config.roundedStyle === 'lg' ? '18px' :
                              config.roundedStyle === 'xl' ? '24px' :
                              config.roundedStyle === '2xl' ? '32px' : '36px',
              }}
            >
              {/* League emblem & Tournament status header */}
              <div className="flex items-center justify-between w-full mb-5 text-[11px] font-bold tracking-wider font-mono">
                <div className="flex items-center gap-2">
                  {config.sportsConfig.leagueLogo && (
                    <span className="w-6 h-6 flex items-center justify-center shrink-0 rounded bg-white/5 border border-white/10" role="img" aria-label="league-logo">
                      {config.sportsConfig.leagueLogo.startsWith('http') || config.sportsConfig.leagueLogo.startsWith('data:') ? (
                        <img src={config.sportsConfig.leagueLogo} alt="League" className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-sm leading-none">{config.sportsConfig.leagueLogo}</span>
                      )}
                    </span>
                  )}
                  <span style={{ color: config.secondaryTextColor }} className="uppercase tracking-widest text-[10px]">
                    {config.sportsConfig.leagueName || 'GIẢI ĐẤU QUỐC TẾ'}
                  </span>
                </div>
                
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm" style={{ backgroundColor: `${config.accentColor}18`, color: config.accentColor }}>
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="uppercase tracking-wider">{config.sportsConfig.matchStatus || 'LIVE'}</span>
                </div>
              </div>

              {/* Main score details content */}
              <div className="flex items-center justify-around w-full gap-4 py-2">
                {/* Team A block */}
                <div className="text-center flex-1 flex flex-col items-center">
                  <div 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center border-2 shadow-inner text-3xl shrink-0 overflow-hidden bg-white/5 transition-transform hover:scale-105"
                    style={{ borderColor: config.borderColor }}
                  >
                    {config.sportsConfig.teamALogo ? (
                      config.sportsConfig.teamALogo.startsWith('http') || config.sportsConfig.teamALogo.startsWith('data:') ? (
                        <img src={config.sportsConfig.teamALogo} alt={config.sportsConfig.teamAName} className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-3xl leading-none">{config.sportsConfig.teamALogo}</span>
                      )
                    ) : (
                      <span className="text-xl font-black font-sans opacity-45">A</span>
                    )}
                  </div>
                  <div className="text-xs md:text-sm font-black uppercase tracking-tight mt-3 max-w-[124px] truncate" style={{ color: config.textColor }}>
                    {config.sportsConfig.teamAName || 'ĐỘI A'}
                  </div>
                </div>

                {/* Scores indicator */}
                <div className="text-center flex flex-col items-center justify-center px-4">
                  <div className="text-5xl md:text-6xl font-black italic tracking-tighter flex items-center justify-center gap-3 md:gap-4 font-display" style={{ color: config.textColor }}>
                    <span>{config.sportsConfig.scoreA || '0'}</span>
                    <span className="not-italic px-1 font-semibold opacity-40 select-none text-xl md:text-3xl text-center" style={{ color: config.secondaryTextColor }}>:</span>
                    <span>{config.sportsConfig.scoreB || '0'}</span>
                  </div>
                  
                  {config.sportsConfig.matchDateTime && (
                    <div className="text-[10px] font-bold tracking-wider font-mono mt-3 opacity-60 uppercase" style={{ color: config.secondaryTextColor }}>
                      {config.sportsConfig.matchDateTime}
                    </div>
                  )}
                </div>

                {/* Team B block */}
                <div className="text-center flex-1 flex flex-col items-center">
                  <div 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center border-2 shadow-inner text-3xl shrink-0 overflow-hidden bg-white/5 transition-transform hover:scale-105"
                    style={{ borderColor: config.borderColor }}
                  >
                    {config.sportsConfig.teamBLogo ? (
                      config.sportsConfig.teamBLogo.startsWith('http') || config.sportsConfig.teamBLogo.startsWith('data:') ? (
                        <img src={config.sportsConfig.teamBLogo} alt={config.sportsConfig.teamBName} className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-3xl leading-none">{config.sportsConfig.teamBLogo}</span>
                      )
                    ) : (
                      <span className="text-3xl leading-none">{config.sportsConfig.teamBLogo}</span>
                    )}
                  </div>
                  <div className="text-xs md:text-sm font-black uppercase tracking-tight mt-3 max-w-[124px] truncate" style={{ color: config.textColor }}>
                    {config.sportsConfig.teamBName || 'ĐỘI B'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Social Post Component (renders only if enabled) */}
          {config.socialConfig?.enabled && (
            <div 
              className={`w-full p-6 md:p-8 flex flex-col justify-between items-stretch relative overflow-hidden text-left select-none border transition-all ${getShadowClass(config.shadowStyle)}`}
              style={{
                backgroundColor: config.cardBgColor,
                borderColor: config.borderColor,
                borderWidth: '1px',
                borderRadius: config.roundedStyle === 'none' ? '0px' : 
                              config.roundedStyle === 'sm' ? '6px' :
                              config.roundedStyle === 'md' ? '12px' :
                              config.roundedStyle === 'lg' ? '18px' :
                              config.roundedStyle === 'xl' ? '24px' :
                              config.roundedStyle === '2xl' ? '32px' : '36px',
              }}
            >
              {/* Header block with Author Info & Top-right Corner Logo */}
              <div className="flex items-center justify-between w-full mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shrink-0 border bg-white/5 shadow-inner"
                    style={{ borderColor: config.borderColor }}
                  >
                    {config.socialConfig.authorAvatar ? (
                      config.socialConfig.authorAvatar.startsWith('http') || config.socialConfig.authorAvatar.startsWith('data:') ? (
                        <img src={config.socialConfig.authorAvatar} alt="Avatar" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-xl leading-none">{config.socialConfig.authorAvatar}</span>
                      )
                    ) : (
                      <span className="text-xs font-black uppercase opacity-60">U</span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-tight" style={{ color: config.textColor }}>
                      {config.socialConfig.authorName || 'Tác giả bài viết'}
                    </h4>
                    <p className="text-[11px] font-medium opacity-50" style={{ color: config.secondaryTextColor }}>
                      {config.socialConfig.authorHandle || '@handle_truyen_thong'}
                    </p>
                  </div>
                </div>

                {/* Corner Logo Upload/Preview section (Logo ở góc) */}
                {config.socialConfig.cornerLogo && (
                  <div 
                    className="w-9 h-9 flex items-center justify-center shrink-0 rounded-xl bg-white/5 border text-lg group relative transition-transform hover:scale-105"
                    style={{ borderColor: config.borderColor }}
                    title="Logo góc nhận diện thương hiệu"
                  >
                    {config.socialConfig.cornerLogo.startsWith('http') || config.socialConfig.cornerLogo.startsWith('data:') ? (
                      <img src={config.socialConfig.cornerLogo} alt="Corner Logo" className="w-7 h-7 object-contain" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-lg leading-none">{config.socialConfig.cornerLogo}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Caption Section (Unicode Vietnamese content) */}
              {config.socialConfig.caption && (
                <p 
                  className="text-xs md:text-sm font-normal leading-relaxed mb-4 whitespace-pre-wrap select-text text-justify"
                  style={{ color: config.textColor }}
                >
                  {config.socialConfig.caption}
                </p>
              )}

              {/* Main Uploaded Post Image frame ("chỗ đăng ảnh") */}
              {config.socialConfig.postImage && (
                <div 
                  className={`w-full rounded-xl border overflow-hidden relative bg-black/10 flex items-center justify-center transition-all group ${config.aspectRatio === 'square' ? 'h-32 md:h-44' : 'h-48 md:h-64'}`}
                  style={{ borderColor: config.borderColor }}
                >
                  {config.socialConfig.postImage.startsWith('http') || config.socialConfig.postImage.startsWith('data:') ? (
                    <img 
                      src={config.socialConfig.postImage} 
                      alt="Social Post Visual" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" 
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center text-xs opacity-50 text-neutral-400">
                      <DynamicIcon name="Image" size={32} className="mb-2 opacity-40 animate-pulse" />
                      <span>Không thể tải ảnh. Định dạng không phù hợp.</span>
                    </div>
                  )}
                  
                  {/* Subtle watermarked theme branding */}
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[9px] font-bold text-white tracking-widest uppercase pointer-events-none select-none">
                    {config.avatarText || 'LIVE GRAPH'}
                  </div>
                </div>
              )}

              {/* Interaction Likes/Comments footer bar */}
              {(config.socialConfig.likesCount || config.socialConfig.commentsCount) && (
                <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-4 text-[11px] font-bold">
                  <div className="flex items-center gap-1.5 opacity-70" style={{ color: config.secondaryTextColor }}>
                    <DynamicIcon name="Heart" size={13} className="text-rose-500 fill-rose-500/10" />
                    <span>{config.socialConfig.likesCount || '0 lượt thích'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 opacity-70" style={{ color: config.secondaryTextColor }}>
                    <DynamicIcon name="MessageSquare" size={13} className="text-emerald-500" />
                    <span>{config.socialConfig.commentsCount || '0 bình luận'}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Metrics List Grid */}
          <div className={`grid gap-5 z-10 w-full ${getGridColsClass(config.layout)}`}>
            {config.metrics.map((metric, index) => {
              const isActive = activeMetricId === metric.id;
              
              // Local background logic for metric cards
              const variantStyle = () => {
                if (metric.blockVariant === 'filled') {
                  return {
                    backgroundColor: config.accentColor,
                    borderColor: 'transparent',
                    color: isDarkColor(config.accentColor) ? '#ffffff' : '#000000'
                  };
                }
                if (metric.blockVariant === 'glow') {
                  return {
                    backgroundColor: `${config.accentColor}08`,
                    borderColor: `${config.accentColor}35`,
                    color: config.textColor
                  };
                }
                if (metric.blockVariant === 'flat') {
                  return {
                    backgroundColor: 'transparent',
                    borderColor: `${config.borderColor}50`,
                    color: config.textColor
                  };
                }
                // Default Card Style
                return {
                  backgroundColor: config.cardBgColor,
                  borderColor: config.borderColor,
                  color: config.textColor
                };
              };

              const computedStyle = variantStyle();
              const mCardIsDark = isDarkColor(config.cardBgColor) || metric.blockVariant === 'filled' && isDarkColor(config.accentColor);

              // Calculate Trend Color
              const isUpTrend = metric.changeDirection === 'up';
              const isDownTrend = metric.changeDirection === 'down';
              
              const trendColor = () => {
                if (metric.changeDirection === 'neutral') return config.secondaryTextColor;
                
                if (metric.isInverseTrend) {
                  // e.g. costs or crash counts: DOWN is good (green), UP is bad (red)
                  return isDownTrend ? config.trendUpColor : config.trendDownColor;
                } else {
                  // Standard: UP is good (green), DOWN is bad (red)
                  return isUpTrend ? config.trendUpColor : config.trendDownColor;
                }
              };

              // Highlight/active shadow rings
              const highlightRing = isActive && !isExporting 
                ? `ring-3 ring-offset-2 ring-[${config.accentColor}] z-20 scale-[1.01]` 
                : 'hover:border-slate-400 dark:hover:border-slate-500';

              return (
                <div
                  key={metric.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectMetric(metric.id);
                  }}
                  className={`relative p-5 border flex flex-col justify-between transition-all duration-200 cursor-pointer ${getRoundedClass(config.roundedStyle)} ${getShadowClass(config.shadowStyle)} ${highlightRing}`}
                  style={{
                    backgroundColor: computedStyle.backgroundColor,
                    borderColor: isActive && !isExporting ? config.accentColor : computedStyle.borderColor,
                    borderWidth: '1px',
                    color: computedStyle.color
                  }}
                >
                  {/* Hover interactive overlay settings (hidden in exports) */}
                  {!isExporting && (
                    <div className="absolute top-2 right-2 opacity-0 hover:opacity-100 group-hover:opacity-100 flex items-center gap-1 bg-slate-900/85 backdrop-blur-md px-1.5 py-1 rounded-lg text-white text-[11px] z-30 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onMoveMetric(metric.id, 'up'); }}
                        className="p-1 hover:bg-white/10 rounded"
                        title="Di chuyển lên"
                      >
                        ←
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onMoveMetric(metric.id, 'down'); }}
                        className="p-1 hover:bg-white/10 rounded"
                        title="Di chuyển xuống"
                      >
                        →
                      </button>
                    </div>
                  )}

                  {/* Icon & Mini Label */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span 
                      className="text-xs font-semibold tracking-wide uppercase line-clamp-1 truncate"
                      style={{ color: metric.blockVariant === 'filled' ? 'inherit' : config.secondaryTextColor }}
                    >
                      {metric.title || 'Metric Label'}
                    </span>
                    
                    {metric.iconName && metric.iconName !== 'none' && (
                      <div 
                        className="p-1.5 rounded-lg shrink-0"
                        style={{ 
                          backgroundColor: metric.blockVariant === 'filled' ? 'rgba(255,255,255,0.15)' : `${config.accentColor}12`,
                          color: metric.blockVariant === 'filled' ? 'inherit' : config.accentColor
                        }}
                      >
                        <DynamicIcon name={metric.iconName} size={15} />
                      </div>
                    )}
                  </div>

                  {/* Value Row (Huge Metric & Trend percentage) */}
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <h2 className="text-2xl md:text-3xl font-black tracking-tight font-outfit">
                        {metric.value || '0'}
                      </h2>
                      
                      {metric.changeValue && (
                        <span 
                          className="text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 font-mono"
                          style={{ 
                            backgroundColor: `${trendColor()}15`,
                            color: trendColor() 
                          }}
                        >
                          {metric.changeDirection === 'up' && '▲'}
                          {metric.changeDirection === 'down' && '▼'}
                          {metric.changeValue}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dynamic Sparkline Component */}
                  {metric.sparkline && metric.sparkline !== 'none' && (
                    <Sparkline 
                      type={metric.sparkline} 
                      color={metric.blockVariant === 'filled' ? '#ffffff' : config.accentColor} 
                      height={40}
                    />
                  )}

                  {/* Progress bar spacer if needed */}
                  {metric.showProgress && (metric.progressValue !== undefined) && (
                    <div className="mt-4 w-full">
                      <div className="flex justify-between items-center text-[10px] mb-1 font-semibold" style={{ color: metric.blockVariant === 'filled' ? 'inherit' : config.secondaryTextColor }}>
                        <span>Tiến độ</span>
                        <span className="font-mono">{metric.progressValue}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full overflow-hidden bg-slate-200/20">
                        <div 
                          className="h-full rounded-full transition-all duration-300"
                          style={{ 
                            width: `${metric.progressValue}%`,
                            backgroundColor: metric.blockVariant === 'filled' ? 'rgba(255,255,255,0.85)' : config.accentColor
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Bottom Footer Text for this specific metric */}
                  {metric.footerText && (
                    <p 
                      className="text-[11px] font-medium mt-3 border-t pt-2 leading-relaxed"
                      style={{ 
                        borderColor: metric.blockVariant === 'filled' ? 'rgba(255,255,255,0.15)' : `${config.borderColor}80`,
                        color: metric.blockVariant === 'filled' ? 'inherit' : config.secondaryTextColor 
                      }}
                    >
                      {metric.footerText}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer Branding & Timestamp */}
          {(config.showBranding || config.showTimestamp) && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs border-t pt-5" style={{ borderColor: `${config.borderColor}80`, color: config.secondaryTextColor }}>
              
              {config.showBranding ? (
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: config.accentColor }} />
                  <span className="font-medium tracking-wide">
                    {config.brandingText || 'Thiết kế Scorecard Chuyên Nghiệp'}
                  </span>
                </div>
              ) : <div />}

              {config.showTimestamp && (
                <span className="font-semibold tracking-wider opacity-95 text-[11px] font-mono whitespace-nowrap px-2 py-0.5 rounded bg-slate-500/10">
                  {config.customTimestamp || new Date().toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' })}
                </span>
              )}
            </div>
          )}

        </div>
        )}
      </div>
    </div>
  );
}
