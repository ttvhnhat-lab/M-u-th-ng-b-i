/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FontFamily = 'sans' | 'display' | 'outfit' | 'serif' | 'mono';
export type BackgroundStyle = 'solid' | 'gradient' | 'dots' | 'lines' | 'glass';
export type RoundedStyle = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
export type ShadowStyle = 'none' | 'soft' | 'hard' | 'neon-teal' | 'neon-rose' | 'neon-amber' | 'glow';
export type CardLayout = 'grid-1' | 'grid-2' | 'grid-3' | 'grid-4' | 'asymmetric-1' | 'asymmetric-2';

export interface ScorecardMetric {
  id: string;
  title: string;
  value: string;
  changeValue?: string; // e.g., "+$12.5K" or "12%"
  changeDirection?: 'up' | 'down' | 'neutral';
  isInverseTrend?: boolean; // True if DOWN is good (e.g. costs, errors)
  footerText?: string; // e.g., "Mục tiêu: $100K (120%)"
  iconName?: string; // Lucide icon identifier
  colSpan: 1 | 2 | 3 | 4; // Width in layout
  progressValue?: number; // 0-100 (for visual progress bar)
  showProgress?: boolean;
  blockVariant?: 'card' | 'flat' | 'accent' | 'glow' | 'filled';
  sparkline?: 'none' | 'up' | 'down' | 'wave' | 'peak';
}

export interface ScorecardTheme {
  id: string;
  name: string;
  textColor: string;
  secondaryTextColor: string;
  bgColor: string;
  cardBgColor: string;
  borderColor: string;
  accentColor: string;
  trendUpColor: string;
  trendDownColor: string;
  gradientStart?: string;
  gradientEnd?: string;
}

export interface SportsMatchConfig {
  enabled: boolean;
  teamAName: string;
  teamBName: string;
  teamALogo?: string; // URL, emoji, or base64 data-url
  teamBLogo?: string; // URL, emoji, or base64 data-url
  scoreA: string;
  scoreB: string;
  matchDateTime?: string; // e.g., "12/06/2026 19:30"
  matchStatus?: string; // e.g., "HIỆP 2", "ĐÃ KẾT THÚC", "15:00"
  leagueName?: string; // e.g., "UEFA Champions League"
  leagueLogo?: string; // League badge image/emoji
}

export interface ScorecardConfig {
  id: string;
  name: string; // Saved name
  title: string;
  subtitle: string;
  showAvatar: boolean;
  avatarText: string;
  avatarUrl?: string;
  showTimestamp: boolean;
  timestampFormat: 'date' | 'datetime' | 'none';
  customTimestamp?: string;
  
  // Layout & Styling
  fontFamily: FontFamily;
  backgroundStyle: BackgroundStyle;
  roundedStyle: RoundedStyle;
  shadowStyle: ShadowStyle;
  layout: CardLayout;
  
  // Dynamic colors (initialized from template, but user adjustable!)
  bgColor: string;
  cardBgColor: string;
  textColor: string;
  secondaryTextColor: string;
  accentColor: string;
  borderColor: string;
  trendUpColor: string;
  trendDownColor: string;
  borderWidth: number; // in pixels (0, 1, 2, 4)
  
  // Footer credit / branding
  showBranding: boolean;
  brandingText: string;
  
  // Metric Items
  metrics: ScorecardMetric[];

  // Optional sports configuration
  sportsConfig?: SportsMatchConfig;

  // Optional social media card configuration
  socialConfig?: SocialCardConfig;

  // Optional Flip Card configuration
  flipConfig?: FlipCardConfig;

  // Optional aspect ratio for Instagram/Facebook posts: 'auto' (rectangular dynamic) or 'square' (1:1 square)
  aspectRatio?: 'auto' | 'square';
}

export interface FlipCardConfig {
  enabled: boolean;
  frontTitle: string;
  frontSubtitle: string;
  frontDescription: string;
  frontIcon: string;
  frontValue: string;
  frontFooterText?: string;
  
  backTitle: string;
  backSubtitle: string;
  backDescription: string;
  backIcon: string;
  backValue: string;
  backFooterText?: string;
  isFlipped?: boolean;
}

export interface SocialCardConfig {
  enabled: boolean;
  authorName: string;
  authorHandle: string;
  authorAvatar?: string; // Emoji, URL, or data base64
  caption: string;
  postImage?: string; // Uploaded post image URL/base64
  cornerLogo?: string; // Top corner brand icon or badge
  likesCount?: string;
  commentsCount?: string;
}
