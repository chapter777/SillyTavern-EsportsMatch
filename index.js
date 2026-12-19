/**
 * SillyTavern 原生第三方扩展入口 (index.js)
 * 安装路径：SillyTavern/data/<用户目录>/extensions/SillyTavern-EsportsMatch/
 * 或 public/scripts/extensions/third-party/SillyTavern-EsportsMatch/
 */

import { EsportsMatchApp } from './ui/app_shell.js';

// 暴露当前宿主真实扩展音乐目录 URL，供状态栏小喇叭播放器在 TauriTavern / SillyTavern 下精准读取
try {
  window.ESPORTS_MATCH_MUSIC_BASE = new URL('./assets/music/worlds/', import.meta.url).href;
} catch (_) {}

let appInstance = null;


/**
 * 使右下角悬浮启动按钮支持鼠标和触屏拖动。
 * 点击仍然打开模拟器；拖动后不会误触发点击；位置会跨刷新保存。
 */
function installLauncherDrag(launcher) {
  if (!launcher || launcher.dataset.emDragReady === '1') return;

  launcher.dataset.emDragReady = '1';
  launcher.style.touchAction = 'none';
  launcher.style.userSelect = 'none';
  launcher.style.webkitUserSelect = 'none';
  launcher.style.cursor = 'grab';
  launcher.title = '按住拖动按钮调整位置；轻点打开比赛模拟器';

  const storageKey = 'em-launcher-position-v1';
  const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

  const applyPosition = (left, top, save = false) => {
    const rect = launcher.getBoundingClientRect();
    const x = clamp(left, 0, window.innerWidth - rect.width);
    const y = clamp(top, 0, window.innerHeight - rect.height);
    launcher.style.left = `${x}px`;
    launcher.style.top = `${y}px`;
    launcher.style.right = 'auto';
    launcher.style.bottom = 'auto';
    if (save) {
      try { localStorage.setItem(storageKey, JSON.stringify({ left: x, top: y })); } catch (_) {}
    }
  };

  // 恢复上次的位置；没有保存记录时继续使用原 CSS 的右下角默认位置。
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      applyPosition(saved.left, saved.top, false);
    }
  } catch (_) {}

  let pointer = null;
  let dragged = false;
  let suppressClickUntil = 0;

  launcher.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const rect = launcher.getBoundingClientRect();
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    dragged = false;
    try { launcher.setPointerCapture(event.pointerId); } catch (_) {}
    launcher.style.cursor = 'grabbing';
  });

  launcher.addEventListener('pointermove', (event) => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    const rect = launcher.getBoundingClientRect();
    const left = clamp(pointer.left + dx, 0, window.innerWidth - rect.width);
    const top = clamp(pointer.top + dy, 0, window.innerHeight - rect.height);
    launcher.style.left = `${left}px`;
    launcher.style.top = `${top}px`;
    launcher.style.right = 'auto';
    launcher.style.bottom = 'auto';
    event.preventDefault();
  }, { passive: false });

  const finish = (event) => {
    if (!pointer || event.pointerId !== pointer.id) return;
    if (dragged) {
      const left = Number.parseFloat(launcher.style.left);
      const top = Number.parseFloat(launcher.style.top);
      if (Number.isFinite(left) && Number.isFinite(top)) applyPosition(left, top, true);
      suppressClickUntil = Date.now() + 500;
    }
    pointer = null;
    launcher.style.cursor = 'grab';
  };

  launcher.addEventListener('pointerup', finish);
  launcher.addEventListener('pointercancel', finish);
  launcher.addEventListener('lostpointercapture', finish);

  // 捕获阶段屏蔽拖动结束时产生的合成 click。
  launcher.addEventListener('click', (event) => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClickUntil = 0;
    }
  }, true);

  window.addEventListener('resize', () => {
    if (!launcher.style.left || !launcher.style.top) return;
    const rect = launcher.getBoundingClientRect();
    applyPosition(rect.left, rect.top, true);
  });
}

async function loadJson(relPath) {
  const url = new URL(relPath, import.meta.url);
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`[EsportsMatch] 加载 ${relPath} 失败: HTTP ${resp.status}`);
  return await resp.json();
}

export async function bootEsportsMatch({ autoOpen = false } = {}) {
  if (appInstance) {
    if (autoOpen) appInstance.open();
    return appInstance;
  }

  const [seasons, champions, seasonMeta, highlightIndex, esportsDb] = await Promise.all([
    loadJson('./data/seasons.json'),
    loadJson('./data/champions.json'),
    loadJson('./data/season_meta.json').catch(() => ({})),
    loadJson('./data/highlight_videos.json').catch(() => ({})),
    loadJson('./data/esports_db.json').catch(() => ({ people: {}, clubs: {} })),
  ]);

  appInstance = new EsportsMatchApp({
    seasons,
    champions,
    seasonMeta,
    highlightIndex,
    esportsDb,
    mountRoot: document.body,
  });
  appInstance.mount();
  installLauncherDrag(appInstance.launcherEl);
  appInstance.initLiveDbAutoInjection();

  // 挂载到 SillyTavern 扩展菜单
  const extMenu = document.querySelector('#extensionsMenu');
  if (extMenu && !document.querySelector('#em-ext-menu-item')) {
    const item = document.createElement('div');
    item.id = 'em-ext-menu-item';
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.innerHTML = `<i class="fa-solid fa-trophy"></i><span>电竞之路 · BP 与比赛模拟器 (S1–S16)</span>`;
    item.addEventListener('click', () => appInstance.open());
    extMenu.appendChild(item);
  }

  // 注册 /match 斜杠命令
  const stCtx = window.SillyTavern?.getContext?.();
  if (stCtx?.SlashCommandParser && stCtx?.SlashCommand) {
    try {
      stCtx.SlashCommandParser.addCommandObject(
        stCtx.SlashCommand.fromProps({
          name: 'match',
          callback: () => {
            appInstance.open();
            return '';
          },
          helpString: '打开《电竞之路》赛场 BP 与半自动比赛模拟器',
        })
      );
    } catch (_) {}
  }

  if (autoOpen) appInstance.open();
  return appInstance;
}

export function disposeEsportsMatch() {
  if (appInstance) {
    appInstance.dispose();
    appInstance = null;
  }
  document.querySelector('#em-ext-menu-item')?.remove();
}

if (typeof window !== 'undefined' && !window.__ESPORTS_MATCH_SKIP_AUTOBOOT) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => bootEsportsMatch().catch(console.error));
  } else {
    bootEsportsMatch().catch(console.error);
  }
}
