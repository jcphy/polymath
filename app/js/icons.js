// 自繪線條圖示，同一筆畫粗細。
const wrap = (d, label = '') =>
  `<svg class="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${d}</svg>`;

export const icon = {
  back: () => wrap('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
  strata: () => wrap('<path d="M4 7.5h16M4 12h16M4 16.5h16"/><path d="M4 7.5v9M20 7.5v9" opacity=".45"/>'),
  sliders: () => wrap('<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
  check: () => wrap('<path d="m5.5 12.5 4 4 9-9"/>'),
  plus: () => wrap('<path d="M12 6v12M6 12h12"/>'),
  clock: () => wrap('<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.2l2.8 1.8"/>'),
  bookmark: () => wrap('<path d="M7 4.5h10v15l-5-3.6-5 3.6z"/>'),
  mic: () => wrap('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>'),
  arrow: () => wrap('<path d="M5 12h13M13 6.5 18.5 12 13 17.5"/>'),
};
