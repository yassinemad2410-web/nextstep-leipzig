(function(){
  'use strict';
  var controls=document.querySelector('.goal-controls12');
  if(!controls)return;
  var goals={
      "alltag": {
          "label": "Alltag",
          "title": "Mehr selbst sagen. Mehr selbst klären.",
          "detail": "Auf B1 kannst du Termine machen, Fragen stellen und Probleme erklären. Das übst du im Kurs."
      },
      "beruf": {
          "label": "Beruf",
          "title": "Sprache für deinen Arbeitsalltag.",
          "detail": "Mit dem Chef sprechen, nachfragen, im Team reden: Das übst du auf B1. Für die Anerkennung als Pflegefachkraft brauchst du danach B2."
      },
      "ausbildung": {
          "label": "Ausbildung",
          "title": "Mit B1 in Richtung Ausbildung.",
          "detail": "Für eine Ausbildung brauchst du meist mindestens B1, in der Berufsschule hilft dir B2. Was genau gefragt ist, sagen dir Betrieb oder Berufsschule."
      },
      "studium": {
          "label": "Studium",
          "title": "B1 ist eine Etappe auf dem Weg zum Studium.",
          "detail": "Am Studienkolleg Zittau/Görlitz kannst du dich mit B1 bewerben, zum Kursstart ist B2 empfohlen. Für ein Studium auf Deutsch brauchst du meist C1."
      },
      "weiterlernen": {
          "label": "Weiterlernen",
          "title": "Schritt für Schritt weiterlernen.",
          "detail": "Nach B1 geht es mit B2 und C1 weiter. Welche Kurse nach B1 möglich sind, sagt dir die Schule."
      },
      "andere": {
          "label": "Andere Ziele",
          "title": "Einbürgerung, Aufenthalt oder etwas Eigenes.",
          "detail": "Für Einbürgerung und Niederlassungserlaubnis brauchst du in der Regel B1. Was du sonst noch brauchst, sagt dir die Behörde."
      }
  };
  var title=document.getElementById('goal-title12'),detail=document.getElementById('goal-detail12'),scene=document.querySelector('.step-scene12'),sceneLabel=document.getElementById('scene-goal12');
  controls.addEventListener('click',function(event){
    var button=event.target.closest('button[data-goal12]');
    if(!button||!controls.contains(button))return;
    var key=button.dataset.goal12;
    if(!Object.prototype.hasOwnProperty.call(goals,key))return;
    var selected=goals[key];
    controls.querySelectorAll('button[data-goal12]').forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});
    title.textContent=selected.title;detail.textContent=selected.detail;sceneLabel.textContent=selected.label;scene.dataset.goal12=key;
    if(key==='studium'||key==='weiterlernen')scene.setAttribute('data-next13','');else scene.removeAttribute('data-next13');
  });
  function huepf(block){if(!block)return;block.classList.remove('is-hop13');void block.offsetWidth;block.classList.add('is-hop13');}
  controls.addEventListener('click',function(event){if(event.target.closest('button'))huepf(scene.querySelector('.step-a12'));});
  var zeiten={tag:['Tag.','Tageskurs ansehen'],abend:['Abend.','Abendkurs ansehen'],wochenende:['Samstag.','Wochenendkurs ansehen']};
  var zeit=document.querySelector('.time-controls13'),weiter=document.querySelector('.flow-action12'),takt=scene.querySelector('.step-b12 strong');
  if(zeit&&weiter&&takt){
    zeit.addEventListener('click',function(event){
      var b=event.target.closest('button[data-time13]');if(!b)return;
      zeit.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
      takt.textContent=zeiten[b.dataset.time13][0];weiter.textContent=zeiten[b.dataset.time13][1];
      weiter.href='zeiten-kosten.html?modell='+b.dataset.time13+'#kursfinder10';huepf(scene.querySelector('.step-b12'));
    });
    zeit.hidden=false;document.getElementById('time-label13').hidden=false;
  }
  controls.hidden=false;
})();
