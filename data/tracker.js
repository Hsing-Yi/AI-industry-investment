// 跨季追蹤表：每家公司每季一筆，只增不改（修正時加註 fix 欄）。
// cq: 日曆季；rev: 營收（原幣）；yoy: 年增；kpi: 最關鍵的一個指標；guide: 下季指引；
// tone: 管理層語氣 up / flat / down；view: 對投資論點的影響 stronger / same / weaker；src: 來源
window.TRACKER = [
  {t:'NVDA', cq:'CQ3-2026', fq:'FQ3 FY27', rev:'US$115.8B', yoy:'+103%', kpi:'資料中心 US$107.6B',
   guide:'FQ4 營收 US$130B ±3%', tone:'', view:'', status:'seed',
   src:'https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027'},
  {t:'AVGO', cq:'CQ3-2026', fq:'FQ4 FY26', rev:'', yoy:'', kpi:'AI 半導體 US$22.3B（+245%）',
   guide:'FQ1 營收 US$38.7B；AI 營收 > US$26B；FY27 AI 目標上調至 US$125B', tone:'', view:'', status:'seed',
   src:'https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/'},
  {t:'688256.SS', cq:'CQ3-2026', fq:'2026 Q3', rev:'RMB 3.53B', yoy:'約 +100%', kpi:'單季淨利年增約 148%',
   guide:'A 股不提供指引', tone:'', view:'', status:'seed',
   src:'https://fourweekmba.com/ai-cambricon-q3-sales-double-to-3-53b-yuan-below-estimates/'},
  {t:'SPCX', cq:'CQ3-2026', fq:'Q3 2026', rev:'US$14.58B', yoy:'約 +US$9B', kpi:'AI 部門 US$7.56B（約 3 倍）；Q3 資本支出 US$19.59B',
   guide:'', tone:'', view:'', status:'seed', src:'https://axios.com/2026/10/20/spacex-earnings-ai-elon-musk'},
  {t:'ANT', cq:'CQ4-2026', fq:'IPO', rev:'', yoy:'', kpi:'2026/11/18 以每股 US$83 定價，11/19 於 Nasdaq 掛牌',
   guide:'首份財報預估 2027 年 3 月', tone:'', view:'', status:'seed', src:'https://www.anthropic.com/news/anthropic-prices-initial-public-offering'},
  {t:'OpenAI', cq:'CQ4-2026', fq:'未上市', rev:'', yoy:'', kpi:'11 月底年化營收約 US$50B，兩個月來大致持平（WSJ 報導）',
   guide:'Brockman：IPO 最可能在 2027 年', tone:'', view:'', status:'seed', src:'https://fourweekmba.com/ai-brockman-says-2027-is-most-likely-for-an-openai-ipo/'}
];
