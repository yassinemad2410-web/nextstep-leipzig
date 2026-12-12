(function(){
  'use strict';
  var basis=document.currentScript&&document.currentScript.src?new URL('..',document.currentScript.src).href:'';
  // Jedes Wort muss in Ueberschrift, Text oder Stichwort vorkommen.
  function vereinfachen(t){
    return t.toLowerCase().replace(/ß/g,'ss').replace(/[آأإ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
      .normalize('NFD').replace(/[̀-ًͯ-ْ]/g,'').replace(/ı/g,'i').replace(/(a|o|u)e/g,'$1')
      .replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/(^|\s)ال(?=\S{2})/g,'$1').replace(/\s+/g,' ').trim();
  }
  // kleine Woerter einer ganzen Frage zaehlen nicht
  function begriffe(q){
    var alle=vereinfachen(q).split(' ').filter(Boolean),wichtig=alle.filter(function(w){return window.NEXTSTEP_FUELL.indexOf(w)<0;});
    return (wichtig.length?wichtig:alle).slice(0,6);
  }
  function suchen(q){
    var woerter=begriffe(q);
    if(!woerter.length)return [];
    return window.NEXTSTEP_SUCHE.map(function(a,i){
      if(!a.st){a.st=vereinfachen(a.t);a.sx=vereinfachen(a.x);}
      var punkte=0,alle=woerter.every(function(w){
        var t=a.st.indexOf(w)>-1,x=a.sx.indexOf(w)>-1,k=a.w.some(function(s){return s.indexOf(w)>-1;});
        punkte+=(t?4:0)+(x?1:0)+(a.w.some(function(s){return s.indexOf(w)===0;})?6:0);
        return t||x||k;
      });
      return {a:a,i:i,punkte:alle?punkte:-1};
    }).filter(function(e){return e.punkte>=0;}).sort(function(m,n){return n.punkte-m.punkte||m.i-n.i;}).slice(0,8).map(function(e){return e.a;});
  }
  function laden(dann){
    if(window.NEXTSTEP_SUCHE){dann();return;}
    var s=document.createElement('script');s.src=basis+'assets/suche-daten.js';s.onload=dann;document.head.appendChild(s);
  }
  function el(name,klasse,text){var e=document.createElement(name);if(klasse)e.className=klasse;if(text)e.textContent=text;return e;}
  function ausschnitt(text,q){
    var woerter=begriffe(q),teile=text.split(' '),erst=-1;
    var an=teile.map(function(t,i){var v=vereinfachen(t),j=!!v&&woerter.some(function(w){return v.indexOf(w)>-1;});if(j&&erst<0)erst=i;return j;});
    var von=Math.max(0,erst-6),p=el('p'),n=0;if(von)p.append('… ');
    for(var i=von;i<teile.length&&n<150;i++){n+=teile[i].length+1;if(an[i])p.append(el('mark','',teile[i]),' ');else p.append(teile[i]+' ');}
    if(i<teile.length)p.append('…');return p;
  }
  function zeigen(ziel,q){
    ziel.textContent='';ziel.hidden=!q.trim();if(ziel.hidden)return;
    var treffer=suchen(q);
    ziel.append(el('p','treffer-zahl13',treffer.length?(treffer.length===1?'1 Treffer':treffer.length+' Treffer'):'Dazu steht hier noch nichts. Frag die Schule: info@probildung.org, Telefon 0341 6818947.'));
    if(!treffer.length)return;
    var ol=el('ol','treffer13');ol.setAttribute('aria-live','off');
    treffer.forEach(function(a){
      var li=el('li'),l=el('a','',a.t);l.href=basis+a.u;li.append(l,el('small','',a.s),ausschnitt(a.x,q));ol.append(li);
    });
    ziel.append(ol);
  }
  function verbinden(feld,ziel){
    var warte;
    function los(hin){laden(function(){zeigen(ziel,feld.value);
      if(hin===true&&!ziel.hidden&&ziel.getBoundingClientRect().top>window.innerHeight*.6)ziel.scrollIntoView({block:'start',behavior:'instant'});});}
    feld.addEventListener('input',function(){window.clearTimeout(warte);warte=window.setTimeout(function(){los();},140);});
    feld.form.addEventListener('submit',function(e){e.preventDefault();window.clearTimeout(warte);los(true);});
    return los;
  }
  // 1. Suchfelder in der Seite: gleich nach der ersten Ansicht (Start) und auf "Fragen"
  document.querySelectorAll('form[data-ziel13]').forEach(function(form){
    var feld=form.querySelector('input[type=search]'),ziel=document.getElementById(form.dataset.ziel13);
    if(!feld||!ziel)return;
    var los=verbinden(feld,ziel),wunsch=new URLSearchParams(window.location.search).get('q');
    form.parentNode.querySelectorAll('[data-wort13]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();feld.value=a.dataset.wort13;los(true);});});
    if(wunsch){feld.value=wunsch.slice(0,80);los(true);}
  });
  // 2. Suchfenster auf jeder Seite
  var fenster,fFeld;
  function oeffnen(){
    if(!fenster||!fenster.isConnected){
      fenster=el('dialog','such-fenster13');fenster.setAttribute('aria-label','Suche');
      var form=el('form','such-form13');form.action=basis+'fragen.html';form.method='get';form.setAttribute('role','search');
      var marke=el('label','','Suche');marke.htmlFor='qf13';
      var reihe=el('div');fFeld=el('input');fFeld.type='search';fFeld.id='qf13';fFeld.name='q';fFeld.maxLength=80;fFeld.autocomplete='off';fFeld.dir='auto';fFeld.placeholder='z. B. Preis, Bus, Prüfung';
      var zu=el('button','such-zu13','Schließen');zu.type='button';zu.addEventListener('click',function(){fenster.close();});
      reihe.append(fFeld);form.append(marke,reihe);
      var erg=el('div','such-ergebnis13');erg.setAttribute('aria-live','polite');erg.hidden=true;
      erg.addEventListener('click',function(e){var l=e.target.closest('a');if(!l)return;fenster.close();if(l.href===window.location.href)window.dispatchEvent(new Event('hashchange'));});
      fenster.append(zu,form,el('p','such-sprachen13','Die Suche versteht sechs Sprachen: Deutsch, English, العربية, Türkçe, Українська, Русский. Die Antworten sind auf Deutsch.'),erg);
      fenster.addEventListener('click',function(e){if(e.target===fenster)fenster.close();});
      document.body.append(fenster);verbinden(fFeld,erg);
    }
    laden(function(){});fenster.showModal();fFeld.focus();fFeld.select();
  }
  if(window.HTMLDialogElement){
    document.querySelectorAll('[data-suche13]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();oeffnen();});});
    var schwebe=document.querySelector('.such-schwebe13');
    if(schwebe&&'IntersectionObserver' in window){
      var kopf=document.querySelector('main section');
      // Nur beim Hochscrollen, damit der Knopf keinen Text verdeckt
      var oben=true,letzte=window.scrollY;
      new IntersectionObserver(function(e){oben=e[e.length-1].isIntersecting;if(oben)schwebe.hidden=true;}).observe(kopf);
      window.addEventListener('scroll',function(){var y=window.scrollY;if(Math.abs(y-letzte)>6)schwebe.hidden=oben||y>letzte;letzte=y;},{passive:true});
    }
  }
})();
