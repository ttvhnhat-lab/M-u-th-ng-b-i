/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScorecardConfig, ScorecardTheme } from '../types';

export const THEME_PRESETS: ScorecardTheme[] = [
  {
    id: 'bento-grid-dark',
    name: 'Bento Grid Dark (Premium)',
    textColor: '#ffffff',
    secondaryTextColor: '#a1a1aa', // zinc-40
    bgColor: '#09090b', // zinc-950
    cardBgColor: '#18181b', // zinc-900
    borderColor: '#27272a', // zinc-800
    accentColor: '#10b981', // emerald-500
    trendUpColor: '#10b981',
    trendDownColor: '#ef4444',
  },
  {
    id: 'corporate-sky',
    name: 'Xanh Thanh Lịch (Corporate)',
    textColor: '#1e293b', // slate-800
    secondaryTextColor: '#64748b', // slate-500
    bgColor: '#f1f5f9', // slate-100
    cardBgColor: '#ffffff',
    borderColor: '#cbd5e1', // slate-300
    accentColor: '#0284c7', // sky-600
    trendUpColor: '#16a34a', // green-600
    trendDownColor: '#dc2626', // red-600
  },
  {
    id: 'emerald-luxury',
    name: 'Ngọc Lục Bảo (Pro)',
    textColor: '#0f172a', // slate-900
    secondaryTextColor: '#475569', // slate-600
    bgColor: '#ecfdf5', // emerald-50
    cardBgColor: '#ffffff',
    borderColor: '#a7f3d0', // emerald-200
    accentColor: '#059669', // emerald-600
    trendUpColor: '#10b981', // emerald-500
    trendDownColor: '#ef4444', // red-500
  },
  {
    id: 'cyberpunk-dark',
    name: 'Cyber Neon (Dark)',
    textColor: '#f8fafc', // slate-50
    secondaryTextColor: '#94a3b8', // slate-400
    bgColor: '#0f172a', // slate-900
    cardBgColor: '#1e293b', // slate-800
    borderColor: '#334155', // slate-700
    accentColor: '#06b6d4', // cyan-500
    trendUpColor: '#10b981', // green-500
    trendDownColor: '#f43f5e', // rose-500
  },
  {
    id: 'midnight-gold',
    name: 'Hoàng Gia (Luxury)',
    textColor: '#f8fafc',
    secondaryTextColor: '#94a3b8',
    bgColor: '#111827', // gray-900
    cardBgColor: '#1f2937', // gray-800
    borderColor: '#374151', // gray-700
    accentColor: '#fbbf24', // amber-400
    trendUpColor: '#34d399',
    trendDownColor: '#f87171',
  },
  {
    id: 'warm-ivory',
    name: 'Ngà Ấm Áp (Minimal)',
    textColor: '#292524', // stone-800
    secondaryTextColor: '#78716c', // stone-500
    bgColor: '#fafaf9', // stone-50
    cardBgColor: '#ffffff',
    borderColor: '#e7e5e4', // stone-200
    accentColor: '#d97706', // amber-600
    trendUpColor: '#15803d',
    trendDownColor: '#b91c1c',
  },
  {
    id: 'sunset-rose',
    name: 'Hoàng Hôn (Creative)',
    textColor: '#1e293b',
    secondaryTextColor: '#64748b',
    bgColor: '#fff1f2', // rose-50
    cardBgColor: '#ffffff',
    borderColor: '#fecdd3', // rose-200
    accentColor: '#db2777', // pink-600
    trendUpColor: '#059669',
    trendDownColor: '#e11d48',
  }
];

export const CARD_TEMPLATES: ScorecardConfig[] = [
  {
    id: 'template-bento-grid-executive',
    name: 'Bento Grid Executive (Premium)',
    title: 'BENTO GRID EXECUTIVE REPORT',
    subtitle: 'Hệ thống tích hợp dữ liệu vận hành & tăng trưởng tổng thể phối màu Premium',
    showAvatar: true,
    avatarText: 'BTO',
    showTimestamp: true,
    timestampFormat: 'datetime',
    fontFamily: 'display', // Space Grotesk
    backgroundStyle: 'dots',
    roundedStyle: '2xl',
    shadowStyle: 'glow',
    layout: 'grid-3',
    bgColor: '#09090b', // zinc-950
    cardBgColor: '#18181b', // zinc-900
    textColor: '#ffffff',
    secondaryTextColor: '#a1a1aa', // zinc-405
    accentColor: '#10b981', // emerald-500
    borderColor: '#27272a', // zinc-800
    trendUpColor: '#10b981', // green-500
    trendDownColor: '#f43f5e', // rose-505
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Bento Grid Analyzer • Live System Status',
    metrics: [
      {
        id: 'bento-m1',
        title: 'Doanh thu ròng (Revenue)',
        value: '$849,200',
        changeValue: '+18.2%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Mục tiêu: $750k (Vượt 13.2%)',
        iconName: 'DollarSign',
        colSpan: 2,
        progressValue: 100,
        showProgress: false,
        blockVariant: 'glow'
      },
      {
        id: 'bento-m2',
        title: 'Thời gian phản hồi',
        value: '184 ms',
        changeValue: '-15%',
        changeDirection: 'down',
        isInverseTrend: true,
        footerText: 'Hạn mức SLA: 250ms',
        iconName: 'Zap',
        colSpan: 1,
        progressValue: 0,
        showProgress: false,
        blockVariant: 'card'
      },
      {
        id: 'bento-m3',
        title: 'Tỷ lệ lỗi hệ thống (Crash Rate)',
        value: '0.04%',
        changeValue: '-0.12%',
        changeDirection: 'down',
        isInverseTrend: true,
        footerText: 'Mức an toàn tuyệt đối',
        iconName: 'Shield',
        colSpan: 1,
        progressValue: 12,
        showProgress: false,
        blockVariant: 'card'
      },
      {
        id: 'bento-m4',
        title: 'Người dùng hoạt động',
        value: '14,204 MAU',
        changeValue: '+28.5%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Vượt mục tiêu quý 2.3k MAU',
        iconName: 'Users',
        colSpan: 1,
        progressValue: 88,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'bento-m5',
        title: 'Hiệu suất Server',
        value: '99.98%',
        changeValue: '+0.03%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Chỉ số cam kết ròng Uptime',
        iconName: 'Cpu',
        colSpan: 1,
        progressValue: 99,
        showProgress: true,
        blockVariant: 'accent'
      }
    ]
  },
  {
    id: 'template-business-kpi',
    name: 'Doanh Thu & Marketing KPI',
    title: 'Báo Cáo Hiệu Suất Kinh Doanh Q2',
    subtitle: 'Thống kê thực tế qua các kênh chính so với quý trước',
    showAvatar: true,
    avatarText: 'HQ',
    showTimestamp: true,
    timestampFormat: 'date',
    fontFamily: 'outfit',
    backgroundStyle: 'lines',
    roundedStyle: 'xl',
    shadowStyle: 'soft',
    layout: 'grid-3',
    bgColor: '#f1f5f9',
    cardBgColor: '#ffffff',
    textColor: '#1e293b',
    secondaryTextColor: '#64748b',
    accentColor: '#0284c7',
    borderColor: '#cbd5e1',
    trendUpColor: '#16a34a',
    trendDownColor: '#dc2626',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Phòng Phân Tích Dữ Liệu • TechCorp Inc.',
    metrics: [
      {
        id: 'kpi-1',
        title: 'Tổng doanh thu (ARR)',
        value: '$1,482,500',
        changeValue: '+24.5%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Mục tiêu: $1,200,000 (Vượt 123.5%)',
        iconName: 'DollarSign',
        colSpan: 1,
        progressValue: 85,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'kpi-2',
        title: 'Chi phí tiếp cận khách hàng (CAC)',
        value: '$12.40',
        changeValue: '-8.2%',
        changeDirection: 'down',
        isInverseTrend: true, // down is good for costs!
        footerText: 'Hạn mức tối đa: $15.00',
        iconName: 'TrendingDown',
        colSpan: 1,
        progressValue: 68,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'kpi-3',
        title: 'Tỷ lệ chuyển đổi phễu',
        value: '3.82%',
        changeValue: '+1.15%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Tối ưu nhờ chiến dịch hè mới',
        iconName: 'Activity',
        colSpan: 1,
        progressValue: 76,
        showProgress: true,
        blockVariant: 'card'
      }
    ]
  },
  {
    id: 'template-fitness-profile',
    name: 'Chỉ Số Thể Thao & Đột Phá',
    title: 'LUYỆN TẬP & SỨC KHỎE',
    subtitle: 'Theo dõi tiến trình chạy bộ và phục hồi thể trạng tuần này',
    showAvatar: true,
    avatarText: 'JS',
    showTimestamp: true,
    timestampFormat: 'datetime',
    fontFamily: 'display', // Space Grotesk
    backgroundStyle: 'dots',
    roundedStyle: '2xl',
    shadowStyle: 'glow',
    layout: 'grid-2',
    bgColor: '#0f172a', // Cyber Dark bg
    cardBgColor: '#1e293b', // dark card bg
    textColor: '#f8fafc',
    secondaryTextColor: '#94a3b8',
    accentColor: '#06b6d4', // neon cyan
    borderColor: '#334155',
    trendUpColor: '#10b981',
    trendDownColor: '#f43f5e',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Smart Fitness Tracker • Đồng bộ thiết bị Garmin',
    metrics: [
      {
        id: 'fit-1',
        title: 'Quãng đường chạy',
        value: '42.8 km',
        changeValue: '+15.2%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Mục tiêu: 50.0 km tuần này',
        iconName: 'Flame',
        colSpan: 1,
        progressValue: 85,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'fit-2',
        title: 'Năng lượng tiêu thụ',
        value: '3,450 kcal',
        changeValue: '+12.4%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'TB: 492 kcal / ngày',
        iconName: 'HeartPulse',
        colSpan: 1,
        progressValue: 92,
        showProgress: false,
        blockVariant: 'card'
      },
      {
        id: 'fit-3',
        title: 'Nhịp tim nghỉ ngơi',
        value: '58 bpm',
        changeValue: '-3 bpm',
        changeDirection: 'down',
        isInverseTrend: true, // Down is amazing for resting heart rate!
        footerText: 'Trạng thái hồi phục: Rất tốt',
        iconName: 'Activity',
        colSpan: 1,
        progressValue: 0,
        showProgress: false,
        blockVariant: 'card'
      },
      {
        id: 'fit-4',
        title: 'Số giờ ngủ sâu',
        value: '7.4 giờ',
        changeValue: '+1.1h',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'TB mỗi đêm: 7.4h / 8h mục tiêu',
        iconName: 'Moon',
        colSpan: 1,
        progressValue: 92,
        showProgress: true,
        blockVariant: 'card'
      }
    ]
  },
  {
    id: 'template-student-report',
    name: 'Bảng Điểm Học Tập Cá Nhân',
    title: 'BÁO CÁO KẾT QUẢ HỌC TẬP',
    subtitle: 'Năm học 2025 - 2026 • Học kỳ 2 xuất sắc',
    showAvatar: true,
    avatarText: 'AN',
    showTimestamp: true,
    timestampFormat: 'date',
    fontFamily: 'serif', // Playfair Display
    backgroundStyle: 'solid',
    roundedStyle: 'md',
    shadowStyle: 'hard',
    layout: 'grid-3',
    bgColor: '#fafaf9', // warm ivory
    cardBgColor: '#ffffff',
    textColor: '#292524',
    secondaryTextColor: '#78716c',
    accentColor: '#d97706', // warm amber Gold
    borderColor: '#e7e5e4',
    trendUpColor: '#15803d',
    trendDownColor: '#b91c1c',
    borderWidth: 2,
    showBranding: true,
    brandingText: 'Nhà Trường Khen Thưởng • Đại học Sư Phạm Kỹ Thuật',
    metrics: [
      {
        id: 'edu-1',
        title: 'Điểm trung bình (GPA)',
        value: '3.86 / 4.00',
        changeValue: '+0.14',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Xếp loại: Xuất Sắc (Thủ Khoa Khoa)',
        iconName: 'GraduationCap',
        colSpan: 1,
        progressValue: 96,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'edu-2',
        title: 'Số tín chỉ hoàn thành',
        value: '125 / 130',
        changeValue: '+18 TC',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Đạt 96.1% tổng tiến trình tốt nghiệp',
        iconName: 'BookOpen',
        colSpan: 1,
        progressValue: 96,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'edu-3',
        title: 'Nghiên cứu khoa học',
        value: 'Đạt Giải Nhì',
        changeValue: 'Mới',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Đề tài: AI hỗ trợ nhận diện y tế số',
        iconName: 'Award',
        colSpan: 1,
        progressValue: 0,
        showProgress: false,
        blockVariant: 'card'
      }
    ]
  },
  {
    id: 'template-sports-soccer-vn',
    name: 'Bảng Điểm Bóng Đá ĐTQG (Sports)',
    title: 'CHUNG KẾT LƯỢT VỀ AFF CUP',
    subtitle: 'Bảng tỉ số trực tiếp hành trình bảo vệ ngôi vương Đông Nam Á đầy cảm xúc',
    showAvatar: true,
    avatarText: 'AFF',
    showTimestamp: true,
    timestampFormat: 'datetime',
    fontFamily: 'display', // Space Grotesk
    backgroundStyle: 'lines',
    roundedStyle: '3xl',
    shadowStyle: 'glow',
    layout: 'grid-3',
    bgColor: '#020617', // slate-950
    cardBgColor: '#0f172a', // slate-900
    textColor: '#ffffff',
    secondaryTextColor: '#94a3b8',
    accentColor: '#ef4444', // crimson red
    borderColor: '#1e293b',
    trendUpColor: '#10b981',
    trendDownColor: '#f43f5e',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Sân vận động Quốc gia Mỹ Đình • Phát sóng trực tiếp',
    sportsConfig: {
      enabled: true,
      teamAName: 'ĐT VIỆT NAM',
      teamBName: 'ĐT THÁI LAN',
      teamALogo: '🇻🇳',
      teamBLogo: '🇹🇭',
      scoreA: '2',
      scoreB: '1',
      matchDateTime: '14/06/2026 19:30',
      matchStatus: 'HIỆP 2 - PHÚT 84',
      leagueName: 'AFF CHAMPIONSHIP',
      leagueLogo: '🏆'
    },
    metrics: [
      {
        id: 'aff-m1',
        title: 'Tỷ lệ kiểm soát bóng (%)',
        value: '52% - 48%',
        changeValue: 'Việt Nam kiểm soát',
        changeDirection: 'up',
        footerText: 'Tổng số đường chuyền: 380 - 350',
        iconName: 'Activity',
        colSpan: 1,
        progressValue: 52,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'aff-m2',
        title: 'Phạt góc & Số lần dứt điểm',
        value: '5 - 3 phạt góc',
        changeValue: '12 (6) - 9 (4) sút',
        changeDirection: 'up',
        footerText: 'Hiệu suất sút trúng khung thành: 50%',
        iconName: 'Target',
        colSpan: 1,
        progressValue: 60,
        showProgress: true,
        blockVariant: 'glow'
      },
      {
        id: 'aff-m3',
        title: 'Phạm lỗi & Thẻ phạt',
        value: '9 - 14 phạm lỗi',
        changeValue: '1 - 3 thẻ vàng',
        changeDirection: 'down',
        isInverseTrend: true,
        footerText: 'Thống kê thẻ phạt từ Trọng tài chính',
        iconName: 'ShieldAlert',
        colSpan: 1,
        progressValue: 30,
        showProgress: false,
        blockVariant: 'card'
      }
    ]
  },
  {
    id: 'template-sports-vba-basketball',
    name: 'Bảng Điểm Bóng Rổ VBA (Premium)',
    title: 'VBA FINALS 2026 • GAME 5',
    subtitle: 'Màn so tài ngập tràn kịch tính dành chức vô địch bóng rổ chuyên nghiệp Việt Nam',
    showAvatar: true,
    avatarText: 'VBA',
    showTimestamp: true,
    timestampFormat: 'datetime',
    fontFamily: 'display', // Space Grotesk
    backgroundStyle: 'dots',
    roundedStyle: '2xl',
    shadowStyle: 'glow',
    layout: 'grid-3',
    bgColor: '#09090b', // zinc-950
    cardBgColor: '#18181b', // zinc-900
    textColor: '#ffffff',
    secondaryTextColor: '#a1a1aa',
    accentColor: '#fbbf24', // amber
    borderColor: '#27272a',
    trendUpColor: '#10b981',
    trendDownColor: '#f43f5e',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Nhà thi đấu CIS • Bầu không khí cuồng nhiệt',
    sportsConfig: {
      enabled: true,
      teamAName: 'SAIGON HEAT',
      teamBName: 'HANOI BUFFALOES',
      teamALogo: '🔥',
      teamBLogo: '🦬',
      scoreA: '94',
      scoreB: '91',
      matchDateTime: '15/06/2026 19:00',
      matchStatus: 'HẾT GIỜ (Q4)',
      leagueName: 'VIETNAM BASKETBALL ASSOC.',
      leagueLogo: '🏀'
    },
    metrics: [
      {
        id: 'vba-m1',
        title: 'Ném phạt & Hiệu suất ném rổ',
        value: '54.5% - 48.2%',
        changeValue: 'Heat duy trì vị thế dẫn đầu',
        changeDirection: 'up',
        footerText: '3-Points: 12/24 - 10/28',
        iconName: 'Target',
        colSpan: 1,
        progressValue: 55,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'vba-m2',
        title: 'Phản công nhanh (Fastbreak)',
        value: '22 - 14 điểm',
        changeValue: 'Lợi thế tốc độ vượt trội',
        changeDirection: 'up',
        footerText: 'Turnovers mất bóng: 8 - 12',
        iconName: 'Zap',
        colSpan: 1,
        progressValue: 70,
        showProgress: true,
        blockVariant: 'glow'
      },
      {
        id: 'vba-m3',
        title: 'Tranh bóng bật bảng (Rebounds)',
        value: '46 - 41 Rebounds',
        changeValue: 'Defensive: 32 - 28',
        changeDirection: 'neutral',
        footerText: 'Offensive rebounds: 14 - 13',
        iconName: 'Award',
        colSpan: 1,
        progressValue: 53,
        showProgress: false,
        blockVariant: 'accent'
      }
    ]
  },
  {
    id: 'template-sports-tennis-vn',
    name: 'Bảng Điểm Tennis Quốc Gia (Sport)',
    title: 'CHUNG KẾT ĐƠN NAM TOÀN QUỐC',
    subtitle: 'Màn so tài căng thẳng tranh cúp vô địch quần vợt quốc gia Việt Nam',
    showAvatar: true,
    avatarText: 'VTF',
    showTimestamp: true,
    timestampFormat: 'datetime',
    fontFamily: 'sans',
    backgroundStyle: 'lines',
    roundedStyle: '3xl',
    shadowStyle: 'neon-teal',
    layout: 'grid-3',
    bgColor: '#061c15', // premium emerald dark
    cardBgColor: '#0c2e21', // forest emerald
    textColor: '#ffffff',
    secondaryTextColor: '#a7f3d0',
    accentColor: '#10b981', // emerald-500
    borderColor: '#064e3b',
    trendUpColor: '#34d399',
    trendDownColor: '#f87171',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'CLB Phú Thọ, TP. Hồ Chí Minh • Sân cứng ngoài trời',
    sportsConfig: {
      enabled: true,
      teamAName: 'LÝ HOÀNG NAM',
      teamBName: 'TRỊNH LINH GIANG',
      teamALogo: '🎾',
      teamBLogo: '🛡️',
      scoreA: '6(7) | 6',
      scoreB: '7(9) | 3',
      matchDateTime: '18/06/2026 15:00',
      matchStatus: 'SET 3 - BẮT ĐẦU',
      leagueName: 'VIETNAM TENNIS FINALS',
      leagueLogo: '🏆'
    },
    metrics: [
      {
        id: 'tennis-m1',
        title: 'Giao bóng ăn điểm trực tiếp (Aces)',
        value: '11 - 6 Aces',
        changeValue: 'Ưu thế giao bóng uy lực',
        changeDirection: 'up',
        footerText: 'Tốc độ giao bóng max: 205km/h',
        iconName: 'Zap',
        colSpan: 1,
        progressValue: 68,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'tennis-m2',
        title: 'Lỗi giao bóng kép (Double faults)',
        value: '2 - 4 lỗi kép',
        changeValue: 'Giang phạm nhiều lỗi hơn',
        changeDirection: 'down',
        isInverseTrend: true,
        footerText: 'Tỷ lệ bóng 1 trong sân: 65% - 58%',
        iconName: 'ShieldAlert',
        colSpan: 1,
        progressValue: 33,
        showProgress: false,
        blockVariant: 'card'
      },
      {
        id: 'tennis-m3',
        title: 'Điểm thắng trả giao bóng (Break points)',
        value: '3/5 (60%) - 1/3 (33%)',
        changeValue: 'Hoàng Nam tận dụng break cực tốt',
        changeDirection: 'up',
        footerText: 'Tổng điểm thắng cả trận: 82 - 76',
        iconName: 'Target',
        colSpan: 1,
        progressValue: 60,
        showProgress: true,
        blockVariant: 'glow'
      }
    ]
  },
  {
    id: 'template-social-premium-post',
    name: 'Mẫu Thẻ Social Truyền Thông',
    title: 'NÂNG TẦM TRUYỀN THÔNG THƯƠNG HIỆU',
    subtitle: 'Mẫu thiết kế truyền thông kết hợp đăng hình ảnh, caption tiếng Việt chuẩn và logo góc tinh tế',
    showAvatar: true,
    avatarText: 'SCS',
    showTimestamp: true,
    timestampFormat: 'date',
    fontFamily: 'sans',
    backgroundStyle: 'dots',
    roundedStyle: '2xl',
    shadowStyle: 'glow',
    layout: 'grid-3',
    bgColor: '#09090b', // zinc-950
    cardBgColor: '#18181b', // zinc-900
    textColor: '#ffffff',
    secondaryTextColor: '#a1a1aa', // zinc-400
    accentColor: '#10b981', // Emerald active
    borderColor: '#27272a',
    trendUpColor: '#10b981',
    trendDownColor: '#ef4444',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Thiết kế bởi Scorecard Studio • Phiên bản Pro',
    socialConfig: {
      enabled: true,
      authorName: 'Đội Ngũ Phát Triển Pro',
      authorHandle: '@scorecard_studio_vn',
      authorAvatar: '✨',
      caption: 'Chào mừng bạn đến với phiên bản thiết kế Thẻ Social đa năng cao cấp! Giờ đây bạn có thể thoải mái tải lên cờ/logo thương hiệu cá nhân ở góc, chèn hình ảnh sự nghiệp hay ảnh chiến dịch sắc nét bên dưới, viết thông điệp truyền tải bằng tiếng Việt Unicode chuẩn chỉnh không sợ lỗi phông chữ. Nhấp tải ảnh PNG siêu nét để đăng ngay lên Facebook, LinkedIn, Zalo nào! 🚀🍀 #ScorecardStudio #Vietnamese #SocialDesign',
      postImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      cornerLogo: '💎',
      likesCount: '4,285 lượt thích',
      commentsCount: '198 bình luận'
    },
    aspectRatio: 'square',
    metrics: [
      {
        id: 'soc-m1',
        title: 'Lượt tiếp cận bài viết (Reach)',
        value: '48.9K Reach',
        changeValue: '+15.2% tuần này',
        changeDirection: 'up',
        footerText: 'Thời gian đỉnh điểm: 20h - 22h',
        iconName: 'Users',
        colSpan: 1,
        progressValue: 82,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'soc-m2',
        title: 'Tỷ lệ tương tác tự nhiên',
        value: '12.4% CTR',
        changeValue: '+2.8% so với mục tiêu',
        changeDirection: 'up',
        footerText: 'Mức trung bình ngành: 6.5%',
        iconName: 'Activity',
        colSpan: 1,
        progressValue: 100,
        showProgress: false,
        blockVariant: 'glow'
      },
      {
        id: 'soc-m3',
        title: 'Đăng ký nhận ưu đãi mới',
        value: '1,450 lượt',
        changeValue: '+45% tháng này',
        changeDirection: 'up',
        footerText: 'Campaign phát hành code miễn phí',
        iconName: 'Sparkles',
        colSpan: 1,
        progressValue: 92,
        showProgress: true,
        blockVariant: 'accent'
      }
    ]
  },
  {
    id: 'template-instagram-square',
    name: 'Mẫu Instagram 1:1 Truyền Cảm Hứng (Square)',
    title: 'HÀNH TRÌNH KIẾN TẠO SỰ NGHIỆP',
    subtitle: 'Khung ảnh truyền tải triết lý sống và chỉ số phát triển cá nhân tỉ lệ vuông 1:1 hoàn mỹ',
    showAvatar: true,
    avatarText: 'IG',
    showTimestamp: true,
    timestampFormat: 'date',
    fontFamily: 'display',
    backgroundStyle: 'glass',
    roundedStyle: '3xl',
    shadowStyle: 'glow',
    layout: 'grid-2',
    bgColor: '#0f172a', // slate-900
    cardBgColor: '#1e293b', // slate-800
    textColor: '#ffffff',
    secondaryTextColor: '#94a3b8',
    accentColor: '#f43f5e', // rose-500
    borderColor: '#334155',
    trendUpColor: '#34d399',
    trendDownColor: '#f87171',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Chụp bởi @my_gallery • Instagram Square Frame',
    aspectRatio: 'square',
    socialConfig: {
      enabled: true,
      authorName: 'Khánh Vy & Cộng Sự',
      authorHandle: '@khanhvy_inspires',
      authorAvatar: '🍀',
      caption: 'Mỗi trải nghiệm đều đưa ta đến gần hơn với phiên bản tốt nhất của chính mình. Sự kiên trì thầm lặng mài giũa ý chí tinh khôi. Hãy thiết kế cho mình một khung hình 1:1 lưu giữ khoảnh khắc đáng nhớ và đo lường sự tiến bộ mỗi ngày! ✨🎯 #Lifestyle #SquareInspiration #Progress',
      postImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
      cornerLogo: '❤️',
      likesCount: '15.9K lượt tim',
      commentsCount: '345 trả lời'
    },
    metrics: [
      {
        id: 'ig-m1',
        title: 'Sách đã đọc năm nay',
        value: '24 cuốn sách',
        changeValue: 'Đạt 80% chỉ tiêu',
        changeDirection: 'up',
        footerText: 'Mục tiêu: 30 cuốn',
        iconName: 'BookOpen',
        colSpan: 1,
        progressValue: 80,
        showProgress: true,
        blockVariant: 'card'
      },
      {
        id: 'ig-m2',
        title: 'Số giờ thiền hành',
        value: '120 giờ tích lũy',
        changeValue: 'Tâm trí bình an',
        changeDirection: 'up',
        footerText: 'Trung bình 20 phút/ngày',
        iconName: 'HeartPulse',
        colSpan: 1,
        progressValue: 100,
        showProgress: false,
        blockVariant: 'glow'
      }
    ]
  },
  {
    id: 'template-single-metric',
    name: 'Hải Đăng Đơn Tối Giản (Single)',
    title: 'CHỈ SỐ SỰ KIỆN NỔI BẬT',
    subtitle: 'Thẻ tiêu điểm theo dõi chiến dịch kích hoạt thương hiệu',
    showAvatar: false,
    avatarText: 'EV',
    showTimestamp: false,
    timestampFormat: 'none',
    fontFamily: 'sans',
    backgroundStyle: 'lines',
    roundedStyle: '3xl',
    shadowStyle: 'soft',
    layout: 'grid-1',
    bgColor: '#fff1f2', // soft sunset rose
    cardBgColor: '#ffffff',
    textColor: '#4c0519', // deep rose
    secondaryTextColor: '#9f1239',
    accentColor: '#e11d48', // rose-600
    borderColor: '#fecdd3',
    trendUpColor: '#059669',
    trendDownColor: '#e11d48',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Hệ thống đo lường Campaign Leaderboard Pro',
    metrics: [
      {
        id: 'single-1',
        title: 'TỔNG LƯỢT ĐĂNG KÝ VÉ (TICKET SALES)',
        value: '84,950 lượt',
        changeValue: '+142%',
        changeDirection: 'up',
        isInverseTrend: false,
        footerText: 'Mục tiêu chiến dịch ban đầu: 40,000 lượt (Vượt 212%)',
        iconName: 'Sparkles',
        colSpan: 1,
        progressValue: 100,
        showProgress: true,
        blockVariant: 'glow'
      }
    ]
  },
  {
    id: 'template-flip-academic',
    name: 'Thẻ Lật Học Tập (Flashcard)',
    title: 'HỆ THỐNG THẺ LẬT THÔNG MINH FLIP',
    subtitle: 'Mẫu ôn tập kiến thức, kiểm tra câu hỏi đáp án trực quan sinh động',
    showAvatar: true,
    avatarText: 'EDU',
    showTimestamp: true,
    timestampFormat: 'date',
    fontFamily: 'display',
    backgroundStyle: 'dots',
    roundedStyle: '3xl',
    shadowStyle: 'neon-teal',
    layout: 'grid-1',
    bgColor: '#09090b',
    cardBgColor: '#18181b',
    textColor: '#ffffff',
    secondaryTextColor: '#a1a1aa',
    accentColor: '#14b8a6', // teal-500
    borderColor: '#27272a',
    trendUpColor: '#10b981',
    trendDownColor: '#f43f5e',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Hộp Flashcard Điện Tử • Học Tập Hiệu Quả',
    flipConfig: {
      enabled: true,
      frontTitle: 'CÂU HỎI THỬ THÁCH KIẾN THỨC',
      frontSubtitle: 'Cấu trúc dữ liệu & Thuật toán',
      frontDescription: 'Độ phức tạp thời gian tốt nhất và tệ nhất của thuật toán sắp xếp nhanh (Quick Sort) là bao nhiêu?',
      frontIcon: 'GraduationCap',
      frontValue: 'Độ phức tạp Quick Sort?',
      frontFooterText: '👉 NHẤP VÀO THẺ ĐỂ LẬT XEM ĐÁP ÁN CHI TIẾT',
      backTitle: 'ĐÁP ÁN & GIẢI THÍCH CHI TIẾT',
      backSubtitle: 'Phân tích thuật toán sắp xếp',
      backDescription: 'Tốt nhất: O(n log n) khi việc phân hoạch luôn chia đôi mảng. Tệ nhất: O(n²) khi mảng đã sắp xếp và phần tử chốt được chọn là lớn nhất hoặc nhỏ nhất.',
      backIcon: 'Lightbulb',
      backValue: 'O(n log n) / O(n²)',
      backFooterText: '💡 Nhấp vào thẻ để xoay trở lại mặt câu hỏi'
    },
    metrics: []
  },
  {
    id: 'template-flip-portfolio',
    name: 'Thẻ Doanh Nghiệp & Cá Nhân (Flip)',
    title: 'HỒ SƠ ĐỐI TÁC CHUYÊN NGHIỆP',
    subtitle: 'Trình diễn hồ sơ năng lực thiết kế thương hiệu có mặt xoay độc đáo',
    showAvatar: true,
    avatarText: 'PRO',
    showTimestamp: false,
    timestampFormat: 'none',
    fontFamily: 'outfit',
    backgroundStyle: 'glass',
    roundedStyle: '2xl',
    shadowStyle: 'neon-rose',
    layout: 'grid-1',
    bgColor: '#1c1917',
    cardBgColor: '#292524',
    textColor: '#fafaf9',
    secondaryTextColor: '#a8a29e',
    accentColor: '#f43f5e', // rose-500
    borderColor: '#44403c',
    trendUpColor: '#10b981',
    trendDownColor: '#f43f5e',
    borderWidth: 1,
    showBranding: true,
    brandingText: 'Hồ sơ thiết kế sáng tạo • AI Interactive',
    flipConfig: {
      enabled: true,
      frontTitle: 'GIÁM ĐỐC NGHỆ THUẬT AI',
      frontSubtitle: 'Sáng tạo Không Giới Hạn',
      frontDescription: 'Hơn 8 năm quản lý chiến dịch hình ảnh số cho các tập đoàn đa quốc gia và hướng dẫn quy trình prompt nghệ thuật.',
      frontIcon: 'Sparkles',
      frontValue: 'Kenvin Trương Pro',
      frontFooterText: '👉 CLICK VÀO THẺ ĐỂ KHÁM PHÁ CHI TIẾT LIÊN HỆ',
      backTitle: 'MẠNG LƯỚI KẾT NỐI HOẠT ĐỘNG',
      backSubtitle: 'Liên hệ & Đặt lịch làm việc',
      backDescription: 'Đại sứ ArtTech Hà Nội & TP. HCM. Đạt 15+ cúp vàng danh giá. Địa chỉ làm việc trực tiếp: Quận 1, TP. Hồ Chí Minh.',
      backIcon: 'Briefcase',
      backValue: '15+ Cúp Vàng',
      backFooterText: '📞 Hotline: 0988.xxx.xxx | Email: art@aisector.vn'
    },
    metrics: []
  }
];

export const POPULAR_ICONS = [
  { name: 'TrendingUp', label: 'Tăng trưởng' },
  { name: 'TrendingDown', label: 'Giảm sút' },
  { name: 'DollarSign', label: 'Tiền tệ' },
  { name: 'Activity', label: 'Hoạt động' },
  { name: 'GraduationCap', label: 'Học thuật' },
  { name: 'BookOpen', label: 'Sách / Học tập' },
  { name: 'Award', label: 'Giải thưởng' },
  { name: 'Flame', label: 'Lửa / Động lực' },
  { name: 'HeartPulse', label: 'Sức khỏe' },
  { name: 'Moon', label: 'Giấc ngủ / Ban đêm' },
  { name: 'Sparkles', label: 'Sao sáng / Đặc sắc' },
  { name: 'Users', label: 'Người dùng / Nhóm' },
  { name: 'UserMinus', label: 'Rời bỏ / Giảm khách' },
  { name: 'Layers', label: 'Phân lớp / Hệ thống' },
  { name: 'Smile', label: 'Hài lòng' },
  { name: 'ShoppingBag', label: 'Mua sắm' },
  { name: 'Cpu', label: 'Công nghệ / AI' },
  { name: 'Shield', label: 'Bản mật / Bảo vệ' },
  { name: 'Clock', label: 'Thời gian' },
  { name: 'Target', label: 'Mục tiêu / KPI' },
  { name: 'Lightbulb', label: 'Ý tưởng' },
  { name: 'Briefcase', label: 'Công sở / Việc làm' },
  { name: 'Globe', label: 'Toàn cầu / Web' },
  { name: 'Zap', label: 'Sóng sét / Tốc độ' }
];
