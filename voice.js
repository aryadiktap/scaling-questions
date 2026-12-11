/* voice.js: ghid vocal comun pentru toate paginile Scaling Questions */
(function(w){
'use strict';
var D=w.document, FILES={"intro": "audio/01-intro.mp3", "pas1": "audio/02-pas1.mp3", "pas2": "audio/03-pas2.mp3", "pas3": "audio/04-pas3.mp3", "pas4": "audio/05-pas4.mp3", "pas5": "audio/06-pas5.mp3", "calendar": "audio/07-calendar.mp3", "grafic": "audio/08-grafic.mp3", "harta": "audio/09-harta.mp3", "variante": "audio/10-variante.mp3", "structura": "audio/11-structura.mp3", "interpretare": "audio/12-interpretare.mp3", "fisa-intro": "audio/fisa-intro.mp3", "fise-intro": "audio/fise-intro.mp3", "p-cosmin": "audio/p-cosmin.mp3", "p-liliana": "audio/p-liliana.mp3", "p-loredana": "audio/p-loredana.mp3", "p-ramona": "audio/p-ramona.mp3", "pescurt-rezumat": "audio/pescurt-rezumat.mp3", "q-cosmin-1": "audio/q-cosmin-1.mp3", "q-cosmin-2": "audio/q-cosmin-2.mp3", "q-cosmin-3": "audio/q-cosmin-3.mp3", "q-cosmin-4": "audio/q-cosmin-4.mp3", "q-liliana-1": "audio/q-liliana-1.mp3", "q-liliana-2": "audio/q-liliana-2.mp3", "q-liliana-3": "audio/q-liliana-3.mp3", "q-liliana-4": "audio/q-liliana-4.mp3", "q-loredana-1": "audio/q-loredana-1.mp3", "q-loredana-2": "audio/q-loredana-2.mp3", "q-loredana-3": "audio/q-loredana-3.mp3", "q-loredana-4": "audio/q-loredana-4.mp3", "q-ramona-1": "audio/q-ramona-1.mp3", "q-ramona-2": "audio/q-ramona-2.mp3", "q-ramona-3": "audio/q-ramona-3.mp3", "q-ramona-4": "audio/q-ramona-4.mp3"};
var CSS=".sqv-btn{display:inline-flex;align-items:center;gap:.5rem;min-height:44px;padding:0 1rem;margin:.4rem .5rem .4rem 0;border:2px solid #1F5C55;border-radius:999px;background:#fff;color:#1F5C55;font:700 .95rem/1 system-ui,-apple-system,sans-serif;cursor:pointer;vertical-align:middle}.sqv-btn:hover{background:#1F5C55;color:#fff}.sqv-btn .sqv-ic{width:0;height:0;border-left:10px solid currentColor;border-top:6px solid transparent;border-bottom:6px solid transparent}.sqv-btn[aria-pressed=true]{background:#E8932B;border-color:#E8932B;color:#1b1206}.sqv-btn[aria-pressed=true] .sqv-ic{width:11px;height:13px;border:0;border-left:4px solid currentColor;border-right:4px solid currentColor}.sqv-now{outline:3px solid #E8932B;outline-offset:3px;border-radius:10px}.sqv-guide{display:inline-flex;align-items:center;gap:.5rem;min-height:52px;padding:0 1.3rem;border:0;border-radius:999px;background:#1F5C55;color:#fff;font:700 1rem system-ui,-apple-system,sans-serif;cursor:pointer;margin:.4rem .5rem .4rem 0}.sqv-guide:hover{background:#174842}.sqv-guide[aria-pressed=true]{background:#E8932B;color:#1b1206}.sqv-dock{position:fixed;left:50%;bottom:.8rem;transform:translateX(-50%);z-index:200;background:#12263A;color:#fff;border-radius:18px;padding:.5rem .6rem;display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;max-width:calc(100vw - 1rem);box-shadow:0 8px 28px rgba(0,0,0,.3);font:600 .9rem system-ui,sans-serif}.sqv-dock[hidden]{display:none}.sqv-dock .tt{max-width:15rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 .4rem}.sqv-dock .tg{font-weight:400;font-size:.75rem;opacity:.8;margin-right:.3rem}.sqv-dock button{min-width:44px;min-height:44px;border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font:700 .95rem system-ui;cursor:pointer}.sqv-dock button:hover{background:rgba(255,255,255,.28)}.sqv-dock .nt{flex-basis:100%;font-weight:400;font-size:.78rem;color:#FFD9A0;margin:0 .4rem}.sqv-dock .nt:empty{display:none}";
var A=new Audio(); A.preload='none';
var S={q:[],i:-1,rate:1,playing:false,paused:false,kind:null,tok:0,guide:false,prevEl:null};
try{var r0=parseFloat(w.localStorage.getItem('sqv-rate'));if(r0>=1&&r0<=1.5)S.rate=r0;}catch(e){}
var reduce=false;try{reduce=w.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var btns=[],guides=[],dock=null,dk={};
function isH(el){return /^H[1-4]$/.test(el.tagName);}
function mk(tag,cls,txt){var e=D.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function headText(el){var h=isH(el)?el:el.querySelector('h1,h2,h3,h4');return h&&h.textContent?h.textContent.replace(/\s+/g,' ').trim():'';}
function titleOf(el){return el.getAttribute('data-voice-title')||headText(el)||'Segment';}
function chunk(t){t=String(t).replace(/\s+/g,' ').trim();var parts=t.match(/[^.?!;:]+[.?!;:]*/g)||[t],out=[],cur='';parts.forEach(function(p){p=p.trim();if(!p)return;if((cur+' '+p).length>190&&cur){out.push(cur);cur=p;}else{cur=cur?cur+' '+p:p;}});if(cur)out.push(cur);return out;}
function itemsFor(el){var v=el.getAttribute('data-voice'),t=el.getAttribute('data-say'),ti=titleOf(el);
 if(v){return v.split(',').map(function(s){s=s.trim();return FILES[s]?{el:el,src:FILES[s],id:s,title:ti}:null;}).filter(Boolean);}
 if(t){return chunk(t).map(function(c){return {el:el,text:c,title:ti};});}
 return [];}
function roVoice(){try{var vs=w.speechSynthesis.getVoices()||[];for(var i=0;i<vs.length;i++){if(/^ro([-_]|$)/i.test(vs[i].lang))return vs[i];}}catch(e){}return null;}
function note(m){if(dk.nt)dk.nt.textContent=m||'';}
function speak(text,done){var ss=w.speechSynthesis;if(!ss||!w.SpeechSynthesisUtterance){note('Acest browser nu are voce integrată. Folosește segmentele cu voce ElevenLabs.');setTimeout(done,0);return;}
 try{ss.cancel();}catch(e){}
 var u=new w.SpeechSynthesisUtterance(String(text).replace(/\bN\.?L\.?P\b/g,'ne le pe'));u.lang='ro-RO';var v=roVoice();if(v){u.voice=v;note('');}else{note('Nu am găsit o voce în română în acest browser; citirea poate suna ciudat.');}
 u.rate=S.rate;u.onend=done;u.onerror=done;ss.speak(u);}
function cancelTTS(){try{if(w.speechSynthesis)w.speechSynthesis.cancel();}catch(e){}}
function mark(el){if(S.prevEl&&S.prevEl!==el&&S.prevEl.classList)S.prevEl.classList.remove('sqv-now');if(el&&el.classList)el.classList.add('sqv-now');}
function ui(){var on=S.playing&&!S.paused,cur=S.q[S.i],el=cur?cur.el:null;
 btns.forEach(function(b){var me=S.playing&&el&&b.__el===el;b.setAttribute('aria-pressed',String(!!(me&&!S.paused)));b.querySelector('.sqv-lb').textContent=(me&&!S.paused)?'Pauză':'Ascultă';});
 guides.forEach(function(g){g.setAttribute('aria-pressed',String(!!(S.playing&&S.guide)));g.querySelector('.sqv-gl').textContent=(S.playing&&S.guide)?'Oprește ghidul':'Ghidează-mă pas cu pas';});
 if(dk.pp){dk.pp.textContent=on?'❚❚':'▶';dk.pp.setAttribute('aria-label',on?'Pauză':'Redă');}
 if(typeof api.onstate==='function')api.onstate(on);}
function ensureDock(){if(dock)return;dock=mk('div','sqv-dock');dock.hidden=true;dock.setAttribute('role','group');dock.setAttribute('aria-label','Player ghid vocal');
 dk.tg=mk('span','tg','');dk.tt=mk('span','tt','');dk.pv=mk('button','', '⏮');dk.pp=mk('button','','▶');dk.nx=mk('button','','⏭');dk.sp=mk('button','',S.rate+'×');dk.x=mk('button','','✕');dk.nt=mk('div','nt','');
 dk.pv.setAttribute('aria-label','Segmentul anterior');dk.nx.setAttribute('aria-label','Segmentul următor');dk.sp.setAttribute('aria-label','Viteză');dk.x.setAttribute('aria-label','Închide');
 [dk.tg,dk.tt,dk.pv,dk.pp,dk.nx,dk.sp,dk.x,dk.nt].forEach(function(e){dock.appendChild(e);});
 dk.pv.addEventListener('click',function(){jump(-1);});dk.nx.addEventListener('click',function(){jump(1);});dk.pp.addEventListener('click',toggle);
 dk.sp.addEventListener('click',function(){S.rate=S.rate===1?1.25:(S.rate===1.25?1.5:1);A.playbackRate=S.rate;dk.sp.textContent=S.rate+'×';try{w.localStorage.setItem('sqv-rate',String(S.rate));}catch(e){}
  var c=S.q[S.i];if(c&&!c.src&&S.playing&&!S.paused){S.tok++;run(true);}});
 dk.x.addEventListener('click',stopAll);(D.body||D.documentElement).appendChild(dock);}
function run(keep){var it=S.q[S.i];if(!it){end();return;}S.tok++;var tok=S.tok;ensureDock();dock.hidden=false;S.paused=false;
 dk.tt.textContent=(S.i+1)+'/'+S.q.length+' · '+it.title;dk.tg.textContent=it.src?'ElevenLabs':'voce browser';if(it.src)note('');
 var el=it.el;mark(el);
 if(S.guide&&el!==S.prevEl&&!keep&&el.scrollIntoView){try{el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});}catch(e){}}
 S.prevEl=el;
 if(it.src){cancelTTS();A.onended=function(){if(tok===S.tok)next();};A.onerror=function(){if(tok===S.tok)next();};A.src=it.src;A.playbackRate=S.rate;S.kind='mp3';var p=A.play();if(p&&p.catch)p.catch(function(){});}
 else{A.pause();S.kind='tts';speak(it.text,function(){if(tok===S.tok)next();});}
 ui();}
function next(){var cur=S.q[S.i],nx=S.q[S.i+1];if(nx&&(S.guide||nx.el===cur.el)){S.i++;run();}else end();}
function end(){S.playing=false;S.paused=false;S.guide=false;if(S.prevEl&&S.prevEl.classList)S.prevEl.classList.remove('sqv-now');S.prevEl=null;S.i=-1;S.q=[];S.tok++;if(dock)dock.hidden=true;ui();}
function stopAll(){S.tok++;try{A.pause();}catch(e){}cancelTTS();end();}
function start(items,guide){if(!items.length)return;stopAll();S.q=items;S.i=0;S.playing=true;S.guide=!!guide;S.prevEl=null;run();}
function toggle(){if(!S.playing)return;if(S.paused){S.paused=false;if(S.kind==='mp3'){var p=A.play();if(p&&p.catch)p.catch(function(){});}else{try{w.speechSynthesis.resume();}catch(e){}}}
 else{S.paused=true;if(S.kind==='mp3')A.pause();else{try{w.speechSynthesis.pause();}catch(e){}}}ui();}
function jump(dir){if(S.i<0)return;var el=S.q[S.i].el,j=S.i;
 if(dir>0){while(j<S.q.length&&S.q[j].el===el)j++;if(j>=S.q.length){stopAll();return;}S.i=j;}
 else{var st=S.i;while(st>0&&S.q[st-1].el===el)st--;if(st<S.i){S.i=st;}else if(st>0){var pe=S.q[st-1].el;j=st-1;while(j>0&&S.q[j-1].el===pe)j--;S.i=j;}else{S.i=0;}}
 run();}
function onBtn(el){var cur=S.q[S.i];if(S.playing&&cur&&cur.el===el){toggle();return;}start(itemsFor(el),false);}
function place(el,b){var slot=el.querySelector('.sqv-slot');if(slot){slot.appendChild(b);return;}
 if(el.tagName==='DETAILS'){var fb=el.querySelector('.fb');if(fb){fb.insertBefore(b,fb.firstChild);return;}}
 var pos=el.getAttribute('data-voice-pos');
 if((isH(el)||pos==='after')&&el.parentNode){el.parentNode.insertBefore(b,el.nextSibling);return;}
 if(pos==='before'&&el.parentNode){el.parentNode.insertBefore(b,el);return;}
 var h=pos==='start'?null:el.querySelector('h1,h2,h3,h4');if(h&&h.parentNode){h.parentNode.insertBefore(b,h.nextSibling);return;}
 el.insertBefore(b,el.firstChild);}
function scan(root){var r=root||D;var els=[].slice.call(r.querySelectorAll('[data-voice],[data-say]'));
 els.forEach(function(el){if(el.getAttribute('data-sqv'))return;if(!itemsFor(el).length)return;el.setAttribute('data-sqv','1');
  var b=mk('button','sqv-btn');b.type='button';var ic=mk('span','sqv-ic');ic.setAttribute('aria-hidden','true');var lb=mk('span','sqv-lb','Ascultă');b.appendChild(ic);b.appendChild(lb);
  b.setAttribute('aria-label','Ascultă: '+titleOf(el));b.setAttribute('aria-pressed','false');b.__el=el;
  b.addEventListener('click',function(ev){if(ev&&ev.preventDefault)ev.preventDefault();if(ev&&ev.stopPropagation)ev.stopPropagation();onBtn(el);});
  place(el,b);btns.push(b);});
 [].slice.call(r.querySelectorAll('[data-sqv-guide]')).forEach(function(g){if(g.getAttribute('data-sqv-ok'))return;g.setAttribute('data-sqv-ok','1');g.className=(g.className?g.className+' ':'')+'sqv-guide';g.type='button';
  g.textContent='';var ic=mk('span','sqv-ic');ic.setAttribute('aria-hidden','true');var gl=mk('span','sqv-gl','Ghidează-mă pas cu pas');g.appendChild(ic);g.appendChild(gl);g.setAttribute('aria-pressed','false');
  g.addEventListener('click',function(){if(S.playing&&S.guide){stopAll();}else{guide();}});guides.push(g);});
 ui();}
function guide(){var els=[].slice.call(D.querySelectorAll('[data-voice],[data-say]')).filter(function(e){return e.getAttribute('data-guide')!=='skip';});var items=[];els.forEach(function(e){items=items.concat(itemsFor(e));});start(items,true);}
var api={scan:scan,guide:guide,stop:stopAll,files:FILES,onstate:null,
 playIds:function(ids,title){start(ids.map(function(id){return FILES[id]?{el:D.body||D.documentElement,src:FILES[id],id:id,title:title||id}:null;}).filter(Boolean),false);},
 isPlaying:function(){return S.playing&&!S.paused;},_state:S,_items:itemsFor,_chunk:chunk};
w.SQV=api;
var st=mk('style');st.textContent=CSS;(D.head||D.documentElement).appendChild(st);
scan();
})(window);
