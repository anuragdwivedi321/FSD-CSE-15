import { THALI_OPTIONS, WEEKLY_MENU, FOOD_IMAGES, POLL_IMAGES } from './data.js';
import { makeQrSvg } from './qr.js';

const FALLBACK_FOOD_IMG =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 120'><rect width='200' height='120' fill='%23f4f4f5'/><text x='100' y='72' font-size='48' text-anchor='middle'>🍱</text></svg>";

function foodImg(src, alt, cls = 'food-img') {
  return `<img class="${cls}" src="${esc(src || FOOD_IMAGES.royalThali)}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_FOOD_IMG}'" />`;
}

export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatTimer(seconds) {
  const s = Math.max(0, Number(seconds) || 0);
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const sec = String(s % 60).padStart(2, '0');
  return `${h}h : ${m}m : ${sec}s`;
}

export function renderShell(state, bodyHtml) {
  const isStudent = state.role === 'student';
  const nav = [
    { id: 'pass', label: 'Lunch Pass' },
    { id: 'menu', label: 'Weekly Menu' },
    { id: 'history', label: 'History' },
    ...(isStudent ? [{ id: 'leave', label: 'Mess Leave' }] : []),
    { id: 'feedback', label: 'Feedback' },
    { id: 'scanner', label: 'Scanner' }
  ];

  const firstName = esc((state.user.name || 'User').split(' ')[0]);
  const userId = esc(isStudent ? state.user.rollNumber : state.user.staffId);

  return `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-header-row">
          <div class="logo" data-action="tab" data-tab="pass">SmartMess</div>

          <div class="user-actions">
            <span>${firstName} (${userId})</span>
            <button type="button" class="btn btn-sm" data-action="toggle-role">
              ${isStudent ? 'Staff View' : 'Student View'}
            </button>
            <button type="button" class="btn btn-sm btn-danger" data-action="logout">Logout</button>
          </div>
        </div>

        <nav class="nav-links">
          ${nav
            .map(
              (item) => `
            <button type="button" class="nav-btn ${state.tab === item.id ? 'active' : ''}" data-action="tab" data-tab="${item.id}">
              ${item.label}
            </button>
          `
            )
            .join('')}
        </nav>
      </div>
    </header>

    <main class="container">
      ${bodyHtml}
    </main>
  `;
}

export function renderLogin(draft) {
  const isStudent = draft.role === 'student';

  if (draft.forgotMode) {
    return `
      <div class="login-wrap">
        <div class="card">
          <h2>Forgot PIN</h2>
          <p class="muted">Enter your Unique ID to generate a new 4-digit PIN.</p>

          ${draft.error ? `<p class="tag red" style="margin:10px 0;">${esc(draft.error)}</p>` : ''}

          <form id="forgot-form" style="margin-top:12px;">
            <div class="field">
              <label>Unique ID</label>
              <input id="reset-id" class="input" type="text" placeholder="${isStudent ? 'e.g. CS26-042' : 'e.g. MESS-STAFF-15'}" value="${esc(draft.resetId)}" />
            </div>

            <button type="submit" class="btn btn-primary" style="width:100%;">Generate New PIN</button>
          </form>

          ${
            draft.generatedPin
              ? `
            <div class="card" style="margin-top:12px;margin-bottom:0;background:#ecfdf5;border-color:#a7f3d0;">
              <p style="margin-bottom:4px;"><strong>New PIN Generated</strong></p>
              <p>Unique ID: <strong>${esc(draft.resetId.trim().toUpperCase())}</strong></p>
              <p style="margin-bottom:0;">New PIN: <strong>${esc(draft.generatedPin)}</strong></p>
            </div>
          `
              : ''
          }

          <button type="button" class="btn" data-action="back-to-login" style="width:100%;margin-top:12px;">
            Back to Login
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="login-wrap">
      <div class="card">
        <h2>SmartMess Login</h2>
        <p class="muted">Sign in using your Unique ID and PIN.</p>

        <div style="display:flex;gap:8px;margin:12px 0;">
          <button type="button" class="btn ${isStudent ? 'btn-primary' : ''}" data-action="login-role" data-role="student">Student</button>
          <button type="button" class="btn ${!isStudent ? 'btn-primary' : ''}" data-action="login-role" data-role="staff">Mess Staff</button>
        </div>

        ${draft.error ? `<p class="tag red" style="margin-bottom:12px;">${esc(draft.error)}</p>` : ''}

        <form id="login-form">
          <div class="field">
            <label>Unique ID</label>
            <input id="login-id" class="input" type="text" placeholder="${isStudent ? 'e.g. CS26-042' : 'e.g. MESS-STAFF-15'}" value="${esc(draft.uniqueId)}" />
          </div>

          <div class="field">
            <div class="row" style="margin-bottom:4px;">
              <label style="margin-bottom:0;">PIN</label>
              <button type="button" class="btn btn-sm" data-action="forgot-pin">Forgot PIN?</button>
            </div>
            <input id="login-pin" class="input" type="password" placeholder="Enter your PIN" value="${esc(draft.pin)}" />
          </div>

          <button type="submit" class="btn btn-primary" style="width:100%;">Login</button>
        </form>
      </div>
    </div>
  `;
}

export function renderPassView(state) {
  if (!state.activePass) {
    return renderPassForm(state);
  }

  const p = state.activePass;

  return `
    <div class="row" style="margin-bottom:14px;">
      <div>
        <h2>Today's Lunch Pass</h2>
        <p class="muted">Show this QR code at the mess counter.</p>
      </div>
      <span class="tag green">Expires in <strong id="pass-timer">${formatTimer(state.timeLeft)}</strong></span>
    </div>

    <div class="card">
      <div class="row" style="margin-bottom:12px;">
        <div>
          <h3>${esc(p.mealType)}</h3>
          <p class="muted">${esc(p.date)} | ${esc(p.timeSlot)}</p>
        </div>
        <span class="tag blue"><strong>${esc(p.id)}</strong></span>
      </div>

      <div class="grid-2" style="margin-bottom:14px;">
        <div><strong>Student:</strong> ${esc(p.beneficiary)}</div>
        <div><strong>Hostel:</strong> ${esc(p.hostel)} (${esc(p.roomNo)})</div>
        <div><strong>Preferences:</strong> ${esc(p.dietPreference)}</div>
        <div><strong>Counter:</strong> ${esc(p.counter)}</div>
      </div>

      <div class="grid-2" style="margin-bottom:14px;align-items:center;">
        <div>
          <div class="qr-box" data-action="open-qr" title="Click to enlarge QR">
            ${makeQrSvg(p.qrValue || p.id, 110)}
          </div>
          <p class="muted" style="margin-top:6px;">Click QR to enlarge (${esc(p.qrValue || p.id)})</p>
        </div>
        <div>
          ${foodImg(p.image || FOOD_IMAGES.royalThali, p.mealType, 'food-img')}
          ${
            Array.isArray(p.items) && p.items.length
              ? `<strong>Items Included:</strong>
                 <ul class="item-list">
                   ${p.items.map((item) => `<li>${esc(item)}</li>`).join('')}
                 </ul>`
              : ''
          }
        </div>
      </div>

      <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" data-action="print-pass">Print Pass</button>
        <button type="button" class="btn" data-action="copy-pass">Copy Details</button>
        <button type="button" class="btn btn-danger" data-action="cancel-pass">Cancel &amp; Refund</button>
      </div>
    </div>

    ${
      state.qrModalOpen
        ? `
      <div class="modal-bg" data-action="close-qr">
        <div class="modal-box" data-stop="true">
          <div class="row" style="margin-bottom:10px;">
            <strong>${esc(p.id)}</strong>
            <button type="button" class="btn btn-sm" data-action="close-qr">Close</button>
          </div>
          ${makeQrSvg(p.qrValue || p.id, 200)}
          <p class="muted" style="margin-top:10px;">${esc(p.mealType)}</p>
        </div>
      </div>
    `
        : ''
    }
  `;
}

function renderPassForm(state) {
  const spices = ['Regular Medium', 'Low Spice', 'Extra Spicy'];
  const addons = ['Extra Butter Roti', 'Cold Lassi', 'Boondi Raita', 'Sirka Onion', 'Roasted Papad'];
  const counters = ['Counter 01 - Regular Lunch', 'Counter 02 - Special Lunch', 'Counter 03 - Quick Diet'];
  const slots = ['12:45 PM', '01:00 PM', '01:30 PM', '02:00 PM'];

  return `
    <div class="row" style="margin-bottom:14px;">
      <div>
        <h2>Generate Lunch Pass</h2>
        <p class="muted">Select a thali and counter for today's lunch.</p>
      </div>
      <span class="tag">Balance: <strong>${state.user.balanceMeals ?? 24} meals</strong></span>
    </div>

    <form id="pass-form">
      <div class="card">
        <h3>1. Choose Meal</h3>
        <div class="grid-2">
          ${THALI_OPTIONS.map((t) => {
            const active = state.selectedVariant === t.id;
            return `
              <button type="button" class="option-card ${active ? 'selected' : ''}" data-action="pick-thali" data-id="${t.id}">
                ${foodImg(t.image, t.title, 'food-img')}
                <div class="row">
                  <strong>${esc(t.title)}</strong>
                  <span class="tag">${esc(t.tag)}</span>
                </div>
                <ul class="item-list">
                  ${t.items.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
                <div class="muted">${t.calories} | ${t.macros}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h3>2. Spice &amp; Add-ons</h3>
        <div class="field">
          <label>Spice Level</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${spices
              .map(
                (sp) => `<button type="button" class="btn btn-sm ${state.selectedSpice === sp ? 'btn-primary' : ''}" data-action="pick-spice" data-val="${sp}">${sp}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="field" style="margin-bottom:0;">
          <label>Free Extras</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${addons
              .map((a) => {
                const on = state.selectedAddons.includes(a);
                return `<button type="button" class="btn btn-sm ${on ? 'btn-primary' : ''}" data-action="toggle-addon" data-val="${esc(a)}">${on ? '✓ ' : '+ '}${esc(a)}</button>`;
              })
              .join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <h3>3. Counter &amp; Time</h3>
        <div class="grid-2">
          <div class="field">
            <label>Serving Counter</label>
            <select id="pass-counter" class="input">
              ${counters.map((c) => `<option value="${c}" ${state.selectedCounter === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Arrival Time</label>
            <select id="pass-slot" class="input">
              ${slots.map((s) => `<option value="${s}" ${state.selectedSlot === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" ${state.busy ? 'disabled' : ''}>
          ${state.busy ? 'Generating...' : 'Generate Lunch Pass'}
        </button>
      </div>
    </form>
  `;
}

export function renderMenuView(state) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const dayMenu = WEEKLY_MENU[state.selectedDay] || WEEKLY_MENU.Monday;
  const q = state.menuSearch.trim().toLowerCase();
  const categories = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Dinner', 'Special'];

  const meals = Object.entries(dayMenu).filter(([slot, info]) => {
    if (state.menuCategory === 'Special' && !info.special) return false;
    if (state.menuCategory !== 'All' && state.menuCategory !== 'Special' && slot !== state.menuCategory) return false;
    if (!q) return true;
    return slot.toLowerCase().includes(q) || info.items.some((i) => i.toLowerCase().includes(q));
  });

  const totalVotes = Object.values(state.poll).reduce((a, b) => a + b, 0) || 1;

  return `
    <div class="row" style="margin-bottom:14px;">
      <div>
        <h2>Weekly Menu</h2>
        <p class="muted">Daily meal schedule and Sunday poll.</p>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn btn-sm ${state.vegOnly ? 'btn-primary' : ''}" data-action="toggle-veg">
          Veg Only: ${state.vegOnly ? 'ON' : 'OFF'}
        </button>
        <input id="menu-search" class="input" style="max-width:240px;flex:1 1 140px;" type="text" placeholder="Search dish..." value="${esc(state.menuSearch)}" />
      </div>
    </div>

    <div class="card">
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${categories
          .map(
            (c) => `<button type="button" class="btn btn-sm ${state.menuCategory === c ? 'btn-primary' : ''}" data-action="menu-cat" data-val="${c}">${c}</button>`
          )
          .join('')}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${days
          .map(
            (d) => `<button type="button" class="btn btn-sm ${state.selectedDay === d ? 'btn-primary' : ''}" data-action="pick-day" data-day="${d}">${d}${d === today ? ' (Today)' : ''}</button>`
          )
          .join('')}
      </div>
    </div>

    ${
      meals.length === 0
        ? `<div class="card">No dishes match "${esc(state.menuSearch)}".</div>`
        : `
      <div class="grid-2">
        ${meals
          .map(([slot, info]) => {
            const items = state.vegOnly
              ? info.items.map((x) => x.replace(/\s*\/\s*Boiled Eggs/gi, '').replace(/Boiled Eggs/gi, 'Sprouts (Veg)'))
              : info.items;

            return `
            <div class="card">
              ${foodImg(info.image, slot, 'food-img')}
              <div class="row" style="margin-bottom:8px;">
                <strong>${esc(slot)}</strong>
                <span class="muted">${esc(info.time)}</span>
              </div>
              <ul class="item-list">
                ${items.map((item) => `<li>${esc(item)}</li>`).join('')}
              </ul>
              <div class="muted">${esc(info.calories)} | ${esc(info.macros)}</div>
            </div>
          `;
          })
          .join('')}
      </div>
    `
    }

    <div class="card">
      <div class="row" style="margin-bottom:10px;">
        <h3>Sunday Special Poll</h3>
        ${state.hasVoted ? '<span class="tag green">Voted</span>' : ''}
      </div>
      <div class="grid-3">
        ${Object.entries(state.poll)
          .map(([dish, count]) => {
            const pct = Math.round((count / totalVotes) * 100);
            return `
            <div class="card" style="margin-bottom:0;">
              ${foodImg(POLL_IMAGES[dish], dish, 'food-img')}
              <strong>${esc(dish)}</strong>
              <p class="muted" style="margin:6px 0;">${count} votes (${pct}%)</p>
              <button type="button" class="btn btn-sm btn-primary" data-action="vote-dish" data-dish="${esc(dish)}" ${state.hasVoted ? 'disabled' : ''}>
                ${state.hasVoted ? 'Voted' : 'Vote'}
              </button>
            </div>
          `;
          })
          .join('')}
      </div>
    </div>
  `;
}

export function renderHistoryView(state) {
  const q = state.historySearch.trim().toLowerCase();
  const rows = state.passes.filter((p) => {
    const okStatus = state.historyFilter === 'All' || p.status.toLowerCase() === state.historyFilter.toLowerCase();
    const okQuery = !q || p.id.toLowerCase().includes(q) || p.mealType.toLowerCase().includes(q) || p.date.toLowerCase().includes(q);
    return okStatus && okQuery;
  });

  const claimedTotal = state.passes.filter((p) => p.status === 'Claimed').length + 38;
  const rebateTotal = state.leaves.reduce((sum, l) => sum + (Number(l.rebateAmount) || 0), 0) + 65;
  const modalPass = state.passes.find((p) => p.id === state.historyModalId) || null;

  const tagClass = (status) => {
    const s = status.toLowerCase();
    if (s === 'active') return 'green';
    if (s === 'claimed') return 'blue';
    if (s === 'cancelled') return 'red';
    return '';
  };

  return `
    <div class="row" style="margin-bottom:14px;">
      <div>
        <h2>Pass History</h2>
        <p class="muted">Your generated lunch passes and status.</p>
      </div>
      <button type="button" class="btn" data-action="export-csv">Export CSV</button>
    </div>

    <div class="grid-4" style="margin-bottom:16px;">
      <div class="card" style="margin-bottom:0;"><div class="muted">Lunches Taken</div><strong>${claimedTotal}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Total Rebates</div><strong>₹${rebateTotal}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Total Records</div><strong>${state.passes.length}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Avg Rating</div><strong>4.8 ★</strong></div>
    </div>

    <div class="card row">
      <input id="history-search" class="input" style="max-width:280px;flex:1 1 180px;" type="text" placeholder="Search token or meal..." value="${esc(state.historySearch)}" />
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${['All', 'Active', 'Claimed', 'Skipped', 'Cancelled']
          .map(
            (st) => `<button type="button" class="btn btn-sm ${state.historyFilter === st ? 'btn-primary' : ''}" data-action="history-filter" data-val="${st}">${st}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="card" style="padding:0;overflow-x:auto;">
      ${
        rows.length === 0
          ? `<p class="muted" style="padding:20px;">No matching passes.</p>`
          : `
        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Date</th>
              <th>Meal</th>
              <th>Counter</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (p) => `
              <tr>
                <td><strong>${esc(p.id)}</strong></td>
                <td>${esc(p.date)}<br><span class="muted">${esc(p.generatedTime)}</span></td>
                <td>
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${foodImg(p.image || FOOD_IMAGES.royalThali, p.mealType, 'food-thumb-sm')}
                    <div>
                      <div>${esc(p.mealType)}</div>
                      <span class="muted">${esc(p.dietPreference)}</span>
                    </div>
                  </div>
                </td>
                <td>${esc(p.counter)}</td>
                <td><span class="tag ${tagClass(p.status)}">${esc(p.status)}</span></td>
                <td><button type="button" class="btn btn-sm" data-action="open-pass-modal" data-id="${esc(p.id)}">View</button></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      `
      }
    </div>

    ${
      modalPass
        ? `
      <div class="modal-bg" data-action="close-pass-modal">
        <div class="modal-box" data-stop="true">
          <div class="row" style="margin-bottom:10px;">
            <strong>${esc(modalPass.id)}</strong>
            <button type="button" class="btn btn-sm" data-action="close-pass-modal">Close</button>
          </div>
          ${makeQrSvg(modalPass.qrValue || modalPass.id, 140)}
          <p style="margin-top:10px;"><strong>${esc(modalPass.mealType)}</strong></p>
          <p class="muted">${esc(modalPass.date)} | ${esc(modalPass.counter)}</p>
        </div>
      </div>
    `
        : ''
    }
  `;
}

export function renderLeaveView(state) {
  const start = new Date(state.leaveStart);
  const end = new Date(state.leaveEnd);
  const valid = !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end >= start;
  const days = valid ? Math.max(1, Math.round((end - start) / 86400000) + 1) : 1;
  const mealsCount = days * state.leaveMeals.length;
  const rebate = mealsCount * 65;

  return `
    <h2>Mess Leave &amp; Rebate</h2>
    <p class="muted" style="margin-bottom:16px;">Apply for leave when away to get ₹65 per skipped meal.</p>

    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <h3>Apply for Leave</h3>
        <form id="leave-form">
          <div class="grid-2">
            <div class="field">
              <label>From Date</label>
              <input id="leave-start" class="input" type="date" value="${esc(state.leaveStart)}" required />
            </div>
            <div class="field">
              <label>To Date</label>
              <input id="leave-end" class="input" type="date" value="${esc(state.leaveEnd)}" required />
            </div>
          </div>

          <div class="field">
            <label>Meals to Skip</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${['Breakfast', 'Lunch', 'Snacks', 'Dinner']
                .map((m) => {
                  const on = state.leaveMeals.includes(m);
                  return `<button type="button" class="btn btn-sm ${on ? 'btn-primary' : ''}" data-action="toggle-leave-meal" data-meal="${m}">${on ? '✓ ' : '+ '}${m}</button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="field">
            <label>Reason</label>
            <select id="leave-reason" class="input">
              ${['Weekend visit home', 'Internship / Project', 'Medical / Fasting', 'College Fest', 'Dining outside']
                .map((r) => `<option value="${r}" ${state.leaveReason === r ? 'selected' : ''}>${r}</option>`)
                .join('')}
            </select>
          </div>

          <p style="margin-bottom:12px;">
            <strong>Estimated Rebate:</strong>
            <span id="leave-amount">₹${rebate}</span>
            <span id="leave-meta" class="muted">(${mealsCount} meals @ ₹65/meal, ${days} day${days > 1 ? 's' : ''})</span>
          </p>

          <button type="submit" class="btn btn-primary">Submit Leave</button>
        </form>
      </div>

      <div class="card">
        <h3>Active Leaves (${state.leaves.length})</h3>
        ${
          state.leaves.length === 0
            ? '<p class="muted">No active leaves.</p>'
            : state.leaves
                .map(
                  (l) => `
                <div class="card" style="background:#f9fafb;">
                  <div class="row">
                    <strong>${esc(l.id)}</strong>
                    <span class="tag green">${esc(l.status)}</span>
                  </div>
                  <p style="margin:6px 0 2px;">${esc(l.dates)} — ${esc(l.reason)}</p>
                  <p class="muted">Meals: ${esc(l.meals.join(', '))} | Rebate: ₹${esc(l.rebateAmount)}</p>
                  <button type="button" class="btn btn-sm btn-danger" style="margin-top:8px;" data-action="cancel-leave" data-id="${esc(l.id)}">Cancel Leave</button>
                </div>
              `
                )
                .join('')
        }
      </div>
    </div>
  `;
}

export function renderFeedbackView(state) {
  const avg = state.reviews.length
    ? (state.reviews.reduce((s, r) => s + Number(r.rating || 0), 0) / state.reviews.length).toFixed(1)
    : '4.5';
  const tags = ['Tasty', 'Soft Rotis', 'Fast Counter', 'Clean Hall', 'Less Salt', 'Good Dessert'];

  return `
    <div class="row" style="margin-bottom:14px;">
      <div>
        <h2>Feedback &amp; Notices</h2>
        <p class="muted">Rate meals and check mess notices.</p>
      </div>
      <span class="tag">Average Rating: <strong>${avg} ★</strong></span>
    </div>

    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <h3>Submit Feedback</h3>
        <form id="feedback-form">
          <div class="field">
            <label>Rating (${state.reviewRating}/5)</label>
            <div style="display:flex;gap:6px;">
              ${[1, 2, 3, 4, 5]
                .map(
                  (n) => `<button type="button" class="btn btn-sm ${n <= state.reviewRating ? 'btn-primary' : ''}" data-action="set-rating" data-val="${n}">${n} ★</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="field">
            <label>Meal</label>
            <select id="review-meal" class="input">
              ${["Today's Special Lunch Thali", "Today's Morning Breakfast", "Yesterday's Dinner"]
                .map((m) => `<option value="${esc(m)}" ${state.reviewMeal === m ? 'selected' : ''}>${esc(m)}</option>`)
                .join('')}
            </select>
          </div>

          <div class="field">
            <label>Tag</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${tags
                .map(
                  (t) => `<button type="button" class="btn btn-sm ${state.reviewTag === t ? 'btn-primary' : ''}" data-action="pick-review-tag" data-val="${esc(t)}">${esc(t)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="field">
            <label>Comment</label>
            <textarea id="review-comment" class="input" rows="3" placeholder="Write your feedback...">${esc(state.reviewComment)}</textarea>
          </div>

          <button type="submit" class="btn btn-primary">Post Feedback</button>
        </form>
      </div>

      <div>
        <div class="card">
          <h3>Notices</h3>
          ${state.notices
            .map(
              (n) => `
            <div style="padding:8px 0;border-bottom:1px solid #eeeeee;">
              <strong>${esc(n.title)}</strong> <span class="tag">${esc(n.badge)}</span>
              <p class="muted" style="margin:4px 0 0;">${esc(n.content)}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="card">
          <h3>Recent Reviews (${state.reviews.length})</h3>
          ${state.reviews
            .map(
              (r) => `
            <div style="padding:10px 0;border-bottom:1px solid #eeeeee;">
              <div class="row">
                <strong>${esc(r.studentName)}</strong>
                <span>${r.rating} ★</span>
              </div>
              <p style="margin:4px 0;">${esc(r.comment)}</p>
              <div class="row">
                <span class="muted">${esc(r.meal)} | ${esc(r.tags.join(', '))}</span>
                <button type="button" class="btn btn-sm" data-action="like-review" data-id="${r.id}">Like (${r.likes})</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderScannerView(state) {
  const left = Math.max(0, state.totalTarget - state.servedCount);

  return `
    <h2>Counter Scanner</h2>
    <p class="muted" style="margin-bottom:14px;">Verify student lunch tokens at the mess counter.</p>

    <div class="grid-4" style="margin-bottom:16px;">
      <div class="card" style="margin-bottom:0;"><div class="muted">Prepared</div><strong>${state.totalTarget}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Served</div><strong>${state.servedCount}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Remaining</div><strong>${left}</strong></div>
      <div class="card" style="margin-bottom:0;"><div class="muted">Avg Speed</div><strong>~2.2m</strong></div>
    </div>

    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <h3>Scan QR or Enter Token</h3>
        <div class="scanner-area">
          <p>${state.busy ? 'Scanning...' : state.activePass ? `Active pass detected: ${esc(state.activePass.id)}` : 'Ready to scan student QR'}</p>
        </div>

        <button type="button" class="btn btn-primary" style="width:100%;margin-bottom:12px;" data-action="scan-active" ${state.busy ? 'disabled' : ''}>
          ${state.busy ? 'Verifying...' : state.activePass ? `Scan & Claim (${esc(state.activePass.id)})` : 'Simulate Scan'}
        </button>

        <form id="manual-scan-form" style="display:flex;gap:8px;">
          <input id="manual-token" class="input" type="text" placeholder="Enter Token ID (e.g. #LN-9142)" value="${esc(state.manualToken)}" />
          <button type="submit" class="btn">Verify</button>
        </form>
      </div>

      <div>
        <div class="card">
          <h3>Last Verified</h3>
          ${
            state.lastScan
              ? `
            <p><span class="tag green">${esc(state.lastScan.status)}</span></p>
            <p><strong>${esc(state.lastScan.name)}</strong></p>
            <p class="muted">${esc(state.lastScan.token)} | ${esc(state.lastScan.meal)} | ${esc(state.lastScan.time)}</p>
          `
              : `<p class="muted">No token verified yet.</p>`
          }
        </div>

        <div class="card">
          <h3>Recent Scans (${state.scans.length})</h3>
          ${state.scans
            .slice(0, 5)
            .map(
              (s) => `
            <div class="row" style="padding:6px 0;border-bottom:1px solid #eeeeee;">
              <span><strong>${esc(s.id)}</strong> - ${esc(s.name)}</span>
              <span class="muted">${esc(s.time)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}
