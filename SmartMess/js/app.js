import {
  STUDENT_PROFILE,
  STAFF_PROFILE,
  THALI_OPTIONS,
  INITIAL_PASSES,
  INITIAL_POLL,
  INITIAL_LEAVES,
  INITIAL_REVIEWS,
  INITIAL_SCANS,
  NOTICES
} from './data.js';
import {
  esc,
  formatTimer,
  renderShell,
  renderLogin,
  renderPassView,
  renderMenuView,
  renderHistoryView,
  renderLeaveView,
  renderFeedbackView,
  renderScannerView
} from './views.js';

const STORAGE_KEY = 'smartmess_clean_v1';
const appEl = document.getElementById('app');

function todayName() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const name = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return days.includes(name) ? name : 'Monday';
}

function defaultState() {
  return {
    loggedIn: true,
    role: 'student',
    user: { ...STUDENT_PROFILE },
    tab: 'pass',
    vegOnly: true,
    activePass: { ...INITIAL_PASSES[0] },
    passes: INITIAL_PASSES.map((p) => ({ ...p })),
    timeLeft: 6300,
    qrModalOpen: false,
    historyModalId: null,
    selectedVariant: 'royal',
    selectedSpice: 'Regular Medium',
    selectedAddons: ['Extra Butter Roti', 'Cold Lassi'],
    selectedCounter: 'Counter 02 - Special Lunch',
    selectedSlot: '12:45 PM',
    selectedDay: todayName(),
    menuCategory: 'All',
    menuSearch: '',
    poll: { ...INITIAL_POLL },
    hasVoted: false,
    historyFilter: 'All',
    historySearch: '',
    leaveStart: '2026-11-28',
    leaveEnd: '2026-11-30',
    leaveMeals: ['Lunch', 'Dinner'],
    leaveReason: 'Weekend visit home',
    leaves: INITIAL_LEAVES.map((l) => ({ ...l })),
    reviews: INITIAL_REVIEWS.map((r) => ({ ...r })),
    notices: NOTICES.map((n) => ({ ...n })),
    reviewRating: 5,
    reviewMeal: "Today's Special Lunch Thali",
    reviewTag: 'Tasty',
    reviewComment: '',
    manualToken: '',
    lastScan: null,
    servedCount: 382,
    totalTarget: 500,
    scans: INITIAL_SCANS.map((s) => ({ ...s })),
    pins: {
      'CS26-042': '2026',
      'MESS-STAFF-15': 'admin789'
    },
    busy: false,
    toast: ''
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState();
    const parsed = JSON.parse(saved);
    return {
      ...defaultState(),
      ...parsed,
      pins: { ...defaultState().pins, ...(parsed.pins || {}) },
      busy: false,
      toast: ''
    };
  } catch {
    return defaultState();
  }
}

const state = loadState();
let loginDraft = {
  role: 'student',
  uniqueId: '',
  pin: '',
  forgotMode: false,
  resetId: '',
  generatedPin: '',
  error: ''
};
let toastTimer = null;

function save() {
  try {
    const { busy, toast, ...rest } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  } catch {
    // Ignore storage quota errors
  }
}

function notify(msg) {
  state.toast = msg;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = '';
    render();
  }, 3000);
  render();
}

function render(persist = false) {
  if (persist) save();

  const active = document.activeElement;
  const focusId = active?.id || null;
  const start = typeof active?.selectionStart === 'number' ? active.selectionStart : null;
  const end = typeof active?.selectionEnd === 'number' ? active.selectionEnd : null;

  let pageHtml = '';
  if (!state.loggedIn) {
    pageHtml = renderLogin(loginDraft);
  } else {
    let view = '';
    if (state.tab === 'menu') view = renderMenuView(state);
    else if (state.tab === 'history') view = renderHistoryView(state);
    else if (state.tab === 'leave') view = state.role === 'student' ? renderLeaveView(state) : renderScannerView(state);
    else if (state.tab === 'feedback') view = renderFeedbackView(state);
    else if (state.tab === 'scanner') view = renderScannerView(state);
    else view = renderPassView(state);

    pageHtml = renderShell(state, view);
  }

  const toastHtml = state.toast ? `<div class="toast">${esc(state.toast)}</div>` : '';
  appEl.innerHTML = `${pageHtml}${toastHtml}`;

  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      if (start !== null && typeof el.setSelectionRange === 'function') {
        try {
          el.setSelectionRange(start, end ?? start);
        } catch {
          // Ignore inputs without selection range
        }
      }
    }
  }
}

function claimPass(tokenId) {
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const target = state.passes.find((p) => p.id.toUpperCase() === tokenId.toUpperCase());

  if (state.activePass && state.activePass.id.toUpperCase() === tokenId.toUpperCase()) {
    const claimed = { ...state.activePass, status: 'Claimed', claimedAt: `${now} at Counter 02` };
    state.activePass = null;
    state.passes = state.passes.map((p) => (p.id === claimed.id ? claimed : p));
    return claimed;
  }
  if (target) {
    target.status = 'Claimed';
    target.claimedAt = `${now} at Counter 02`;
    return target;
  }
  return null;
}

function updateLeavePreview() {
  const start = new Date(state.leaveStart);
  const end = new Date(state.leaveEnd);
  const valid = !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end >= start;
  const days = valid ? Math.max(1, Math.round((end - start) / 86400000) + 1) : 1;
  const count = days * state.leaveMeals.length;

  const metaEl = document.getElementById('leave-meta');
  const amtEl = document.getElementById('leave-amount');
  if (metaEl) metaEl.textContent = `${count} meals @ ₹65/meal (${days} day${days > 1 ? 's' : ''})`;
  if (amtEl) amtEl.textContent = `₹${count * 65}`;
}

function downloadCsv() {
  const headers = ['Token', 'Date', 'Time', 'Meal', 'Options', 'Counter', 'Status'];
  const lines = state.passes.map((p) =>
    [p.id, p.date, p.generatedTime, p.mealType, p.dietPreference, p.counter, p.status]
      .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
      .join(',')
  );
  const blob = new Blob([[headers.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'smartmess-history.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  notify('Downloaded smartmess-history.csv');
}

setInterval(() => {
  if (state.loggedIn && state.activePass && state.timeLeft > 0) {
    state.timeLeft -= 1;
    const el = document.getElementById('pass-timer');
    if (el) el.textContent = formatTimer(state.timeLeft);
  }
}, 1000);

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-stop="true"]') && !e.target.closest('[data-action]')) return;
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const act = btn.dataset.action;

  if (act === 'tab') {
    state.tab = btn.dataset.tab;
    render(true);
  } else if (act === 'toggle-veg') {
    state.vegOnly = !state.vegOnly;
    save();
    notify(state.vegOnly ? 'Veg Only: ON' : 'Veg Only: OFF');
  } else if (act === 'toggle-role') {
    if (state.role === 'student') {
      state.role = 'staff';
      state.user = { ...STAFF_PROFILE };
      state.tab = 'scanner';
      save();
      notify('Switched to Staff mode');
    } else {
      state.role = 'student';
      state.user = { ...STUDENT_PROFILE };
      state.tab = 'pass';
      save();
      notify('Switched to Student mode');
    }
  } else if (act === 'logout') {
    state.loggedIn = false;
    state.qrModalOpen = false;
    loginDraft = { ...loginDraft, uniqueId: '', pin: '', forgotMode: false, resetId: '', generatedPin: '', error: '' };
    save();
    notify('Logged out');
  } else if (act === 'reset') {
    localStorage.removeItem(STORAGE_KEY);
    Object.assign(state, defaultState());
    notify('Demo data reset');
  } else if (act === 'login-role') {
    loginDraft = { ...loginDraft, role: btn.dataset.role, error: '' };
    render();
  } else if (act === 'forgot-pin') {
    loginDraft = {
      ...loginDraft,
      forgotMode: true,
      resetId: loginDraft.uniqueId,
      generatedPin: '',
      error: ''
    };
    render();
  } else if (act === 'back-to-login') {
    loginDraft = { ...loginDraft, forgotMode: false, error: '' };
    render();
  } else if (act === 'pick-thali') {
    state.selectedVariant = btn.dataset.id;
    render();
  } else if (act === 'pick-spice') {
    state.selectedSpice = btn.dataset.val;
    render();
  } else if (act === 'toggle-addon') {
    const val = btn.dataset.val;
    state.selectedAddons = state.selectedAddons.includes(val)
      ? state.selectedAddons.filter((a) => a !== val)
      : [...state.selectedAddons, val];
    render();
  } else if (act === 'open-qr') {
    state.qrModalOpen = true;
    render();
  } else if (act === 'close-qr') {
    state.qrModalOpen = false;
    render();
  } else if (act === 'print-pass') {
    window.print();
  } else if (act === 'copy-pass') {
    const text = `SmartMess ${state.activePass?.id || ''} (${state.activePass?.counter || ''})`;
    navigator.clipboard?.writeText(text).catch(() => {});
    notify('Pass details copied');
  } else if (act === 'cancel-pass' && state.activePass) {
    const id = state.activePass.id;
    state.passes = state.passes.map((p) =>
      p.id === id ? { ...p, status: 'Cancelled', reason: 'Cancelled (1 meal refunded)' } : p
    );
    state.activePass = null;
    state.user.balanceMeals = Math.min(state.user.totalMeals, (state.user.balanceMeals ?? 24) + 1);
    save();
    notify(`Token ${id} cancelled & refunded`);
  } else if (act === 'menu-cat') {
    state.menuCategory = btn.dataset.val;
    render();
  } else if (act === 'pick-day') {
    state.selectedDay = btn.dataset.day;
    render(true);
  } else if (act === 'vote-dish' && !state.hasVoted) {
    const dish = btn.dataset.dish;
    if (state.poll[dish] !== undefined) {
      state.poll[dish] += 1;
      state.hasVoted = true;
      save();
      notify(`Voted for ${dish}`);
    }
  } else if (act === 'history-filter') {
    state.historyFilter = btn.dataset.val;
    render();
  } else if (act === 'open-pass-modal') {
    state.historyModalId = btn.dataset.id;
    render();
  } else if (act === 'close-pass-modal') {
    state.historyModalId = null;
    render();
  } else if (act === 'export-csv') {
    downloadCsv();
  } else if (act === 'toggle-leave-meal') {
    const meal = btn.dataset.meal;
    if (state.leaveMeals.includes(meal) && state.leaveMeals.length === 1) {
      notify('Select at least one meal');
      return;
    }
    state.leaveMeals = state.leaveMeals.includes(meal)
      ? state.leaveMeals.filter((m) => m !== meal)
      : [...state.leaveMeals, meal];
    render();
  } else if (act === 'cancel-leave') {
    state.leaves = state.leaves.filter((l) => l.id !== btn.dataset.id);
    save();
    notify('Mess leave cancelled');
  } else if (act === 'set-rating') {
    state.reviewRating = Number(btn.dataset.val) || 5;
    render();
  } else if (act === 'pick-review-tag') {
    state.reviewTag = btn.dataset.val;
    render();
  } else if (act === 'like-review') {
    const id = Number(btn.dataset.id);
    state.reviews = state.reviews.map((r) => (r.id === id ? { ...r, likes: r.likes + 1 } : r));
    render(true);
  } else if (act === 'scan-active' && !state.busy) {
    state.busy = true;
    render();
    setTimeout(() => {
      state.busy = false;
      const target = state.activePass;
      const token = target ? target.id : `#LN-${Math.floor(1000 + Math.random() * 8999)}`;
      const name = target ? target.beneficiary : 'Aryan Sharma (CS26-042)';
      const meal = target ? target.mealType : 'Special Royal Lunch Thali';
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (target) claimPass(target.id);
      state.lastScan = { token, name, meal, time: now, status: 'Verified & Served' };
      state.servedCount += 1;
      state.scans = [{ id: token, name: name.split('(')[0].trim(), roll: 'CS26-042', meal, time: now }, ...state.scans];
      save();
      notify(`Token ${token} verified`);
    }, 500);
  }
});

document.addEventListener('input', (e) => {
  const { id, value } = e.target;
  if (id === 'login-id') loginDraft.uniqueId = value;
  else if (id === 'reset-id') loginDraft.resetId = value;
  else if (id === 'login-pin') loginDraft.pin = value;
  else if (id === 'menu-search') { state.menuSearch = value; render(); }
  else if (id === 'history-search') { state.historySearch = value; render(); }
  else if (id === 'review-comment') state.reviewComment = value;
  else if (id === 'manual-token') state.manualToken = value;
});

document.addEventListener('change', (e) => {
  const { id, value } = e.target;
  if (id === 'pass-counter') state.selectedCounter = value;
  else if (id === 'pass-slot') state.selectedSlot = value;
  else if (id === 'leave-start') { state.leaveStart = value; updateLeavePreview(); }
  else if (id === 'leave-end') { state.leaveEnd = value; updateLeavePreview(); }
  else if (id === 'leave-reason') state.leaveReason = value;
  else if (id === 'review-meal') state.reviewMeal = value;
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = e.target.id;

  if (id === 'forgot-form') {
    const uid = loginDraft.resetId.trim().toUpperCase();
    if (!uid) {
      loginDraft.error = 'Please enter your Unique ID.';
      render();
      return;
    }
    const newPin = String(Math.floor(1000 + Math.random() * 9000));
    state.pins = { ...(state.pins || {}), [uid]: newPin };
    loginDraft.generatedPin = newPin;
    loginDraft.uniqueId = uid;
    loginDraft.pin = '';
    loginDraft.error = '';
    save();
    notify(`New PIN generated for ${uid}`);
  } else if (id === 'login-form') {
    const uid = loginDraft.uniqueId.trim().toUpperCase();
    const enteredPin = loginDraft.pin.trim();

    if (!uid || !enteredPin) {
      loginDraft.error = 'Please enter your Unique ID and PIN.';
      render();
      return;
    }

    const expectedPin = state.pins?.[uid];
    if (expectedPin && expectedPin !== enteredPin) {
      loginDraft.error = 'Incorrect PIN. Click Forgot PIN? to generate a new one.';
      render();
      return;
    }

    if (!expectedPin) {
      state.pins = { ...(state.pins || {}), [uid]: enteredPin };
    }

    if (loginDraft.role === 'student') {
      state.role = 'student';
      state.user = {
        ...STUDENT_PROFILE,
        rollNumber: uid,
        name: uid === 'CS26-042' ? 'Aryan Sharma' : `Student (${uid})`
      };
      state.loggedIn = true;
      state.tab = 'pass';
    } else {
      state.role = 'staff';
      state.user = {
        ...STAFF_PROFILE,
        staffId: uid
      };
      state.loggedIn = true;
      state.tab = 'scanner';
    }
    loginDraft.error = '';
    save();
    notify('Signed in');
  } else if (id === 'pass-form') {
    if ((state.user.balanceMeals ?? 0) <= 0) {
      notify('No meal credits remaining');
      return;
    }
    const thali = THALI_OPTIONS.find((t) => t.id === state.selectedVariant) || THALI_OPTIONS[0];
    const now = new Date();
    const tokenId = `#LN-${Math.floor(1000 + Math.random() * 9000)}`;
    const pass = {
      id: tokenId,
      mealType: thali.title,
      dietPreference: state.selectedSpice + (state.selectedAddons.length ? ` + ${state.selectedAddons.join(', ')}` : ''),
      date: now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      timeSlot: '12:30 PM - 02:30 PM',
      generatedTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      counter: state.selectedCounter,
      status: 'Active',
      beneficiary: `${state.user.name} (${state.user.rollNumber || 'CS26-042'})`,
      hostel: state.user.hostel || 'Hostel Block A (Boys)',
      roomNo: state.user.roomNo || 'A-312',
      calories: thali.calories,
      image: thali.image,
      items: thali.items,
      qrValue: `SMARTMESS-${tokenId.replace('#', '')}-${state.user.rollNumber || 'CS26-042'}`
    };
    state.activePass = pass;
    state.passes = [pass, ...state.passes];
    state.user.balanceMeals = Math.max(0, (state.user.balanceMeals ?? 24) - 1);
    state.timeLeft = 6300;
    save();
    notify(`Lunch pass ${tokenId} generated`);
  } else if (id === 'leave-form') {
    const start = new Date(state.leaveStart);
    const end = new Date(state.leaveEnd);
    if (end < start) {
      notify('End date must be after start date');
      return;
    }
    const days = Math.max(1, Math.round((end - start) / 86400000) + 1);
    const totalMeals = days * state.leaveMeals.length;
    const rebateAmount = totalMeals * 65;

    state.leaves = [
      {
        id: `OFF-${Math.floor(1000 + Math.random() * 9000)}`,
        dates: `${state.leaveStart} to ${state.leaveEnd}`,
        meals: [...state.leaveMeals],
        totalMeals,
        rebateAmount,
        status: 'Approved',
        reason: state.leaveReason
      },
      ...state.leaves
    ];
    save();
    notify(`Leave submitted (₹${rebateAmount} rebate)`);
  } else if (id === 'feedback-form') {
    if (!state.reviewComment.trim()) {
      notify('Please add a short comment');
      return;
    }
    state.reviews = [
      {
        id: Date.now(),
        studentName: state.user.name || 'Aryan Sharma',
        hostel: state.user.hostel || 'Hostel Block A',
        rating: state.reviewRating,
        meal: state.reviewMeal,
        comment: state.reviewComment.trim(),
        time: 'Just now',
        likes: 1,
        tags: [state.reviewTag]
      },
      ...state.reviews
    ];
    state.reviewComment = '';
    save();
    notify('Feedback posted');
  } else if (id === 'manual-scan-form') {
    const raw = state.manualToken.trim().toUpperCase();
    if (!raw) {
      notify('Enter a token ID');
      return;
    }
    const token = raw.startsWith('#') ? raw : `#${raw}`;
    const claimed = claimPass(token);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    state.lastScan = {
      token,
      name: claimed ? claimed.beneficiary : `Student (${token})`,
      meal: claimed ? claimed.mealType : 'Special Royal Lunch Thali',
      time: now,
      status: claimed ? 'Matched & Claimed' : 'Verified'
    };
    state.servedCount += 1;
    state.manualToken = '';
    state.scans = [{ id: token, name: claimed ? claimed.beneficiary.split('(')[0].trim() : 'Student', roll: token, meal: state.lastScan.meal, time: now }, ...state.scans];
    save();
    notify(`Token ${token} verified`);
  }
});

render();
