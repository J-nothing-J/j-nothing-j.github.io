/**
 * Portfolio Main Application Logic
 * SPU ICT - Sripatum University
 * Owner: Jateniphat Ut-Tamakul (JAY)
 */

(function () {
  'use strict';

  // --- STATE MANAGEMENT ---
  const state = {
    lang: localStorage.getItem('spu_portfolio_lang') || 'th',
    theme: localStorage.getItem('spu_portfolio_theme') || 
           (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    profile: INITIAL_DATA.profile,
    projectFilter: 'all'
  };

  // --- DOM ELEMENTS ---
  const elements = {
    html: document.documentElement,
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeToggleBtnMobile: document.getElementById('themeToggleBtnMobile'),
    langToggleBtn: document.getElementById('langToggleBtn'),
    langToggleBtnMobile: document.getElementById('langToggleBtnMobile'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileSidebar: document.getElementById('mobileSidebar'),
    closeMobileSidebarBtn: document.getElementById('closeMobileSidebarBtn'),
    toastContainer: document.getElementById('toastContainer'),
    commitInfo: document.getElementById('commitInfo'),
    commitHash: document.getElementById('commitHash'),
    commitDate: document.getElementById('commitDate'),
    
    // Profile
    profileAvatarImg: document.getElementById('profileAvatarImg'),
    sidebarAvatarImg: document.getElementById('sidebarAvatarImg'),

    // Containers
    heroSection: document.getElementById('hero'),
    educationSection: document.getElementById('educationContainer'),
    skillsContainer: document.getElementById('skillsContainer'),
    experienceTimeline: document.getElementById('experienceTimeline'),
    projectsGrid: document.getElementById('projectsGrid'),
    certsGrid: document.getElementById('certsGrid'),
    projectFilterContainer: document.getElementById('projectFilterContainer'),

    // Certificate viewer
    pdfViewerModal: document.getElementById('pdfViewerModal'),
    pdfViewerFrame: document.getElementById('pdfViewerFrame'),
    pdfViewerTitle: document.getElementById('pdfViewerTitle'),
    btnClosePdfModal: document.getElementById('btnClosePdfModal'),
    btnOpenPdfNewTab: document.getElementById('btnOpenPdfNewTab')
  };

  function setMobileMenuState(isOpen) {
    if (!elements.mobileSidebar || !elements.mobileMenuBtn) return;

    elements.mobileSidebar.classList.toggle('-translate-x-full', !isOpen);
    elements.mobileSidebar.setAttribute('aria-hidden', String(!isOpen));
    elements.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  // --- TOAST NOTIFICATION ---
  function showToast(message, type = 'success') {
    if (!elements.toastContainer) return;

    const toast = document.createElement('div');
    const borderBg = type === 'error' ? 'bg-red-500 text-white' : 
                     type === 'info' ? 'bg-blue-500 text-white' : 
                     'bg-[#123b5a] text-white';

    toast.className = `brutal-card p-3 md:p-4 mb-3 flex items-center justify-between gap-3 transform translate-y-4 opacity-0 transition-all duration-300 pointer-events-auto ${borderBg}`;
    toast.innerHTML = `
      <div class="flex items-center gap-2 font-bold text-sm md:text-base">
        <span>${type === 'error' ? '⚠️' : type === 'info' ? 'ℹ️' : '✅'}</span>
        <span>${message}</span>
      </div>
      <button class="font-black text-lg hover:opacity-75 px-1 py-0.5" aria-label="Close">&times;</button>
    `;

    elements.toastContainer.appendChild(toast);

    // Trigger appear
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    const dismiss = () => {
      toast.classList.add('opacity-0', '-translate-y-2');
      setTimeout(() => toast.remove(), 300);
    };

    toast.querySelector('button').addEventListener('click', dismiss);
    setTimeout(dismiss, 3800);
  }

  // --- THEME HANDLER ---
  function initTheme() {
    if (state.theme === 'dark') {
      elements.html.classList.add('dark');
    } else {
      elements.html.classList.remove('dark');
    }
    updateThemeButtonUI();
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('spu_portfolio_theme', state.theme);
    initTheme();
    const t = TRANSLATIONS[state.lang];
    showToast(`${t.toastThemeSwitched} (${state.theme === 'dark' ? 'Dark Mode' : 'Light Mode'})`, 'info');
  }

  function updateThemeButtonUI() {
    const isDark = state.theme === 'dark';
    const icon = isDark ? '☀️' : '🌙';
    const text = isDark ? 'Light' : 'Dark';
    
    if (elements.themeToggleBtn) {
      elements.themeToggleBtn.innerHTML = `<span>${icon}</span> <span class="hidden md:inline text-xs uppercase font-mono">${text}</span>`;
    }
    if (elements.themeToggleBtnMobile) {
      elements.themeToggleBtnMobile.innerHTML = `<span>${icon}</span> <span>${text}</span>`;
    }
  }

  // --- COMMIT INFO (latest commit on main via GitHub API) ---
  const REPO = 'J-nothing-J/j-nothing-j.github.io';
  const COMMIT_CACHE_KEY = 'spu_portfolio_commit';
  const COMMIT_CACHE_TTL = 10 * 60 * 1000; // 10 minutes
  let commitData = null;

  function renderCommitInfo() {
    if (!commitData || !elements.commitInfo || !elements.commitHash || !elements.commitDate) return;
    elements.commitHash.textContent = commitData.sha;
    elements.commitHash.href = commitData.url;
    elements.commitDate.dateTime = commitData.date;
    elements.commitDate.textContent = new Date(commitData.date).toLocaleDateString(
      state.lang === 'th' ? 'th-TH' : 'en-GB',
      { day: 'numeric', month: 'short', year: 'numeric' }
    );
    elements.commitInfo.classList.remove('hidden');
  }

  async function loadCommitInfo() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(COMMIT_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.savedAt < COMMIT_CACHE_TTL) {
        commitData = cached.data;
        renderCommitInfo();
        return;
      }

      const res = await fetch(`https://api.github.com/repos/${REPO}/commits/main`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const json = await res.json();

      commitData = {
        sha: json.sha.slice(0, 7),
        date: json.commit.committer.date,
        url: json.html_url
      };
      sessionStorage.setItem(COMMIT_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: commitData }));
      renderCommitInfo();
    } catch (err) {
      // Fail silently: the commit line simply stays hidden.
    }
  }

  // --- I18N HANDLER ---
  function setLanguage(lang) {
    if (lang !== 'th' && lang !== 'en') return;
    state.lang = lang;
    localStorage.setItem('spu_portfolio_lang', lang);
    applyTranslations();
    renderAll();
    const t = TRANSLATIONS[state.lang];
    showToast(t.toastLangSwitched, 'info');
  }

  function toggleLanguage() {
    const nextLang = state.lang === 'th' ? 'en' : 'th';
    setLanguage(nextLang);
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    const t = TRANSLATIONS[state.lang];
    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        el.textContent = t[key];
      }
    });
    renderCommitInfo();

    // Update language toggle buttons text
    const langLabel = state.lang === 'th' ? 'EN' : 'TH';
    const flagIcon = state.lang === 'th' ? '🇺🇸' : '🇹🇭';
    if (elements.langToggleBtn) {
      elements.langToggleBtn.innerHTML = `<span>${flagIcon}</span> <span class="font-mono text-xs font-bold">${langLabel}</span>`;
    }
    if (elements.langToggleBtnMobile) {
      elements.langToggleBtnMobile.innerHTML = `<span>${flagIcon}</span> <span class="font-bold">${langLabel}</span>`;
    }
  }

  // --- RENDER SECTIONS ---

  // 1. Personal Details / Hero
  function renderProfile() {
    const p = state.profile;
    const isTh = state.lang === 'th';

    // Update Profile Images
    if (elements.profileAvatarImg) {
      elements.profileAvatarImg.src = p.avatar;
    }
    if (elements.sidebarAvatarImg) {
      elements.sidebarAvatarImg.src = p.avatar;
    }

    const nameEl = document.getElementById('heroName');
    if (nameEl) {
      nameEl.textContent = isTh ? p.nameTh : p.nameEn;
    }

    const nicknameBadge = document.getElementById('heroNickname');
    if (nicknameBadge) {
      nicknameBadge.textContent = p.nickname;
    }

    const roleEl = document.getElementById('heroRole');
    if (roleEl) {
      roleEl.textContent = isTh ? p.titleTh : p.titleEn;
    }

    const bioEl = document.getElementById('heroBio');
    if (bioEl) {
      bioEl.textContent = isTh ? p.bioTh : p.bioEn;
    }

    const gpaxEl = document.getElementById('heroGpax');
    if (gpaxEl) {
      gpaxEl.textContent = p.gpax;
    }

    const gpaxNoteEl = document.getElementById('heroGpaxNote');
    if (gpaxNoteEl) {
      gpaxNoteEl.textContent = isTh ? p.gpaxNoteTh : p.gpaxNoteEn;
    }

    const emailEl = document.getElementById('heroEmail');
    if (emailEl) {
      emailEl.textContent = p.email;
      emailEl.href = `mailto:${p.email}`;
    }

    const phoneEl = document.getElementById('heroPhone');
    if (phoneEl) {
      phoneEl.textContent = p.phone;
      phoneEl.href = `tel:${p.phone.replace(/[^0-9]/g, '')}`;
    }

    const locationEl = document.getElementById('heroLocation');
    if (locationEl) {
      locationEl.textContent = isTh ? p.locationTh : p.locationEn;
    }

    const githubLink = document.getElementById('heroGithub');
    if (githubLink) {
      githubLink.href = p.github;
    }

    const linkedinLink = document.getElementById('heroLinkedin');
    if (linkedinLink) {
      linkedinLink.href = p.linkedin;
    }
  }

  // 2. Education
  function renderEducation() {
    if (!elements.educationSection) return;
    const edu = INITIAL_DATA.education;
    const isTh = state.lang === 'th';
    const t = TRANSLATIONS[state.lang];

    const highlightsList = (isTh ? edu.highlightsTh : edu.highlightsEn)
      .map(item => `<li class="flex items-start gap-2.5 mb-2 font-medium"><span class="text-black dark:text-white font-black">✔</span> <span>${item}</span></li>`)
      .join('');

    const courseworkBadges = edu.coursework
      .map(c => `<span class="brutal-badge bg-white dark:bg-black text-xs font-mono font-bold">${c}</span>`)
      .join(' ');

    elements.educationSection.innerHTML = `
      <div class="brutal-card-lg p-6 md:p-8 relative overflow-hidden">
        <!-- Top decorative banner -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black dark:border-white pb-4 mb-6">
          <div class="flex items-center gap-3">
            <span class="text-3xl md:text-4xl">🎓</span>
            <div>
              <h3 class="text-xl md:text-2xl font-black uppercase tracking-tight">
                ${isTh ? edu.degreeTh : edu.degreeEn}
              </h3>
              <p class="text-sm font-bold text-neutral-600 dark:text-neutral-400">
                ${isTh ? edu.majorTh : edu.majorEn}
              </p>
            </div>
          </div>
          <div class="flex flex-col sm:items-end">
            <span class="brutal-badge bg-[#123b5a] text-white font-black text-sm">GPAX ${INITIAL_DATA.profile.gpax}</span>
            <span class="text-xs font-mono font-bold mt-1">${edu.period} • ${isTh ? edu.statusTh : edu.statusEn}</span>
          </div>
        </div>

        <!-- University details -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
          <div class="md:col-span-8 space-y-4">
            <div class="flex items-center gap-2">
              <span class="font-bold text-base md:text-lg">🏛️ ${isTh ? edu.institutionTh : edu.institutionEn}</span>
              <span class="text-sm text-neutral-500 dark:text-neutral-400 font-mono">(${isTh ? edu.facultyTh : edu.facultyEn})</span>
            </div>
            
            <div>
              <h4 class="font-black text-sm uppercase tracking-wider mb-2 text-neutral-800 dark:text-neutral-200">
                ${t.eduHighlightsTitle}
              </h4>
              <ul class="text-sm md:text-base space-y-1">
                ${highlightsList}
              </ul>
            </div>
          </div>

          <div class="md:col-span-4 bg-neutral-100 dark:bg-neutral-900 border-2 border-black dark:border-white p-4 brutal-card">
            <h4 class="font-black text-xs uppercase tracking-wider mb-3 text-neutral-700 dark:text-neutral-300">
              ${t.eduCourseworkTitle}
            </h4>
            <div class="flex flex-wrap gap-1.5">
              ${courseworkBadges}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 3. Skills (every category in INITIAL_DATA.skills, in written order)
  function renderSkills() {
    if (!elements.skillsContainer) return;
    const skills = INITIAL_DATA.skills;
    const isTh = state.lang === 'th';

    const categoryKeys = Object.keys(skills);
    
    elements.skillsContainer.innerHTML = categoryKeys.map(key => {
      const cat = skills[key];
      const title = isTh ? cat.titleTh : cat.titleEn;

      const itemsHtml = cat.items
        .map(item => `<span class="brutal-badge bg-white dark:bg-black text-xs font-mono font-bold">${item.name}</span>`)
        .join(' ');

      return `
        <div class="brutal-card p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between border-b-2 border-black dark:border-white pb-3 mb-4">
              <h3 class="font-black text-base md:text-lg tracking-tight uppercase">${title}</h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${itemsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 4. Work Experience (Timeline)
  function renderExperience() {
    if (!elements.experienceTimeline) return;
    const exps = INITIAL_DATA.experience;
    const isTh = state.lang === 'th';

    elements.experienceTimeline.innerHTML = exps.map((exp, idx) => {
      const role = isTh ? exp.roleTh : exp.roleEn;
      const company = isTh ? exp.companyTh : exp.companyEn;
      const type = isTh ? exp.typeTh : exp.typeEn;
      const period = isTh ? exp.periodTh : exp.periodEn;
      const desc = isTh ? exp.descriptionTh : exp.descriptionEn;
      const tagsHtml = exp.tags.map(t => `<span class="brutal-badge text-xs bg-neutral-100 dark:bg-black font-mono">${t}</span>`).join(' ');

      return `
        <div class="relative pl-8 md:pl-10 pb-8 last:pb-0">
          <!-- Timeline Marker -->
          <div class="absolute left-[-11px] top-1.5 w-6 h-6 bg-[#123b5a] border-2 border-black dark:border-white flex items-center justify-center font-black text-xs text-white">
            ${idx + 1}
          </div>

          <div class="brutal-card p-5 md:p-6">
            <div class="flex flex-wrap items-start justify-between gap-2 border-b-2 border-black dark:border-white pb-3 mb-3">
              <div>
                <h3 class="text-lg md:text-xl font-black">${role}</h3>
                <div class="text-sm font-bold text-neutral-600 dark:text-neutral-400 mt-0.5">
                  🏢 ${company}
                </div>
              </div>
              <div class="flex flex-col sm:items-end">
                <span class="brutal-badge bg-black text-white dark:bg-white dark:text-black text-xs">${type}</span>
                <span class="font-mono text-xs font-bold mt-1 text-neutral-600 dark:text-neutral-300">📅 ${period}</span>
              </div>
            </div>

            <p class="text-sm md:text-base font-medium leading-relaxed mb-4 text-neutral-800 dark:text-neutral-200">
              ${desc}
            </p>

            <div class="flex flex-wrap gap-1.5">
              ${tagsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 5. Projects Grid
  const PROJECT_STATUS = {
    'active':      { key: 'statusActive',     cls: 'bg-[#fed1dc] text-black',   icon: '🟢' },
    'completed':   { key: 'statusCompleted',  cls: 'bg-green-500 text-black',   icon: '✅' },
    'in-progress': { key: 'statusInProgress', cls: 'bg-yellow-300 text-black',  icon: '🚧' },
    'prototype':   { key: 'statusPrototype',  cls: 'bg-blue-300 text-black',    icon: '🧪' },
    'paused':      { key: 'statusPaused',     cls: 'bg-neutral-300 text-black', icon: '⏸️' }
  };

  // --- PROJECT NAME TOOLTIP (word-origin card on hover / focus / press-and-hold) ---
  let nameTooltipEl = null;
  let activeNameTerm = null;

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function wrapNameTerm(title, proj) {
    const term = proj.nameInfo && proj.nameInfo.term;
    if (!term) return title;
    return title.replace(new RegExp(escapeRegExp(term), 'i'), match =>
      `<button type="button" class="name-term" data-proj-id="${proj.id}" aria-describedby="nameTooltip">${match}</button>`
    );
  }

  function buildNameTooltip(info, isTh) {
    const word = p => `<span>${p.strong}</span>${p.faded ? `<span class="nt-faded">${p.faded}</span>` : ''}`;
    const note = isTh ? info.noteTh : info.noteEn;
    let body;
    if (info.layout === 'acronym') {
      body = `
        <div class="nt-head">
          <div class="nt-word">${info.term}</div>
          ${info.ipa ? `<div class="nt-ipa">${info.ipa}</div>` : ''}
        </div>
        <div class="nt-acro">${info.parts.map(p => `<span>${word(p)}</span>`).join('')}</div>`;
    } else {
      body = `<div class="nt-row">${info.parts.map(p => {
        const meaning = isTh ? p.th : p.en;
        return `
          <div class="nt-part">
            <div class="nt-word">${word(p)}</div>
            ${p.ipa ? `<div class="nt-ipa">${p.ipa}</div>` : ''}
            ${meaning ? `<div class="nt-mean">${meaning}</div>` : ''}
          </div>`;
      }).join(info.joiner ? `<div class="nt-joiner" aria-hidden="true">${info.joiner}</div>` : '')}</div>`;
    }
    return body + (note ? `<p class="nt-note">${note}</p>` : '');
  }

  function positionNameTooltip() {
    if (!activeNameTerm || !nameTooltipEl || nameTooltipEl.hidden) return;
    const margin = 8;
    const r = activeNameTerm.getBoundingClientRect();
    const tip = nameTooltipEl.getBoundingClientRect();
    const left = Math.min(Math.max(margin, r.left), window.innerWidth - tip.width - margin);
    let top = r.bottom + 10;
    if (top + tip.height > window.innerHeight - margin) {
      top = Math.max(margin, r.top - tip.height - 10);
    }
    nameTooltipEl.style.left = `${Math.max(margin, left)}px`;
    nameTooltipEl.style.top = `${top}px`;
  }

  function showNameTooltip(btn) {
    if (!nameTooltipEl) return;
    const proj = INITIAL_DATA.projects.find(p => p.id === btn.dataset.projId);
    if (!proj || !proj.nameInfo) return;
    activeNameTerm = btn;
    nameTooltipEl.innerHTML = buildNameTooltip(proj.nameInfo, state.lang === 'th');
    nameTooltipEl.hidden = false;
    positionNameTooltip();
  }

  function hideNameTooltip() {
    if (!nameTooltipEl) return;
    nameTooltipEl.hidden = true;
    activeNameTerm = null;
  }

  function initNameTooltip() {
    nameTooltipEl = document.createElement('div');
    nameTooltipEl.id = 'nameTooltip';
    nameTooltipEl.className = 'name-tooltip';
    nameTooltipEl.setAttribute('role', 'tooltip');
    nameTooltipEl.hidden = true;
    document.body.appendChild(nameTooltipEl);

    const grid = elements.projectsGrid;
    if (!grid) return;
    const termOf = e => e.target.closest && e.target.closest('.name-term');

    // Mouse hover
    grid.addEventListener('mouseover', e => {
      const btn = termOf(e);
      if (btn && btn !== activeNameTerm) showNameTooltip(btn);
    });
    grid.addEventListener('mouseout', e => {
      const btn = termOf(e);
      if (btn && !btn.contains(e.relatedTarget) && !btn.matches(':focus-visible')) hideNameTooltip();
    });
    // Keyboard focus
    grid.addEventListener('focusin', e => {
      const btn = termOf(e);
      if (btn) showNameTooltip(btn);
    });
    grid.addEventListener('focusout', e => {
      if (termOf(e)) hideNameTooltip();
    });
    // Touch / pen: press (or press-and-hold) shows it, tapping anywhere else hides it
    grid.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') return;
      const btn = termOf(e);
      if (btn) showNameTooltip(btn);
    });
    grid.addEventListener('contextmenu', e => {
      if (termOf(e)) e.preventDefault(); // stop the long-press menu on mobile
    });
    document.addEventListener('pointerdown', e => {
      if (activeNameTerm && !(e.target.closest && e.target.closest('.name-term'))) hideNameTooltip();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') hideNameTooltip();
    });
    document.addEventListener('scroll', positionNameTooltip, { passive: true, capture: true });
    window.addEventListener('resize', positionNameTooltip);
  }

  function renderProjects() {
    if (!elements.projectsGrid) return;
    hideNameTooltip();
    const isTh = state.lang === 'th';
    const t = TRANSLATIONS[state.lang];

    const filtered = INITIAL_DATA.projects.filter(p => {
      if (state.projectFilter === 'all') return true;
      return p.category.toLowerCase() === state.projectFilter.toLowerCase();
    });

    if (filtered.length === 0) {
      elements.projectsGrid.innerHTML = `
        <div class="col-span-full brutal-card p-12 text-center">
          <div class="text-4xl mb-3">📂</div>
          <p class="font-bold text-lg">${t.emptyProjects}</p>
        </div>
      `;
      return;
    }

    elements.projectsGrid.innerHTML = filtered.map(proj => {
      const title = isTh ? (proj.titleTh || proj.titleEn) : (proj.titleEn || proj.titleTh);
      const desc = isTh ? (proj.descriptionTh || proj.descriptionEn) : (proj.descriptionEn || proj.descriptionTh);
      const tags = Array.isArray(proj.tags) ? proj.tags : (proj.tags || '').split(',').map(s => s.trim()).filter(Boolean);
      const tagsHtml = tags.map(tag => `<span class="brutal-badge text-xs bg-white dark:bg-black font-mono">${tag}</span>`).join(' ');
      const statusInfo = PROJECT_STATUS[proj.status];
      const statusText = statusInfo ? t[statusInfo.key] : '';
      const statusHtml = statusInfo ? `
              <div class="absolute top-2 right-2">
                <span class="brutal-badge ${statusInfo.cls} font-black text-xs" aria-label="${t.projStatusLabel}: ${statusText}">${statusInfo.icon} ${statusText}</span>
              </div>` : '';
      const metaItems = [
        proj.period ? `<span>📅 ${proj.period}</span>` : '',
        proj.owner ? `<span>👤 ${t.projOwnerLabel}: <span class="text-black dark:text-white">${proj.owner}</span></span>` : ''
      ].filter(Boolean);
      const periodHtml = metaItems.length ? `<p class="flex flex-col gap-1 text-xs font-mono font-bold text-neutral-500 dark:text-neutral-400 mb-2">${metaItems.join('')}</p>` : '';

      return `
        <div class="brutal-card flex flex-col justify-between overflow-hidden group">
          <div>
            <!-- Project Image & Fast Image Upload Button -->
            <div class="relative w-full h-48 sm:h-52 bg-neutral-200 dark:bg-neutral-800 border-b-2.5 border-black dark:border-white overflow-hidden">
              <img src="${proj.image}" alt="${title}" class="w-full h-full object-cover object-right origin-right group-hover:scale-105 transition-transform duration-300" loading="lazy" onerror="this.src='/canned/assets/pic/portrait.webp'">
              <div class="absolute top-2 left-2">
                <span class="brutal-badge bg-[#123b5a] text-white font-black text-xs">${proj.category}</span>
              </div>${statusHtml}
            </div>

            <!-- Project Content -->
            <div class="p-5">
              <h3 class="text-lg md:text-xl font-black mb-2 tracking-tight">${wrapNameTerm(title, proj)}</h3>
              ${periodHtml}
              <p class="text-sm font-medium text-neutral-700 dark:text-neutral-300 line-clamp-3 mb-4 leading-relaxed">
                ${desc}
              </p>
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${tagsHtml}
              </div>
            </div>
          </div>

          <!-- Actions Bar -->
          <div class="p-5 pt-0 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2 mt-auto">
            <div class="flex items-center gap-2">
              ${proj.demoUrl ? `<a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="brutal-btn text-xs py-1.5 px-3 brutal-btn-primary" title="${t.btnDemo}">🌐 ${t.btnDemo}</a>` : ''}
              ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="brutal-btn text-xs py-1.5 px-3" title="${t.btnGithub}">💻 Code</a>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

  }

  // 6. Certifications Grid & PDF Preview
  function renderCertifications() {
    if (!elements.certsGrid) return;
    const isTh = state.lang === 'th';
    const t = TRANSLATIONS[state.lang];

    elements.certsGrid.innerHTML = INITIAL_DATA.certifications.map(cert => {
      const title = isTh ? (cert.titleTh || cert.titleEn) : (cert.titleEn || cert.titleTh);
      const date = isTh ? (cert.dateTh || cert.dateEn) : (cert.dateEn || cert.dateTh);
      const hasPdf = Boolean(cert.pdfUrl);

      return `
        <div class="brutal-card p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-3 border-b-2 border-black dark:border-white pb-3 mb-3">
              <div class="flex items-center gap-2.5">
                <span class="text-3xl">📜</span>
                <div>
                  <h3 class="text-base md:text-lg font-black leading-tight">${title}</h3>
                  <span class="text-xs font-bold text-neutral-600 dark:text-neutral-400">${t.certIssuer} ${cert.issuer}</span>
                </div>
              </div>
              <span class="brutal-badge bg-[#123b5a] text-white font-mono text-xs whitespace-nowrap">${date}</span>
            </div>

            <div class="space-y-1.5 text-xs font-mono text-neutral-700 dark:text-neutral-300 mb-5">
              <div><strong class="font-sans">${t.certId}:</strong> <span class="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 border border-black dark:border-white font-bold">${cert.credentialId || 'N/A'}</span></div>
              <div class="flex items-center gap-2 pt-1">
                <span>📁 ไฟล์เอกสาร:</span>
                <span class="text-xs ${hasPdf ? 'text-green-600 dark:text-green-400 font-bold' : 'text-neutral-400'}">
                  ${hasPdf ? (cert.pdfFilename || 'Certificate.pdf') : 'ยังไม่มีไฟล์แนบ'}
                </span>
              </div>
            </div>
          </div>

          <!-- Cert Actions -->
          <div class="border-t border-neutral-200 dark:border-neutral-800 pt-4 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <button class="brutal-btn text-xs py-1.5 px-3 view-pdf-btn brutal-btn-primary" data-id="${cert.id}" title="${t.btnViewPdf}">
                📄 ${t.btnViewPdf}
              </button>
              
            </div>
          </div>
        </div>
      `;
    }).join('');

    elements.certsGrid.querySelectorAll('.view-pdf-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        openPdfPreview(e.currentTarget.getAttribute('data-id'));
      });
    });
  }

  function openPdfPreview(id) {
    const cert = INITIAL_DATA.certifications.find(item => item.id === id);
    if (!cert) return;
    const isTh = state.lang === 'th';
    const title = isTh ? (cert.titleTh || cert.titleEn) : (cert.titleEn || cert.titleTh);

    elements.pdfViewerTitle.textContent = `${title} - PDF Preview`;
    const pdfSrc = cert.pdfUrl;
    elements.pdfViewerFrame.src = pdfSrc;

    elements.btnOpenPdfNewTab.onclick = () => {
      const win = window.open();
      if (win) {
        win.document.write(`
          <title>${title}</title>
          <body style="margin:0;background:#111;display:flex;justify-content:center;align-items:center;height:100vh;">
            <iframe src="${pdfSrc}" width="100%" height="100%" frameborder="0"></iframe>
          </body>
        `);
      } else {
        const link = document.createElement('a');
        link.href = pdfSrc;
        link.download = cert.pdfFilename || 'certificate.pdf';
        link.target = '_blank';
        link.click();
      }
    };

    elements.pdfViewerModal.showModal();
  }

  function renderAll() {
    renderProfile();
    renderEducation();
    renderSkills();
    renderExperience();
    renderProjects();
    renderCertifications();
  }

  // --- EVENT LISTENERS & INITIALIZATION ---
  function initEventListeners() {
    // Theme toggles
    if (elements.themeToggleBtn) {
      elements.themeToggleBtn.addEventListener('click', toggleTheme);
    }
    if (elements.themeToggleBtnMobile) {
      elements.themeToggleBtnMobile.addEventListener('click', toggleTheme);
    }

    // Language toggles
    if (elements.langToggleBtn) {
      elements.langToggleBtn.addEventListener('click', toggleLanguage);
    }
    if (elements.langToggleBtnMobile) {
      elements.langToggleBtnMobile.addEventListener('click', toggleLanguage);
    }

    // Mobile Sidebar Drawer
    if (elements.mobileMenuBtn && elements.mobileSidebar) {
      elements.mobileMenuBtn.addEventListener('click', () => {
        const isOpen = elements.mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenuState(!isOpen);
      });
    }
    if (elements.closeMobileSidebarBtn && elements.mobileSidebar) {
      elements.closeMobileSidebarBtn.addEventListener('click', () => {
        setMobileMenuState(false);
      });
    }

    document.querySelectorAll('#mobileSidebar a').forEach(link => {
      link.addEventListener('click', () => {
        setMobileMenuState(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && elements.mobileSidebar && elements.mobileMenuBtn && elements.mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenuState(false);
      }
    });

    if (elements.projectFilterContainer) {
      elements.projectFilterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-filter]');
        if (!btn) return;
        state.projectFilter = btn.getAttribute('data-filter');

        elements.projectFilterContainer.querySelectorAll('button[data-filter]').forEach(filterButton => {
          filterButton.classList.remove('bg-black', 'text-white', 'dark:bg-white', 'dark:text-black');
          filterButton.classList.add('bg-white', 'text-black', 'dark:bg-black', 'dark:text-white');
        });

        btn.classList.add('bg-black', 'text-white', 'dark:bg-white', 'dark:text-black');
        btn.classList.remove('bg-white', 'text-black', 'dark:bg-black', 'dark:text-white');
        renderProjects();
      });
    }

    if (elements.btnClosePdfModal) {
      elements.btnClosePdfModal.addEventListener('click', () => {
        elements.pdfViewerFrame.src = '';
        elements.pdfViewerModal.close();
      });
    }

    elements.pdfViewerModal.addEventListener('click', (e) => {
      const rect = elements.pdfViewerModal.getBoundingClientRect();
      const isInDialog = rect.top <= e.clientY && e.clientY <= rect.bottom &&
        rect.left <= e.clientX && e.clientX <= rect.right;
      if (!isInDialog) {
        elements.pdfViewerFrame.src = '';
        elements.pdfViewerModal.close();
      }
    });

    initScrollSpy();
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }

  // --- INIT APPLICATION ---
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    applyTranslations();
    renderAll();
    initEventListeners();
    initNameTooltip();
    loadCommitInfo();
  });

})();
