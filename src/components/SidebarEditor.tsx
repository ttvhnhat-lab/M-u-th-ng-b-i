/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent } from 'react';
import { ScorecardConfig, ScorecardMetric, FontFamily, BackgroundStyle, RoundedStyle, ShadowStyle, CardLayout } from '../types';
import { THEME_PRESETS, CARD_TEMPLATES, POPULAR_ICONS } from '../data/templates';
import { DynamicIcon } from './DynamicIcon';

interface SidebarEditorProps {
  config: ScorecardConfig;
  onChangeConfig: (updated: Partial<ScorecardConfig>) => void;
  activeMetricId: string | null;
  onSelectMetric: (id: string | null) => void;
  onUpdateMetric: (id: string, updated: Partial<ScorecardMetric>) => void;
  onAddMetric: () => void;
  onDeleteMetric: (id: string) => void;
  onReset: () => void;
}

export function SidebarEditor({
  config,
  onChangeConfig,
  activeMetricId,
  onSelectMetric,
  onUpdateMetric,
  onAddMetric,
  onDeleteMetric,
  onReset
}: SidebarEditorProps) {
  const [activeTab, setActiveTab ] = useState<'templates' | 'general' | 'layout' | 'styling' | 'metrics' | 'sports' | 'social' | 'flip'>('templates');
  const [iconSearchQuery, setIconSearchQuery] = useState('');

  // Auto switch to metrics tab when a scorecard metric is selected (e.g. from the visual canvas preview or lists)
  useEffect(() => {
    if (activeMetricId) {
      setActiveTab('metrics');
    }
  }, [activeMetricId]);

  const handleUpdateSocialConfig = (updatedFields: Partial<NonNullable<typeof config.socialConfig>>) => {
    const currentSocialConfig = config.socialConfig || {
      enabled: false,
      authorName: 'Đội Ngũ Việt Nam',
      authorHandle: '@social_creative',
      authorAvatar: '✨',
      caption: 'Viết chú thích thương hiệu, caption sự kiện hay chiến dịch quảng bá tại đây...',
      likesCount: '412 lượt thích',
      commentsCount: '28 bình luận',
      cornerLogo: '💎',
      postImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    };
    onChangeConfig({
      socialConfig: {
        ...currentSocialConfig,
        ...updatedFields,
      } as any
    });
  };

  const handleSocialImageUpload = (e: ChangeEvent<HTMLInputElement>, fieldName: 'postImage' | 'authorAvatar' | 'cornerLogo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleUpdateSocialConfig({ [fieldName]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateFlipConfig = (updatedFields: Partial<NonNullable<typeof config.flipConfig>>) => {
    const currentFlipConfig = config.flipConfig || {
      enabled: false,
      frontTitle: 'CÂU HỎI THỬ THÁCH KIẾN THỨC',
      frontSubtitle: 'Cơ sở dữ liệu & Thuật toán',
      frontDescription: 'Độ phức tạp thời gian trung bình của thuật toán Tìm kiếm Nhị phân (Binary Search) là bao nhiêu?',
      frontIcon: 'GraduationCap',
      frontValue: 'Độ phức tạp Binary Search?',
      frontFooterText: '👉 NHẤP VÀO THẺ ĐỂ LẬT XEM ĐÁP ÁN',
      backTitle: 'ĐÁP ÁN CHÍNH XÁC',
      backSubtitle: 'Phân tích độ phức tạp thuật toán',
      backDescription: 'Độ phức tạp thời gian trung bình và tệ nhất là O(log n). Thuật toán hoạt động bằng cách chia đôi khoảng tìm kiếm sau mỗi bước, chỉ áp dụng trên mảng đã sắp xếp.',
      backIcon: 'Lightbulb',
      backValue: 'O(log n)',
      backFooterText: '💡 Nhấp vào thẻ để xoay trở lại mặt câu hỏi',
      isFlipped: false
    };
    onChangeConfig({
      flipConfig: {
        ...currentFlipConfig,
        ...updatedFields,
      } as any
    });
  };

  const handleUpdateSportsConfig = (updatedFields: Partial<NonNullable<typeof config.sportsConfig>>) => {
    const currentSportsConfig = config.sportsConfig || {
      enabled: false,
      teamAName: 'CÂU LẠC BỘ A',
      teamBName: 'CÂU LẠC BỘ B',
      teamALogo: '⚽',
      teamBLogo: '🛡️',
      scoreA: '0',
      scoreB: '0',
      matchDateTime: '14/06/2026 19:30',
      matchStatus: 'LIVE',
      leagueName: 'SUPER LEAGUE',
      leagueLogo: '🏆',
    };
    onChangeConfig({
      sportsConfig: {
        ...currentSportsConfig,
        ...updatedFields,
      } as any
    });
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>, fieldName: 'teamALogo' | 'teamBLogo' | 'leagueLogo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleUpdateSportsConfig({ [fieldName]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Selected metric object
  const activeMetric = config.metrics.find(m => m.id === activeMetricId) || null;

  // Filter icons based on query
  const filteredIcons = POPULAR_ICONS.filter(icon => 
    icon.name.toLowerCase().includes(iconSearchQuery.toLowerCase()) ||
    icon.label.toLowerCase().includes(iconSearchQuery.toLowerCase())
  );

  // Apply a theme preset to current card, keeping contents intact
  const handleApplyTheme = (preset: typeof THEME_PRESETS[0]) => {
    onChangeConfig({
      bgColor: preset.bgColor,
      cardBgColor: preset.cardBgColor,
      textColor: preset.textColor,
      secondaryTextColor: preset.secondaryTextColor,
      accentColor: preset.accentColor,
      borderColor: preset.borderColor,
    });
  };

  // Apply full layout template preset
  const handleApplyTemplate = (tpl: ScorecardConfig) => {
    // Generate fresh ids to dodge react key duplicate glitches if loaded multiple times
    const mintedMetrics = tpl.metrics.map((m, idx) => ({
      ...m,
      id: `metric-sync-${Date.now()}-${idx}`
    }));
    onChangeConfig({
      ...tpl,
      id: `saved-${Date.now()}`,
      metrics: mintedMetrics
    });
    // Reset active selection
    onSelectMetric(mintedMetrics[0].id);
  };

  return (
    <div className="w-full lg:w-[420px] bg-zinc-950/95 border-r lg:border-r-0 lg:border-l border-zinc-800 flex flex-col h-full overflow-hidden text-zinc-100">
      
      {/* Sidebar Navigation Tabs */}
      <div className="grid grid-cols-4 border-b border-zinc-805 bg-zinc-950 shrink-0 divide-x divide-y divide-zinc-900 border-t border-zinc-900 select-none">
        {[
          { id: 'templates', label: 'Mẫu Sẵn', icon: 'Sparkles' },
          { id: 'general', label: 'Nội Dung', icon: 'FileText' },
          { id: 'layout', label: 'Bố Cục', icon: 'Grid' },
          { id: 'flip', label: 'Thẻ Lật', icon: 'RotateCw' },
          { id: 'social', label: 'Mạng Xã Hội', icon: 'Send' },
          { id: 'sports', label: 'Thể Thao', icon: 'Trophy' },
          { id: 'metrics', label: 'Chỉ Số', icon: 'TrendingUp' },
          { id: 'styling', label: 'Thiết Kế', icon: 'Palette' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-1 text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-400 font-bold border-b-2 border-emerald-500'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 border-b-2 border-transparent'
              }`}
            >
              <DynamicIcon name={tab.icon} size={14} />
              <span className="text-[10px] font-bold leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Primary Editor Form (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* TAB 1: CARD TEMPLATES */}
        {activeTab === 'templates' && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-2">Thư Viện Mẫu Chuyên Nghiệp</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">Chọn một trong những mẫu thiết kế sẵn dưới đây để bắt đầu nhanh. Mọi chi tiết đều có thể tùy chỉnh về sau.</p>
            </div>

            <div className="grid gap-3">
              {CARD_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  id={`btn-tpl-${tpl.id}`}
                  onClick={() => handleApplyTemplate(tpl)}
                  className="w-full text-left p-4 rounded-xl border border-zinc-800 hover:border-emerald-500/70 bg-zinc-900/40 hover:bg-zinc-900 transition-all flex items-start gap-3 group cursor-pointer"
                >
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 text-emerald-400 transition-colors">
                    <DynamicIcon name={tpl.id.includes('bento') ? 'Layout' : tpl.id.includes('fitness') ? 'Flame' : tpl.id.includes('student') ? 'GraduationCap' : 'TrendingUp'} size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors uppercase tracking-wide flex items-center gap-1.5">
                      {tpl.name}
                      {tpl.id.includes('bento') && (
                        <span className="text-[8px] bg-emerald-500 text-zinc-950 font-bold px-1 rounded">ACTIVE</span>
                      )}
                    </h4>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{tpl.title}</p>
                    <div className="flex gap-2.5 mt-2 flex-wrap">
                      <span className="text-[9px] font-semibold bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono uppercase">
                        {tpl.layout}
                      </span>
                      <span className="text-[9px] font-semibold bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono uppercase">
                        {tpl.fontFamily}
                      </span>
                      <span className="text-[9px] font-semibold bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono uppercase">
                        {tpl.metrics.length} Metrics
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Bạn muốn làm mới từ đầu?</span>
              <button
                id="btn-reset-default"
                onClick={onReset}
                className="text-xs text-amber-500 hover:text-amber-400 font-semibold flex items-center gap-1 bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 cursor-pointer"
              >
                <DynamicIcon name="RotateCcw" size={12} />
                Đặt Lại Gốc
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: GENERAL INFORMATION */}
        {activeTab === 'general' && (
          <div className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wide border-b border-slate-800 pb-2">Nội dung Tiêu đề & Thông tin bổ sung</h3>
            
            {/* Title & Subtitle */}
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Tiêu Đề Báo Cáo</label>
                <input
                  type="text"
                  value={config.title}
                  onChange={(e) => onChangeConfig({ title: e.target.value })}
                  placeholder="e.g. BÁO CÁO DOANH THU THÁNG 6"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Mô Tả / Phụ Đề</label>
                <textarea
                  value={config.subtitle}
                  onChange={(e) => onChangeConfig({ subtitle: e.target.value })}
                  placeholder="e.g. So sánh chiến dịch marketing qua các năm..."
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-600 resize-none"
                />
              </div>
            </div>

            {/* Avatar / Brand Logo Section */}
            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <DynamicIcon name="Smile" size={14} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Logo / Avatar Viết Tắt</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.showAvatar}
                    onChange={(e) => onChangeConfig({ showAvatar: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                </label>
              </div>

              {config.showAvatar && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Kỳ tự viết tắt hiển thị</label>
                  <input
                    type="text"
                    maxLength={3}
                    value={config.avatarText}
                    onChange={(e) => onChangeConfig({ avatarText: e.target.value })}
                    className="w-20 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 text-center font-bold uppercase"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Hỗ trợ tối đa 3 ký tự viết tắt (e.g. CEO, KPI, HR).</p>
                </div>
              )}
            </div>

            {/* Date Configuration */}
            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <DynamicIcon name="Clock" size={14} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Thời Gian Báo Cáo</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.showTimestamp}
                    onChange={(e) => onChangeConfig({ showTimestamp: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                </label>
              </div>

              {config.showTimestamp && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Mốc thời gian hiển thị tùy ý</label>
                  <input
                    type="text"
                    value={config.customTimestamp || ''}
                    onChange={(e) => onChangeConfig({ customTimestamp: e.target.value })}
                    placeholder="Để trống để hiển thị tự động hôm nay..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Ví dụ: "Hôm nay", "Q2/2026", hoặc một ngày cố định.</p>
                </div>
              )}
            </div>

            {/* Branding / Badge Bottom */}
            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <DynamicIcon name="CheckSquare" size={14} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Chữ Ký Chân Trang</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.showBranding}
                    onChange={(e) => onChangeConfig({ showBranding: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                </label>
              </div>

              {config.showBranding && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Nội dung watermark phát hành</label>
                  <input
                    type="text"
                    value={config.brandingText}
                    onChange={(e) => onChangeConfig({ brandingText: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                  />
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: LAYOUT & STRUCTURAL GRID */}
        {activeTab === 'layout' && (
          <div className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wide border-b border-slate-800 pb-2">Cấu Hình Khung Hình & Sắp Xếp</h3>
            
            {/* Aspect Ratio Selector */}
            <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800/80 space-y-2.5">
              <label className="block text-xs font-bold text-emerald-400 uppercase tracking-wide">Tỷ Lệ Lưới Khung Hình (Instagram/Facebook 1:1)</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="btn-aspect-auto"
                  onClick={() => onChangeConfig({ aspectRatio: 'auto' })}
                  className={`py-1.5 px-2 text-center rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    config.aspectRatio !== 'square'
                      ? 'bg-emerald-500 border-emerald-400 text-zinc-950 font-bold shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <DynamicIcon name="Maximize" size={12} />
                  Mặc định (Tự do)
                </button>
                <button
                  type="button"
                  id="btn-aspect-square"
                  onClick={() => onChangeConfig({ aspectRatio: 'square' })}
                  className={`py-1.5 px-2 text-center rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    config.aspectRatio === 'square'
                      ? 'bg-emerald-500 border-emerald-400 text-zinc-950 font-bold shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <DynamicIcon name="Square" size={12} />
                  Vuông 1:1 (IG/FB)
                </button>
              </div>
              <p className="text-[9px] text-slate-500 leading-normal">Lựa chọn tỷ lệ vuông 1:1 tối ưu chuẩn xác kích thước vuông và vị trí khung ảnh cho các bài đăng mạng xã hội như Instagram, Facebook hoặc Zalo.</p>
            </div>
            
            {/* Grid Columns */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">Số lượng cột chính (Grid columns)</label>
              <div className="grid grid-cols-4 gap-2">
                {['grid-1', 'grid-2', 'grid-3', 'grid-4'].map((gridCode) => (
                  <button
                    key={gridCode}
                    id={`btn-col-${gridCode}`}
                    onClick={() => onChangeConfig({ layout: gridCode as CardLayout })}
                    className={`py-2 px-1 text-center rounded-lg border text-xs font-mono font-bold transition-all ${
                      config.layout === gridCode
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/10'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                    }`}
                  >
                    {gridCode.replace('grid-', '')} COT
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 mt-1.5">Tải lại bảng để xem cấu tạo số cột thay đổi tương ứng.</p>
            </div>

            {/* List of metrics & adding / deleting / reordering */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Danh Sách Thẻ Chỉ Số ({config.metrics.length})</span>
                <button
                  id="btn-add-metric-row"
                  onClick={onAddMetric}
                  className="text-[11px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-500 transition-colors"
                >
                  <DynamicIcon name="PlusCircle" size={12} />
                  Thêm Chỉ Số
                </button>
              </div>

              <div className="space-y-2 bg-slate-950/30 p-2.5 rounded-xl border border-slate-800/80">
                {config.metrics.map((metric, index) => {
                  const isActive = activeMetricId === metric.id;
                  return (
                    <div
                      key={metric.id}
                      onClick={() => {
                        onSelectMetric(metric.id);
                        setActiveTab('metrics');
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-all ${
                        isActive
                          ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 overflow-hidden truncate">
                        <div className="p-1 rounded bg-slate-800 shrink-0">
                          <DynamicIcon name={metric.iconName || 'HelpCircle'} size={12} />
                        </div>
                        <div className="truncate text-left">
                          <p className="text-[11px] font-bold truncate">{metric.title || 'Chưa đặt tên'}</p>
                          <p className="text-[10px] text-slate-500 font-mono italic">{metric.value || '--'}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0" onClick={e => e.stopPropagation()}>
                        <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-800 text-slate-400" title="Độ rộng thẻ">
                          {metric.colSpan} Cột
                        </span>
                        
                        <button
                          onClick={() => {
                            onSelectMetric(metric.id);
                            setActiveTab('metrics');
                          }}
                          className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white"
                          title="Sửa chi tiết"
                        >
                          <DynamicIcon name="Edit2" size={11} />
                        </button>
                        
                        {config.metrics.length > 1 && (
                          <button
                            onClick={() => onDeleteMetric(metric.id)}
                            className="p-1 hover:bg-rose-950 rounded text-slate-400 hover:text-rose-400"
                            title="Xóa thẻ"
                          >
                            <DynamicIcon name="Trash2" size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: METRICS DATA DETAIL (CRITICAL DYNAMIC CONTENT) */}
        {activeTab === 'metrics' && (
          <div className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wide border-b border-slate-800 pb-2">Chỉnh Sửa Chi Tiết Chỉ Số</h3>

            {!activeMetric ? (
              <div className="p-6 text-center bg-slate-950/40 rounded-xl border border-slate-800 flex flex-col items-center justify-center gap-2">
                <div className="p-3 bg-indigo-500/10 rounded-full text-indigo-400">
                  <DynamicIcon name="MousePointer" size={20} />
                </div>
                <h4 className="text-xs font-bold text-slate-300">Chưa Chọn Thẻ Chỉ Số</h4>
                <p className="text-[10px] text-slate-500 max-w-[200px] leading-relaxed">Hãy nhấp chuột trực tiếp lên một thẻ biểu đồ bất kỳ trên bản xem trước để cấu hình nội dung và tỷ lệ.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] font-bold text-emerald-500 font-mono bg-emerald-500/10 px-2 py-0.5 rounded uppercase tracking-wider">Đang hiệu chuẩn: {activeMetric.title || 'Chỉ số'}</span>
                  <button
                    onClick={() => onSelectMetric(null)}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-semibold uppercase"
                  >
                    Đóng
                  </button>
                </div>

                {/* Sub-form fields */}
                <div className="space-y-3 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-3.5">
                  
                  {/* Title and Huge score */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">Tên Nhãn Chỉ Số</label>
                    <input
                      type="text"
                      value={activeMetric.title}
                      onChange={(e) => onUpdateMetric(activeMetric.id, { title: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">Giá Trị Doanh Số (Format)</label>
                    <input
                      type="text"
                      value={activeMetric.value}
                      onChange={(e) => onUpdateMetric(activeMetric.id, { value: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono font-bold"
                    />
                  </div>

                  {/* Width spans inside Layout Columns */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">Độ Rộng Khung Thẻ (col-span)</label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {([1, 2, 3, 4] as const).map((span) => (
                        <button
                          key={span}
                          onClick={() => onUpdateMetric(activeMetric.id, { colSpan: span })}
                          className={`py-1 rounded text-[11px] font-bold font-mono ${
                            activeMetric.colSpan === span
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                          }`}
                        >
                          x{span}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Overriding Block Variant */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">Kiểu Hiển Thị Thẻ</label>
                    <select
                      value={activeMetric.blockVariant || 'card'}
                      onChange={(e) => onUpdateMetric(activeMetric.id, { blockVariant: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-200"
                    >
                      <option value="card">Thẻ tiêu chuẩn (Theo thiết kế)</option>
                      <option value="flat">Thẻ phẳng mịn (Trong suốt viền mỏng)</option>
                      <option value="accent">Thẻ highlight (Nổi bật màu chủ đạo)</option>
                      <option value="glow">Thẻ Neon Glow (Có ánh hào quang cực kỳ bắt mắt)</option>
                    </select>
                  </div>
                </div>

                {/* Growth and Trends indicators */}
                <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Xu Hướng Tăng Trưởng</span>
                    <select
                      value={activeMetric.changeDirection || 'neutral'}
                      onChange={(e) => onUpdateMetric(activeMetric.id, { changeDirection: e.target.value as any })}
                      className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200"
                    >
                      <option value="up">▲ Xu hướng Tăng</option>
                      <option value="down">▼ Xu hướng Giảm</option>
                      <option value="neutral">● Đứng yên / Trung lập</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Mức Biến Động (%)</label>
                    <input
                      type="text"
                      value={activeMetric.changeValue || ''}
                      onChange={(e) => onUpdateMetric(activeMetric.id, { changeValue: e.target.value })}
                      placeholder="e.g. +12.4% hoặc - $500"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                    />
                  </div>

                  {/* Inverted / Inverse target trend */}
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-300 block">Đảo ngược màu xu hướng</span>
                      <span className="text-[9px] text-slate-500">Giảm là tốt (e.g. chi phí, tỷ lệ lỗi)</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeMetric.isInverseTrend || false}
                        onChange={(e) => onUpdateMetric(activeMetric.id, { isInverseTrend: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                    </label>
                  </div>
                </div>

                {/* Progress Visual Bar */}
                <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Thanh Tiến Độ Trực Quan</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeMetric.showProgress || false}
                        onChange={(e) => onUpdateMetric(activeMetric.id, { showProgress: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                    </label>
                  </div>

                  {activeMetric.showProgress && (
                    <div className="space-y-2">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>Giá trị hiện tại:</span>
                        <span className="text-indigo-400 font-bold">{activeMetric.progressValue || 0}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={activeMetric.progressValue || 0}
                        onChange={(e) => onUpdateMetric(activeMetric.id, { progressValue: parseInt(e.target.value) })}
                        className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Dynamic Sparkline Type */}
                <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block">Biểu Đồ Sóng Xu Hướng Sparkline</span>
                  <div className="grid grid-cols-5 gap-1.5">
                    {([
                      { id: 'none', label: 'Tắt' },
                      { id: 'up', label: 'Tăng' },
                      { id: 'down', label: 'Giảm' },
                      { id: 'wave', label: 'Sóng' },
                      { id: 'peak', label: 'Đỉnh' },
                    ] as const).map((spk) => (
                      <button
                        key={spk.id}
                        onClick={() => onUpdateMetric(activeMetric.id, { sparkline: spk.id })}
                        className={`py-2 px-1 rounded text-[10px] font-semibold text-center leading-tight transition-all ${
                          (activeMetric.sparkline || 'none') === spk.id
                            ? 'bg-indigo-600 text-white font-bold'
                            : 'bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800'
                        }`}
                      >
                        {spk.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Icon selection & search and filter */}
                <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block">Chọn Icon Minh Họa Thẻ</span>
                  
                  <input
                    type="text"
                    value={iconSearchQuery}
                    onChange={(e) => setIconSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm icon (e.g. tiền, lửa, học)..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-600"
                  />

                  <div className="grid grid-cols-6 gap-2 max-h-[160px] overflow-y-auto bg-slate-950/60 p-2 rounded-lg scrollbar-thin border border-slate-800">
                    <button
                      onClick={() => onUpdateMetric(activeMetric.id, { iconName: 'none' })}
                      className={`p-2 rounded flex flex-col items-center justify-center border text-[10px] ${
                        !activeMetric.iconName || activeMetric.iconName === 'none'
                          ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400'
                          : 'bg-transparent border-slate-800 text-slate-400 hover:bg-slate-800/40'
                      }`}
                      title="Không dùng Icon"
                    >
                      <DynamicIcon name="XCircle" size={14} />
                    </button>

                    {filteredIcons.map((icon) => (
                      <button
                        key={icon.name}
                        onClick={() => onUpdateMetric(activeMetric.id, { iconName: icon.name })}
                        className={`p-2 rounded flex flex-col items-center justify-center border text-[10px] transition-all duration-150 ${
                          activeMetric.iconName === icon.name
                            ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400'
                            : 'bg-transparent border-slate-800/50 text-slate-400 hover:bg-slate-800/40'
                        }`}
                        title={icon.label}
                      >
                        <DynamicIcon name={icon.name} size={15} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Footer annotation support */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wide">Chú Thích / Mục Tiêu Chi Tiết (Chân thẻ)</label>
                  <input
                    type="text"
                    value={activeMetric.footerText || ''}
                    onChange={(e) => onUpdateMetric(activeMetric.id, { footerText: e.target.value })}
                    placeholder="e.g. Mục tiêu quý: $1.2M (Vượt KPI)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: SPORTS CONFIGURATION (BẢNG ĐIỂM THỂ THAO) */}
        {activeTab === 'sports' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wide">Cấu Hình Tỉ Số Thể Thao</h3>
                <p className="text-[11px] text-zinc-500 mt-1">Hiển thị bảng tỉ số trận đấu trực quan trung tâm</p>
              </div>
              
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.sportsConfig?.enabled || false}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    if (isChecked && !config.sportsConfig) {
                      onChangeConfig({
                        sportsConfig: {
                          enabled: true,
                          teamAName: 'CÂU LẠC BỘ A',
                          teamBName: 'CÂU LẠC BỘ B',
                          teamALogo: '⚽',
                          teamBLogo: '🛡️',
                          scoreA: '2',
                          scoreB: '1',
                          matchDateTime: '14/06/2026 19:30',
                          matchStatus: 'HIỆP 2 - PHÚT 84',
                          leagueName: 'AFF CHAMPIONSHIP',
                          leagueLogo: '🏆'
                        }
                      });
                    } else {
                      handleUpdateSportsConfig({ enabled: isChecked });
                    }
                  }}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-zinc-950 cursor-pointer" />
              </label>
            </div>

            {config.sportsConfig?.enabled ? (
              <div className="space-y-4">
                
                {/* League & Status Info */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">1. Giải Đấu & Trạng Thái</span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Tên Giải Đấu</label>
                      <input
                        type="text"
                        value={config.sportsConfig.leagueName || ''}
                        onChange={(e) => handleUpdateSportsConfig({ leagueName: e.target.value })}
                        placeholder="e.g. AFF CUP 2026"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Logo / Cúp (Emoji/Ảnh)</label>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={(!config.sportsConfig.leagueLogo?.startsWith('data:') && !config.sportsConfig.leagueLogo?.startsWith('http')) ? (config.sportsConfig.leagueLogo || '') : ''}
                          onChange={(e) => handleUpdateSportsConfig({ leagueLogo: e.target.value })}
                          placeholder="🏆, ⚽..."
                          className="w-12 bg-zinc-950 border border-zinc-800 rounded-lg text-center py-1 text-sm outline-none focus:border-emerald-500"
                          title="Gõ emoji hoặc cúp đại diện"
                        />
                        <label className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-center py-1.5 text-[10px] text-zinc-450 cursor-pointer font-bold select-none truncate">
                          TẢI LOGO
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleLogoUpload(e, 'leagueLogo')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Trạng Thái Live</label>
                      <input
                        type="text"
                        value={config.sportsConfig.matchStatus || ''}
                        onChange={(e) => handleUpdateSportsConfig({ matchStatus: e.target.value })}
                        placeholder="HIỆP 2 - PHÚT 84"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Ngày Giờ Thi Đấu</label>
                      <input
                        type="text"
                        value={config.sportsConfig.matchDateTime || ''}
                        onChange={(e) => handleUpdateSportsConfig({ matchDateTime: e.target.value })}
                        placeholder="14/06/2026 19:30"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Team A Customization */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">2. ĐỘI CHỦ NHÀ (ĐỘI A - TRÁI)</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1">TÊN ĐỘI BÓNG</label>
                      <input
                        type="text"
                        value={config.sportsConfig.teamAName || ''}
                        onChange={(e) => handleUpdateSportsConfig({ teamAName: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs font-bold text-zinc-200 uppercase outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">CỜ ĐỘI (EMOJI)</label>
                        <input
                          type="text"
                          value={(!config.sportsConfig.teamALogo?.startsWith('data:') && !config.sportsConfig.teamALogo?.startsWith('http')) ? (config.sportsConfig.teamALogo || '') : ''}
                          onChange={(e) => handleUpdateSportsConfig({ teamALogo: e.target.value })}
                          placeholder="Ví dụ: 🇻🇳, 🔥, 🔴"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-sm text-center outline-none focus:border-emerald-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">HOẶC TẢI ẢNH LOGO</label>
                        <label className="w-full h-[32px] flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer text-[10px] text-zinc-400 hover:bg-zinc-800 font-bold select-none text-center truncate px-1">
                          CHỌN LOGO FILE
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleLogoUpload(e, 'teamALogo')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1">ĐIỂM SỐ GHI ĐƯỢC</label>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            const val = Math.max(0, parseInt(config.sportsConfig?.scoreA || '0') - 1).toString();
                            handleUpdateSportsConfig({ scoreA: val });
                          }}
                          className="w-8 h-8 rounded bg-zinc-900 hover:bg-zinc-800 text-xs font-bold cursor-pointer flex items-center justify-center text-zinc-300"
                        >
                          -
                        </button>
                        <input
                          type="text"
                          value={config.sportsConfig.scoreA || '0'}
                          onChange={(e) => handleUpdateSportsConfig({ scoreA: e.target.value })}
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg py-1 text-center font-bold text-sm text-zinc-100"
                        />
                        <button 
                          onClick={() => {
                            const val = (parseInt(config.sportsConfig?.scoreA || '0') + 1).toString();
                            handleUpdateSportsConfig({ scoreA: val });
                          }}
                          className="w-8 h-8 rounded bg-zinc-900 hover:bg-zinc-800 text-xs font-bold cursor-pointer flex items-center justify-center text-zinc-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Team B Customization */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">3. ĐỘI KHÁCH (ĐỘI B - PHẢI)</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1">TÊN ĐỘI BÓNG</label>
                      <input
                        type="text"
                        value={config.sportsConfig.teamBName || ''}
                        onChange={(e) => handleUpdateSportsConfig({ teamBName: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs font-bold text-zinc-200 uppercase outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">CỜ ĐỘI (EMOJI)</label>
                        <input
                          type="text"
                          value={(!config.sportsConfig.teamBLogo?.startsWith('data:') && !config.sportsConfig.teamBLogo?.startsWith('http')) ? (config.sportsConfig.teamBLogo || '') : ''}
                          onChange={(e) => handleUpdateSportsConfig({ teamBLogo: e.target.value })}
                          placeholder="Ví dụ: 🇹🇭, 🦬, 🔵"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-sm text-center outline-none focus:border-emerald-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">HOẶC TẢI ẢNH LOGO</label>
                        <label className="w-full h-[32px] flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer text-[10px] text-zinc-400 hover:bg-zinc-800 font-bold select-none text-center truncate px-1">
                          CHỌN LOGO FILE
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleLogoUpload(e, 'teamBLogo')}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1">ĐIỂM SỐ GHI ĐƯỢC</label>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            const val = Math.max(0, parseInt(config.sportsConfig?.scoreB || '0') - 1).toString();
                            handleUpdateSportsConfig({ scoreB: val });
                          }}
                          className="w-8 h-8 rounded bg-zinc-900 hover:bg-zinc-800 text-xs font-bold cursor-pointer flex items-center justify-center text-zinc-300"
                        >
                          -
                        </button>
                        <input
                          type="text"
                          value={config.sportsConfig.scoreB || '0'}
                          onChange={(e) => handleUpdateSportsConfig({ scoreB: e.target.value })}
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg py-1 text-center font-bold text-sm text-zinc-100"
                        />
                        <button 
                          onClick={() => {
                            const val = (parseInt(config.sportsConfig?.scoreB || '0') + 1).toString();
                            handleUpdateSportsConfig({ scoreB: val });
                          }}
                          className="w-8 h-8 rounded bg-zinc-900 hover:bg-zinc-800 text-xs font-bold cursor-pointer flex items-center justify-center text-zinc-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center bg-zinc-950/45 rounded-xl border border-zinc-850 border-dashed text-zinc-400 space-y-3">
                <div className="w-10 h-10 rounded-full bg-zinc-900/80 flex items-center justify-center mx-auto text-zinc-500">
                  <DynamicIcon name="Sparkles" size={18} />
                </div>
                <p className="text-xs font-bold text-zinc-300">Tính năng Score Tỉ Số Thể Thao đang Tắt</p>
                <p className="text-[10px] text-zinc-500 leading-relaxed">Hãy bật nút gạt ở góc trên bên phải để bắt đầu thiết kế thẻ điểm, xem kết quả live cho trận đấu của bạn và tải ảnh thành phẩm cực chất!</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: SOCIAL MEDIA CONFIGURATION (THẺ TRUYỀN THÔNG) */}
        {activeTab === 'social' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wide">Thẻ Truyền Thông Social</h3>
                <p className="text-[11px] text-zinc-500 mt-1">Đăng ảnh, caption tiếng Việt & đính kèm logo góc</p>
              </div>
              
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.socialConfig?.enabled || false}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    if (isChecked && !config.socialConfig) {
                      onChangeConfig({
                        socialConfig: {
                          enabled: true,
                          authorName: 'Scorecard Studio Pro',
                          authorHandle: '@scorecard_studio_vn',
                          authorAvatar: '✨',
                          caption: 'Chào mừng bạn đến với phiên bản thiết kế Thẻ Social đa năng cao cấp! Giờ đây bạn có thể thoải mái tải lên cờ/logo thương hiệu cá nhân ở góc, chèn hình ảnh sự nghiệp hay ảnh chiến dịch sắc nét bên dưới, viết thông điệp truyền tải bằng tiếng Việt Unicode chuẩn chỉnh không sợ lỗi phông chữ. Nhấp tải ảnh PNG siêu nét để đăng ngay lên Facebook, LinkedIn, Zalo nào! 🚀🍀 #ScorecardStudio #Vietnamese #SocialDesign',
                          postImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
                          cornerLogo: '💎',
                          likesCount: '4,285 lượt thích',
                          commentsCount: '198 bình luận'
                        }
                      });
                    } else {
                      handleUpdateSocialConfig({ enabled: isChecked });
                    }
                  }}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-zinc-950 cursor-pointer" />
              </label>
            </div>

            {config.socialConfig?.enabled ? (
              <div className="space-y-4">
                
                {/* Section 1: Post Visual Image Upload & Setup */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">1. Ảnh Minh Họa Bài Đăng</span>
                  
                  <div>
                    <label className="block text-[10px] font-semibold text-zinc-400 mb-1.5 uppercase">Tải hình ảnh trực tiếp (Đăng ảnh)</label>
                    <label className="w-full flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/70 p-3 rounded-xl cursor-pointer transition-colors text-center">
                      <DynamicIcon name="UploadCloud" size={20} className="text-emerald-500 mb-1" />
                      <span className="text-[11px] font-bold text-zinc-200">Chọn file ảnh đăng mặt thẻ</span>
                      <span className="text-[9px] text-zinc-500 mt-0.5">JPEG, PNG, WEBP, GIF, base64</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSocialImageUpload(e, 'postImage')}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Hoặc dán URL ảnh có sẵn</label>
                    <input
                      type="text"
                      value={config.socialConfig.postImage || ''}
                      onChange={(e) => handleUpdateSocialConfig({ postImage: e.target.value })}
                      placeholder="Dán link ảnh https://images.unsplash.com/..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Section 2: Post Caption Text (Vietnamese Unicode) */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">2. Chú Thích / Caption (Tiếng Việt)</span>
                  
                  <div>
                    <textarea
                      rows={5}
                      value={config.socialConfig.caption || ''}
                      onChange={(e) => handleUpdateSocialConfig({ caption: e.target.value })}
                      placeholder="Nhập nội dung bài đăng chuẩn chỉnh tiếng Việt Unicode..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-200 outline-none focus:border-emerald-500 resize-y"
                    />
                  </div>
                </div>

                {/* Section 3: Author details & Corner logo */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">3. Tác Giả & Logo Nhận Diện</span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Tên Tác Giả</label>
                      <input
                        type="text"
                        value={config.socialConfig.authorName || ''}
                        onChange={(e) => handleUpdateSocialConfig({ authorName: e.target.value })}
                        placeholder="e.g. BTC Giải Đấu"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Handle Tác Giả</label>
                      <input
                        type="text"
                        value={config.socialConfig.authorHandle || ''}
                        onChange={(e) => handleUpdateSocialConfig({ authorHandle: e.target.value })}
                        placeholder="e.g. @btc_giai_dau"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Avatar Tác Giả (Emoji)</label>
                      <input
                        type="text"
                        value={(!config.socialConfig.authorAvatar?.startsWith('data:') && !config.socialConfig.authorAvatar?.startsWith('http')) ? (config.socialConfig.authorAvatar || '') : ''}
                        onChange={(e) => handleUpdateSocialConfig({ authorAvatar: e.target.value })}
                        placeholder="👑, ✨, ⚽..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-center text-sm outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Hoặc tải ảnh Avatar</label>
                      <label className="w-full h-[32px] flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer text-[10px] text-zinc-400 hover:bg-zinc-800 font-bold select-none text-center truncate px-2">
                        Tải Avatar File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleSocialImageUpload(e, 'authorAvatar')}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Logo ở góc (Emoji)</label>
                      <input
                        type="text"
                        value={(!config.socialConfig.cornerLogo?.startsWith('data:') && !config.socialConfig.cornerLogo?.startsWith('http')) ? (config.socialConfig.cornerLogo || '') : ''}
                        onChange={(e) => handleUpdateSocialConfig({ cornerLogo: e.target.value })}
                        placeholder="🏆, ⚽, 💎..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-center text-sm outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Hoặc tải ảnh Logo</label>
                      <label className="w-full h-[32px] flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer text-[10px] text-zinc-400 hover:bg-zinc-800 font-bold select-none text-center truncate px-2">
                        CHỌN LOGO GÓC
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleSocialImageUpload(e, 'cornerLogo')}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Section 4: Interaction Metrics Numbers */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">4. Chỉ Số Tương Tác Giả Lập</span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Số lượt thích</label>
                      <input
                        type="text"
                        value={config.socialConfig.likesCount || ''}
                        onChange={(e) => handleUpdateSocialConfig({ likesCount: e.target.value })}
                        placeholder="e.g. 1,452 lượt thích"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-1 uppercase">Số bình luận</label>
                      <input
                        type="text"
                        value={config.socialConfig.commentsCount || ''}
                        onChange={(e) => handleUpdateSocialConfig({ commentsCount: e.target.value })}
                        placeholder="e.g. 98 bình luận"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center bg-zinc-950/45 rounded-xl border border-zinc-850 border-dashed text-zinc-400 space-y-3">
                <div className="w-10 h-10 rounded-full bg-zinc-900/80 flex items-center justify-center mx-auto text-zinc-500">
                  <DynamicIcon name="Sparkles" size={18} />
                </div>
                <p className="text-xs font-bold text-zinc-300">Tính năng Thẻ Social đang Tắt</p>
                <p className="text-[10px] text-zinc-500 leading-relaxed">Hãy bật nút gạt ở góc trên bên phải để bắt đầu thêm ảnh đăng, đính caption hấp dẫn và chèn biểu trưng nhận diện thương hiệu vào góc mặt thẻ!</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 8: FLIP CARD CONFIGURATION (THÈ LẬT) */}
        {activeTab === 'flip' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wide">Cấu Hình Thẻ Lật 3D</h3>
                <p className="text-[11px] text-zinc-500 mt-1">Thiết kế thẻ đố vui, flashcard hoặc hồ sơ xoay hai mặt</p>
              </div>
              
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.flipConfig?.enabled || false}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    if (isChecked && !config.flipConfig) {
                      onChangeConfig({
                        flipConfig: {
                          enabled: true,
                          frontTitle: 'CÂU HỎI THỬ THÁCH KIẾN THỨC',
                          frontSubtitle: 'Cơ sở dữ liệu & Thuật toán',
                          frontDescription: 'Độ phức tạp thời gian trung bình của thuật toán Tìm kiếm Nhị phân (Binary Search) là bao nhiêu?',
                          frontIcon: 'GraduationCap',
                          frontValue: 'Độ phức tạp Binary Search?',
                          frontFooterText: '👉 NHẤP VÀO THẺ ĐỂ LẬT XEM ĐÁP ÁN',
                          backTitle: 'ĐÁP ÁN CHÍNH XÁC',
                          backSubtitle: 'Phân tích độ phức tạp thuật toán',
                          backDescription: 'Độ phức tạp thời gian trung bình và tệ nhất là O(log n). Thuật toán hoạt động bằng cách chia đôi khoảng tìm kiếm sau mỗi bước, chỉ áp dụng trên mảng đã sắp xếp.',
                          backIcon: 'Lightbulb',
                          backValue: 'O(log n)',
                          backFooterText: '💡 Nhấp vào thẻ để xoay trở lại mặt câu hỏi',
                          isFlipped: false
                        }
                      });
                    } else {
                      handleUpdateFlipConfig({ enabled: isChecked });
                    }
                  }}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-350 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-zinc-950 cursor-pointer" />
              </label>
            </div>

            {config.flipConfig?.enabled ? (
              <div className="space-y-4">
                
                {/* State simulation preview control button */}
                <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-805 flex items-center justify-between">
                  <span className="text-xs text-zinc-300 font-medium">Trạng thái hiện tại: <span className="text-emerald-450 font-bold">{config.flipConfig.isFlipped ? 'MẮT SAU' : 'MẶT TRƯỚC'}</span></span>
                  <button
                    onClick={() => handleUpdateFlipConfig({ isFlipped: !config.flipConfig?.isFlipped })}
                    className="flex items-center gap-1.5 px-3 py-1 bg-zinc-805 hover:bg-zinc-700 text-[11px] font-bold text-zinc-200 rounded-lg cursor-pointer"
                  >
                    <DynamicIcon name="RotateCw" size={12} />
                    Xoay Thử Thẻ
                  </button>
                </div>

                {/* FRONT FACE CUSTOMIZATION PANEL */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-wider block">1. Cấu Hình Mặt Trước (Front Side)</span>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Tiêu đề mặt trước</label>
                      <input
                        type="text"
                        value={config.flipConfig.frontTitle || ''}
                        onChange={(e) => handleUpdateFlipConfig({ frontTitle: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-teal-500"
                        placeholder="Tiêu đề trên cùng..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Mô tả phụ mặt trước</label>
                      <input
                        type="text"
                        value={config.flipConfig.frontSubtitle || ''}
                        onChange={(e) => handleUpdateFlipConfig({ frontSubtitle: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-teal-500"
                        placeholder="Chủ đề, danh ca, lĩnh vực..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-455 mb-1 uppercase">Từ khóa / Đố vui chính</label>
                        <input
                          type="text"
                          value={config.flipConfig.frontValue || ''}
                          onChange={(e) => handleUpdateFlipConfig({ frontValue: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs font-bold text-zinc-200 outline-none focus:border-teal-500"
                          placeholder="Chữ hoặc số to ở giữa..."
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-455 mb-1 uppercase">Biểu tượng mặt trước</label>
                        <select
                          value={config.flipConfig.frontIcon || 'GraduationCap'}
                          onChange={(e) => handleUpdateFlipConfig({ frontIcon: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-zinc-300 outline-none focus:border-teal-500 bg-zinc-900"
                        >
                          <option value="GraduationCap">🎓 Graduation</option>
                          <option value="Sparkles">✨ Sparkles</option>
                          <option value="BookOpen">📖 Book</option>
                          <option value="Activity">⚡ Activity</option>
                          <option value="Flame">🔥 Flame</option>
                          <option value="Briefcase">💼 Portfolio</option>
                          <option value="HeartPulse">❤️ Health</option>
                          <option value="Lightbulb">💡 Idea</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Nội dung câu hỏi / Giải thích mặt trước</label>
                      <textarea
                        rows={3}
                        value={config.flipConfig.frontDescription || ''}
                        onChange={(e) => handleUpdateFlipConfig({ frontDescription: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-zinc-200 outline-none focus:border-teal-500 resize-none"
                        placeholder="Viết nội dung đầy đủ của câu hỏi hoặc thông điệp chính..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Dòng chữ gợi ý mặt trước</label>
                      <input
                        type="text"
                        value={config.flipConfig.frontFooterText || ''}
                        onChange={(e) => handleUpdateFlipConfig({ frontFooterText: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-teal-500"
                        placeholder="👉 NHẤP VÀO THẺ ĐỂ LẬT XEM ĐÁP ÁN..."
                      />
                    </div>
                  </div>
                </div>

                {/* BACK FACE CUSTOMIZATION PANEL */}
                <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-805 space-y-3">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block">2. Cấu HÌnh Mặt Sau (Back Side)</span>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Tiêu đề mặt sau</label>
                      <input
                        type="text"
                        value={config.flipConfig.backTitle || ''}
                        onChange={(e) => handleUpdateFlipConfig({ backTitle: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-indigo-500"
                        placeholder="Tiêu đề trên cùng mặt sau..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Mô tả phụ mặt sau</label>
                      <input
                        type="text"
                        value={config.flipConfig.backSubtitle || ''}
                        onChange={(e) => handleUpdateFlipConfig({ backSubtitle: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-indigo-500"
                        placeholder="Phân tích, chi tiết..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-455 mb-1 uppercase">Từ khóa / Đáp số mặt sau</label>
                        <input
                          type="text"
                          value={config.flipConfig.backValue || ''}
                          onChange={(e) => handleUpdateFlipConfig({ backValue: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs font-bold text-zinc-200 outline-none focus:border-indigo-500"
                          placeholder="Chữ hoặc số to ở giữa..."
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-zinc-455 mb-1 uppercase">Biểu tượng mặt sau</label>
                        <select
                          value={config.flipConfig.backIcon || 'Lightbulb'}
                          onChange={(e) => handleUpdateFlipConfig({ backIcon: e.target.value })}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-zinc-300 outline-none focus:border-indigo-500 bg-zinc-900"
                        >
                          <option value="Lightbulb">💡 Idea / Answer</option>
                          <option value="GraduationCap">🎓 Graduation</option>
                          <option value="Sparkles">✨ Sparkles</option>
                          <option value="BookOpen">📖 Book</option>
                          <option value="Activity">⚡ Activity</option>
                          <option value="Flame">🔥 Flame</option>
                          <option value="Briefcase">💼 Portfolio</option>
                          <option value="HeartPulse">❤️ Health</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Nội dung chi tiết / Giải nghĩa mặt sau</label>
                      <textarea
                        rows={3}
                        value={config.flipConfig.backDescription || ''}
                        onChange={(e) => handleUpdateFlipConfig({ backDescription: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-zinc-200 outline-none focus:border-indigo-500 resize-none"
                        placeholder="Viết lời giải thích chi tiết, đáp án hoàn chỉnh cho câu đố..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-450 mb-1 uppercase">Dòng chữ gợi ý mặt sau</label>
                      <input
                        type="text"
                        value={config.flipConfig.backFooterText || ''}
                        onChange={(e) => handleUpdateFlipConfig({ backFooterText: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-indigo-500"
                        placeholder="💡 NHẤP VÀO THẺ ĐỂ QUAY LẠI MẶT CÂU HỎI..."
                      />
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center bg-zinc-950/45 rounded-xl border border-zinc-850 border-dashed text-zinc-400 space-y-3">
                <div className="w-10 h-10 rounded-full bg-zinc-900/80 flex items-center justify-center mx-auto text-zinc-500">
                  <DynamicIcon name="RotateCw" size={18} />
                </div>
                <p className="text-xs font-bold text-zinc-300">Tính năng Thẻ Lật đang Tắt</p>
                <p className="text-[10px] text-zinc-500 leading-relaxed">Hãy kích hoạt nút gạt ở góc bên phải trên cùng để bắt đầu tạo thiết kế thẻ lật 3D hai mặt xoay vô cùng sinh động!</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: ADVANCED STYLE & THEME CUSTOMIZER */}
        {activeTab === 'styling' && (
          <div className="space-y-5 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wide border-b border-slate-800 pb-2">Thiết Kế Mỹ Thuật & Sơ Đồ Màu Sắc</h3>

            {/* Quick palette application */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Phối Màu Preset Nhanh</span>
              <div className="grid grid-cols-2 gap-2">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleApplyTheme(preset)}
                    className="flex flex-col p-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl text-left transition-all"
                  >
                    <span className="text-[10px] font-bold text-slate-300 mb-2 truncate">{preset.name}</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: preset.bgColor }} title="Nền" />
                      <div className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: preset.cardBgColor }} title="Thẻ" />
                      <div className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: preset.accentColor }} title="Nhấn" />
                      <div className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: preset.textColor }} title="Chữ" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Family selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Kiểu Font Chữ Mỹ Thuật</label>
              <select
                value={config.fontFamily}
                onChange={(e) => onChangeConfig({ fontFamily: e.target.value as FontFamily })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-semibold"
              >
                <option value="sans">Inter (Sans-serif - Thanh lịch & Hiện đại)</option>
                <option value="display">Space Grotesk (Display - Độc đáo & Công nghệ)</option>
                <option value="outfit">Outfit (Outfit - Thời thượng & Tròn mềm)</option>
                <option value="serif">Playfair Display (Serif - Cổ điển & Sang trọng)</option>
                <option value="mono">JetBrains Mono (Monospace - Lập trình & Kỹ thuật)</option>
              </select>
            </div>

            {/* Background Style options */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Họa Tiết Background Nền</label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'solid', label: 'Tối Giản' },
                  { id: 'gradient', label: 'Gradient' },
                  { id: 'dots', label: 'Chấm Dot' },
                  { id: 'lines', label: 'Kẻ Ô Lưới' },
                  { id: 'glass', label: 'Kính mờ' },
                ].map((pat) => (
                  <button
                    key={pat.id}
                    onClick={() => onChangeConfig({ backgroundStyle: pat.id as BackgroundStyle })}
                    className={`py-1.5 rounded text-[10px] text-center font-bold tracking-wide transition-all ${
                      config.backgroundStyle === pat.id
                        ? 'bg-indigo-600 text-white shadow shadow-indigo-600/15'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {pat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Advanced color sliders */}
            <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest block border-b border-slate-800 pb-1.5">Bảng Màu Tùy Chỉnh Chi Tiết</span>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU NỀN TRANG BẢNG</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.bgColor}
                      onChange={(e) => onChangeConfig({ bgColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.bgColor}
                      onChange={(e) => onChangeConfig({ bgColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU NỀN CÁC THẺ CARD</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.cardBgColor}
                      onChange={(e) => onChangeConfig({ cardBgColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.cardBgColor}
                      onChange={(e) => onChangeConfig({ cardBgColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU CHỮ CHỦ ĐẠO</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.textColor}
                      onChange={(e) => onChangeConfig({ textColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.textColor}
                      onChange={(e) => onChangeConfig({ textColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU CHỮ THỨ CẤP</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.secondaryTextColor}
                      onChange={(e) => onChangeConfig({ secondaryTextColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.secondaryTextColor}
                      onChange={(e) => onChangeConfig({ secondaryTextColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU ĐIỂM NHẤN (ACCENT)</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.accentColor}
                      onChange={(e) => onChangeConfig({ accentColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.accentColor}
                      onChange={(e) => onChangeConfig({ accentColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-1">MÀU VIỀN THẺ KHUNG</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={config.borderColor}
                      onChange={(e) => onChangeConfig({ borderColor: e.target.value })}
                      className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                    />
                    <input
                      type="text"
                      value={config.borderColor}
                      onChange={(e) => onChangeConfig({ borderColor: e.target.value })}
                      className="w-full bg-slate-950 text-[10px] font-mono border border-slate-800/80 rounded px-1 text-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Border Width & Rounded style settings */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Đường Viền Khung (px)</label>
                <div className="grid grid-cols-4 gap-1">
                  {[0, 1, 2, 4].map((width) => (
                    <button
                      key={width}
                      onClick={() => onChangeConfig({ borderWidth: width })}
                      className={`py-1 text-center text-xs font-mono font-bold rounded-lg border transition-all ${
                        config.borderWidth === width
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      {width}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Góc Bo Khung viền</label>
                <select
                  value={config.roundedStyle}
                  onChange={(e) => onChangeConfig({ roundedStyle: e.target.value as RoundedStyle })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200"
                >
                  <option value="none">Sắc nhọn (0px)</option>
                  <option value="sm">Nhỏ gọn (6px)</option>
                  <option value="md">Trung bình (12px)</option>
                  <option value="lg">Rộng (18px)</option>
                  <option value="xl">Bầu dục (24px)</option>
                  <option value="2xl">Cực đại (32px)</option>
                  <option value="3xl">Siêu tròn (40px)</option>
                </select>
              </div>
            </div>

            {/* Glowing Effects & Shadows */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Hiệu Ứng Bóng & Phát Quang Neon</label>
              <select
                value={config.shadowStyle}
                onChange={(e) => onChangeConfig({ shadowStyle: e.target.value as ShadowStyle })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="none">Không đổ bóng (Phẳng hoàn toàn)</option>
                <option value="soft">Bóng đổ mềm (Hiện đại mềm mại)</option>
                <option value="hard">Bóng 3D Brutalist (Nổi quật khởi Retro)</option>
                <option value="glow">Ánh sáng dịu (Glow) thanh tao</option>
                <option value="neon-teal">Phát quang Neon Cyan phong cách Tech</option>
                <option value="neon-rose">Phát quang Neon Rose phá cách</option>
                <option value="neon-amber">Phát quang Neon Amber thượng lưu</option>
              </select>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
