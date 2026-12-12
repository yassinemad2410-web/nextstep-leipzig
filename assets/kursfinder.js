(function(){
  'use strict';
  var root = document.getElementById('kursfinder10');
  if (!root) return;

  var state = { role: 'privat', slot: 'abend' };
  var wunsch = new URLSearchParams(window.location.search).get('modell');

  var FIRMENMAIL = 'mailto:info@probildung.org?subject=Firmenanfrage%20Deutsch%20B1%20Leipzig%20(%C3%BCber%20NextStep)&body=Guten%20Tag%2C%0D%0A%0D%0Awir%20suchen%20Pl%C3%A4tze%20im%20Deutschkurs%20B1%20in%20Leipzig%20f%C3%BCr%20unsere%20Besch%C3%A4ftigten.%0D%0AZahl%20der%20Personen%3A%0D%0AKurszeit%3A%20Tageskurs%20/%20Abendkurs%20/%20Wochenendkurs%0D%0ARechnung%20an%3A%0D%0A%0D%0ABitte%20nennen%20Sie%20uns%20freie%20Pl%C3%A4tze%2C%20den%20Preis%20und%20den%20letzten%20Kurstag.%0D%0A%0D%0AViele%20Gr%C3%BC%C3%9Fe%0D%0A';
  var SLOTS = {
    tag: {
      title: 'Tageskurs',
      times: 'Montag bis Freitag, 8:30–10:00 und 10:15–11:45 Uhr',
      start: 'Montag, 1. Februar 2027',
      duration: '240 Unterrichtseinheiten an 60 Unterrichtstagen, montags bis freitags',
      url: 'https://probildung.org/kurse/deutsch-b1-tageskurs/'
    },
    abend: {
      title: 'Abendkurs',
      times: 'Montag bis Freitag, 16:30–18:00 und 18:15–19:45 Uhr',
      start: 'Montag, 1. Februar 2027',
      duration: '240 Unterrichtseinheiten an 60 Unterrichtstagen, montags bis freitags',
      url: 'https://probildung.org/kurse/deutsch-b1-abendkurs/'
    },
    wochenende: {
      title: 'Wochenendkurs',
      times: 'Samstags, 9:30–16:30 Uhr, mit Pausen',
      start: 'Samstag, 6. Februar 2027',
      duration: '240 Unterrichtseinheiten an 30 Samstagen, 8 Einheiten pro Samstag',
      url: 'https://probildung.org/kurse/deutsch-b1-wochenendkurs/'
    }
  };
  if (Object.prototype.hasOwnProperty.call(SLOTS, wunsch)) state.slot = wunsch;
  if (new URLSearchParams(window.location.search).get('fuer') === 'firma') state.role = 'firma';

  var outTitle = document.getElementById('kf-title10');
  var outStart = document.getElementById('kf-start10');
  var outTimes = document.getElementById('kf-times10');
  var outDur   = document.getElementById('kf-dur10');
  var outCost  = document.getElementById('kf-cost10');
  var outNote  = document.getElementById('kf-note10');
  var outCta   = document.getElementById('kf-cta10');
  var outSec   = document.getElementById('kf-sec10');

  function render() {
    var s = SLOTS[state.slot];
    if (state.role === 'privat') {
      outTitle.textContent = s.title + ' · Privat';
      outStart.textContent = s.start;
      outTimes.textContent = s.times;
      outDur.textContent   = s.duration;
      outCost.textContent  = '870 € für den ganzen Kurs (rund 3,60 € pro Einheit). Dazu ca. 30 € Lehrmaterial und die Prüfungsgebühr.';
      outNote.textContent  = 'Du brauchst keinen Antrag und keinen Berechtigungsschein. Zu Beginn machst du einen Einstufungstest. Du meldest dich direkt bei der Schule an.';
      outCta.href          = 'kontakt.html?modell=' + state.slot + '#kurswahl';
      outCta.textContent   = s.title + ' anfragen';
      outSec.setAttribute('target', '_blank');
      outSec.setAttribute('rel', 'noopener noreferrer');
      outSec.href          = s.url;
      outSec.textContent   = 'Kursseite der Schule';
    } else {
      outTitle.textContent = s.title + ' · Unternehmen';
      outStart.textContent = s.start;
      outTimes.textContent = s.times;
      outDur.textContent   = s.duration + '. Unterricht in der Villa Breiting.';
      outCost.textContent  = 'Richtwert: 870 € pro Person, mit Lehrmaterial ca. 900 €. Dazu kommt die Prüfungsgebühr. Den Preis für Unternehmen nennt die Schule.';
      outNote.textContent  = 'Drei Angaben genügen für die Anfrage: Zahl der Personen, Kurszeit und Rechnungsadresse.';
      outCta.href          = FIRMENMAIL.replace('Tageskurs%20/%20Abendkurs%20/%20Wochenendkurs', s.title);
      outCta.textContent   = 'Firmenanfrage per E-Mail';
      outSec.removeAttribute('target');
      outSec.removeAttribute('rel');
      outSec.href          = 'firmen.html';
      outSec.textContent   = 'Zur Seite für Unternehmen';
    }

    root.querySelectorAll('button[data-kf-role]').forEach(function(b){
      var active = b.getAttribute('data-kf-role') === state.role;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    root.querySelectorAll('button[data-kf-slot]').forEach(function(b){
      var active = b.getAttribute('data-kf-slot') === state.slot;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  root.addEventListener('click', function(e){
    var btn = e.target.closest('button[data-kf-role], button[data-kf-slot]');
    if (!btn) return;
    if (btn.hasAttribute('data-kf-role')) state.role = btn.getAttribute('data-kf-role');
    if (btn.hasAttribute('data-kf-slot')) state.slot = btn.getAttribute('data-kf-slot');
    render();
  });

  var wahl=root.querySelector('.kf-controls10'); if(wahl) wahl.hidden=false;
  render();
})();
