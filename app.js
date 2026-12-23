/* Sueyong Park — portfolio
   Only job: swap the page between English (default) and Korean. */

(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="description"]');

  var TITLE = {
    en: 'Sueyong Park — Non-tech builder & aspiring Tech PM',
    ko: '박수용 — 비전공 빌더, 테크 PM 지망'
  };
  var DESC = {
    en: 'Sueyong Park builds small digital tools with AI: a work portal for a public-sector office, a Korean-learning sitcom, learning sites, and coloring books on Amazon KDP. Bilingual in Korean and English.',
    ko: '박수용은 AI와 함께 작은 도구를 만듭니다. 공공 행정 업무 포털, 한국어 학습 시트콤, 학습 사이트, 아마존 KDP 컬러링북. 한국어와 영어로 씁니다.'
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
