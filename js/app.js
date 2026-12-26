// Main Application Controller: Hash Router, Theme, Sidebar & Toast System

import { EXAM_META } from './data/examMeta.js';
import { getCountdownToWrittenExam } from './utils/scoring.js';
import { icon } from './utils/icons.js';
import { store } from './state/store.js';

import { renderHomeView } from './views/homeView.js';
import { renderExamView, cleanupExamView } from './views/examView.js';
import { renderPracticeView } from './views/practiceView.js';
import { renderFlashcardsView, cleanupFlashcardsView } from './views/flashcardsView.js';
import { renderNotesView } from './views/notesView.js';
import { renderInterviewView, cleanupInterviewView } from './views/interviewView.js';
import { renderToolsView } from './views/toolsView.js';

const ROUTES = {
  '': 'home',
  '/': 'home',
  '/deneme': 'exam',
  '/pratik': 'practice',
  '/kartlar': 'flashcards',
  '/notlar': 'notes',
  '/mulakat': 'interview',
  '/araclar': 'tools',
};

const ROUTE_TO_HASH = {
  home: '#/',
  exam: '#/deneme',
  practice: '#/pratik',
  flashcards: '#/kartlar',
  notes: '#/notlar',
  interview: '#/mulakat',
  tools: '#/araclar',
};

let pendingParams = null;

function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 200ms ease';
    setTimeout(() => el.remove(), 220);
  }, 2600);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  document.querySelectorAll('.theme-icon-slot').forEach((slot) => {
    slot.innerHTML = icon(isDark ? 'sun' : 'moon');
  });
  const label = document.getElementById('theme-label');
  if (label) label.textContent = isDark ? 'Gündüz Modu' : 'Gece Modu';
}

function toggleTheme() {
  const next = store.getTheme() === 'dark' ? 'light' : 'dark';
  store.setTheme(next);
  applyTheme(next);
}

function renderSidebarCountdown() {
  const el = document.getElementById('sidebar-countdown');
  if (!el) return;
  const cd = getCountdownToWrittenExam();
  el.innerHTML = `
    <div class="countdown-label">2027 Yazılı Sınav</div>
    <div class="countdown-value">${cd.isPast ? 'Sınav Dönemi' : `${cd.days} Gün ${cd.hours} Saat`}</div>
    <div class="countdown-sub">${EXAM_META.writtenDateLabel}</div>
  `;
}

function closeMobileMenu() {
  document.getElementById('sidebar')?.classList.remove('open');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) backdrop.hidden = true;
  document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded', 'false');
}

function openMobileMenu() {
  document.getElementById('sidebar')?.classList.add('open');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) backdrop.hidden = false;
  document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded', 'true');
}

function navigate(routeName, params = null) {
  pendingParams = params;
  const targetHash = ROUTE_TO_HASH[routeName] || '#/';
  if (window.location.hash === targetHash) {
    renderCurrentRoute();
  } else {
    window.location.hash = targetHash;
  }
  closeMobileMenu();
}

function resolveRoute() {
  const rawHash = window.location.hash.replace(/^#/, '') || '/';
  const clean = rawHash.split('?')[0];
  return ROUTES[clean] || 'home';
}

function renderCurrentRoute() {
  cleanupExamView();
  cleanupFlashcardsView();
  cleanupInterviewView();

  const route = resolveRoute();
  const main = document.getElementById('main-content');
  if (!main) return;

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });

  const ctx = { navigate, showToast, params: pendingParams };
  pendingParams = null;

  switch (route) {
    case 'exam':
      renderExamView(main, ctx);
      break;
    case 'practice':
      renderPracticeView(main, ctx);
      break;
    case 'flashcards':
      renderFlashcardsView(main, ctx);
      break;
    case 'notes':
      renderNotesView(main, ctx);
      break;
    case 'interview':
      renderInterviewView(main, ctx);
      break;
    case 'tools':
      renderToolsView(main, ctx);
      break;
    case 'home':
    default:
      renderHomeView(main, ctx);
      break;
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

let deferredInstallPrompt = null;

function setupPwaInstall() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore service worker failures on non-HTTPS/file origins
      });
    });
  }

  const installBtn = document.getElementById('install-app-btn');
  const modal = document.getElementById('install-modal');
  const closeIcon = document.getElementById('install-modal-close-icon');
  if (closeIcon) closeIcon.innerHTML = icon('close');

  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && installBtn) {
    installBtn.hidden = true;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.hidden = true;
    showToast('Uygulama ana ekrana eklendi!');
  });

  const openModal = () => {
    if (modal) modal.hidden = false;
  };
  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  installBtn?.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (outcome === 'accepted') {
        showToast('Uygulama yükleniyor...');
      }
    } else {
      openModal();
    }
  });

  document.getElementById('install-modal-close')?.addEventListener('click', closeModal);
  document.getElementById('install-modal-ok')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
}

function init() {
  // Populate static icons
  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
  const menuIcon = document.getElementById('mobile-menu-icon');
  if (menuIcon) menuIcon.innerHTML = icon('menu');
  const closeIcon = document.getElementById('sidebar-close-icon');
  if (closeIcon) closeIcon.innerHTML = icon('close');

  // Theme
  applyTheme(store.getTheme());
  document.getElementById('desktop-theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('mobile-theme-toggle')?.addEventListener('click', toggleTheme);

  // Mobile drawer
  document.getElementById('mobile-menu-toggle')?.addEventListener('click', openMobileMenu);
  document.getElementById('sidebar-close')?.addEventListener('click', closeMobileMenu);
  document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => closeMobileMenu());
  });

  setupPwaInstall();
  renderSidebarCountdown();
  window.addEventListener('hashchange', renderCurrentRoute);
  renderCurrentRoute();
}

init();
