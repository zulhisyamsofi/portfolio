const projects = {
  qada: {
    category: '05 / Personal Android app', title: 'Qada Tracker',
    intro: 'A personal prayer journal that keeps daily records and qada balances clear, without turning unrecorded prayers into assumed misses.',
    sections: [
      { heading: 'The idea', text: 'An Android app for recording daily prayers, reviewing earlier dates, and tracking replacement prayers. Records stay on the phone unless the user explicitly exports a backup.' },
      { heading: 'What I built', items: ['Today, History, Qada, and Progress views with explicit performed, missed, unrecorded, and exempt states; starting balances and replacement entries with undo.', 'Malaysian prayer times from the WaktuSolat API using JAKIM timetables, saved places, optional foreground location, and cached calendars.', 'Opt-in local prayer alerts and daily check-in reminders, plus a native Android home-screen widget that shares the journal with the app.', 'A guided walkthrough, light and dark appearance, reduced-motion support, and validated, versioned JSON backup and restore.'] },
      { heading: 'Engineering focus', text: 'Serialized app mutations and atomic SQLite updates protect saved records. Compare-and-swap retries coordinate app and widget writes. Automated Flutter and Android tests cover journal rules, persistence, reminders, widgets, and accessible layouts.' }
    ], tech: 'Flutter · Dart · Riverpod · Drift / SQLite · Kotlin · Android · Local notifications',
    repository: 'https://github.com/zulhisyamsofi/qada-tracker'
  },
  workflow: {
    category: '01 / Enterprise systems', title: 'Enterprise Workflow Platform',
    intro: 'Making complex work flow, from the interface to the database.',
    sections: [
      { heading: 'The context', text: 'An internal workflow and work-management application supporting task, defect, backlog, project, activity, reporting, and operational processes.' },
      { heading: 'My contribution', items: ['Implement full-stack changes across CUBA screen controllers, XML descriptors, reusable fragments, Java service contracts and beans, entities, and Oracle queries.', 'Build workflow-aware search and CRUD safeguards, role-filtered lookups, status and deadline indicators, Excel export, and reusable TwinColumn lookups.', 'Improve Task and Defect workflows, project module/member management, Quick Access, comments, and activity views.', 'Trace defects through source, logs, stack traces, and SQL, then verify with focused compilation, theme builds, XML checks, and scoped Git review.'] },
      { heading: 'How I approach it', text: 'Understand the business rule, trace the data path, and make a focused change across the layers that own the behavior.' }
    ], tech: 'Java · CUBA Platform 7.2 · Vaadin · Spring services · Oracle · JPA / JPQL · SCSS · Tomcat'
  },
  mobile: {
    category: '02 / Hybrid mobile', title: 'Mobile Financing App',
    intro: 'Supporting a customer onboarding and financing experience across Android and iOS.',
    sections: [
      { heading: 'The context', text: 'A client-facing application covering registration, financing applications, application status, document uploads, OTP, notifications, branch lookup, and optional eKYC flows with MyKad and selfie capture.' },
      { heading: 'My contribution', items: ['Maintain Ionic, Angular, JavaScript, and TypeScript workflows and their REST API integrations.', 'Implement platform-compliance upgrades, including Android SDK 36, Capacitor 8, native packages, Gradle tooling, and related plugins.', 'Support Android and iOS release readiness through builds, Capacitor sync, signing, provisioning, TestFlight, Google Play Console, and App Store Connect.', 'Address vulnerable dependencies and pentest findings across authentication, SSL pinning, uploads and PDF viewing, camera/location permissions, and OTP flows.'] },
      { heading: 'Across the delivery cycle', text: 'The work connects frontend behavior, native platform requirements, backend integration, QAT/UAT investigation, and store release preparation.' }
    ], tech: 'Angular · Ionic · Capacitor · JavaScript · TypeScript · REST APIs · Android Studio · Xcode'
  },
  automation: {
    category: '03 / Developer tools', title: 'Release automation',
    intro: 'Turning repeatable release work into guided, reviewable workflows.',
    sections: [
      { heading: 'The context', text: 'Multi-repository release preparation involves branches, environment alignment, builds, merge requests, and careful handling of local work.' },
      { heading: 'What I built', items: ['A PowerShell-based Git release assistant with a guided questionnaire for release preparation and post-production synchronization.', 'Repository and branch validation, temporary branch preparation, companion-module alignment, backend Maven builds, and GitLab merge-request creation.', 'Saved run state and resume behavior, local-change preservation, and explicit conflict-handling paths.', 'Local Android build launchers that package the current working tree and copy timestamped APKs into an output folder.'] },
      { heading: 'Designed for review', text: 'The assistant prepares merge requests for human review. It does not approve or merge protected branches. Ambiguous conflict cases can stop for manual resolution.' }
    ], tech: 'PowerShell · Git · GitLab · Maven · npm · Gulp · Capacitor · Gradle'
  },
  security: {
    category: '04 / Operations · Proof of concept', title: 'Credential-store migration',
    intro: 'Exploring a controlled path from configuration literals to an Elytron credential store.',
    sections: [
      { heading: 'The scope', text: 'An isolated, non-HA JBoss EAP 7.4 proof of concept with a documented migration and rollback approach.' },
      { heading: 'My contribution', items: ['Review configuration for hardcoded credential exposure and prepare a value-redacted inventory.', 'Set up and verify a separate Elytron credential-store proof-of-concept configuration.', 'Document the migration sequence, validation steps, remaining rollout considerations, and rollback route.'] },
      { heading: 'Status', text: 'Verified as an isolated proof of concept. This portfolio does not represent it as a completed production rollout.' }
    ], tech: 'JBoss EAP 7.4 · Elytron · Configuration review · Migration documentation'
  }
};

const root = document.documentElement;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('#motion-toggle');
let savedMotion;
try { savedMotion = localStorage.getItem('portfolio-motion'); } catch { /* Browser storage may be unavailable. */ }
let motionOff = savedMotion === 'off' ? true : savedMotion === 'on' ? false : motionPreference.matches;
function applyMotion() {
  root.classList.toggle('motion-off', motionOff);
  root.classList.toggle('motion-enabled', !motionOff);
  motionButton.setAttribute('aria-pressed', String(motionOff));
  motionButton.setAttribute('aria-label', motionOff ? 'Enable animations' : 'Reduce animations');
  motionButton.querySelector('span').textContent = motionOff ? 'off' : 'on';
  if (motionOff) document.querySelector('.hero-art img').style.transform = '';
}
applyMotion();
motionButton.addEventListener('click', () => {
  motionOff = !motionOff;
  try { localStorage.setItem('portfolio-motion', motionOff ? 'off' : 'on'); } catch { /* Preference still applies for this visit. */ }
  applyMotion();
});
motionPreference.addEventListener('change', event => { motionOff = event.matches; applyMotion(); });

if ('IntersectionObserver' in window) {
  root.classList.add('js-motion');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -15px 0px' });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

const navigationLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a, .header-contact')];
const sections = [...document.querySelectorAll('main > section')];
const progress = document.querySelector('.page-progress');
const heroImage = document.querySelector('.hero-art img');
let scrollQueued = false;
let lastActive = '';
function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  progress.style.transform = `scaleX(${ratio})`;
  const marker = window.innerHeight * 0.35;
  let active = 'home';
  sections.forEach(section => { if (section.getBoundingClientRect().top <= marker) active = section.id; });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) active = 'contact';
  if (active !== lastActive) {
    navigationLinks.forEach(link => {
      if (link.hash === `#${active}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    lastActive = active;
  }
  if (!motionOff && window.innerWidth > 760 && window.scrollY < window.innerHeight) {
    heroImage.style.transform = `translateY(${Math.min(window.scrollY * .09, 65)}px)`;
  }
  scrollQueued = false;
}
window.addEventListener('scroll', () => {
  if (!scrollQueued) { requestAnimationFrame(updateScroll); scrollQueued = true; }
}, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth <= 760) heroImage.style.transform = '';
  updateScroll();
  if (window.innerWidth > 760) closeMenu();
}, { passive: true });
updateScroll();

const menuButton = document.querySelector('.menu-toggle');
const mobileNavigation = document.querySelector('.mobile-nav');
function closeMenu(restoreFocus = false) {
  mobileNavigation.classList.remove('is-open');
  mobileNavigation.inert = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  if (restoreFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  mobileNavigation.classList.toggle('is-open', open);
  mobileNavigation.inert = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
mobileNavigation.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  closeMenu();
  const target = document.querySelector(link.hash);
  if (target) {
    history.pushState(null, '', link.hash);
    target.scrollIntoView({ behavior: motionOff ? 'instant' : 'smooth', block: 'start' });
    const heading = target.querySelector('h2');
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }
}));
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});

const dialog = document.querySelector('.project-dialog');
let projectTrigger;
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  projectTrigger = button;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-intro').textContent = project.intro;
  document.querySelector('#dialog-tech').textContent = project.tech;
  const body = document.querySelector('#dialog-body');
  body.replaceChildren();
  project.sections.forEach(section => {
    const heading = document.createElement('h3');
    heading.textContent = section.heading;
    body.append(heading);
    if (section.text) {
      const paragraph = document.createElement('p');
      paragraph.textContent = section.text;
      body.append(paragraph);
    }
    if (section.items) {
      const list = document.createElement('ul');
      section.items.forEach(item => {
        const element = document.createElement('li');
        element.textContent = item;
        list.append(element);
      });
      body.append(list);
    }
  });
  if (project.repository) {
    const paragraph = document.createElement('p');
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = project.repository;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View Qada Tracker on GitHub ↗';
    paragraph.append(link);
    body.append(paragraph);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('.dialog-close').focus({ preventScroll: true });
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => projectTrigger?.focus({ preventScroll: true }));

let toastTimer;
function showToast(message) {
  const toast = document.querySelector('.toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
}
document.querySelector('.copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('zulhisyamsofi@gmail.com');
    showToast('Email address copied');
  } catch { showToast('Email: zulhisyamsofi@gmail.com'); }
});

const clock = document.querySelector('#local-time');
const malaysiaTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', hour12: false });
function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = `${malaysiaTime.format(now)} MYT`;
  document.querySelector('#year').textContent = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric' }).format(now);
}
updateClock();
setInterval(updateClock, 60000);
