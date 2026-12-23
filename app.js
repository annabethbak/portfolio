/* Sueyong Park — portfolio
   Only job: swap the page between English (default) and Korean. */

(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="description"]');

  var TITLE = {
    en: 'Sueyong Park | Project Operations, Research & Digital Products',
    ko: '박수용 | 프로젝트 운영·리서치·디지털 제품'
  };
  var DESC = {
    en: 'Sueyong Park: project and programme operations, research, content quality review, and AI-assisted digital products.',
    ko: '박수용의 한영 포트폴리오. 프로젝트·사업 운영, 리서치, 콘텐츠 품질 검수, AI 활용 디지털 제품 기획.'
  };

  function setLang(lang, save) {
    if (lang !== 'ko' && lang !== 'en') lang = 'en';

    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = TITLE[lang];
    if (meta) meta.setAttribute('content', DESC[lang]);

    var buttons = document.querySelectorAll('[data-setlang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute(
        'aria-pressed',
        buttons[i].getAttribute('data-setlang') === lang ? 'true' : 'false'
      );
    }

    if (save) {
      try { localStorage.setItem('sp_lang', lang); } catch (e) {}
      if (window.history && history.replaceState) {
        try {
          var url = new URL(window.location.href);
          if (lang === 'en') url.searchParams.delete('lang');
          else url.searchParams.set('lang', lang);
          history.replaceState(null, '', url.toString());
        } catch (e) {}
      }
    }
  }

  var query = null;
  var stored = null;
  try { query = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
  try { stored = localStorage.getItem('sp_lang'); } catch (e) {}

  setLang(query || stored || 'en', false);

  document.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('[data-setlang]') : null;
    if (button) setLang(button.getAttribute('data-setlang'), true);
  });
})();
