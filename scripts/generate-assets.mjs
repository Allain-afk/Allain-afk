import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const statsPath = path.join(rootDir, 'stats.json');
const assetsDir = path.join(rootDir, 'assets');

const stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
fs.mkdirSync(assetsDir, { recursive: true });

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

const THEMES = {
  dark: {
    canvasBg: '#0B0C0E',
    surface: '#13151A',
    surfaceAlt: '#181B22',
    border: '#262A34',
    borderSubtle: '#1E222B',
    textPrimary: '#F4F5F7',
    textSecondary: '#B0B7C3',
    textMuted: '#788296',
    dotColor: '#232732',
    pillBg: '#191C24',
    pillBorder: '#2C313E',
    pillText: '#E6E8EC',
    statusBg: '#121D18',
    statusBorder: '#1E3D2E',
    statusText: '#6EE7A8',
    emerald: '#22D874',
    emeraldSoft: '#123322',
    limeStroke: 'none',
    mosaic: ['#181B22', '#103823', '#146238', '#1BA458', '#2CE67F'],
    socialAccents: {
      lime: { boxBg: '#19220C', boxStroke: '#364E12', iconColor: '#C8FF32' },
      cobalt: { boxBg: '#101A36', boxStroke: '#1E356E', iconColor: '#6E94FF' },
      pink: { boxBg: '#2A1221', boxStroke: '#571E42', iconColor: '#FF4DB8' },
      lavender: { boxBg: '#1F1B2E', boxStroke: '#3D3363', iconColor: '#C9B6FF' }
    }
  },
  light: {
    canvasBg: '#FFFFFF',
    surface: '#F7F8FA',
    surfaceAlt: '#EFF1F5',
    border: '#D8DDE6',
    borderSubtle: '#E6E9F0',
    textPrimary: '#0B0C0E',
    textSecondary: '#434B59',
    textMuted: '#646E80',
    dotColor: '#D6DBE5',
    pillBg: '#FFFFFF',
    pillBorder: '#D2D8E2',
    pillText: '#111827',
    statusBg: '#ECFDF3',
    statusBorder: '#A7F3D0',
    statusText: '#0F6B3C',
    emerald: '#129A4E',
    emeraldSoft: '#DCFCE7',
    limeStroke: '#9FD110',
    mosaic: ['#E6E9F0', '#9BE9A8', '#40C463', '#239A3B', '#146D28'],
    socialAccents: {
      lime: { boxBg: '#F1FAD4', boxStroke: '#B9E23C', iconColor: '#3E5B00' },
      cobalt: { boxBg: '#EEF2FF', boxStroke: '#C7D6FF', iconColor: '#1E46E6' },
      pink: { boxBg: '#FFF0F8', boxStroke: '#FBCFE8', iconColor: '#C81E78' },
      lavender: { boxBg: '#F4F0FF', boxStroke: '#DDD2FE', iconColor: '#5B3CC4' }
    }
  }
};

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtNum(n) {
  return Number(n).toLocaleString('en-US');
}

function buildHeroSvg(themeName, t) {
  const w = 880;
  const h = 216;
  const clipId = `hero-clip-${themeName}`;
  const dotId = `hero-dots-${themeName}`;
  const primaryLang = stats.languages[0];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(stats.name)} — ${esc(stats.role)}">
  <defs>
    <clipPath id="${clipId}">
      <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16"/>
    </clipPath>
    <pattern id="${dotId}" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.15" fill="${t.dotColor}"/>
    </pattern>
  </defs>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.38; }
    }
    .pulse { animation: pulse-dot 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .pulse { animation: none; }
    }
  </style>

  <!-- Base Frame -->
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16" fill="${t.canvasBg}" stroke="${t.border}"/>

  <!-- Right Panel Subtle Grid -->
  <g clip-path="url(#${clipId})">
    <rect x="592" y="0" width="288" height="${h}" fill="url(#${dotId})"/>
  </g>
  <line x1="592" y1="16" x2="592" y2="${h - 16}" stroke="${t.border}" stroke-width="1"/>

  <!-- Left Editorial Masthead -->
  <g>
    <rect x="32" y="24" width="218" height="24" rx="12" fill="${t.statusBg}" stroke="${t.statusBorder}" stroke-width="1"/>
    <circle class="pulse" cx="46" cy="36" r="3.5" fill="${t.emerald}"/>
    <text x="58" y="39.5" class="mono" font-size="10.5" font-weight="600" letter-spacing="0.4" fill="${t.statusText}">OPEN TO COLLAB · ${esc(stats.location)}</text>

    <text x="32" y="86" class="sans" font-size="30" font-weight="800" letter-spacing="-0.6" fill="${t.textPrimary}">${esc(stats.name)}</text>
    <text x="32" y="113" class="sans" font-size="14" font-weight="600" fill="${t.textSecondary}">${esc(stats.role)} <tspan fill="${t.textMuted}" font-weight="500">· “${esc(stats.tagline)}”</tspan></text>
    <text x="32" y="142" class="sans" font-size="13" font-weight="400" fill="${t.textMuted}">${esc(stats.bio)}</text>

    <line x1="32" y1="164" x2="564" y2="164" stroke="${t.borderSubtle}" stroke-width="1"/>
    <text x="32" y="187" class="mono" font-size="11.5" font-weight="500" fill="${t.textSecondary}">@${esc(stats.handle)}<tspan fill="${t.textMuted}">  ·  </tspan>${esc(stats.website)}<tspan fill="${t.textMuted}">  ·  </tspan>${esc(stats.email)}</text>
  </g>

  <!-- Right Identity Plate -->
  <g>
    <text x="614" y="40" class="mono" font-size="11" font-weight="700" letter-spacing="0.9" fill="${t.textMuted}">${stats.year} WRAPPED</text>
    <rect x="780" y="24" width="68" height="22" rx="11" fill="#C8FF32" stroke="${t.limeStroke}" stroke-width="1"/>
    <text x="814" y="38.5" class="mono" font-size="10.5" font-weight="800" text-anchor="middle" fill="#0B0C0E">${esc(stats.rank.toUpperCase())}</text>

    <!-- Power Level Card -->
    <rect x="614" y="58" width="234" height="58" rx="10" fill="${t.surface}" stroke="${t.border}" stroke-width="1"/>
    <rect x="626" y="72" width="30" height="30" rx="8" fill="${t.emeraldSoft}"/>
    <path d="M641 78 L647 87 L641 96 L635 87 Z" fill="${t.emerald}"/>
    <text x="668" y="83" class="mono" font-size="9.5" font-weight="600" letter-spacing="0.8" fill="${t.textMuted}">POWER LEVEL</text>
    <text x="668" y="104" class="sans" font-size="17" font-weight="800" letter-spacing="-0.2" fill="${t.textPrimary}">${esc(stats.powerLevel)}</text>

    <!-- Telemetry Summary Rows -->
    <text x="614" y="139" class="mono" font-size="10.5" font-weight="600" fill="${t.textMuted}">PRIMARY</text>
    <text x="848" y="139" class="sans" font-size="12" font-weight="700" text-anchor="end" fill="${t.textPrimary}">${esc(primaryLang.name)} (${primaryLang.pct}%)</text>
    <line x1="614" y1="149" x2="848" y2="149" stroke="${t.borderSubtle}" stroke-width="1"/>

    <text x="614" y="165" class="mono" font-size="10.5" font-weight="600" fill="${t.textMuted}">PEAK</text>
    <text x="848" y="165" class="sans" font-size="12" font-weight="700" text-anchor="end" fill="${t.textPrimary}">${esc(stats.metrics.bestMonth)} · Sundays</text>
    <line x1="614" y1="175" x2="848" y2="175" stroke="${t.borderSubtle}" stroke-width="1"/>

    <text x="614" y="191" class="mono" font-size="10.5" font-weight="600" fill="${t.textMuted}">STREAK</text>
    <text x="848" y="191" class="sans" font-size="12" font-weight="700" text-anchor="end" fill="${t.textPrimary}">${stats.metrics.streakDays} days</text>
  </g>
</svg>
`;
}

function buildStatsSvg(themeName, t) {
  const w = 880;
  const h = 412;
  const clipId = `lang-bar-clip-${themeName}`;

  // Row 1: Monthly commit bars inside Commits tile (x=36..340, baseline y=148)
  const maxMonth = Math.max(...stats.monthlyCommits, 1);
  const peakIndex = stats.monthlyCommits.indexOf(maxMonth);
  const barW = 19;
  const barGap = 6;
  const barBaseY = 148;
  const barMaxH = 38;
  const monthBars = stats.monthlyCommits
    .map((val, idx) => {
      const bh = Math.max(4, Math.round((val / maxMonth) * barMaxH));
      const bx = 36 + idx * (barW + barGap);
      const by = barBaseY - bh;
      const opacity = idx === peakIndex ? '1' : '0.24';
      return `    <rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="3" fill="#0B0C0E" opacity="${opacity}"/>`;
    })
    .join('\n');

  // Streak 7 activity blocks
  const streakBlocks = Array.from({ length: 7 }, (_, i) => {
    const bx = 392 + i * 31;
    return `    <rect x="${bx}" y="128" width="24" height="18" rx="4" fill="#0B0C0E" opacity="0.88"/>`;
  }).join('\n');

  // Deterministic 5x26 emerald contribution mosaic inside Power Level tile (x=622..842, y=200..242)
  const mosaicCols = 26;
  const mosaicRows = 5;
  const cell = 6;
  const gap = 2.5;
  const mosaicCells = [];
  for (let c = 0; c < mosaicCols; c += 1) {
    for (let r = 0; r < mosaicRows; r += 1) {
      // Wave pattern peaking around March (cols 4-7) and late autumn (cols 20-23)
      const waveA = Math.exp(-Math.pow((c - 5.5) / 3.4, 2));
      const waveB = Math.exp(-Math.pow((c - 21.5) / 2.8, 2)) * 0.85;
      const hash = ((c * 37 + r * 17 + c * r * 11) % 10) / 10;
      const score = waveA * 0.72 + waveB * 0.58 + hash * 0.35;
      let lvl = 0;
      if (score > 0.92) lvl = 4;
      else if (score > 0.72) lvl = 3;
      else if (score > 0.52) lvl = 2;
      else if (score > 0.34) lvl = 1;
      const cx = (622 + c * (cell + gap)).toFixed(1);
      const cy = (200 + r * (cell + gap)).toFixed(1);
      mosaicCells.push(`    <rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" rx="1.5" fill="${t.mosaic[lvl]}"/>`);
    }
  }

  // Proportional language bar (x=36, y=322, w=808, h=18)
  const barTotalW = 808;
  const segGap = 3;
  const usableW = barTotalW - segGap * (stats.languages.length - 1);
  let curX = 36;
  const langSegments = stats.languages
    .map((lang, idx) => {
      const segW =
        idx === stats.languages.length - 1
          ? 36 + barTotalW - curX
          : Math.round((usableW * lang.pct) / 100);
      const rect = `    <rect x="${curX}" y="322" width="${segW}" height="18" fill="${lang.color}"/>`;
      curX += segW + segGap;
      return rect;
    })
    .join('\n');

  const legendItems = stats.languages
    .map((lang, idx) => {
      const lx = 36 + idx * 164;
      const swatchStroke =
        lang.color === '#C8FF32' && themeName === 'light'
          ? ` stroke="${t.limeStroke}" stroke-width="1"`
          : '';
      return `    <rect x="${lx}" y="362" width="11" height="11" rx="3" fill="${lang.color}"${swatchStroke}/>
    <text x="${lx + 19}" y="371.5" class="sans" font-size="13" font-weight="600" fill="${t.textPrimary}">${esc(lang.name)} <tspan class="mono" font-size="12" font-weight="500" fill="${t.textMuted}">${lang.pct}%</tspan></text>`;
    })
    .join('\n');

  const altText = `${stats.year} GitHub Wrapped: ${fmtNum(stats.metrics.commits)} commits, ${stats.metrics.streakDays}-day streak, ${stats.metrics.stars} stars, best month ${stats.metrics.bestMonth}, best day ${stats.metrics.bestDay}, ${stats.powerLevel} (${stats.rank}).`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(altText)}">
  <defs>
    <clipPath id="${clipId}">
      <rect x="36" y="322" width="${barTotalW}" height="18" rx="9"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>

  <!-- Outer Frame -->
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16" fill="${t.canvasBg}" stroke="${t.border}"/>

  <!-- ROW 1: Commits (Acid Lime) -->
  <g>
    <rect x="16" y="16" width="344" height="148" rx="12" fill="#C8FF32" stroke="${t.limeStroke}" stroke-width="1"/>
    <text x="36" y="40" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="#0B0C0E" opacity="0.78">COMMITS · ${stats.year}</text>
    <text x="36" y="90" class="sans" font-size="44" font-weight="800" letter-spacing="-1.2" fill="#0B0C0E">${fmtNum(stats.metrics.commits)}</text>
${monthBars}
  </g>

  <!-- ROW 1: Streak (Hot Pink) -->
  <g>
    <rect x="372" y="16" width="256" height="148" rx="12" fill="#FF4DB8"/>
    <text x="392" y="40" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="#0B0C0E" opacity="0.78">LONGEST STREAK</text>
    <text x="392" y="88" class="sans" font-size="42" font-weight="800" letter-spacing="-1.2" fill="#0B0C0E">${stats.metrics.streakDays}</text>
    <text x="392" y="110" class="sans" font-size="13" font-weight="700" fill="#0B0C0E" opacity="0.84">days in a row</text>
${streakBlocks}
  </g>

  <!-- ROW 1: Stars (Cobalt Blue) -->
  <g>
    <rect x="640" y="16" width="224" height="148" rx="12" fill="#2E5BFF"/>
    <text x="660" y="40" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="#FFFFFF" opacity="0.86">STARS EARNED</text>
    <!-- 4-point sparkle -->
    <path d="M834 26 L836.7 33.3 L844 36 L836.7 38.7 L834 46 L831.3 38.7 L824 36 L831.3 33.3 Z" fill="#FFFFFF" opacity="0.92"/>
    <text x="660" y="96" class="sans" font-size="44" font-weight="800" letter-spacing="-1.2" fill="#FFFFFF">${stats.metrics.stars}</text>
    <text x="660" y="142" class="sans" font-size="12.5" font-weight="600" fill="#FFFFFF" opacity="0.86">across ${stats.metrics.publicRepos} public repos</text>
  </g>

  <!-- ROW 2: Best Month (Lavender) -->
  <g>
    <rect x="16" y="176" width="206" height="92" rx="12" fill="#C9B6FF"/>
    <text x="36" y="200" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="#0B0C0E" opacity="0.74">BEST MONTH</text>
    <text x="36" y="246" class="sans" font-size="28" font-weight="800" letter-spacing="-0.5" fill="#0B0C0E">${esc(stats.metrics.bestMonth)}</text>
  </g>

  <!-- ROW 2: Best Day (Signal Orange) -->
  <g>
    <rect x="234" y="176" width="178" height="92" rx="12" fill="#FF6B1A"/>
    <text x="254" y="200" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="#0B0C0E" opacity="0.74">BEST DAY</text>
    <text x="254" y="246" class="sans" font-size="28" font-weight="800" letter-spacing="-0.5" fill="#0B0C0E">${esc(stats.metrics.bestDay)}</text>
  </g>

  <!-- ROW 2: Power Level & Contribution Mosaic -->
  <g>
    <rect x="424" y="176" width="440" height="92" rx="12" fill="${t.surface}" stroke="${t.border}" stroke-width="1"/>
    <text x="444" y="200" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.8" fill="${t.textMuted}">POWER LEVEL</text>
    <text x="444" y="229" class="sans" font-size="22" font-weight="800" letter-spacing="-0.4" fill="${t.textPrimary}">${esc(stats.powerLevel)}</text>
    <text x="444" y="250" class="mono" font-size="10.5" font-weight="700" fill="${t.emerald}">${esc(stats.rank.toUpperCase())} · ${stats.year} WRAPPED</text>
${mosaicCells.join('\n')}
  </g>

  <!-- ROW 3: Language Share -->
  <g>
    <rect x="16" y="280" width="848" height="116" rx="12" fill="${t.surface}" stroke="${t.border}" stroke-width="1"/>
    <text x="36" y="306" class="mono" font-size="11" font-weight="700" letter-spacing="0.8" fill="${t.textMuted}">LANGUAGE SHARE · ${stats.year}</text>
    <text x="844" y="306" class="sans" font-size="12.5" font-weight="700" text-anchor="end" fill="${t.textPrimary}">Primary: ${esc(stats.languages[0].name)}</text>
    <g clip-path="url(#${clipId})">
${langSegments}
    </g>
${legendItems}
  </g>
</svg>
`;
}

function buildStackSvg(themeName, t) {
  const w = 880;
  const colW = 199;
  const colGap = 12;
  const startX = 24;
  const pillH = 26;
  const pillGapX = 7;
  const pillGapY = 8;

  let maxBottomY = 0;
  const columnGroups = stats.stack.map((group, colIdx) => {
    const colX = startX + colIdx * (colW + colGap);
    let curX = colX;
    let curY = 94;

    const accentStroke =
      group.accent === '#C8FF32' && themeName === 'light'
        ? ` stroke="${t.limeStroke}" stroke-width="0.9"`
        : '';

    const pills = group.items
      .map((item) => {
        const pillW = Math.max(46, Math.round(item.length * 7.5 + 22));
        if (curX !== colX && curX + pillW > colX + colW) {
          curX = colX;
          curY += pillH + pillGapY;
        }
        const px = curX;
        const py = curY;
        curX += pillW + pillGapX;
        maxBottomY = Math.max(maxBottomY, py + pillH);
        return `    <rect x="${px}" y="${py}" width="${pillW}" height="${pillH}" rx="7" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
    <text x="${px + pillW / 2}" y="${py + 17}" class="sans" font-size="12" font-weight="600" text-anchor="middle" fill="${t.pillText}">${esc(item)}</text>`;
      })
      .join('\n');

    return `  <g>
    <rect x="${colX}" y="66" width="8" height="8" rx="2.5" fill="${group.accent}"${accentStroke}/>
    <text x="${colX + 15}" y="73.5" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.7" fill="${t.textSecondary}">${esc(group.index)} · ${esc(group.title)}</text>
${pills}
  </g>`;
  });

  const h = Math.max(216, maxBottomY + 24);

  const dividers = [1, 2, 3]
    .map((i) => {
      const dx = startX + i * colW + (i - 1) * colGap + colGap / 2;
      return `  <line x1="${dx}" y1="62" x2="${dx}" y2="${h - 20}" stroke="${t.borderSubtle}" stroke-width="1"/>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Engineering Stack across Languages, Frontend &amp; UI, Backend &amp; Data, and Tooling &amp; Ship">
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>

  <!-- Outer Frame -->
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16" fill="${t.canvasBg}" stroke="${t.border}"/>

  <!-- Header -->
  <text x="24" y="33" class="mono" font-size="11" font-weight="700" letter-spacing="0.9" fill="${t.textMuted}">ENGINEERING STACK</text>
  <text x="856" y="33" class="mono" font-size="10.5" font-weight="600" letter-spacing="0.6" text-anchor="end" fill="${t.textMuted}">SYSTEMS · WEB · MOBILE · SCRIPTS</text>
  <line x1="24" y1="46" x2="856" y2="46" stroke="${t.borderSubtle}" stroke-width="1"/>

${dividers}
${columnGroups.join('\n')}
</svg>
`;
}

function getSocialIconMarkup(id, color) {
  switch (id) {
    case 'portfolio':
      return `<circle cx="27" cy="27" r="7.5" fill="none" stroke="${color}" stroke-width="1.55"/>
    <ellipse cx="27" cy="27" rx="3.2" ry="7.5" fill="none" stroke="${color}" stroke-width="1.45"/>
    <line x1="19.5" y1="27" x2="34.5" y2="27" stroke="${color}" stroke-width="1.45"/>`;
    case 'linkedin':
      return `<circle cx="22.1" cy="22.2" r="1.25" fill="${color}"/>
    <rect x="21" y="24.8" width="2.2" height="7.2" rx="0.6" fill="${color}"/>
    <path d="M25.5 24.8 H27.6 V25.9 C28.1 25.1 29.1 24.6 30.2 24.6 C32.1 24.6 33.1 25.8 33.1 27.9 V32 H30.9 V28.3 C30.9 27.2 30.4 26.6 29.4 26.6 C28.4 26.6 27.7 27.3 27.7 28.4 V32 H25.5 Z" fill="${color}"/>`;
    case 'instagram':
      return `<rect x="19.5" y="19.5" width="15" height="15" rx="4.2" fill="none" stroke="${color}" stroke-width="1.6"/>
    <circle cx="27" cy="27" r="3.4" fill="none" stroke="${color}" stroke-width="1.6"/>
    <circle cx="31.5" cy="22.5" r="1.05" fill="${color}"/>`;
    case 'email':
      return `<rect x="19" y="21" width="16" height="12" rx="2.4" fill="none" stroke="${color}" stroke-width="1.6"/>
    <path d="M19.7 22.1 L27 27.6 L34.3 22.1" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    default:
      return `<circle cx="27" cy="27" r="5" fill="${color}"/>`;
  }
}

function buildSocialCardSvg(social, themeName, t) {
  const w = 213;
  const h = 54;
  const accent = t.socialAccents[social.accent];
  const valueFontSize = social.value.length >= 17 ? '11.5' : '12.5';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(social.label)}: ${esc(social.value)}">
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>

  <!-- Card Frame -->
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="12" fill="${t.canvasBg}" stroke="${t.border}"/>

  <!-- Icon Container -->
  <rect x="11" y="11" width="32" height="32" rx="8" fill="${accent.boxBg}" stroke="${accent.boxStroke}" stroke-width="1"/>
  <g>
    ${getSocialIconMarkup(social.id, accent.iconColor)}
  </g>

  <!-- Text Stack -->
  <text x="53" y="23" class="mono" font-size="9" font-weight="700" letter-spacing="0.8" fill="${t.textMuted}">${esc(social.label)}</text>
  <text x="53" y="39" class="sans" font-size="${valueFontSize}" font-weight="700" letter-spacing="-0.1" fill="${t.textPrimary}">${esc(social.value)}</text>

  <!-- External Link Arrow -->
  <path d="M192 30 L198 24 M193.5 24 H198 V28.5" fill="none" stroke="${t.textMuted}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
}

let count = 0;
for (const [themeName, themeTokens] of Object.entries(THEMES)) {
  fs.writeFileSync(path.join(assetsDir, `hero-${themeName}.svg`), buildHeroSvg(themeName, themeTokens), 'utf8');
  fs.writeFileSync(path.join(assetsDir, `stats-${themeName}.svg`), buildStatsSvg(themeName, themeTokens), 'utf8');
  fs.writeFileSync(path.join(assetsDir, `stack-${themeName}.svg`), buildStackSvg(themeName, themeTokens), 'utf8');
  count += 3;

  for (const social of stats.socials) {
    fs.writeFileSync(
      path.join(assetsDir, `social-${social.id}-${themeName}.svg`),
      buildSocialCardSvg(social, themeName, themeTokens),
      'utf8'
    );
    count += 1;
  }
}

console.log(`Generated ${count} SVG assets in`, assetsDir);
