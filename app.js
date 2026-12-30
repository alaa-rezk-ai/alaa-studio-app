/* شغل آلاء — كل الأرقام بتتحسب من data.json. عدّلي الملف ده وشغّلي الريفريش. */

const ICONS = {
  video: '<svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="12.5" height="11" rx="3"/><path d="m15.5 11 5-3v8l-5-3"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/><path d="M9.5 12.5h5M9.5 16h5"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M21 4 3 11l6.5 2.5L12 20l9-16Z"/><path d="M9.5 13.5 21 4"/></svg>',
  trophy: '<svg viewBox="0 0 24 24"><path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z"/><path d="M8 5.5H5.5V8a3 3 0 0 0 3 3"/><path d="M16 5.5h2.5V8a3 3 0 0 1-3 3"/><path d="M12 12.5V16"/><path d="M8.5 20h7l-.8-2.5H9.3L8.5 20Z"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M7 20V4.5h9l-1.6 3.5L16 11.5H7"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M8 10a4 4 0 0 1 8 0c0 4 1.5 5.5 1.5 5.5h-11S8 14 8 10Z"/><path d="M10.5 18.5a1.6 1.6 0 0 0 3 0"/></svg>',
  sunrise: '<svg viewBox="0 0 24 24"><path d="M4 17h16"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0"/><path d="M12 4v2.5"/><path d="m5.5 7 1.5 1.5"/><path d="m18.5 7-1.5 1.5"/><path d="M4 20.5h16"/></svg>',
  scissors: '<svg viewBox="0 0 24 24"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M8.2 15.8 18 4.5"/><path d="M15.8 15.8 6 4.5"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3l4.5-3.5v12L7 14.5H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="m4.5 19.5 1-4 10-10 3 3-10 10-4 1Z"/><path d="m14 6.5 3 3"/></svg>',
  film: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M8 6v12M16 6v12M3.5 12h17"/></svg>',
  palette: '<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 0 0 16c1.4 0 2-.9 2-1.8 0-1.6-1.7-1.7-1.7-3.2 0-1 .8-1.8 1.9-1.8h1.6A4.2 4.2 0 0 0 20 9.2C20 6.3 16.4 4 12 4Z"/><circle cx="9" cy="9" r="1.1"/><circle cx="7.2" cy="13" r="1.1"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v2.5"/></svg>',
  telegram: '<svg viewBox="0 0 24 24"><path d="M21 4 3 11l6.5 2.5L12 20l9-16Z"/><path d="M9.5 13.5 21 4"/></svg>',
  tv: '<svg viewBox="0 0 24 24"><rect x="3.5" y="7" width="17" height="11" rx="2.5"/><path d="m8.5 3.5 3.5 3 3.5-3"/></svg>'
};

const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const state = { data: null };

/* ---------- helpers ---------- */
function dash(v) { return (v === null || v === undefined || v === '' || Number.isNaN(v)) ? '—' : v; }

function cairoParts(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return null;
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false
  });
  const p = {};
  for (const part of f.formatToParts(d)) p[part.type] = part.value;
  return { y: +p.year, m: +p.month, d: +p.day, hh: p.hour, mm: p.minute };
}

function longDate(iso) {
  const p = cairoParts(iso);
  if (!p) return '—';
  return `${p.d} ${MONTHS[p.m - 1]} ${p.y}، ${p.hh}:${p.mm}`;
}

function shortDate(iso) {
  const p = cairoParts(iso);
  if (!p) return '—';
  return `${p.d} ${MONTHS[p.m - 1]}`;
}

function withTime(iso) {
  const p = cairoParts(iso);
  if (!p) return '—';
  return `${p.d} ${MONTHS[p.m - 1]} ${p.y} — ${p.hh}:${p.mm}`;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* Arabic sentence with English names inside: isolate the Latin runs so the bidi
   order does not move periods and quotes to the wrong end of the line. */
function bidi(s) {
  const parts = String(s).split(/([A-Za-z0-9$][A-Za-z0-9$%.,'"():\-\/ ]*)/g);
  return parts.map((p, i) => (i % 2 === 1 ? `<bdi>${esc(p)}</bdi>` : esc(p))).join('');
}

function videoTitle(value) {
  const text = String(value || '—');
  return /[\u0600-\u06FF]/.test(text) ? bidi(text) : `<bdi dir="ltr" class="video-title-ltr">${esc(text)}</bdi>`;
}

/* ---------- counts (all derived from data.json) ---------- */
function daysAgo(n) { return Date.now() - n * 86400000; }

function uploadsThisWeek(d) {
  const v = Array.isArray(d.videos) ? d.videos : [];
  const since = daysAgo(7);
  return v.filter((x) => x.status === 'published' && x.date && new Date(x.date).getTime() >= since).length;
}

function staleInfo(d) {
  const meta = d.meta || {};
  const upd = new Date(meta.updated_at).getTime();
  if (isNaN(upd)) return { stale: true, hours: null };
  const hours = (Date.now() - upd) / 3600000;
  const limit = typeof meta.stale_after_hours === 'number' ? meta.stale_after_hours : 24;
  return { stale: hours > limit, hours };
}

function counts(d) {
  const v = Array.isArray(d.videos) ? d.videos : [];
  const by = (s) => v.filter((x) => x.status === s).length;
  return {
    today: (d.today || []).length,
    week: (d.week || []).length,
    uploadsDone: uploadsThisWeek(d),
    videos: v.length,
    approvals: (d.approvals || []).length,
    ideas: by('idea') + by('planned'),
    ready: by('ready'),
    scheduled: by('scheduled'),
    published: by('published'),
    studioPublished: v.filter((x) => x.studio_status === 'published').length,
    studioScheduled: v.filter((x) => x.studio_status === 'scheduled').length,
    inProduction: by('in_production'),
    open: (d.open_items || []).length,
    tomorrow: (d.tomorrow || []).length,
    tracks: (d.channels || []).length
  };
}

/* ---------- shared pieces ---------- */
function heading(text) {
  return `<h1 class="section-title">${esc(text)}</h1><div class="accent-line"></div>`;
}

function statCard(card) {
  const inner = `
      <span class="badge" style="background:${card.badge}">${esc(dash(card.value))}</span>
      <span class="tile" style="background:${card.tileBg};color:${card.tileFg}">${ICONS[card.icon]}</span>
      <span class="stat-label">${esc(card.label)}</span>
      <span class="stat-sub">${esc(dash(card.sub))}</span>`;
  if (card.route) {
    return `<a class="stat-card stat-link" href="#/${card.route}" aria-label="${esc(card.label)} — ${esc(dash(card.value))}">${inner}</a>`;
  }
  return `<article class="stat-card">${inner}</article>`;
}

function contentCards(d) {
  const c = counts(d);
  return [
    { label: 'الموافقات', value: c.approvals, icon: 'check', badge: '#8A5A3B', tileBg: '#F6EDE1', tileFg: '#8A5A3B', route: 'approvals',
      sub: `${dash(c.approvals)} ${c.approvals === 1 ? 'حاجة مستنية' : 'حاجات مستنية'} موافقتك` },
    { label: 'فيديوهات', value: c.videos, icon: 'video', badge: '#8A5A3B', tileBg: '#F3E6EC', tileFg: '#8C5F7A', route: 'videos',
      sub: `${dash(c.videos)} فيديو بالحالة والتاريخ` },
    { label: 'فيديو جاهز للنشر', value: c.ready, icon: 'send', badge: '#8A5A3B', tileBg: '#F6EDE1', tileFg: '#A87A3E', route: 'ready',
      sub: c.ready ? `${dash(c.ready)} اتعمل ولسه ما اتنشرش` : 'مفيش فيلم جاهز للنشر' },
    { label: 'أفكار وخطط', value: c.ideas, icon: 'doc', badge: '#8A5A3B', tileBg: '#F6EDE1', tileFg: '#8A6A3B', route: 'drafts',
      sub: `${dash(c.ideas)} فكرة أو خطة مسجلة` }
  ];
}

function roleCard(r) {
  const count = (r.items || []).length;
  return `
    <a class="role" href="#/role/${esc(r.id)}" aria-label="${esc(r.name)} — ${esc(dash(count))}">
      ${r.active ? '<span class="role-dot"></span>' : ''}
      <span class="role-ic">${ICONS[r.icon] || ICONS.doc}</span>
      <span class="role-name">${esc(r.name)}</span>
      <span class="role-note">${esc(dash(r.note))}</span>
    </a>`;
}

function totalsLine(d) {
  const c = counts(d);
  return `<p class="totals">${esc(dash(c.tracks))} مسار<span class="sep">، </span>${esc(dash(c.videos))} فيديو<span class="sep">، </span>${esc(dash(c.approvals))} مستني موافقة</p>
    <div class="accent-line center" style="margin-bottom:20px"></div>`;
}

function telegramUrl() {
  return (state.data && state.data.meta && state.data.meta.telegram) || 'https://t.me/instinct_telegram_bot';
}

/* A real link click, inside the tap gesture: opens the Telegram app on a phone and a
   new tab on desktop. window.open(...,'noopener') returns null by spec, so it is not used. */
function openTelegram() {
  const a = document.createElement('a');
  a.href = telegramUrl();
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ---------- screens ---------- */
function viewsLabel(v) {
  if (typeof v.views === 'number') {
    const read = v.views_read_at ? ` · اتقرأت ${shortDate(v.views_read_at)}` : '';
    return `<span class="views">${v.views.toLocaleString('en-US')} مشاهدة${read}</span>`;
  }
  return '<span class="views muted">—</span>';
}

function studioStatusText(status) {
  const labels = {
    published: 'منشور في آخر قراءة من Studio',
    scheduled: 'مجدول في آخر قراءة من Studio',
    not_listed: 'ما ظهرش في آخر قائمة Studio',
    unconfirmed: 'غير مؤكد'
  };
  return labels[status] || 'غير مسجل في Studio';
}

function recordStatusText(status) {
  const labels = {
    published: 'منشور حسب سجل الشغل',
    scheduled: 'مجدول حسب سجل الشغل',
    ready: 'جاهز، مستني الرفع',
    in_production: 'قيد الإنتاج حسب السجل',
    planned: 'مخطط حسب السجل',
    idea: 'فكرة مسجلة',
    untracked: 'مافيش له سجل شغل منفصل'
  };
  return labels[status] || 'الحالة غير مسجلة';
}

function publishedList(d) {
  const pub = (Array.isArray(d.videos) ? d.videos : []).filter((v) => v.studio_status === 'published' || v.studio_status === 'scheduled');
  pub.sort((a, b) => {
    if (a.studio_status !== b.studio_status) return a.studio_status === 'published' ? -1 : 1;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });
  if (!pub.length) return '<div class="empty-note">مفيش فيديو منشور مسجّل.</div>';
  return pub.map((v) => {
    const ch = (d.channels || []).find((c) => c.id === v.channel);
    const when = v.status === 'scheduled' && v.scheduled_for ? withTime(v.scheduled_for) : (v.date ? shortDate(v.date) : '—');
    const meta = `${esc(when)} · <bdi>${esc(ch ? ch.name : '—')}</bdi>${v.type ? ` · ${v.type === 'short' ? 'Short' : 'فيلم طويل'}` : ''}`;
    const stateLines = `<div class="row-sub"><b>سجل الشغل:</b> ${esc(recordStatusText(v.record_status || v.status))} · <b>آخر قراءة Studio:</b> ${esc(studioStatusText(v.studio_status))}</div>`;
    const body = `
      <div class="row-main">
        <div class="row-title">${videoTitle(v.title)}</div>
        <div class="row-sub">${meta}</div>
        ${stateLines}
      </div>
      ${viewsLabel(v)}`;
    if (v.url) {
      return `<a class="row-item row-link" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
        ${body}
        <span class="row-go" aria-hidden="true">↗</span>
      </a>`;
    }
    return `<div class="row-item">${body}</div>`;
  }).join('');
}

function readyList(d) {
  const ready = (Array.isArray(d.videos) ? d.videos : []).filter((v) => v.status === 'ready');
  if (!ready.length) return '<div class="empty-note">مفيش فيلم جاهز للنشر دلوقتي.</div>';
  return ready.map((v) => {
    const ch = (d.channels || []).find((c) => c.id === v.channel);
    const scheduled = v.scheduled && v.planned_for;
    const hasTargetTime = v.target_at && /T\d{2}:\d{2}/.test(v.target_at);
    const state = scheduled ? `مجدول ${withTime(v.planned_for)}` : (v.waiting_on || (v.target_at ? `الموعد المستهدف ${hasTargetTime ? withTime(v.target_at) : shortDate(v.target_at)}` : '—'));
    return `
      <article class="ready-card">
        <div class="ready-top">
          <div class="ready-head">
            <div class="ready-title">${videoTitle(v.title)}</div>
            <div class="ready-meta">${esc(ch ? ch.name : '—')} · ${esc(dash(v.length))}</div>
          </div>
          <span class="kind-chip">جاهز</span>
        </div>
        <div class="ready-state"><span class="ready-label">${scheduled ? 'الموعد' : 'مستني'}</span><span>${bidi(state)}</span></div>
        ${scheduled ? '' : `<button class="btn btn-green" type="button" data-action="telegram">${ICONS.send} ${bidi(v.action || 'افتح تلجرام')}</button>`}
      </article>`;
  }).join('');
}

function statusChip(status) {
  if (!status) return '<span class="status-chip none">—</span>';
  const cls = /شغّال|الجاي|نُشر|منشور|خلص/.test(status) ? 'active' : 'pending';
  return `<span class="status-chip ${cls}">${esc(status)}</span>`;
}

function todayRows(d) {
  return (d.today || []).map((t) => `
    <div class="row-item">
      <div class="row-main">
        <div class="row-title">${bidi(t.title)}</div>
        <div class="row-sub">${bidi(t.note || '—')}</div>
      </div>
      ${statusChip(t.status)}
    </div>`).join('');
}

function weekRows(d) {
  const c = counts(d);
  return (d.week || []).map((w) => {
    let value;
    if (w.kind === 'uploads') {
      value = `<span class="row-flag">${esc(c.uploadsDone)} من ${esc(dash(w.target))}</span>`;
    } else if (w.next) {
      value = `<span class="row-flag">${esc(withTime(w.next))}</span>`;
    } else {
      value = '<span class="row-flag muted">—</span>';
    }
    return `
    <div class="row-item">
      <div class="row-main">
        <div class="row-title">${bidi(w.title)}</div>
        <div class="row-sub">${bidi(w.cadence || '—')}</div>
      </div>
      ${value}
    </div>`;
  }).join('');
}

function healthPanel(d) {
  const meta = d.meta || {};
  const unconfirmed = meta.studio_status !== 'confirmed';
  const freshness = staleInfo(d);
  const stale = freshness.stale;
  const cardClass = unconfirmed || stale ? 'health-card uncertain' : 'health-card healthy';
  const healthText = freshness.hours === null
    ? 'وقت تحديث السجل غير معروف'
    : stale
      ? 'سجل الشغل قديم'
      : (unconfirmed ? 'السجل محدث · Studio غير مؤكد' : 'السجل وStudio مؤكدان');
  const lastStudioRead = meta.studio_last_success_at ? longDate(meta.studio_last_success_at) : '—';
  const note = unconfirmed
    ? 'القائمة محدثة من سجلات الشغل. حالة القنوات غير مؤكدة الآن، وأي حالة في Studio تحت هي من آخر قراءة ناجحة فقط.'
    : 'حالة Studio مؤكدة في آخر فحص.';
  return `<section class="health-card ${cardClass}" aria-label="حالة البيانات">
    <div class="health-top"><strong class="health-title">حالة اللوحة</strong><span class="health-pill">${esc(healthText)}</span></div>
    <div class="health-grid">
      <div><span class="health-label">آخر تحديث للسجل</span><strong class="health-value">${esc(longDate(meta.updated_at))} بتوقيت القاهرة</strong></div>
      <div><span class="health-label">آخر قراءة ناجحة من Studio</span><strong class="health-value">${esc(lastStudioRead)}</strong></div>
    </div>
    <p class="health-note">${esc(note)}</p>
  </section>`;
}

function staleBanner(d) {
  const s = staleInfo(d);
  if (!s.stale) return '';
  const when = s.hours === null ? 'وقت غير معروف' : `${Math.floor(s.hours)} ساعة`;
  return `<div class="stale-card">
      <div class="stale-title">البيانات متأخرة</div>
      <div class="stale-sub">آخر تحديث كان من ${esc(when)}. الأرقام والمهام تحت ممكن تكون قديمة — محتاجة تحديث في data.json.</div>
    </div>`;
}

function screenHome(d) {
  const cards = contentCards(d).map(statCard).join('');
  const roles = (d.roles || []).map(roleCard).join('');
  const channels = (d.channels || []).map((ch) => {
    const last = (d.videos || []).filter((v) => v.channel === ch.id && v.studio_status === 'published' && v.date).sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    return `
      <article class="channel">
        <span class="channel-ic">${ICONS.tv}</span>
        <div class="channel-body">
          <div class="channel-name">${bidi(ch.name)}</div>
          <div class="channel-sub">${esc(ch.about)} · ${esc(ch.cadence)}</div>
          <div class="channel-sub">آخر فيديو نازل: ${last ? esc(shortDate(last.date)) : '—'}</div>
        </div>
      </article>`;
  }).join('');

  const c = counts(d);
  return `
    ${healthPanel(d)}
    ${staleBanner(d)}
    ${heading('المحتوى والموافقات')}
    <div class="grid2">${cards}</div>
    ${totalsLine(d)}
    <div class="grid3">${roles}</div>
    ${heading('مهام النهاردة')}
    <p class="note-strip">${esc(dash(c.today))} ${c.today === 1 ? 'مهمة' : 'مهام'} شغّالة النهاردة.</p>
    <div class="rows">${todayRows(d) || '<div class="empty-note">مفيش مهام مسجّلة للنهاردة.</div>'}</div>
    ${heading('مهام الأسبوع')}
    <p class="note-strip">${esc(dash(c.week))} التزامات أسبوعية ثابتة.</p>
    <div class="rows">${weekRows(d) || '<div class="empty-note">مفيش التزامات أسبوعية مسجّلة.</div>'}</div>
    ${heading('جاهز للنشر')}
    <div class="stack">${readyList(d)}</div>
    ${heading('المنشور')}
    <p class="note-strip">${esc(dash(c.studioPublished))} منشور + ${esc(dash(c.studioScheduled))} مجدول في آخر قراءة ناجحة من Studio. أرقام المشاهدات من نفس القراءة.</p>
    <div class="rows">${publishedList(d)}</div>
    ${heading('القنوات')}
    <div class="stack">${channels}</div>`;
}

function screenApprovals(d) {
  const items = (d.approvals || []).map((a) => `
    <article class="approval">
      <div class="approval-top">
        <h3>${esc(a.title)}</h3>
        <span class="kind-chip">${esc(a.kind)}</span>
      </div>
      ${a.title_en ? `<div class="approval-en" dir="ltr">${esc(a.title_en)}</div>` : ''}
      <p class="what">${bidi(a.what)}</p>
      <div class="on-box">
        <div class="on-label">لما توافق</div>
        <div class="on-text">${bidi(a.on_approve)}</div>
      </div>
      <div style="margin-top:13px">
        <button class="btn btn-green" type="button" data-action="telegram">
          ${ICONS.telegram} افتح تلجرام ووافق
        </button>
      </div>
    </article>`).join('');

  return `
    ${backBar()}
    ${heading('الموافقات')}
    <p class="note-strip">${esc(dash(counts(d).approvals))} ${counts(d).approvals === 1 ? 'حاجة مستنية' : 'حاجات مستنية'} موافقتك. الموافقة بتتم في الشات معايا على تلجرام — الزرار هنا بيفتح الشات بس، مفيش حاجة بتتنفّذ من جوه التطبيق لوحدها.</p>
    <div class="stack">${items || '<p class="empty-note">مفيش حاجة مستنية موافقتك دلوقتي.</p>'}</div>`;
}

function screenReports(d) {
  const c = counts(d);
  const results = [
    { label: 'منشور في آخر قراءة ناجحة', value: c.studioPublished, icon: 'video', badge: '#5F7A3A', tileBg: '#EDF0E1', tileFg: '#5F7A3A',
      sub: `آخر قراءة ${d.meta.studio_last_success_at ? longDate(d.meta.studio_last_success_at) : '—'}` },
    { label: 'مجدول في آخر قراءة ناجحة', value: c.studioScheduled, icon: 'send', badge: '#8A5A3B', tileBg: '#F6EDE1', tileFg: '#A87A3E',
      sub: 'حالة القنوات الآن غير مؤكدة إذا ظهر تنبيه أعلى الصفحة' }
  ].map(statCard).join('');

  const st = staleInfo(d);
  const weekList = (d.week || []).map((w, i) => `
    <div class="row-item">
      <span class="row-num">${i + 1}</span>
      <div class="row-main">
        <div class="row-title">${bidi(w.title)}</div>
        <div class="row-sub">${bidi(w.cadence || '—')}</div>
      </div>
    </div>`).join('');

  return `
    <div class="report-head">
      <div class="company">${esc(d.meta.company)}</div>
      <div class="updated">آخر تحديث: ${esc(longDate(d.meta.updated_at))} بتوقيت القاهرة${st.stale ? ' — <b class="warn">متأخر</b>' : ''}</div>
    </div>
    ${heading('النتائج')}
    <div class="grid2">${results}</div>
    <div style="height:13px"></div>
    <article class="wide-card">
      <span class="wide-ic">${ICONS.sunrise}</span>
      <div class="wide-body">
        <div class="wide-title">مهام الأسبوع</div>
        <div class="wide-sub">${esc(dash(c.week))} التزامات ثابتة كل أسبوع</div>
      </div>
      <span class="pill">${esc(dash(c.week))}</span>
    </article>
    <div class="rows" style="margin-top:11px">${weekList}</div>
    <div style="height:13px"></div>
    <article class="wide-card" style="display:block">
      <div style="display:flex;gap:12px;align-items:center">
        <span class="wide-ic">${ICONS.bell}</span>
        <div class="wide-body">
          <div class="wide-title">التنبيهات</div>
          <div class="wide-sub">أقربك من الموافقات والردود الجديدة</div>
        </div>
      </div>
      <p class="state-line" id="notif-state">بنجهّز حالة التنبيهات…</p>
      <div style="margin-top:11px">
        <button class="btn btn-green" type="button" data-action="notify">
          ${ICONS.bell} <span id="notif-btn-label">فعّل تنبيهات الجهاز</span>
        </button>
      </div>
      <p class="note-strip" style="margin:11px 0 0">التنبيهات دي على الجهاز بس — مفيش سيرفر بيبعتلك منها. اللي مستني إيدك بتلاقيه في تبويب الموافقات.</p>
    </article>
    ${heading('المحتوى والموافقات')}
    <div class="grid2">${contentCards(d).map(statCard).join('')}</div>`;
}

const STATUS_LABEL = { published: 'منشور', scheduled: 'مجدول', ready: 'جاهز للرفع', in_production: 'قيد الإنتاج', planned: 'مخطط', idea: 'فكرة', untracked: 'مش متسجل' };

function backBar() {
  return `<a class="back" href="#/home">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
      <span>رجوع</span>
    </a>`;
}

function subScreen(title, countLabel, body) {
  return `${backBar()}
    ${heading(title)}
    <p class="note-strip">${esc(countLabel)}</p>
    ${body}`;
}

function videoRow(v) {
  const ch = (state.data.channels || []).find((c) => c.id === v.channel);
  const recordStatus = v.record_status || v.status;
  const hasTargetTime = v.target_at && /T\d{2}:\d{2}/.test(v.target_at);
  const target = v.target_at ? `موعد السجل: ${hasTargetTime ? withTime(v.target_at) : shortDate(v.target_at)}` : null;
  const when = target || (v.scheduled_for ? withTime(v.scheduled_for) : (v.date ? shortDate(v.date) : '—'));
  const kind = v.type === 'short' ? 'Short' : (v.type === 'long' ? 'فيلم طويل' : 'فيديو');
  const note = v.note ? `<div class="row-sub video-note">${bidi(v.note)}</div>` : '';
  return `
    <div class="row-item">
      <div class="row-main">
        <div class="row-title">${videoTitle(v.title)}</div>
        <div class="row-sub">${esc(when)} · <bdi>${esc(ch ? ch.name : '—')}</bdi> · ${kind}</div>
        <div class="video-states">
          <div><span class="video-state-label">سجل الشغل</span> ${esc(recordStatusText(recordStatus))}</div>
          <div><span class="video-state-label">آخر قراءة Studio</span> ${esc(studioStatusText(v.studio_status))}</div>
        </div>
        ${note}
      </div>
      ${v.views !== null && v.views !== undefined ? viewsLabel(v) : ''}
      ${statusChip(STATUS_LABEL[recordStatus] || recordStatus)}
    </div>`;
}

function screenVideos(d) {
  const c = counts(d);
  const videos = Array.isArray(d.videos) ? d.videos : [];
  const newestFirst = (a, b) => {
    const dateA = a.target_at || a.scheduled_for || a.planned_for || a.date || '';
    const dateB = b.target_at || b.scheduled_for || b.planned_for || b.date || '';
    if (dateA && dateB) return String(dateB).localeCompare(String(dateA));
    if (dateA) return -1;
    if (dateB) return 1;
    return String(a.title || '').localeCompare(String(b.title || ''));
  };
  const channels = Array.isArray(d.channels) ? d.channels : [];
  const groups = channels.map((channel) => {
    const channelVideos = videos.filter((video) => video.channel === channel.id).sort(newestFirst);
    const list = channelVideos.map(videoRow).join('');
    const rows = list ? `<div class="rows">${list}</div>` : '<div class="empty-note">مفيش فيديوهات مسجّلة.</div>';
    return `<section aria-label="${esc(channel.name)}"><h2 class="section-title"><bdi>${esc(channel.name)}</bdi> <span>(${dash(channelVideos.length)})</span></h2><div class="accent-line"></div>${rows}</section>`;
  }).join('');
  const unmatched = videos.filter((v) => v.channel === 'bobby' && v.source_record_id && v.studio_status === 'not_listed' && v.record_status === 'published').length;
  const note = unmatched ? `<p class="inventory-caveat">ملاحظة: سجل الشغل فيه ${unmatched} فيديو Bobby Kids منشور ما لقيناش له صفًا مطابقًا في آخر قراءة ناجحة من Studio. سيبناه ظاهرًا لحد ما يتحدد عنوانه.</p>` : '';
  const body = groups ? `${groups}${note}` : '<div class="empty-note">مفيش فيديوهات مسجّلة.</div>';
  return subScreen('فيديوهات', `${dash(c.videos)} فيديو مسجّل بالحالة والتاريخ. حالة سجل الشغل منفصلة عن آخر قراءة من YouTube Studio.`, body);
}

function screenReady(d) {
  const c = counts(d);
  const body = c.ready
    ? `<div class="stack">${readyList(d)}</div>`
    : '<div class="empty-note">لما يخلص فيلم ويستني النشر هيتحط هنا.</div>';
  return subScreen('جاهز للنشر',
    c.ready ? `${dash(c.ready)} فيلم خلص ومستني النشر.` : 'مفيش فيلم جاهز للنشر دلوقتي.',
    body);
}

function screenDrafts(d) {
  const c = counts(d);
  const drafts = (d.videos || []).filter((v) => v.status === 'idea' || v.status === 'planned');
  return subScreen('أفكار وخطط',
    drafts.length ? `${dash(drafts.length)} فكرة وخطة مسجلة.` : 'مفيش أفكار مسجّلة.',
    drafts.length ? `<div class="rows">${drafts.map(videoRow).join('')}</div>` : '<div class="empty-note">مفيش مسودات دلوقتي.</div>');
}

function screenRole(d, id) {
  const r = (d.roles || []).find((x) => x.id === id);
  if (!r) return subScreen('أدوار', '—', '<div class="empty-note">الدور ده مش موجود.</div>');
  const items = r.items || [];
  const label = items.length
    ? `${dash(items.length)} ${items.length === 1 ? 'حاجة' : 'حاجات'} في الشغل دلوقتي.`
    : 'مفيش حاجة شغّالة في الدور ده دلوقتي.';
  const body = items.length
    ? `<div class="rows">${items.map((it) => `
        <div class="row-item">
          <div class="row-main">
            <div class="row-title">${bidi(it.title)}</div>
            <div class="row-sub">تابع لـ: ${bidi(it.belongs || '—')}</div>
          </div>
          ${statusChip(it.status)}
        </div>`).join('')}</div>`
    : '<div class="empty-note">لما يبقى على الدور ده شغل هتلاقيه هنا.</div>';
  return subScreen(r.name, label, body);
}

function screenVoice(d) {
  const v = d.voice || {};
  return `
    ${heading('صوت')}
    <article class="approval">
      <div class="approval-top"><h3>${esc(v.headline || 'الصوت')}</h3><span class="kind-chip">فويس نوت</span></div>
      <p class="what">${esc(v.body || '')}</p>
      <div style="margin-top:14px">
        <button class="btn btn-green" type="button" data-action="telegram">${ICONS.mic} افتح تلجرام وسجّل</button>
      </div>
    </article>
    <div style="height:13px"></div>
    <article class="wide-card">
      <span class="wide-ic">${ICONS.speaker}</span>
      <div class="wide-body">
        <div class="wide-title">آخر عيب صوت</div>
        <div class="wide-sub">${bidi(v.last_defect || '—')}</div>
      </div>
    </article>
    ${heading('الطريقة')}
    <div class="rows">
      ${(v.steps || []).map((s, i) => `
        <div class="row-item">
          <span class="row-num">${i + 1}</span>
          <div class="row-main"><div class="row-title">${bidi(s)}</div></div>
        </div>`).join('')}
    </div>`;
}

function screenContact(d) {
  return `
    ${heading('تواصل')}
    <article class="approval">
      <div class="approval-top"><h3>الشات معايا على تلجرام</h3><span class="kind-chip">تلجرام</span></div>
      <p class="what">كل حاجة بتحصل هناك: الموافقات، الفويس نوت، والتعديلات. اضغط الزرار وهيفتح الشات على طول.</p>
      <div style="margin-top:14px">
        <button class="btn btn-green" type="button" data-action="telegram">${ICONS.telegram} افتح الشات</button>
      </div>
    </article>
    ${heading('اللي بتعمليه هناك')}
    <div class="rows">
      ${(d.contact_items || []).map((s, i) => `
        <div class="row-item">
          <span class="row-num">${i + 1}</span>
          <div class="row-main"><div class="row-title">${bidi(s)}</div></div>
        </div>`).join('')}
    </div>
    <p class="note-strip" style="margin-top:14px">مفيش رسايل بتتبعت من جوه التطبيق. التطبيق بيعرض حالتك وبيفتح الشات — التنفيذ بيحصل هناك.<br><b>اللينك:</b> <span dir="ltr">${esc(d.meta.telegram)}</span></p>`;
}

/* ---------- notifications (device-only, no server) ---------- */
function refreshNotifState() {
  const line = document.getElementById('notif-state');
  const label = document.getElementById('notif-btn-label');
  if (!line || !label) return;
  const c = counts(state.data);
  if (!('Notification' in window)) {
    line.textContent = 'المتصفح ده ما بيدعمش تنبيهات الجهاز.';
    line.className = 'state-line';
    label.textContent = 'مش متاح هنا';
    return;
  }
  if (Notification.permission === 'granted') {
    line.textContent = `التنبيهات مفعلة على الجهاز ده. عندك ${c.approvals} مستنيين موافقتك.`;
    line.className = 'state-line ok';
    label.textContent = 'ابعت تنبيه تجريبي';
  } else if (Notification.permission === 'denied') {
    line.textContent = 'التنبيهات مرفوضة من إعدادات المتصفح. تقدر تفتحها من إعدادات الموقع.';
    line.className = 'state-line';
    label.textContent = 'مرفوضة';
  } else {
    line.textContent = 'التنبيهات لسه مطفية على الجهاز ده.';
    line.className = 'state-line';
    label.textContent = 'فعّل تنبيهات الجهاز';
  }
}

async function handleNotify() {
  const c = counts(state.data);
  const body = `عندك ${c.approvals} حاجات مستنية موافقتك.`;
  try {
    if (!('Notification' in window)) return refreshNotifState();
    if (Notification.permission !== 'granted') {
      const res = await Notification.requestPermission();
      if (res !== 'granted') return refreshNotifState();
    }
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg && reg.showNotification) {
      await reg.showNotification('شغل آلاء', { body, icon: './icon-192.png', badge: './icon-192.png', dir: 'rtl', lang: 'ar' });
    } else {
      new Notification('شغل آلاء', { body, icon: './icon-192.png', dir: 'rtl', lang: 'ar' });
    }
  } catch (err) {
    const line = document.getElementById('notif-state');
    if (line) { line.textContent = 'المتصفح رفض التنبيه: ' + (err && err.message ? err.message : 'خطأ'); line.className = 'state-line'; }
    return;
  }
  refreshNotifState();
}

/* ---------- router ---------- */
const SCREENS = {
  home: { render: screenHome, title: 'الرئيسية' },
  approvals: { render: screenApprovals, title: 'الموافقات' },
  reports: { render: screenReports, title: 'التقارير' },
  role: { render: screenRole, title: 'أدوار', parent: 'home' },
  videos: { render: screenVideos, title: 'فيديوهات', parent: 'home' },
  ready: { render: screenReady, title: 'جاهز للنشر', parent: 'home' },
  drafts: { render: screenDrafts, title: 'مسودات', parent: 'home' },
  voice: { render: screenVoice, title: 'صوت' },
  contact: { render: screenContact, title: 'تواصل' }
};

function currentRoute() {
  const raw = (location.hash || '').replace(/^#\/?/, '') || 'home';
  if (raw.startsWith('role/')) return { key: 'role', param: raw.slice(5) };
  return { key: SCREENS[raw] ? raw : 'home', param: null };
}

function render(route) {
  const r = (typeof route === 'string') ? { key: route, param: null } : route;
  const tab = r.key;
  const view = document.getElementById('view');
  view.innerHTML = SCREENS[tab].render(state.data, r.param);
  const activeTab = SCREENS[tab].parent || tab;
  document.querySelectorAll('.tab').forEach((b) => {
    const on = b.dataset.tab === activeTab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-current', on ? 'page' : 'false');
  });
  document.title = `${SCREENS[tab].title} · شغل آلاء`;
  if (tab === 'reports') refreshNotifState();
  window.scrollTo({ top: 0 });
}

function go(tab, opts = {}) {
  const cur = currentRoute();
  if (cur.key === tab && !cur.param) { render({ key: tab, param: null }); } else { location.hash = '#/' + tab; }
  if (tab === 'contact' && !opts.silent) openTelegram();
}

document.addEventListener('click', (e) => {
  const tabBtn = e.target.closest('.tab');
  if (tabBtn) { go(tabBtn.dataset.tab); return; }
  const act = e.target.closest('[data-action]');
  if (act) {
    if (act.dataset.action === 'telegram') openTelegram();
    if (act.dataset.action === 'notify') handleNotify();
  }
});

const micEl = document.getElementById('mic');
micEl.setAttribute('href', telegramUrl());
micEl.addEventListener('click', (e) => { e.preventDefault(); openTelegram(); });

window.addEventListener('hashchange', () => render(currentRoute()));

/* ---------- boot ---------- */
async function boot() {
  const view = document.getElementById('view');
  try {
    const res = await fetch('./data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    state.data = await res.json();
  } catch (err) {
    view.innerHTML = `<div class="empty-note">مش قادر أقرأ data.json.<br>${esc(err.message)}<br><br>افتح التطبيق من السيرفر، مش من الملف.</div>`;
    return;
  }
  render(currentRoute());
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

boot();
