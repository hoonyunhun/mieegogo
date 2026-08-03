/* =============================================
   MIEE – Microsoft Innovative Educator Expert
   script.js
   ============================================= */

'use strict';

// ── 1. 스크롤 진행 바 ──────────────────────────────────────
const progressBar = document.querySelector('.progress-bar');

function updateProgressBar() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = progress + '%';
}

// ── 2. 맨 위로 버튼 ──────────────────────────────────────
const backToTopBtn = document.querySelector('.back-to-top');

function handleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
}

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── 3. 스크롤 이벤트 통합 ────────────────────────────────
window.addEventListener('scroll', () => {
  updateProgressBar();
  handleBackToTop();
  highlightNav();
}, { passive: true });

// ── 4. Intersection Observer – 페이드인 ─────────────────
const fadeEls = document.querySelectorAll('.fade-in');

if (fadeEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  fadeEls.forEach((el) => observer.observe(el));
}

// ── 5. 내비게이션 활성 섹션 하이라이트 ──────────────────
const navLinks = document.querySelectorAll('.topnav-links a[href^="#"]');
const sections = Array.from(navLinks)
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function highlightNav() {
  let current = '';
  sections.forEach((sec) => {
    if (sec.getBoundingClientRect().top <= 80) {
      current = '#' + sec.id;
    }
  });
  navLinks.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === current);
  });
}

// ── 6. 내비 링크 부드러운 스크롤 ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 64; // topnav 높이
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── 7. 카드 키보드 접근성 ──────────────────────────────
document.querySelectorAll('.what-card, .lp-card, .step').forEach((card) => {
  card.addEventListener('mouseenter', () => card.setAttribute('tabindex', '0'));
});

// ── 8. 타임라인 항목 슬라이드-인 애니메이션 ────────────
const tlItems = document.querySelectorAll('.tl-item');
if (tlItems.length > 0) {
  const tlObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity  = '1';
            entry.target.style.transform = 'translateX(0)';
          }, i * 120);
          tlObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  tlItems.forEach((item) => {
    item.style.opacity   = '0';
    item.style.transform = 'translateX(-18px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    tlObserver.observe(item);
  });
}

// ── 9. 초기 실행 ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateProgressBar();
  handleBackToTop();
  highlightNav();

  // 스크린리더용 로딩 완료 알림
  const liveRegion = document.createElement('div');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.setAttribute('aria-atomic', 'true');
  liveRegion.style.cssText =
    'position:absolute;width:1px;height:1px;overflow:hidden;' +
    'clip:rect(0,0,0,0);white-space:nowrap;';
  liveRegion.textContent = 'MIEE 소개 페이지가 로드되었습니다.';
  document.body.appendChild(liveRegion);
});
