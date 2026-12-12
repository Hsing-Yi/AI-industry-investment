// 財報日曆：每個財報季更新一次。d = 公布日（美股為美東日期，台北時間通常為隔天早上）
// ok: true = 公司已正式公告；false = 依去年同期推估，公司公告後再改
// fq: 公司自己的財報季別；cq: 對應的日曆季（框架統一以日曆季歸檔）
window.CYCLE = {id:'CQ4-2026', name:'2026 年第 4 季（日曆季）財報季', from:'2026-12-14', to:'2027-04-30'};

window.CALENDAR = [
  {t:'ORCL',      d:'2026-12-14', ok:true,  fq:'FQ2 FY27（2026/9–11）', wave:0},
  {t:'SPCX',      d:'2027-01-26', ok:false, fq:'Q4 2026', wave:1},
  {t:'TSM',       d:'2027-01-14', ok:false, fq:'Q4 2026', wave:1},
  {t:'MSFT',      d:'2027-01-27', ok:false, fq:'FQ2 FY27（2026/10–12）', wave:1},
  {t:'META',      d:'2027-01-27', ok:false, fq:'Q4 2026', wave:1},
  {t:'AMD',       d:'2027-02-02', ok:false, fq:'Q4 2026', wave:1},
  {t:'GOOGL',     d:'2027-02-03', ok:false, fq:'Q4 2026', wave:1},
  {t:'PLTR',      d:'2027-02-01', ok:false, fq:'Q4 2026', wave:1},
  {t:'AMZN',      d:'2027-02-04', ok:false, fq:'Q4 2026', wave:1},
  {t:'0981.HK',   d:'2027-02-10', ok:false, fq:'Q4 2026', wave:2},
  {t:'BIDU',      d:'2027-02-18', ok:false, fq:'Q4 2026', wave:2},
  {t:'BABA',      d:'2027-02-19', ok:false, fq:'FQ3 FY27（2026/10–12）', wave:2},
  {t:'NVDA',      d:'2027-02-24', ok:false, fq:'FQ4 FY27（2026/11–2027/1）', wave:2},
  {t:'CRWV',      d:'2027-02-25', ok:false, fq:'Q4 2026', wave:2},
  {t:'AVGO',      d:'2027-03-04', ok:false, fq:'FQ1 FY27（2026/11–2027/1）', wave:3},
  {t:'ORCL',      d:'2027-03-10', ok:false, fq:'FQ3 FY27（2026/12–2027/2）', wave:3},
  {t:'ANT',       d:'2027-03-03', ok:false, fq:'Q4 2026（上市後首次財報）', wave:3},
  {t:'0700.HK',   d:'2027-03-17', ok:false, fq:'Q4 + 全年 2026', wave:3},
  {t:'1810.HK',   d:'2027-03-23', ok:false, fq:'Q4 + 全年 2026', wave:3},
  {t:'1024.HK',   d:'2027-03-25', ok:false, fq:'Q4 + 全年 2026', wave:3},
  {t:'2513.HK',   d:'2027-03-30', ok:false, fq:'2026 年報', wave:3},
  {t:'0100.HK',   d:'2027-03-30', ok:false, fq:'2026 年報', wave:3},
  {t:'688256.SS', d:'2027-04-20', ok:false, fq:'2026 年報（含 Q4）+ 2027 Q1', wave:4},
  {t:'002230.SZ', d:'2027-04-20', ok:false, fq:'2026 年報（含 Q4）+ 2027 Q1', wave:4}
];

window.WAVES = [
  {n:0, name:'預熱', when:'12 月中', what:'Oracle 提前透露雲端訂單與資本支出方向，可當本季試跑'},
  {n:1, name:'第一波：美國雲端與領先指標', when:'1 月中 – 2 月初', what:'台積電定調供給面，四大雲端業者與 SpaceX（xAI）給出資本支出，決定整季主軸'},
  {n:2, name:'第二波：算力與中國雲', when:'2 月中 – 2 月底', what:'輝達驗證需求，阿里、百度、中芯呈現中國端的投資與替代進度'},
  {n:3, name:'第三波：港股年報與 ASIC', when:'3 月', what:'Anthropic 上市後首份財報、博通與甲骨文，騰訊、小米、快手、智譜、MiniMax 年報'},
  {n:4, name:'第四波：A 股年報', when:'4 月', what:'寒武紀、科大訊飛年報與 Q1 季報，補齊國產算力與應用'}
];
