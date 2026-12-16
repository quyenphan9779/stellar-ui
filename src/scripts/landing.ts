const toast = document.getElementById('ui-toast');
let toastTimer = 0;
const showToast = (message: string) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2200);
};

const items = Array.from(document.querySelectorAll<HTMLElement>('.bento-item'));
const search = document.getElementById('component-search') as HTMLInputElement | null;
let category = 'all';
const filter = () => {
  const query = search?.value.trim().toLowerCase() ?? '';
  let count = 0;
  items.forEach((item) => {
    const categories = (item.dataset.category ?? '').split(' ');
    const matches = (category === 'all' || categories.includes(category)) &&
      (!query || (item.dataset.keywords ?? '').toLowerCase().includes(query));
    item.classList.toggle('hidden', !matches);
    if (matches) count++;
  });
  document.getElementById('bento-grid')?.classList.toggle('hidden', count === 0);
  document.getElementById('empty-search-state')?.classList.toggle('hidden', count !== 0);
};
search?.addEventListener('input', filter);
document.getElementById('btn-reset-filters')?.addEventListener('click', () => {
  category = 'all';
  if (search) search.value = '';
  document.querySelector<HTMLButtonElement>('[data-nav-category="all"]')?.click();
  filter();
});
document.querySelectorAll<HTMLButtonElement>('[data-nav-category]').forEach((button) => {
  button.addEventListener('click', () => {
    category = button.dataset.navCategory ?? 'all';
    document.querySelectorAll('[data-nav-category]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('sidebar-item-active', active);
      item.classList.toggle('text-white', active);
      item.classList.toggle('text-slate-400', !active);
    });
    filter();
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-surface-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('stellar-window')?.setAttribute('data-surface', button.dataset.surfaceTab ?? 'glass');
    document.querySelectorAll('[data-surface-tab]').forEach((tab) => {
      const active = tab === button;
      tab.setAttribute('aria-selected', String(active));
      tab.classList.toggle('text-white', active);
      tab.classList.toggle('text-slate-400', !active);
      tab.classList.toggle('bg-white/[0.12]', active);
      tab.classList.toggle('border-white/15', active);
      tab.classList.toggle('border-transparent', !active);
    });
  });
});

const dropdowns = [
  ['btn-radius-menu', 'radius-dropdown'],
  ['btn-sort-menu', 'sort-dropdown'],
  ['btn-lang-select', 'lang-menu'],
] as const;
const closeDropdowns = () => dropdowns.forEach(([buttonId, menuId]) => {
  document.getElementById(menuId)?.classList.add('hidden');
  document.getElementById(buttonId)?.setAttribute('aria-expanded', 'false');
});
dropdowns.forEach(([buttonId, menuId]) => {
  const button = document.getElementById(buttonId);
  const menu = document.getElementById(menuId);
  button?.addEventListener('click', (event) => {
    event.stopPropagation();
    const shouldOpen = menu?.classList.contains('hidden');
    closeDropdowns();
    if (shouldOpen) {
      menu?.classList.remove('hidden');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
document.addEventListener('click', closeDropdowns);
document.querySelectorAll<HTMLButtonElement>('[data-radius-value]').forEach((option) => {
  option.addEventListener('click', () => {
    const radius = option.dataset.radiusValue ?? '10';
    document.documentElement.style.setProperty('--card-radius', `${radius}px`);
    const label = document.getElementById('radius-current');
    if (label) label.textContent = radius;
    closeDropdowns();
  });
});
document.querySelectorAll<HTMLButtonElement>('[data-sort-value]').forEach((option) => {
  option.addEventListener('click', () => {
    const grid = document.getElementById('bento-grid');
    const columns = Array.from(document.querySelectorAll<HTMLElement>('[data-col]'));
    const value = option.dataset.sortValue ?? 'Featured';
    const order = value === 'Newest' ? [...columns].reverse()
      : value === 'Most Popular' ? [columns[2], columns[0], columns[1]].filter(Boolean)
      : [...columns].sort((a, b) => Number(a.dataset.col) - Number(b.dataset.col));
    order.forEach((column) => grid?.appendChild(column));
    const label = document.getElementById('sort-current');
    if (label) label.textContent = value === 'Featured' ? 'Sort by' : value;
    closeDropdowns();
  });
});
document.querySelectorAll<HTMLButtonElement>('[data-lang-opt]').forEach((option) => {
  option.addEventListener('click', () => {
    const label = document.getElementById('current-lang');
    if (label) label.textContent = option.dataset.langOpt ?? 'English';
    closeDropdowns();
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-canvas-feature]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('skyscape-window')?.setAttribute('data-surface', button.dataset.canvasSurface ?? 'glass');
    document.querySelectorAll('[data-canvas-feature]').forEach((tab) => {
      const active = tab === button;
      tab.setAttribute('aria-selected', String(active));
      tab.classList.toggle('opacity-100', active);
      tab.classList.toggle('opacity-45', !active);
    });
  });
});
document.querySelectorAll<HTMLButtonElement>('[data-skyscape-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-skyscape-tab]').forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle('border-white/15', active);
      tab.classList.toggle('bg-white/[0.12]', active);
      tab.classList.toggle('text-white', active);
      tab.classList.toggle('border-transparent', !active);
      tab.classList.toggle('text-slate-400', !active);
    });
  });
});

const priceSlider = document.getElementById('skyscape-price-slider') as HTMLInputElement | null;
const updatePrice = (value: string) => {
  const amount = document.getElementById('skyscape-price-val');
  const pill = document.getElementById('skyscape-price-pill');
  if (amount) amount.textContent = value;
  if (pill) pill.textContent = value;
};
priceSlider?.addEventListener('input', () => updatePrice(priceSlider.value));
document.getElementById('skyscape-clear-price')?.addEventListener('click', () => {
  if (priceSlider) priceSlider.value = '6000';
  updatePrice('6000');
});
let bagCount = 1;
const bagCountLabel = document.getElementById('bag-count');
document.getElementById('bag-plus')?.addEventListener('click', () => {
  bagCount = Math.min(5, bagCount + 1);
  if (bagCountLabel) bagCountLabel.textContent = String(bagCount);
});
document.getElementById('bag-minus')?.addEventListener('click', () => {
  bagCount = Math.max(0, bagCount - 1);
  if (bagCountLabel) bagCountLabel.textContent = String(bagCount);
});
document.getElementById('skyscape-reset-btn')?.addEventListener('click', () => {
  bagCount = 1;
  if (bagCountLabel) bagCountLabel.textContent = '1';
  if (priceSlider) priceSlider.value = '6000';
  updatePrice('6000');
});
const from = document.getElementById('flight-from') as HTMLInputElement | null;
const to = document.getElementById('flight-to') as HTMLInputElement | null;
document.getElementById('btn-swap-route')?.addEventListener('click', () => {
  if (!from || !to) return;
  [from.value, to.value] = [to.value, from.value];
});
document.getElementById('btn-search-flights')?.addEventListener('click', () => {
  showToast(`Flights: ${from?.value ?? 'Montreal'} to ${to?.value ?? 'Tokyo'}`);
});

const mobbinCard = document.getElementById('mobbin-card');
const setMobbinLight = (light: boolean) => {
  if (!mobbinCard) return;
  mobbinCard.classList.toggle('mobbin-light', light);
  const pairs = [
    ['.mobbin-title', 'text-slate-900', 'text-white'],
    ['.mobbin-sub', 'text-slate-600', 'text-slate-400'],
    ['.mobbin-desc', 'text-slate-700', 'text-slate-300/90'],
    ['.mobbin-author', 'text-slate-800', 'text-slate-300'],
    ['.mobbin-divider', 'border-slate-900/10', 'border-white/10'],
  ];
  pairs.forEach(([selector, lightClass, darkClass]) => {
    const child = mobbinCard.querySelector(selector);
    child?.classList.toggle(lightClass, light);
    child?.classList.toggle(darkClass, !light);
  });
};
document.getElementById('mobbin-dark-btn')?.addEventListener('click', () => setMobbinLight(false));
document.getElementById('mobbin-light-btn')?.addEventListener('click', () => setMobbinLight(true));
let voteCount = 24;
let userVote: 'up' | 'down' | null = null;
const setVote = (vote: 'up' | 'down') => {
  const nextVote = userVote === vote ? null : vote;
  voteCount += userVote === vote ? (vote === 'up' ? -1 : 1)
    : userVote === null ? (vote === 'up' ? 1 : -1)
    : (vote === 'up' ? 2 : -2);
  userVote = nextVote;
  const count = document.getElementById('vote-count');
  if (count) count.textContent = String(voteCount);
  document.getElementById('btn-upvote')?.classList.toggle('text-blue-300', userVote === 'up');
  document.getElementById('btn-downvote')?.classList.toggle('text-rose-300', userVote === 'down');
};
document.getElementById('btn-upvote')?.addEventListener('click', () => setVote('up'));
document.getElementById('btn-downvote')?.addEventListener('click', () => setVote('down'));
const dialSteps = [25, 50, 75, 100];
let dialIndex = 1;
document.getElementById('dial-progress-btn')?.addEventListener('click', () => {
  dialIndex = (dialIndex + 1) % dialSteps.length;
  const percent = dialSteps[dialIndex];
  const label = document.getElementById('dial-progress-value');
  if (label) label.textContent = `${percent}%`;
  document.querySelectorAll<SVGLineElement>('.dial-tick').forEach((tick, index) => {
    tick.setAttribute('stroke', index < Math.round(percent * 0.36) ? '#38BDF8' : 'rgba(148, 163, 184, 0.35)');
  });
});
document.getElementById('btn-toggle-modular')?.addEventListener('click', () => {
  document.getElementById('modular-overlay-card')?.classList.add('lg:hidden');
  const restore = document.getElementById('btn-restore-modular');
  restore?.classList.remove('hidden');
  restore?.classList.add('inline-flex');
});
document.getElementById('btn-restore-modular')?.addEventListener('click', () => {
  document.getElementById('modular-overlay-card')?.classList.remove('lg:hidden');
  const restore = document.getElementById('btn-restore-modular');
  restore?.classList.add('hidden');
  restore?.classList.remove('inline-flex');
});

document.querySelectorAll<HTMLButtonElement>('[data-utility-action]').forEach((button) => {
  button.addEventListener('click', () => showToast(`${button.textContent?.trim() ?? 'Utility'} ready`));
});

const backdrop = document.getElementById('modal-backdrop');
const openModal = (name: string) => {
  document.querySelectorAll('[id^="modal-content-"]').forEach((section) => section.classList.add('hidden'));
  document.getElementById(`modal-content-${name}`)?.classList.remove('hidden');
  backdrop?.classList.remove('hidden');
  backdrop?.classList.add('flex');
};
const closeModal = () => {
  backdrop?.classList.add('hidden');
  backdrop?.classList.remove('flex');
};
document.getElementById('btn-start-trial')?.addEventListener('click', () => openModal('trial'));
document.getElementById('nav-signup-btn')?.addEventListener('click', () => openModal('trial'));
document.getElementById('nav-login-btn')?.addEventListener('click', () => openModal('login'));
document.getElementById('nav-changelog-btn')?.addEventListener('click', () => openModal('changelog'));
document.getElementById('btn-start-course')?.addEventListener('click', () => openModal('course'));
document.getElementById('btn-new-components')?.addEventListener('click', () => openModal('changelog'));
document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
backdrop?.addEventListener('click', (event) => { if (event.target === backdrop) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

const trialForm = document.getElementById('trial-form') as HTMLFormElement | null;
const trialEmail = document.getElementById('trial-email') as HTMLInputElement | null;
trialForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trialEmail?.value.trim() ?? '');
  document.getElementById('trial-error')?.classList.toggle('hidden', validEmail);
  if (validEmail) {
    trialForm.classList.add('hidden');
    document.getElementById('trial-success')?.classList.remove('hidden');
  }
});
const loginForm = document.getElementById('login-form') as HTMLFormElement | null;
loginForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = (document.getElementById('login-email') as HTMLInputElement | null)?.value.trim() ?? '';
  const password = (document.getElementById('login-password') as HTMLInputElement | null)?.value ?? '';
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length >= 6;
  document.getElementById('login-error')?.classList.toggle('hidden', valid);
  if (valid) {
    closeModal();
    showToast('Signed in to Stellar');
  }
});

document.querySelectorAll<HTMLElement>('[data-quick-toast]').forEach((element) => {
  element.addEventListener('click', () => showToast(element.dataset.quickToast ?? 'Done'));
});
document.querySelectorAll<HTMLElement>('[data-open-trial]').forEach((element) => {
  element.addEventListener('click', () => openModal('trial'));
});
