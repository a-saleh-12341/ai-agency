// ========== FAQ accordion (één open, smooth animatie, draaiend plusje) ==========
(function setupFAQ() {
  const items = document.querySelectorAll('#faq .faq-item');
  if (!items.length) return;

  // start dicht en stel aria in
  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;

    q.setAttribute('role', 'button');
    q.setAttribute('tabindex', '0');
    q.setAttribute('aria-expanded', 'false');

    a.style.maxHeight = '0px';
    a.style.overflow = 'hidden';
    a.style.transition = 'max-height 0.3s ease, padding 0.3s ease';
  });

  function closeItem(it) {
    const ans = it.querySelector('.faq-a');
    const q = it.querySelector('.faq-q');
    if (!ans || !q) return;
    it.classList.remove('open');
    q.setAttribute('aria-expanded', 'false');
    ans.style.maxHeight = '0px';
  }

  function openItem(it) {
    const ans = it.querySelector('.faq-a');
    const q = it.querySelector('.faq-q');
    if (!ans || !q) return;
    it.classList.add('open');
    q.setAttribute('aria-expanded', 'true');
    ans.style.maxHeight = ans.scrollHeight + 'px';
  }

  function toggleItem(item) {
    const list = item.parentElement;
    list.querySelectorAll('.faq-item.open').forEach(open => {
      if (open !== item) closeItem(open);
    });
    if (item.classList.contains('open')) {
      closeItem(item);
    } else {
      openItem(item);
    }
  }

  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => toggleItem(item));
    q.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem(item);
      }
    });
  });

  // update hoogte bij resize (voor responsive tekst)
  window.addEventListener('resize', () => {
    document.querySelectorAll('#faq .faq-item.open .faq-a').forEach(a => {
      a.style.maxHeight = a.scrollHeight + 'px';
    });
  });
})();


// ========== DIALER (alleen op pagina's waar hij bestaat) ==========
(function () {
  const display = document.getElementById("dialerDisplay");
  const keys = document.querySelectorAll(".dialer-key");
  const del = document.getElementById("deleteBtn");
  const call = document.getElementById("callBtn");

  if (!display || !keys.length || !del || !call) return;

  keys.forEach(btn => {
    btn.addEventListener("click", () => {
      display.textContent += btn.dataset.value;
    });
  });

  del.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0, -1);
  });

  call.addEventListener("click", () => {
    const num = display.textContent.replace(/\s+/g, "");
    window.location.href = "tel:" + num;
  });
})();


// ========== SLIMME HEADER (verbergen bij omlaag, tonen bij omhoog) ==========
(function () {
  const header = document.querySelector('header');
  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;

    if (currentY <= 0) {
      header.classList.remove('header-hidden');
      lastScrollY = currentY;
      return;
    }

    if (currentY > lastScrollY) {
      header.classList.add('header-hidden');
    } else {
      header.classList.remove('header-hidden');
    }

    lastScrollY = currentY;
  });
})();


// ========== AUDIO PLAY BUTTON ==========
(function () {
  const playBtn = document.getElementById('voicePlayBtn');
  const audioEl = document.getElementById('voiceSample');

  if (!playBtn || !audioEl) return;

  function setPlay() {
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', 'Speel voorbeeld af');
  }

  function setPause() {
    playBtn.textContent = '❚❚';
    playBtn.setAttribute('aria-label', 'Pauzeer voorbeeld');
  }

  playBtn.addEventListener('click', () => {
    if (audioEl.paused) {
      audioEl.currentTime = 0;  // <<< START ALTIJD OPNIEUW
      audioEl.play();
      setPause();
    } else {
      audioEl.pause();
      setPlay();
    }
  });

  audioEl.addEventListener('ended', () => {
    setPlay();
  });
})();
