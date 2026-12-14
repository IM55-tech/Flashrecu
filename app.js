const KEY='flashrecu_v1';
const DEF={profil:{nom:'Boutique Étoile Plus',tel:'+237 699 42 18 05',adr:'Marché Central, Douala',devise:'FCFA (XAF/XOF)',niu:'NIU M0826000412',pied:'Merci pour votre confiance ! À très bientôt.'},
clients:[{n:'Établissements Kamga',t:'+237 677 14 25 36'},{n:'Mme Mireille Fotso',t:'+237 695 88 12 04'},{n:'Quincaillerie du Centre',t:'+237 655 30 91 77'},{n:'Client Comptant',t:''}],
docs:[{id:'REC-2026-042',type:'recu',c:'Établissements Kamga',d:'13/12/2026',total:65000,paye:65000,lib:''},
{id:'REC-2026-041',type:'recu',c:'Mme Mireille Fotso',d:'12/12/2026',total:46500,paye:30000,lib:''},
{id:'DEV-2026-018',type:'devis',c:'Quincaillerie du Centre',d:'11/12/2026',total:125000,paye:0,lib:''},
{id:'BL-2026-009',type:'liv',c:'Établissements Kamga',d:'10/12/2026',total:72000,paye:0,lib:''}]};
let S;try{S=JSON.parse(localStorage.getItem(KEY))||DEF}catch(e){S=DEF}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let tab='accueil',sub='docs',filt='tous',q='';
const $=s=>document.querySelector(s);
const I=(n,c='')=>`<svg class="i ${c}"><use href="#${n}"/></svg>`;
const n0=v=>f(v).replace(' FCFA','');
const f=n=>n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ')+' FCFA';
const stat=d=>d.type=='devis'?['DEVIS','DEVIS']:d.type=='liv'?['LIVRE','LIVRÉ']:d.paye>=d.total?['PAYE','PAYÉ']:['ACOMPTE','ACOMPTE'];
const icon=d=>d.type=='devis'?['d',I('file')]:d.type=='liv'?['l',I('truck')]:['',I('dollar')];
const recus=()=>S.docs.filter(d=>d.type=='recu');
const reste=()=>recus().reduce((a,d)=>a+d.total-d.paye,0);
const enc=()=>recus().reduce((a,d)=>a+d.paye,0);
function docHTML(d){const[i,e]=icon(d),[k,l]=stat(d);return `<div class="card doc" onclick="detail('${d.id}')"><div class="ic ${i}">${e}</div><div class="m"><b>${d.c}</b><small>${d.id} • ${d.d}</small></div><div class="p"><b>${f(d.total)}</b><span class="st ${k}">${k=='PAYE'?I('chk'):''}${l}</span></div></div>`}
function match(d){return !q||(d.c+d.id).toLowerCase().includes(q.toLowerCase())}
function accueil(){const l=S.docs.filter(match);
return `<div class="sw">${I('search')}<input class="search" id="q" placeholder="Rechercher un client ou n° de reçu..." value="${q}" oninput="q=this.value;go('accueil',1)">${I('sl','r')}</div>
<div class="hero"><div class="r">ENCAISSÉ CE MOIS<span class="pill">● Actif</span></div><h2>${f(enc())}</h2><div class="f"><span>${S.docs.length} document(s) émis ${I('info','')}</span><a onclick="go('historique')">Voir tout ${I('chev')}</a></div></div>
<div class="two"><div class="card stat"><div class="t">${I('clock')}<span class="tag o">À suivre</span></div><small>Reste à encaisser</small><b>${f(reste())}</b></div>
<div class="card stat"><div class="t">${I('users','u')}<span class="tag c">Répertoire</span></div><small>Clients enregistrés</small><b>${S.clients.length} clients</b></div></div>
<div class="sec">Création flash<span>${I('bolt')} Prêt en 30s</span></div>
<div class="flash"><button onclick="openForm('recu')">${I('rec')}+ Reçu</button><button onclick="openForm('devis')">${I('file')}+ Devis</button><button onclick="openForm('liv')">${I('truck')}+ Livraison</button></div>
<div class="sec">Documents récents<a onclick="go('historique')">Tout afficher ${I('chev')}</a></div>${l.map(docHTML).join('')||'<div class="empty">Aucun résultat</div>'}`}
function historique(){
const seg=`<div class="seg"><button class="${sub=='docs'?'on':''}" onclick="sub='docs';go('historique')">Documents émis</button><button class="${sub=='cli'?'on':''}" onclick="sub='cli';go('historique')">Répertoire Clients</button></div>`;
if(sub=='cli')return seg+`<div class="row"><span>Suivi des achats et soldes par client</span><button class="addbtn" onclick="addClient()">+ Client</button></div>`+S.clients.map(c=>{const ds=S.docs.filter(d=>d.c==c.n),r=ds.filter(d=>d.type=='recu'),tot=r.reduce((a,d)=>a+d.total,0),du=r.reduce((a,d)=>a+d.total-d.paye,0);
return `<div class="card doc"><div class="av">${c.n[0]}</div><div class="m"><b>${c.n}</b><small style="font-family:inherit">${c.t||'Sans numéro'} • ${ds.length} doc(s)</small></div><div class="p"><b>${f(tot)}</b>${du?`<span class="due">Dû : ${f(du)}</span>`:'<span class="ok">À jour</span>'}</div></div>`}).join('');
const fl=[['tous','Tous'],['recu','Reçus'],['devis','Devis'],['liv','Livraisons'],['reste','Reste à payer']];
let l=S.docs.filter(d=>filt=='tous'||(filt=='reste'?d.type=='recu'&&d.paye<d.total:d.type==filt));
return seg+`<div class="chips">${fl.map(([k,t])=>`<button class="${filt==k?'on':''} ${k=='reste'&&filt!=k?'w':''}" onclick="filt='${k}';go('historique')">${{recu:I('rec'),devis:I('file'),liv:I('truck')}[k]||''}${t}</button>`).join('')}</div>`+(l.map(docHTML).join('')||'<div class="empty">Aucun document</div>')}
function profil(){const p=S.profil,fi=(i,id,v,c='')=>`<div class="fi ${c}">${I(i)}${c?'<span class="flag"></span>':''}<input id="${id}" value="${v}"></div>`;
return `<h3 class="pt">Profil de l'activité</h3><p class="sub">Ces informations apparaîtront automatiquement en haut de vos reçus et devis.</p>
<div class="card"><label style="margin-top:0">Nom de la boutique / entreprise</label>${fi('store','p1',p.nom)}<label>Téléphone professionnel</label>${fi('phone','p2',p.tel,'ph')}<label>Adresse / Quartier / Ville</label>${fi('pin','p3',p.adr)}
<div class="g2"><div><label>Devise</label><div class="fi">${I('dc')}<select id="p4"><option ${p.devise.startsWith('FCFA')?'selected':''}>FCFA (XAF/XOF)</option><option ${p.devise=='EUR'?'selected':''}>EUR</option></select></div></div><div><label>N° Registre / NIU</label>${fi('file','p5',p.niu)}</div></div>
<label>Message en pied de reçu</label>${fi('msg','p6',p.pied)}<button class="save" onclick="saveProfil()">${I('chk')} Enregistrer les modifications</button></div>
<div class="card" style="margin-top:18px"><b style="font-size:18px">${I('file')} Filigrane des reçus</b><p class="sub" style="font-size:16px;margin:8px 0 0">${(p.wm||{}).mode=='text'?'Actif : texte « '+hh(p.wm.text)+' »':(p.wm||{}).mode=='img'?'Actif : photo affichée en transparence.':'Aucun filigrane. Écrivez un texte ou choisissez une photo.'}</p><label>Texte du filigrane</label><input id="wmt" placeholder="Ex : Boutique Étoile Plus" value="${(p.wm||{}).mode=='text'?hh(p.wm.text):''}"><button class="save" style="background:#e4efff;color:#1556c0;box-shadow:none;margin-top:12px" onclick="setWmText()">Appliquer le texte</button><button class="save" style="background:#e4efff;color:#1556c0;box-shadow:none;margin-top:10px" onclick="document.getElementById('wmf').click()">Choisir une photo</button><input type="file" id="wmf" accept="image/*" class="hidden" onchange="wmFile(this)">${(p.wm||{}).mode&&p.wm.mode!='none'?'<button class="save danger" style="margin-top:10px" onclick="removeWm()">Retirer le filigrane</button>':''}</div>
<div class="card" style="margin-top:18px"><b style="font-size:18px">${I('lock')} Sécurité</b><p class="sub" style="font-size:16px;margin:8px 0 0">${getPin()?"Un code PIN protège l'ouverture de l'appli.":"Protégez l'ouverture de l'appli avec un code à 4 chiffres."}</p><button class="save" style="background:#e4efff;color:#1556c0;box-shadow:none;margin-top:14px" onclick="${getPin()?'removePin()':'setPin()'}">${I('lock')} ${getPin()?'Enlever le code PIN':'Définir un code PIN'}</button></div>
<div class="note"><b>Mode Hors-Ligne Actif :</b> Vos reçus, clients et paramètres sont sauvegardés automatiquement sur votre appareil.</div>
<button class="save danger" onclick="askReset()">${I('rst')} Réinitialiser l'application</button>`}
function pdfBytes(d){const p=S.profil,r=d.total-d.paye,W=420,H=595,TL={recu:'REÇU',devis:'DEVIS',liv:'BON DE LIVRAISON'}[d.type],[,st]=stat(d);let c='',y=H-60;const wm=p.wm||{mode:'none'},wmOn=wm.mode=='text'&&wm.text||wm.mode=='img'&&wm.img,wmI=wm.mode=='img'&&wm.img;
const esc=t=>String(t).replace(/[\\()]/g,'\\$&').replace(/[—–•]/g,'-').replace(/[^\x00-\xff]/g,'?');
const tw=(t,z,b)=>String(t).length*z*(b?.56:.5);
const txt=(t,z,b,al)=>{const x=al=='c'?(W-tw(t,z,b))/2:al=='r'?W-40-tw(t,z,b):40;c+=`BT /F${b?2:1} ${z} Tf ${x.toFixed(1)} ${y} Td (${esc(t)}) Tj ET\n`};
const row=(a,v,b)=>{txt(a,11);txt(v,11,b,'r');y-=20};
const ln=()=>{c+=`[3 3] 0 d 40 ${y} m ${W-40} ${y} l S\n`;y-=22};
if(wm.mode=='text'&&wm.text){const t=wm.text.toUpperCase(),z=Math.min(56,330/(t.length*.56)),w=t.length*z*.56;c+=`q /GS1 gs 0.4 0.4 0.4 rg 0.707 0.707 -0.707 0.707 ${(W/2-w*.3535).toFixed(1)} ${(H/2-w*.3535).toFixed(1)} cm BT /F2 ${z.toFixed(1)} Tf 0 0 Td (${esc(t)}) Tj ET Q\n`}
if(wmI){const k=Math.min(260/wm.w,260/wm.h),iw=wm.w*k,ih=wm.h*k;c+=`q /GS1 gs ${iw.toFixed(1)} 0 0 ${ih.toFixed(1)} ${((W-iw)/2).toFixed(1)} ${((H-ih)/2).toFixed(1)} cm /Im1 Do Q\n`}
txt(p.nom,20,1,'c');y-=22;txt(p.adr,11,0,'c');y-=16;txt(p.tel,11,0,'c');y-=16;txt(p.niu,11,0,'c');y-=24;ln();
txt(TL,16,1,'c');y-=24;row('N°',d.id,1);row('Date',d.d);row('Client',d.c);if(d.lib)row('Désignation',d.lib);y-=4;ln();
row('Total',f(d.total),1);if(d.type=='recu'){row('Versé',f(d.paye));row('Reste à payer',f(r),r>0)}row('Statut',st);y-=6;ln();txt(p.pied,11,0,'c');
let o='%PDF-1.4\n',off=[];const add=b=>{off.push(o.length);o+=`${off.length} 0 obj\n${b}\nendobj\n`};
add('<</Type/Catalog/Pages 2 0 R>>');add('<</Type/Pages/Kids[3 0 R]/Count 1>>');
add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</F1 5 0 R/F2 6 0 R>>${wmOn?'/ExtGState<</GS1 7 0 R>>':''}${wmI?'/XObject<</Im1 8 0 R>>':''}>>/Contents 4 0 R>>`);
add(`<</Length ${c.length}>>\nstream\n${c}endstream`);
add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');if(wmOn)add('<</Type/ExtGState/ca 0.13/CA 0.13>>');if(wmI){const bin=atob(wm.img.split(',')[1]);add(`<</Type/XObject/Subtype/Image/Width ${wm.w}/Height ${wm.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bin.length}>>\nstream\n${bin}\nendstream`)}
const x=o.length;o+=`xref\n0 ${off.length+1}\n0000000000 65535 f \n`+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${off.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
return Uint8Array.from(o,ch=>ch.charCodeAt(0)&255)}
async function dlPDF(id){const d=S.docs.find(x=>x.id==id),name=d.id+'.pdf',blob=new Blob([pdfBytes(d)],{type:'application/pdf'});
try{const file=new File([blob],name,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name=='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('PDF généré ✓')}
let sp='tout';
const pd=t=>{const[a,b,c]=t.split('/');return new Date(+c,+b-1,+a)};
function stats(){const lim=sp=='tout'?0:Date.now()-(+sp)*864e5,ds=S.docs.filter(d=>!lim||pd(d.d)>=lim),rc=ds.filter(d=>d.type=='recu'),
tot=rc.reduce((a,d)=>a+d.total,0),pay=rc.reduce((a,d)=>a+d.paye,0),pct=tot?Math.round(pay/tot*100):0,moy=rc.length?Math.round(tot/rc.length):0;
const byDay={};rc.forEach(d=>byDay[d.d]=(byDay[d.d]||0)+d.total);const days=Object.keys(byDay).sort((a,b)=>pd(a)-pd(b)).slice(-7),mx=Math.max(1,...days.map(k=>byDay[k]));
const byC={};rc.forEach(d=>byC[d.c]=(byC[d.c]||0)+d.total);const top=Object.entries(byC).sort((a,b)=>b[1]-a[1]).slice(0,5),mt=Math.max(1,...top.map(x=>x[1]));
const n=t=>ds.filter(d=>d.type==t).length,bar=(w,col)=>`<div style="background:#e8eef4;border-radius:8px;height:10px;margin-top:6px"><div style="width:${w}%;height:100%;border-radius:8px;background:${col}"></div></div>`;
return `<h3 class="pt">Statistiques</h3><p class="sub" style="margin-bottom:14px">Suivez l'activité de votre boutique.</p>
<div class="chips">${[['7','7 jours'],['30','30 jours'],['tout','Tout']].map(([k,t])=>`<button class="${sp==k?'on':''}" onclick="sp='${k}';go('stats')">${t}</button>`).join('')}</div>
<div class="hero"><div class="r"><span class="pillw">${I('rec')} VENTES (REÇUS)</span></div><h2>${n0(tot)} <small>FCFA</small></h2><div class="f"><span>${rc.length} reçu(s) • panier moyen ${f(moy)}</span></div></div>
<div class="two" style="margin-bottom:14px"><div class="card stat"><div class="t"><small>${I('chk')} Encaissé</small><u class="dot"></u></div><b>${f(pay)}</b></div><div class="card stat"><div class="t"><small style="color:var(--mu)">${I('clock')} Reste à encaisser</small><u class="dot y"></u></div><b>${f(tot-pay)}</b></div></div>
<div class="card" style="margin-bottom:18px"><div class="row" style="margin:0;color:var(--tx)"><b>Taux d'encaissement : ${pct}%</b><span class="chipp">${pct}%</span></div><div class="track"><i style="width:${pct}%"></i></div></div>
<div class="sec">${I('rec')} Ventes par jour</div><div class="card" style="margin-bottom:18px">${days.length?`<div class="chart">${days.map(k=>`<div class="bc"><span class="bv">${days.length>3?Math.round(byDay[k]/1000)+' k':f(byDay[k])}</span><div class="bb" style="height:${Math.max(10,byDay[k]/mx*110)}px"></div><small>${k.slice(0,5)}</small></div>`).join('')}</div>`:'<div class="empty">Aucune vente</div>'}</div>
<div class="sec">Meilleurs clients</div><div class="card" style="margin-bottom:14px">${top.map(([c,v])=>`<div style="margin-bottom:12px"><div class="row" style="margin:0;color:var(--tx)"><span>${c}</span><b>${f(v)}</b></div>${bar(v/mt*100,'#1fa3f2')}</div>`).join('')||'<div class="empty">Aucun client</div>'}</div>
<div class="sec">Documents émis</div><div class="flash"><div class="card stat" style="text-align:center"><b>${n('recu')}</b><small>Reçus</small></div><div class="card stat" style="text-align:center"><b>${n('devis')}</b><small>Devis</small></div><div class="card stat" style="text-align:center"><b>${n('liv')}</b><small>Livraisons</small></div></div>`}

const PK='flashrecu_pin';
const getPin=()=>{try{return localStorage.getItem(PK)}catch(e){return null}};
const setPinStore=v=>{try{v?localStorage.setItem(PK,v):localStorage.removeItem(PK)}catch(e){}};
async function hashPin(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fr:'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of 'fr:'+p)h=(h*31+c.charCodeAt(0))|0;return 'h'+h}}
let pb='',pcb,pti,pca;
function pinPad(title,cb,cancel,msg=''){pb='';pcb=cb;pti=title;pca=cancel;drawPad(msg);$('#lock').classList.remove('hidden')}
function drawPad(msg=''){$('#lock').innerHTML=`<div class="lk"><img class="logo" src="${$('.logo').src}" alt=""><h3>${pti}</h3><p class="lm">${msg}</p><div class="dots">${[0,1,2,3].map(i=>`<i class="${i<pb.length?'on':''}"></i>`).join('')}</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button onclick="pk('${k}')">${k}</button>`).join('')}</div>${pca?'<a class="cx" onclick="pinClose()">Annuler</a>':''}</div>`}
function pinClose(){$('#lock').classList.add('hidden');$('#lock').innerHTML=''}
async function pk(k){if(k=='⌫')pb=pb.slice(0,-1);else if(pb.length<4)pb+=k;drawPad();if(pb.length<4)return;const code=pb,r=await pcb(code);if(r==='keep')return;if(r===true){pinClose();return}pb='';drawPad(typeof r=='string'?r:'Code incorrect')}
function setPin(){let first;pinPad('Choisissez un code PIN',c=>{first=c;pinPad('Confirmez le code PIN',async c2=>{if(c2!==first)return 'Les codes ne correspondent pas';setPinStore(await hashPin(c2));go('profil');toast('Code PIN activé ✓');return true},true);return 'keep'},true,'4 chiffres')}
function removePin(){pinPad('Entrez votre code actuel',async c=>{if(await hashPin(c)!==getPin())return 'Code incorrect';setPinStore(null);go('profil');toast('Code PIN retiré ✓');return true},true)}
function askReset(){$('#modal').innerHTML=`<div><h3 class="pt">Réinitialiser l'application ?</h3><p class="sub">Cette action est définitive. Choisissez ce qu'il faut faire des données actuelles (reçus, devis, livraisons, clients). Le code PIN est conservé.</p>
<button class="save" style="margin-top:8px" onclick="tryReset('demo')">${I('rst')} Remettre les données de démonstration</button>
<button class="save danger" onclick="tryReset('vide')">Tout effacer (démarrer à vide)</button>
<button class="save" style="background:#e3e9f0;color:var(--tx);box-shadow:none;margin-top:10px" onclick="closeM()">Annuler</button></div>`;$('#modal').classList.remove('hidden')}
function tryReset(mode){closeM();const p=getPin();if(!p){doReset(mode);return}pinPad('Code PIN requis',async c=>{if(await hashPin(c)!==p)return 'Code incorrect';doReset(mode);return true},true)}
function doReset(mode){const x=JSON.parse(JSON.stringify(DEF));if(mode=='vide'){x.docs=[];x.clients=[{n:'Client Comptant',t:''}];x.profil=S.profil}S=x;save();tab='accueil';sub='docs';filt='tous';q='';sp='tout';go('accueil');toast('Application réinitialisée ✓')}

const hh=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function wmHTML(p){const w=p.wm||{};return w.mode=='text'&&w.text?`<div class="wm"><span>${hh(w.text.toUpperCase())}</span></div>`:w.mode=='img'&&w.img?`<div class="wm"><img src="${w.img}" alt=""></div>`:''}
function setWmText(){const t=$('#wmt').value.trim();if(!t){toast('Saisissez un texte');return}S.profil.wm={mode:'text',text:t.slice(0,30)};save();go('profil');toast('Filigrane texte appliqué ✓')}
function removeWm(){S.profil.wm={mode:'none'};save();go('profil');toast('Filigrane retiré ✓')}
function wmFile(inp){const fl=inp.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,500/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);S.profil.wm={mode:'img',img:cv.toDataURL('image/jpeg',.8),w,h};save();go('profil');toast('Filigrane photo appliqué ✓')};im.onerror=()=>toast('Image illisible');im.src=r.result};r.readAsDataURL(fl)}
function go(t,keep){tab=t;if(t!='historique'&&!keep)sub='docs';$('#main').innerHTML={accueil,historique,stats,profil}[t]();$('#hShop').textContent=S.profil.nom;
document.querySelectorAll('nav [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==t));
if(keep){const i=$('#q');if(i){i.focus();i.setSelectionRange(99,99)}}else $('#main').scrollTop=0}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}
function saveProfil(){S.profil={...S.profil,nom:$('#p1').value,tel:$('#p2').value,adr:$('#p3').value,devise:$('#p4').value,niu:$('#p5').value,pied:$('#p6').value};save();go('profil');toast('Modifications enregistrées ✓')}
function addClient(){$('#modal').innerHTML=`<div><h3 class="pt">Nouveau client</h3><label>Nom</label><input id="cn"><label>Téléphone (facultatif)</label><input id="ct" inputmode="tel" placeholder="+237 ..."><button class="save" onclick="saveClient()">Enregistrer</button><button class="save" style="background:#e3e9f0;color:var(--tx);box-shadow:none;margin-top:10px" onclick="closeM()">Annuler</button></div>`;$('#modal').classList.remove('hidden')}
function saveClient(){const n=$('#cn').value.trim();if(!n){toast('Saisissez un nom');return}S.clients.push({n,t:$('#ct').value});save();closeM();go('historique',0)}
function openForm(type){const T={recu:'Nouveau reçu',devis:'Nouveau devis',liv:'Nouveau bon de livraison'}[type];
$('#modal').innerHTML=`<div><h3 class="pt">⚡ ${T}</h3><label>Client</label><select id="fc">${S.clients.map(c=>`<option>${c.n}</option>`).join('')}</select>
<label>Désignation</label><input id="fl" placeholder="Ex : 10 sacs de ciment"><label>Montant total (FCFA)</label><input id="ft" type="number" inputmode="numeric" placeholder="0">
${type=='recu'?'<label>Montant versé (FCFA)</label><input id="fp" type="number" inputmode="numeric" placeholder="Laisser vide = payé en totalité">':''}
<button class="save" onclick="createDoc('${type}')">Créer</button><button class="save" style="background:#e3e9f0;color:var(--tx);box-shadow:none;margin-top:10px" onclick="closeM()">Annuler</button></div>`;$('#modal').classList.remove('hidden')}
function closeM(){$('#modal').classList.add('hidden')}
function createDoc(type){const total=+$('#ft').value;if(!total){toast('Saisissez un montant');return}
const pre={recu:'REC',devis:'DEV',liv:'BL'}[type],n=S.docs.filter(d=>d.type==type).length;
const num=Math.max(0,...S.docs.filter(d=>d.type==type).map(d=>+d.id.split('-')[2]))+1;
const fp=type=='recu'?$('#fp').value:'';const dt=new Date().toLocaleDateString('fr-FR');
S.docs.unshift({id:`${pre}-2026-${String(num+(type=='recu'?0:0)).padStart(3,'0')}`,type,c:$('#fc').value,d:dt,total,paye:type=='recu'?(fp===''?total:Math.min(+fp,total)):0,lib:$('#fl').value});
save();closeM();go(tab);toast('Document créé ✓')}
function detail(id){const d=S.docs.find(x=>x.id==id),p=S.profil,[,l]=stat(d),r=d.total-d.paye,hr='<hr style="margin:12px 0;border:0;border-top:1px dashed #aab">';
$('#modal').innerHTML=`<div><div class="card" id="ticket" style="font-family:ui-monospace,Menlo,monospace;font-size:15px;position:relative;overflow:hidden">${wmHTML(p)}<div style="text-align:center"><b style="font-size:18px">${p.nom}</b><br>${p.adr}<br>${p.tel}<br>${p.niu}</div>${hr}<b>${d.id}</b> — ${d.d}<br>Client : ${d.c}<br>${d.lib?d.lib+'<br>':''}${hr}Total : <b>${f(d.total)}</b><br>${d.type=='recu'?`Versé : ${f(d.paye)}<br>Reste : ${f(r)}<br>`:''}Statut : ${l}${hr}<div style="text-align:center">${p.pied}</div></div>
${d.type=='recu'&&r>0?`<label>Encaisser un versement (FCFA)</label><div class="g2" style="grid-template-columns:1fr auto"><input id="vv" type="number" inputmode="numeric" placeholder="Max ${r}"><button class="addbtn" onclick="addPay('${d.id}')">Encaisser</button></div>`:''}
<div class="g2" style="margin-top:16px"><button class="save" style="margin:0;background:#25d366;box-shadow:none" onclick="shareWA('${d.id}')">WhatsApp</button><button class="save" style="margin:0" onclick="dlPDF('${d.id}')">Télécharger PDF</button></div>
<button class="save" style="background:#e3e9f0;color:var(--tx);box-shadow:none;margin-top:10px" onclick="closeM()">Fermer</button><button class="save" style="background:#ffe9ee;color:var(--ko);box-shadow:none;margin-top:10px" onclick="delDoc('${d.id}')">Supprimer</button></div>`;$('#modal').classList.remove('hidden')}
function addPay(id){const d=S.docs.find(x=>x.id==id),v=+$('#vv').value;if(!v||v<=0){toast('Saisissez un montant');return}d.paye=Math.min(d.total,d.paye+v);save();go(tab,0);detail(id);toast('Versement enregistré ✓')}
function shareWA(id){const d=S.docs.find(x=>x.id==id),p=S.profil,c=S.clients.find(x=>x.n==d.c),tel=((c&&c.t)||'').replace(/\D/g,'');
let m=`*${p.nom}*\n${p.adr} • ${p.tel}\n\n*${d.id}* du ${d.d}\nClient : ${d.c}\n${d.lib?d.lib+'\n':''}Total : ${f(d.total)}\n`;
if(d.type=='recu')m+=`Versé : ${f(d.paye)}\nReste : ${f(d.total-d.paye)}\n`;m+=`\n${p.pied}`;
const a=document.createElement('a');a.href=`https://wa.me/${tel}?text=${encodeURIComponent(m)}`;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
function delDoc(id){S.docs=S.docs.filter(d=>d.id!=id);save();closeM();go(tab)}
go('accueil');
if(getPin())pinPad('Entrez votre code PIN',async c=>(await hashPin(c))===getPin()||'Code incorrect',false);
try{if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js')}catch(e){}
