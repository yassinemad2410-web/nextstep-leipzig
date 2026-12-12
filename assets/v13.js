(function(){
  'use strict';
  var bewegung=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)'),ruhig=bewegung&&bewegung.matches;
  function wennSichtbar(el,tun){
    if(!('IntersectionObserver' in window)){tun();return;}
    var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting;})){o.disconnect();tun();}},{threshold:.35});
    o.observe(el);
  }
  var handy=document.querySelector('.handy13');if(handy&&!ruhig){handy.classList.add('wartet13');wennSichtbar(handy,function(){handy.classList.remove('wartet13');});}
  // Winterplan: Tage bis zum Kursstart, danach verschwindet der Zaehler
  var winter=document.querySelector('.winter13');
  if(winter){
    var zahl=winter.querySelector('.winter-count13'),heute=new Date(),start=Date.UTC(2027,1,1);
    var tage=Math.round((start-Date.UTC(heute.getFullYear(),heute.getMonth(),heute.getDate()))/864e5);
    if(zahl&&tage>1&&tage<150){zahl.querySelector('strong').textContent=String(tage);zahl.hidden=false;}
    if(!ruhig){
      winter.classList.add('is-dark13');
      wennSichtbar(winter,function(){
        winter.querySelectorAll('.candle13').forEach(function(k,i){window.setTimeout(function(){k.classList.add('is-lit13');},350+i*420);});
      });
    }
  }
  // Anreise: gewaehltes Verkehrsmittel faehrt zur Haltestelle
  var buehne=document.querySelector('.route-stage13');
  if(buehne){
    var wege=document.querySelectorAll('button[data-way13]');
    wege.forEach(function(b){
      b.disabled=false;
      b.addEventListener('click',function(){
        wege.forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
        buehne.classList.add('is-again13');
        buehne.dataset.mode13=b.dataset.way13;
        void buehne.getBoundingClientRect();
        buehne.classList.remove('is-again13');
      });
    });
    if(!ruhig){buehne.classList.add('is-again13');wennSichtbar(buehne,function(){buehne.classList.remove('is-again13');});}
  }
  // So klingt B1: dieselbe Situation ohne und mit B1. Beim ersten Blick wechselt der Schalter einmal von selbst.
  var reden=document.querySelector('.talk13');
  if(reden){
    var knoepfe=reden.querySelectorAll('[data-talk13]'),stufen=reden.querySelectorAll('[data-stufe13]'),szenen=reden.querySelectorAll('.rede13');
    var thema=knoepfe[0].dataset.talk13,stufe='ohne',angefasst=false;
    var zeige=function(){
      knoepfe.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.talk13===thema));});
      stufen.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.stufe13===stufe));});
      reden.classList.toggle('ist-mit13',stufe==='mit');
      szenen.forEach(function(s){s.classList.toggle('ist-da13',s.dataset.rede13===thema+'-'+stufe);});
    };
    knoepfe.forEach(function(b){b.addEventListener('click',function(){angefasst=true;thema=b.dataset.talk13;zeige();});});
    stufen.forEach(function(b){b.addEventListener('click',function(){angefasst=true;stufe=b.dataset.stufe13;zeige();});});
    reden.querySelector('.talk-tabs13').hidden=false;reden.querySelector('.talk-schalter13').hidden=false;
    if(ruhig)stufe='mit';
    reden.classList.add('ist-an13');zeige();
    if(!ruhig)wennSichtbar(reden,function(){window.setTimeout(function(){if(!angefasst){stufe='mit';zeige();}},5600);});
  }
  // Preiswuerfel: dreht Seite fuer Seite weiter. Maus darauf: er haelt an und schaut dich an. Antippen: naechste Seite.
  var platz=document.querySelector('.wuerfel-platz13');
  if(platz){
    var wuerfel=platz.querySelector('.price-cube08'),flaeche=platz.querySelector('.depth-stage08'),halt=platz.querySelector('.wuerfel-halt13');
    var seiten=[[-16,0],[-16,-90],[-16,-180],[-16,-270],[-68,-360]],schritt=0,maus=false,steht=!!ruhig,sichtbar=!('IntersectionObserver' in window),uhr=0;
    var stelle=function(){
      var s=seiten[schritt%seiten.length],runde=Math.floor(schritt/seiten.length)*-360,oben=s[0]<-60;
      wuerfel.style.transform='rotateX('+(maus?(oben?-88:-6):s[0])+'deg) rotateY('+(s[1]+runde+(maus?0:oben?-12:-24))+'deg)'+(maus?' scale3d(1.1,1.1,1.1)':'');
    };
    var plane=function(){window.clearTimeout(uhr);if(steht||maus||!sichtbar)return;uhr=window.setTimeout(function(){schritt++;stelle();plane();},1700);};
    flaeche.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;maus=true;stelle();plane();});
    flaeche.addEventListener('pointerleave',function(){if(!maus)return;maus=false;stelle();plane();});
    flaeche.addEventListener('click',function(){schritt++;stelle();plane();});
    halt.addEventListener('click',function(){steht=!steht;halt.setAttribute('aria-pressed',String(steht));plane();});
    if(bewegung&&bewegung.addEventListener)bewegung.addEventListener('change',function(e){steht=e.matches;halt.setAttribute('aria-pressed',String(steht));plane();});
    halt.hidden=false;halt.setAttribute('aria-pressed',String(steht));platz.classList.add('ist-an13');stelle();
    if(sichtbar)plane();else new IntersectionObserver(function(e){sichtbar=e[e.length-1].isIntersecting;plane();},{threshold:.2}).observe(platz);
  }
  // Begruessung mit Ton: startet nur auf Klick
  document.querySelectorAll('.film13').forEach(function(f){
    var v=f.querySelector('video'),k=f.querySelector('.film-start13');
    v.controls=false;k.hidden=false;
    k.addEventListener('click',function(){k.hidden=true;v.controls=true;v.muted=false;v.focus({preventScroll:true});var p=v.play();if(p&&p.catch)p.catch(function(){k.hidden=false;v.controls=false;f.classList.remove('laeuft13');});});
    v.addEventListener('play',function(){f.classList.add('laeuft13');});
    v.addEventListener('ended',function(){v.controls=false;k.hidden=false;f.classList.remove('laeuft13');v.load();});
  });
  // Videoausschnitte und kleine Bewegungen: nur im Bild, ohne Ton, jederzeit anzuhalten
  var clips=document.querySelectorAll('.clip13'),still=!!ruhig;
  function zeigeStand(){
    document.documentElement.classList.toggle('is-still13',still);
    clips.forEach(function(c){
      var v=c.querySelector('video'),k=c.querySelector('.halt13');
      k.setAttribute('aria-pressed',String(still));k.setAttribute('aria-label','Bewegung anhalten');
      if(still||!c.imBild13){v.pause();return;}
      v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});
    });
  }
  clips.forEach(function(c){
    var k=c.querySelector('.halt13');k.hidden=false;c.imBild13=!('IntersectionObserver' in window);
    k.addEventListener('click',function(){still=!still;zeigeStand();});
    if(!c.imBild13)new IntersectionObserver(function(e){c.imBild13=e[e.length-1].isIntersecting;zeigeStand();},{threshold:.25}).observe(c);
  });
  if(clips.length){zeigeStand();if(bewegung&&bewegung.addEventListener)bewegung.addEventListener('change',function(e){still=e.matches;zeigeStand();});}
  // Anfrage: die gewaehlte Kurszeit aus der Adresse markieren
  var wahlKarten=document.querySelectorAll('[data-modell13]');
  if(wahlKarten.length){
    var gewaehlt=new URLSearchParams(window.location.search).get('modell');
    wahlKarten.forEach(function(k){var an=k.dataset.modell13===gewaehlt;k.classList.toggle('is-wahl13',an);k.querySelector('.wahl13').hidden=!an;
      var link=an&&k.querySelector('a[href^="mailto:"]'),karte=document.querySelector('.mail13');
      if(link&&karte){
        var teile=new URLSearchParams(link.getAttribute('href').split('?')[1].replace(/\+/g,'%2B')),betreff=karte.querySelectorAll('.mail-an13')[1],fragen=karte.querySelectorAll('.vier13 li');
        var punkte=(teile.get('body')||'').split(/\r?\n/).filter(function(z){return /^\d\. /.test(z);});
        if(betreff&&teile.get('subject'))betreff.lastChild.textContent=' '+teile.get('subject');
        if(punkte.length===fragen.length)fragen.forEach(function(li,i){li.textContent=punkte[i].slice(3);});
      }
    });
  }
  // Frage aus einem Link gleich aufklappen
  function aufklappen(){var d=window.location.hash&&document.getElementById(window.location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView({block:'start',behavior:'instant'});}}
  aufklappen();window.addEventListener('hashchange',aufklappen);
  // Andere Kurse bei Bedarf: waehlen, Personenzahl, fertige Nachricht an die Schule
  var gitter=document.querySelector('.kurs-gitter13');
  if(gitter){
    var stand=document.getElementById('kurs-stand13'),post=document.getElementById('kurs-mail13'),zahl13=document.querySelector('.kurs-zahl13'),anzahl=document.getElementById('kurs-personen13'),wort=document.getElementById('kurs-wort13'),n13=1;
    var neu=function(){
      var g=[].slice.call(gitter.querySelectorAll('[aria-pressed=true]')).map(function(b){return b.dataset.kurs13;});
      zahl13.hidden=!g.length;anzahl.textContent=String(n13);wort.textContent=n13===1?'Person':'Personen';
      stand.textContent='';var em=document.createElement('span');em.className='emo13';em.setAttribute('aria-hidden','true');em.textContent=g.length?'👍':'👆';stand.append(em,g.length?'Gewählt: '+g.join(', '):'Noch nichts gewählt.');
      post.href='mailto:info@probildung.org?subject='+encodeURIComponent('Anfrage: anderer Deutschkurs in Leipzig (über NextStep)')+'&body='+encodeURIComponent('Guten Tag,\r\n\r\nich suche einen Deutschkurs in Leipzig.\r\nNiveau oder Kurs: '+(g.join(', ')||'')+'\r\nZahl der Personen: '+n13+'\r\n\r\nBitte geben Sie Bescheid, wenn so ein Kurs startet.\r\n\r\nViele Grüße\r\n');
    };
    gitter.querySelectorAll('button').forEach(function(b){b.disabled=false;b.addEventListener('click',function(){var an=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(an));b.classList.remove('is-hoch13');void b.offsetWidth;if(an)b.classList.add('is-hoch13');neu();});});
    zahl13.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;n13=Math.min(30,Math.max(1,n13+Number(b.dataset.zahl13)));neu();});
    neu();
  }
  // Fotoband
  var band=document.querySelector('.rail13'),tasten=document.querySelector('.rail-keys13');
  if(band&&tasten){
    var zurueck=tasten.querySelector('[data-rail13="-1"]'),vor=tasten.querySelector('[data-rail13="1"]');
    var stand=function(){
      var ende=band.scrollWidth-band.clientWidth;
      var anfang=band.scrollLeft<8,schluss=band.scrollLeft>ende-8;
      tasten.hidden=ende<8;
      if(schluss&&!anfang&&document.activeElement===vor){zurueck.disabled=false;zurueck.focus();}
      if(anfang&&!schluss&&document.activeElement===zurueck){vor.disabled=false;vor.focus();}
      zurueck.disabled=anfang;vor.disabled=schluss;
    };
    tasten.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      band.scrollBy({left:Number(b.dataset.rail13)*band.clientWidth*.7,behavior:ruhig?'auto':'smooth'});
    });
    band.addEventListener('scroll',stand,{passive:true});window.addEventListener('resize',stand);window.addEventListener('load',stand);
    band.querySelectorAll('img').forEach(function(i){i.addEventListener('load',stand);});stand();
  }
})();
