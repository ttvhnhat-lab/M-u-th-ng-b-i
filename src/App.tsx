/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import * as htmlToImage from 'html-to-image';
import { ScorecardConfig, ScorecardMetric } from './types';
import { CARD_TEMPLATES } from './data/templates';
import { ScorecardPreview } from './components/ScorecardPreview';
import { SidebarEditor } from './components/SidebarEditor';
import { DynamicIcon } from './components/DynamicIcon';

const LOCAL_STORAGE_KEY = 'scorecard-designer-configs';
const SAVED_DESIGNS_KEY = 'scorecard-designer-saved-slots';

function generateEmbedHTML(config: ScorecardConfig): string {
  const fontStack = {
    sans: 'system-ui, -apple-system, sans-serif',
    display: '"Space Grotesk", sans-serif',
    outfit: '"Outfit", sans-serif',
    serif: '"Playfair Display", serif',
    mono: '"JetBrains Mono", monospace'
  }[config.fontFamily || 'sans'];

  const shadowCss = {
    none: 'none',
    soft: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    hard: '4px 4px 0px 0px rgba(0,0,0,1)',
    glow: '0 8px 30px rgba(0,0,0,0.12)',
    'neon-teal': '0 0 20px rgba(6,182,212,0.3)',
    'neon-rose': '0 0 20px rgba(244,63,94,0.3)',
    'neon-amber': '0 0 20px rgba(251,191,36,0.3)',
  }[config.shadowStyle || 'none'];

  const roundedPx = {
    none: '0px',
    sm: '6px',
    md: '12px',
    lg: '18px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '40px',
  }[config.roundedStyle || 'xl'];

  // Metrics blocks compilation
  const metricsHTML = config.metrics.map(m => {
    const isFilled = m.blockVariant === 'filled';
    const isGlow = m.blockVariant === 'glow';
    const isAccent = m.blockVariant === 'accent';
    
    let blockBg = config.cardBgColor;
    let blockText = config.textColor;
    let blockSecText = config.secondaryTextColor;
    let blockBorder = config.borderColor;
    
    if (isFilled) {
      blockBg = config.accentColor;
      blockText = '#ffffff';
      blockSecText = 'rgba(255,255,255,0.85)';
      blockBorder = 'transparent';
    } else if (isGlow) {
      blockBg = `${config.accentColor}10`;
      blockBorder = `${config.accentColor}30`;
    } else if (isAccent) {
      blockBorder = config.accentColor;
    }

    const progressValue = m.progressValue ?? 50;
    const progressBlock = m.showProgress ? `
      <div style="margin-top: 12px; width: 100%;">
        <div style="display: flex; justify-content: space-between; font-size: 10px; margin-bottom: 4px; font-weight: 600; color: ${blockSecText};">
          <span>Tiến độ</span>
          <span>${progressValue}%</span>
        </div>
        <div style="width: 100%; height: 6px; border-radius: 999px; overflow: hidden; background-color: rgba(255,255,255,0.15);">
          <div style="width: ${progressValue}%; height: 100%; border-radius: 999px; background-color: ${isFilled ? '#ffffff' : config.accentColor};"></div>
        </div>
      </div>
    ` : '';

    const changeBadge = m.changeValue ? `
      <span style="display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background-color: ${m.changeDirection === 'up' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; color: ${m.changeDirection === 'up' ? config.trendUpColor : config.trendDownColor};">
        ${m.changeDirection === 'up' ? '▲' : m.changeDirection === 'down' ? '▼' : '•'} ${m.changeValue}
      </span>
    ` : '';

    return `
      <div style="background-color: ${blockBg}; border: 1px solid ${blockBorder}; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${blockSecText}; line-height: 1.4;">${m.title}</span>
          ${changeBadge}
        </div>
        <div style="font-size: 20px; font-weight: 800; color: ${blockText}; font-family: ${fontStack}; margin-bottom: 4px;">${m.value}</div>
        ${progressBlock}
        ${m.footerText ? `<div style="font-size: 10px; color: ${blockSecText}; margin-top: 8px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 8px;">${m.footerText}</div>` : ''}
      </div>
    `;
  }).join('');

  // Sports match component compilation
  let sportsHTML = '';
  if (config.sportsConfig?.enabled) {
    const sc = config.sportsConfig;
    sportsHTML = `
      <div style="background-color: ${config.cardBgColor}; border: 1px solid ${config.borderColor}; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; align-items: center; margin-bottom: 24px; font-family: ${fontStack}; text-align: center;">
        <div style="display: flex; justify-content: space-between; width: 100%; font-size: 10px; font-weight: bold; font-family: monospace; opacity: 0.7; margin-bottom: 12px; color: ${config.secondaryTextColor};">
          <span>🏆 ${sc.leagueName || 'COMPETITION'}</span>
          <span style="color: ${config.accentColor};">${sc.matchStatus || 'LIVE'}</span>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-around; width: 100%; gap: 16px;">
          <div style="text-align: center; flex: 1;">
            <div style="font-size: 24px; margin-bottom: 4px;">${sc.teamALogo || '⚽'}</div>
            <div style="font-size: 12px; font-weight: 900; color: ${config.textColor}; text-transform: uppercase;">${sc.teamAName}</div>
          </div>
          <div style="font-size: 32px; font-weight: 900; color: ${config.textColor}; letter-spacing: -1px;">
            ${sc.scoreA} : ${sc.scoreB}
          </div>
          <div style="text-align: center; flex: 1;">
            <div style="font-size: 24px; margin-bottom: 4px;">${sc.teamBLogo || '🛡️'}</div>
            <div style="font-size: 12px; font-weight: 900; color: ${config.textColor}; text-transform: uppercase;">${sc.teamBName}</div>
          </div>
        </div>
      </div>
    `;
  }

  // Social config component compilation
  let socialHTML = '';
  if (config.socialConfig?.enabled) {
    const soc = config.socialConfig;
    socialHTML = `
      <div style="background-color: ${config.cardBgColor}; border: 1px solid ${config.borderColor}; border-radius: 16px; padding: 20px; text-align: left; margin-bottom: 24px; color: ${config.textColor};">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 20px;">${soc.authorAvatar || '✨'}</span>
            <div>
              <div style="font-size: 12px; font-weight: bold; color: ${config.textColor};">${soc.authorName}</div>
              <div style="font-size: 10px; color: ${config.secondaryTextColor};">${soc.authorHandle}</div>
            </div>
          </div>
          <span style="font-size: 18px;">${soc.cornerLogo || ''}</span>
        </div>
        <p style="font-size: 12.5px; opacity: 0.95; line-height: 1.6; margin-bottom: 12px; white-space: pre-wrap;">${soc.caption}</p>
        ${soc.postImage ? `
          <div style="width: 100%; border-radius: 12px; overflow: hidden; margin-bottom: 12px; max-height: 280px; background-color: rgba(0,0,0,0.15);">
            <img src="${soc.postImage}" alt="Visual" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
        ` : ''}
        <div style="display: flex; justify-content: space-between; font-size: 10px; opacity: 0.7; color: ${config.secondaryTextColor}; border-top: 1px dotted rgba(255,255,255,0.08); padding-top: 10px;">
          <span>❤️ ${soc.likesCount || '0 Likes'}</span>
          <span>💬 ${soc.commentsCount || '0 Comments'}</span>
        </div>
      </div>
    `;
  }

  const gridClass = config.layout || 'grid-3';
  let gridStyle = 'grid-template-columns: repeat(3, 1fr);';
  if (gridClass === 'grid-1') gridStyle = 'grid-template-columns: 1fr;';
  if (gridClass === 'grid-2') gridStyle = 'grid-template-columns: repeat(2, 1fr);';
  if (gridClass === 'grid-4') gridStyle = 'grid-template-columns: repeat(4, 1fr);';

  // Responsive breakpoints added using standalone style query
  const aspectSquareStyle = config.aspectRatio === 'square' ? 'aspect-ratio: 1 / 1; display: flex; flex-direction: column; justify-content: space-between;' : '';

  return `<!-- Mẫu Nhúng Scorecard Web Widget cấu hình chuyên nghiệp -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;700;800&family=Outfit:wght@400;600;800&family=Playfair+Display:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap');
.scorecard-embed-wrap * { box-sizing: border-box; }
@media (max-width: 640px) {
  .scorecard-embed-wrap .responsive-metrics { grid-template-columns: 1fr !important; }
}
</style>

<div class="scorecard-embed-wrap" style="font-family: ${fontStack}; background-color: ${config.bgColor}; color: ${config.textColor}; border: ${config.borderWidth}px solid ${config.borderColor}; border-radius: ${roundedPx}; box-shadow: ${shadowCss}; padding: 32px; max-width: 900px; width: 100%; margin: 16px auto; position: relative; ${aspectSquareStyle}">
  <!-- Header block -->
  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 20px; margin-bottom: 24px;">
    <div>
      <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; color: ${config.accentColor};">REPORT OVERFLOW</span>
      <h2 style="font-size: 23px; font-weight: 800; margin: 4px 0 0 0; color: ${config.textColor}; line-height: 1.2;">${config.title}</h2>
      <p style="font-size: 12px; margin: 6px 0 0 0; color: ${config.secondaryTextColor}; opacity: 0.85; line-height: 1.5;">${config.subtitle}</p>
    </div>
    ${config.showAvatar ? `
      <div style="width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: 800; background-color: rgba(255,255,255,0.04); border: 1px solid ${config.borderColor}; text-transform: uppercase; color: ${config.accentColor}; font-size: 13px;">${config.avatarText}</div>
    ` : ''}
  </div>

  ${sportsHTML}
  ${socialHTML}

  <!-- Metrics Grid -->
  <div class="responsive-metrics" style="display: grid; ${gridStyle} gap: 16px;">
    ${metricsHTML}
  </div>

  <!-- Footer Branding -->
  <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: ${config.secondaryTextColor};">
    <span>${config.brandingText || 'Thiết kế bởi Scorecard Studio'}</span>
    <span>${config.customTimestamp || new Date().toLocaleDateString('vi-VN')}</span>
  </div>
</div>`;
}

export default function App() {
  // Start with first template (Corporate KPI)
  const [config, setConfig] = useState<ScorecardConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load draft from localStorage', e);
    }
    return CARD_TEMPLATES[0];
  });

  const [savedSlots, setSavedSlots] = useState<{ id: string; name: string; config: ScorecardConfig }[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_DESIGNS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Empty
    }
    return [];
  });

  const [activeMetricId, setActiveMetricId] = useState<string | null>(() => {
    return config.metrics[0]?.id || null;
  });

  const [isExporting, setIsExporting] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [activeEmbedType, setActiveEmbedType] = useState<'html' | 'iframe'>('html');
  const [copied, setCopied] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  // Auto-sync working draft to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  // Sync saved slots list to localStorage
  useEffect(() => {
    localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(savedSlots));
  }, [savedSlots]);

  // Show visual alerts/toasts
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Safe handler to update general config fields
  const handleUpdateConfig = (updated: Partial<ScorecardConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...updated
    }));
  };

  // Safe handler to update single metric cards
  const handleUpdateMetric = (id: string, updated: Partial<ScorecardMetric>) => {
    setConfig(prev => ({
      ...prev,
      metrics: prev.metrics.map(metric => 
        metric.id === id ? { ...metric, ...updated } : metric
      )
    }));
  };

  // Reorder items
  const handleMoveMetric = (id: string, direction: 'up' | 'down') => {
    const origIndex = config.metrics.findIndex(m => m.id === id);
    if (origIndex === -1) return;
    
    const targetIndex = direction === 'up' ? origIndex - 1 : origIndex + 1;
    if (targetIndex < 0 || targetIndex >= config.metrics.length) return;

    const copy = [...config.metrics];
    const [movedItem] = copy.splice(origIndex, 1);
    copy.splice(targetIndex, 0, movedItem);

    setConfig(prev => ({
      ...prev,
      metrics: copy
    }));
    showToast('Sắp xếp lại thứ tự thành công!', 'info');
  };

  // Adding structural metric block
  const handleAddMetric = () => {
    if (config.metrics.length >= 12) {
      showToast('Hạn chế tối đa 12 chỉ số trên một báo cáo để đạt hiệu quả hiển thị tối ưu nhất.', 'error');
      return;
    }

    const nextId = `metric-${Date.now()}`;
    const newMetric: ScorecardMetric = {
      id: nextId,
      title: 'Chỉ số mới của bạn',
      value: '100% / $0',
      changeValue: '+10%',
      changeDirection: 'up',
      footerText: 'Mô tả tóm lược hoặc ghi chú mục tiêu',
      iconName: 'Sparkles',
      colSpan: 1,
      showProgress: false,
      progressValue: 50,
      blockVariant: 'card'
    };

    setConfig(prev => ({
      ...prev,
      metrics: [...prev.metrics, newMetric]
    }));
    setActiveMetricId(nextId);
    showToast('Thêm chỉ số mới thành công! Hãy tùy chỉnh dữ liệu.', 'success');
  };

  // Removing metrics
  const handleDeleteMetric = (id: string) => {
    if (config.metrics.length <= 1) {
      showToast('Báo cáo phải chứa tối thiểu một chỉ số.', 'error');
      return;
    }

    setConfig(prev => ({
      ...prev,
      metrics: prev.metrics.filter(m => m.id !== id)
    }));

    if (activeMetricId === id) {
      const remaining = config.metrics.filter(m => m.id !== id);
      setActiveMetricId(remaining[0]?.id || null);
    }
    showToast('Đã xóa thẻ chỉ số khỏi bố cục.', 'info');
  };

  // Reset to default
  const handleResetToDefault = () => {
    setShowResetModal(true);
  };

  const handleConfirmReset = (type: 'active' | 'default') => {
    let targetTemplate = CARD_TEMPLATES[0]; // corporate kpi
    if (type === 'active') {
      const activeTemplate = CARD_TEMPLATES.find(t => t.id === config.id);
      if (activeTemplate) {
        targetTemplate = activeTemplate;
      }
    }
    
    setConfig(JSON.parse(JSON.stringify(targetTemplate)));
    setActiveMetricId(targetTemplate.metrics[0]?.id || null);
    setShowResetModal(false);
    showToast(
      type === 'active' 
        ? `Đã khôi phục mẫu "${targetTemplate.name}" về thiết kế nguyên bản thành công!` 
        : 'Đã đặt lại toàn bộ ứng dụng về Mẫu KPI Doanh Nghiệp mặc định!', 
      'info'
    );
  };

  // Save current configuration to Saved Slot List
  const handleSaveToSlots = () => {
    if (!saveName.trim()) {
      showToast('Vui lòng điền tên mẫu lưu trữ', 'error');
      return;
    }

    const newSlot = {
      id: `slot-${Date.now()}`,
      name: saveName.trim(),
      config: JSON.parse(JSON.stringify(config)) // Deep copy
    };

    setSavedSlots(prev => [...prev, newSlot]);
    setSaveName('');
    setShowSaveModal(false);
    showToast(`Đã lưu mẫu "${newSlot.name}" thành công vào bộ nhớ cục bộ!`, 'success');
  };

  // Load configuration from Saved Slot
  const handleLoadSlot = (slotConfig: ScorecardConfig) => {
    setConfig(JSON.parse(JSON.stringify(slotConfig)));
    setActiveMetricId(slotConfig.metrics[0]?.id || null);
    showToast('Đã trực tiếp tải mẫu đã lưu lập tức!', 'success');
  };

  // Delete slot
  const handleDeleteSlot = (slotId: string) => {
    setSavedSlots(prev => prev.filter(s => s.id !== slotId));
    showToast('Đã dỡ bỏ mẫu khỏi danh sách lưu.', 'info');
  };

  // Helper dynamic file downloader
  const downloadUri = (uri: string, filename: string) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = uri;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Advanced High DPI Export
  const handleExportImage = async (format: 'png' | 'jpeg') => {
    const domeNode = document.getElementById('scorecard-capture-root');
    if (!domeNode) return;

    setIsExporting(true);
    showToast('Đang biên dịch và xử lý định xuất hình ảnh độ phân giải cao...', 'info');

    try {
      // Direct font resolver to solve canvas text missing glitch on slower connections
      await document.fonts.ready;
      // Sleep slightly to let active frames cool down
      await new Promise(r => setTimeout(r, 400));

      const filename = `${config.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-') || 'scorecard'}-designer.${format}`;
      
      const options = {
        pixelRatio: 2, // 2x DPI factor guarantees pristine crisp fonts!
        cacheBust: true,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
          width: '100%',
        }
      };

      let dataUrl = '';
      if (format === 'png') {
        dataUrl = await htmlToImage.toPng(domeNode, options);
      } else {
        dataUrl = await htmlToImage.toJpeg(domeNode, { ...options, quality: 0.95 });
      }

      downloadUri(dataUrl, filename);
      showToast(`Xuất file ảnh ${format.toUpperCase()} thành công!`, 'success');
    } catch {
      showToast('Xuất ảnh thất bại. Vui lòng kết nối ổn định và thử lại.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  // Clean SVG markup downloader
  const handleExportSvg = async () => {
    const domeNode = document.getElementById('scorecard-capture-root');
    if (!domeNode) return;

    setIsExporting(true);
    try {
      await document.fonts.ready;
      const dataUrl = await htmlToImage.toSvg(domeNode, { cacheBust: true });
      const filename = `${config.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-') || 'scorecard-vector'}.svg`;
      
      downloadUri(dataUrl, filename);
      showToast('Xuất ảnh vector SVG thành công!', 'success');
    } catch {
      showToast('Xuất ảnh SVG thất bại.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-zinc-950 font-sans overflow-hidden text-zinc-100">
      
      {/* Dynamic Toast feedback */}
      {toast && (
        <div 
          className={`absolute top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-bold border transform scale-100 transition-all duration-300 animate-slideIn ${
            toast.type === 'success' 
              ? 'bg-emerald-950 border-emerald-500/30 text-emerald-400' 
              : toast.type === 'error'
              ? 'bg-rose-950 border-rose-500/30 text-rose-400'
              : 'bg-zinc-900 border-zinc-800 text-emerald-400'
          }`}
        >
          <DynamicIcon 
            name={toast.type === 'success' ? 'CheckCircle' : toast.type === 'error' ? 'XCircle' : 'Info'} 
            size={16} 
          />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Save Template Modal Panel */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 space-y-4">
            <div className="flex items-center gap-2">
              <DynamicIcon name="Bookmark" size={20} className="text-emerald-400" />
              <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-widest">Lưu Thiết Kế Hiện Tại</h3>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">Mẫu thiết kế sẽ được lưu cục bộ trên trình duyệt để tải nhanh bất kỳ khi nào bạn cần chỉnh sửa sau này.</p>
            
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">TÊN MẪU QUẢN LÝ</label>
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Ví dụ: Báo cáo HR Tháng 6, Thể thao..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-200 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-3.5 py-2 text-xs bg-transparent hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-lg text-zinc-400 hover:text-white font-semibold cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                onClick={handleSaveToSlots}
                className="px-4 py-2 text-xs bg-emerald-500 hover:bg-emerald-400 text-zinc-950 hover:text-zinc-900 rounded-lg border border-emerald-400 font-bold cursor-pointer"
              >
                Xác nhận lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Reset Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden animate-fadeIn text-zinc-100">
            {/* Ambient visual background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                  <DynamicIcon name="RotateCcw" size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-zinc-100 uppercase tracking-widest leading-none">Xác Nhận Đặt Lại Gốc</h3>
                  <p className="text-[10px] text-zinc-500 font-medium mt-1">Khôi phục giao diện nguyên bản</p>
                </div>
              </div>
              <button 
                onClick={() => setShowResetModal(false)}
                className="text-zinc-500 hover:text-zinc-200 p-1.5 hover:bg-zinc-800/80 rounded-xl transition-colors cursor-pointer"
              >
                <DynamicIcon name="X" size={16} />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Lựa chọn phương thức đặt lại dưới đây. Hành động này sẽ thiết lập lại mọi tinh chỉnh, bổ sung bố cục chưa lưu của bạn lên giao diện Scorecard.
            </p>

            <div className="space-y-3 pt-1">
              <button
                id="btn-confirm-reset-active"
                onClick={() => handleConfirmReset('active')}
                className="w-full p-4 rounded-2xl bg-zinc-950 hover:bg-zinc-850/60 border border-zinc-800 hover:border-amber-500/40 text-left transition-all flex items-start gap-3 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-400">
                  <DynamicIcon name="Sparkles" size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors">Đặt lại Mẫu thiết kế hiện tại</div>
                  <div className="text-[10px] text-zinc-500 mt-1 leading-normal">
                    Làm mới về nguyên mẫu gốc của phong cách hiện tại ({CARD_TEMPLATES.find(t => t.id === config.id)?.name || 'Mẫu thiết kế chính'}).
                  </div>
                </div>
              </button>

              <button
                id="btn-confirm-reset-all"
                onClick={() => handleConfirmReset('default')}
                className="w-full p-4 rounded-2xl bg-zinc-950 hover:bg-zinc-850/60 border border-zinc-800 hover:border-amber-500/40 text-left transition-all flex items-start gap-3 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-500">
                  <DynamicIcon name="RotateCcw" size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-200 group-hover:text-amber-400 transition-colors">Thiết lập lại biểu đồ KPI gốc</div>
                  <div className="text-[10px] text-zinc-500 mt-1 leading-normal">
                    Xóa sạch bản nháp và gán lại mẫu biểu đồ Corporate KPI (Mẫu Ban Đầu Mặc Định) của hệ thống.
                  </div>
                </div>
              </button>
            </div>

            <div className="flex justify-end pt-3 border-t border-zinc-850">
              <button
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 text-xs bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 font-bold transition-all cursor-pointer"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Embed Code Modal Panel */}
      {showEmbedModal && (
        <div className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden animate-fadeIn text-zinc-100">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                  <DynamicIcon name="Code2" size={20} />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-zinc-100 uppercase tracking-widest">Nhúng Vào Trang Web</h3>
                  <p className="text-xs text-zinc-500 font-medium">Đặt thẻ chỉ số hoặc biểu đồ trực tiếp vào trang WordPress, Wix, Blog của bạn</p>
                </div>
              </div>
              <button 
                onClick={() => setShowEmbedModal(false)}
                className="text-zinc-500 hover:text-zinc-200 p-1.5 hover:bg-zinc-800/80 rounded-xl transition-colors cursor-pointer"
              >
                <DynamicIcon name="XCircle" size={20} />
              </button>
            </div>

            {/* Embed tabs Selector */}
            <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-850">
              <button
                onClick={() => {
                  setActiveEmbedType('html');
                  setCopied(false);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                  activeEmbedType === 'html'
                    ? 'bg-zinc-800 text-emerald-400 font-bold shadow-md shadow-black/20'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <DynamicIcon name="Code" size={14} />
                Mã HTML Tĩnh (Tối ưu SEO & Tải nhanh)
              </button>
              <button
                onClick={() => {
                  setActiveEmbedType('iframe');
                  setCopied(false);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                  activeEmbedType === 'iframe'
                    ? 'bg-zinc-800 text-emerald-400 font-bold shadow-md shadow-black/20'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <DynamicIcon name="Layers" size={14} />
                Iframe Tương Tác
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ĐOẠN MÃ EMBED</span>
                <button
                  onClick={() => {
                    const embedCodeText = activeEmbedType === 'html' 
                      ? generateEmbedHTML(config)
                      : `<iframe src="${window.location.origin}" style="width:100%; max-width:900px; height:600px; border:none; border-radius:24px; overflow:hidden; background:transparent;" title="Scorecard Web Frame"></iframe>`;
                    navigator.clipboard.writeText(embedCodeText);
                    setCopied(true);
                    showToast('Đã sao chép mã nhúng thành công vào Clipboard!', 'success');
                  }}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                    copied 
                      ? 'bg-emerald-950 border border-emerald-500/30 text-emerald-400' 
                      : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                  }`}
                >
                  <DynamicIcon name={copied ? 'Check' : 'Copy'} size={12} />
                  {copied ? 'Đã sao chép!' : 'Sao chép mã'}
                </button>
              </div>

              {/* Code TextArea */}
              <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4 overflow-hidden relative">
                <textarea
                  readOnly
                  value={activeEmbedType === 'html' 
                    ? generateEmbedHTML(config)
                    : `<iframe src="${window.location.origin}" style="width:100%; max-width:900px; height:600px; border:none; border-radius:24px; overflow:hidden; background:transparent;" title="Scorecard Web Frame"></iframe>`}
                  rows={6}
                  className="w-full bg-transparent font-mono text-[10px] md:text-sm text-zinc-300 outline-none resize-none focus:ring-0 leading-relaxed scrollbar-thin select-all"
                />
              </div>
            </div>

            {/* Instruction Footer tip */}
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 flex gap-3 text-xs leading-relaxed text-zinc-400">
              <DynamicIcon name="Sparkles" size={16} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-zinc-300">Hướng dẫn nhúng:</p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {activeEmbedType === 'html'
                    ? 'Sao chép đoạn mã HTML tĩnh này và dán trực tiếp vào khối mã nguồn (Custom HTML block) trong WordPress, Wix, Shopify, Ghost hoặc tệp HTML gốc của bạn. Hệ thống đã đóng gói sẵn CSS và font tự động từ Google Fonts!'
                    : 'Nhúng bằng Iframe giữ nguyên tính năng cập nhật theo thời gian thực hoạt động của app, thích hợp cho việc trình diễn dữ liệu trực tiếp trong hệ thống quản trị hoặc báo cáo nội bộ.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main left block: Header & Canvas Stage Preview */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Dynamic App Header */}
        <header className="bg-zinc-950/90 border-b border-zinc-800 px-6 py-3.5 flex items-center justify-between z-10 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-zinc-950 border border-emerald-400/20 shadow-lg shadow-emerald-500/10">
              <DynamicIcon name="TrendingUp" size={16} />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-zinc-100 uppercase tracking-widest font-display flex items-center gap-1.5">
                Scorecard Studio
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-1.5 py-0.5 font-mono font-bold tracking-normal uppercase">PRO</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-medium">Thiết kế tùy biến mẫu chỉ số đa năng cao cấp</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Save design configuration */}
            <button
              id="btn-save-modal-trigger"
              onClick={() => {
                setSaveName(config.title || config.name || 'Mẫu Lưu của tôi');
                setShowSaveModal(true);
              }}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/60 text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Lưu trữ cấu hình mẫu thiết kế"
            >
              <DynamicIcon name="Bookmark" size={13} />
              Lưu Thiết Kế
            </button>

            {/* Web Embed button */}
            <button
              id="btn-embed-modal-trigger"
              onClick={() => {
                setCopied(false);
                setShowEmbedModal(true);
              }}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/60 text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Nhận mã nhúng HTML/Iframe để đưa biểu đồ hay thẻ chỉ số vào website của bạn"
            >
              <DynamicIcon name="Code" size={13} />
              Nhúng Website
            </button>

            {/* Direct image exports */}
            <div className="flex bg-emerald-500 rounded-lg overflow-hidden border border-emerald-400 shadow-md shadow-emerald-500/15">
              <button
                id="btn-export-png-main"
                onClick={() => handleExportImage('png')}
                disabled={isExporting}
                className="px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Tải ảnh PNG độ nét cao"
              >
                <DynamicIcon name="Download" size={13} />
                Ứng Tải PNG
              </button>
              
              <div className="w-[1px] bg-zinc-950/20" />

              <button
                id="btn-export-dropdown"
                onClick={() => handleExportImage('jpeg')}
                disabled={isExporting}
                className="px-2.5 py-1.5 text-xs font-bold text-zinc-900 hover:bg-emerald-400 transition-colors cursor-pointer"
                title="Tải ảnh JPEG"
              >
                JPEG
              </button>

              <div className="w-[1px] bg-zinc-950/20" />

              <button
                id="btn-export-svg"
                onClick={handleExportSvg}
                disabled={isExporting}
                className="px-2.5 py-1.5 text-xs font-bold text-zinc-900 hover:bg-emerald-400 transition-colors cursor-pointer"
                title="Tải ảnh Vector SVG"
              >
                SVG
              </button>
            </div>
          </div>
        </header>

        {/* Saved layouts row drawer */}
        {savedSlots.length > 0 && (
          <div className="bg-zinc-950 border-b border-zinc-900 px-6 py-2 flex items-center gap-3 overflow-x-auto scrollbar-none z-10 shrink-0">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap">MẪU CỦA BẠN:</span>
            <div className="flex gap-2">
              {savedSlots.map((slot) => (
                <div 
                  key={slot.id} 
                  className="flex items-center gap-1 bg-zinc-900/65 border border-zinc-800 hover:border-emerald-500/50 rounded-lg px-2.5 py-1 group shrink-0"
                >
                  <button
                    onClick={() => handleLoadSlot(slot.config)}
                    className="text-xs text-zinc-300 hover:text-emerald-400 font-medium truncate max-w-[124px] cursor-pointer"
                    title={`Tải mẫu "${slot.name}"`}
                  >
                    {slot.name}
                  </button>
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="text-zinc-500 hover:text-rose-400 ml-1 opacity-0 group-hover:opacity-100 duration-150 transition-opacity p-0.5 cursor-pointer"
                    title="Xóa mẫu"
                  >
                    <DynamicIcon name="XCircle" size={11} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Zooming Control rail on top of preview window */}
        <div className="bg-zinc-950/60 border-b border-zinc-900 px-6 py-2 flex items-center justify-between text-xs z-10 text-zinc-400 shrink-0">
          <div className="flex items-center gap-1 text-[11px] font-medium font-mono text-zinc-500">
            <DynamicIcon name="Maximize" size={12} />
            <span>Click vào các thẻ Metric để chỉnh sửa nhanh bố cục dữ liệu trực quan</span>
          </div>

          <div className="flex items-center gap-3 font-semibold">
            <span>Thu phóng:</span>
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
              <button 
                onClick={() => setZoomLevel(prev => Math.max(prev - 10, 50))}
                className="p-1 hover:text-zinc-100 cursor-pointer"
                title="Thu nhỏ"
              >
                -
              </button>
              <span className="font-mono text-[10px] min-w-[28px] text-center">{zoomLevel}%</span>
              <button 
                onClick={() => setZoomLevel(prev => Math.min(prev + 10, 150))}
                className="p-1 hover:text-zinc-100 cursor-pointer"
                title="Phóng to"
              >
                +
              </button>
            </div>
            
            <button 
              onClick={() => setZoomLevel(100)}
              className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold cursor-pointer"
              title="Đặt lại zoom 100%"
            >
              100%
            </button>
          </div>
        </div>

        {/* Central Card Design Area Stage */}
        <div 
          ref={previewContainerRef}
          className="flex-1 overflow-auto p-6 md:p-12 flex items-start justify-center bg-zinc-950 relative bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:20px_20px]"
          onClick={() => setActiveMetricId(null)} // Click outside closes active selection
        >
          {/* Zoom Wrapper Scale wrapper */}
          <div 
            style={{ 
              transform: `scale(${zoomLevel / 100})`, 
              transformOrigin: 'top center',
              transition: 'transform 0.15s ease-out',
            }}
            className="w-full flex justify-center max-w-[900px] h-auto z-10 my-auto py-6"
          >
            <ScorecardPreview
              config={config}
              onChangeConfig={handleUpdateConfig}
              activeMetricId={activeMetricId}
              onSelectMetric={setActiveMetricId}
              onUpdateMetric={handleUpdateMetric}
              onDeleteMetric={handleDeleteMetric}
              onMoveMetric={handleMoveMetric}
              previewRef={previewContainerRef}
              isExporting={isExporting}
            />
          </div>
        </div>
      </div>

      {/* Editor sidebar parameter module on the right */}
      <SidebarEditor
        config={config}
        onChangeConfig={handleUpdateConfig}
        activeMetricId={activeMetricId}
        onSelectMetric={setActiveMetricId}
        onUpdateMetric={handleUpdateMetric}
        onAddMetric={handleAddMetric}
        onDeleteMetric={handleDeleteMetric}
        onReset={handleResetToDefault}
      />

    </div>
  );
}
