(function(){
var done=false;
window.cqInit=function(){
if(done||!window.CQ||!document.getElementById('cq'))return;
done=true;
var root=document.getElementById('cq');
var st=document.createElement('style');st.textContent="\n.f{font-size:13px;color:var(--text-primary)}\n.f h3{font-size:15px;margin:0 0 4px}\n.f .sec{border:1px solid var(--border-subtle,rgba(0,0,0,.12));border-radius:12px;padding:12px 14px;margin:10px 0}\n.f .lbl{font-weight:500;margin:0 0 6px}\n.f .req{color:var(--text-danger)}\n.f .note{font-size:12px;color:var(--text-secondary);margin:6px 0 0;line-height:1.5}\n.f input[type=text],.f textarea{width:100%;box-sizing:border-box;padding:7px 9px;border:1px solid var(--border-subtle,rgba(0,0,0,.18));border-radius:8px;font:inherit;background:transparent;color:inherit}\n.f .num{width:80px!important;text-align:right}\n.f .row{display:grid;grid-template-columns:120px 90px 90px 1fr;gap:6px 10px;align-items:center}\n.f .h{font-size:11px;color:var(--text-muted)}\n.f .pills{display:flex;gap:6px;flex-wrap:wrap}\n.f .pill{padding:7px 12px;border-radius:999px;border:1px solid var(--border-subtle,rgba(0,0,0,.18));background:transparent;color:inherit;cursor:pointer;font:inherit}\n.f .pill.on,.f .pill.on:hover{background:#1F2A5C!important;color:#fff!important;border-color:#1F2A5C!important;box-shadow:0 2px 6px rgba(31,42,92,.35)}\n.f .pill.on::before{content:\"✓ \";color:#F28C28;font-weight:700}\n.f .tg{display:flex;align-items:center;gap:8px;min-width:140px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--border-subtle,rgba(0,0,0,.2));background:transparent;color:var(--text-secondary);cursor:pointer;font:inherit}\n.f .tg .ic{width:20px;height:20px;border-radius:6px;border:1.5px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:13px}\n.f .tg.on{background:#1F2A5C;border-color:#1F2A5C;color:#fff;box-shadow:0 2px 6px rgba(31,42,92,.35)}\n.f .tg.on .ic{background:#F28C28;border-color:#F28C28;color:#fff}\n.f .tg.on .ic::after{content:\"✓\"}\n.f .card{border:1px solid var(--border-subtle,rgba(0,0,0,.12));border-radius:10px;padding:9px 11px;margin-top:6px;cursor:pointer}\n.f .card:hover{border-color:#1F2A5C}\n.f .card.on{border:2px solid #1F2A5C;background:rgba(31,42,92,.05)}\n.f .card .t{display:flex;justify-content:space-between;gap:8px}\n.f .card .m{display:block;font-size:12px;color:var(--text-secondary);margin-top:2px;line-height:1.45}\n.f .tag{font-size:11px;font-weight:500;padding:2px 8px;border-radius:6px;background:#1F2A5C;color:#fff;white-space:nowrap;flex:none}\n.f .qline{display:flex;align-items:center;gap:8px;padding:7px 10px;white-space:nowrap}\n.f .qline .tx{overflow:hidden;text-overflow:ellipsis;font-size:12px;color:var(--text-secondary)}\n.f .qline .tx b{font-size:13px;color:var(--text-primary);font-weight:500}\n.f .banner{background:rgba(31,42,92,.07);color:#1F2A5C;border-radius:8px;padding:6px 10px;font-size:12px;margin-top:8px;display:none}\n.f .err{color:var(--text-danger);font-size:12px;margin-top:6px;min-height:16px}\n.f .foot{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}\n.f .go{background:#1F2A5C;color:#fff;border:none;border-radius:8px;padding:9px 18px;font:inherit;cursor:pointer}\n.f .hide{display:none!important}\n.f label.ck{display:flex;gap:6px;align-items:center;margin-top:8px;cursor:pointer}\n.f .drop{display:flex;align-items:center;gap:10px;border:1.5px dashed var(--border-subtle,rgba(0,0,0,.25));border-radius:10px;padding:12px;cursor:pointer;margin-top:10px}\n.f .drop:hover,.f .drop.over{border-color:#1F2A5C;background:rgba(31,42,92,.04)}\n.f .drop i{font-size:22px;color:#1F2A5C}\n.f .bizg{display:grid;grid-template-columns:110px 1fr;gap:6px 10px;align-items:center;margin-top:10px}\n.f .ok{color:#1F7A3D}\n.f .ex{font-size:12px;color:var(--text-secondary);margin:2px 0 0;line-height:1.5}\n.f .ex b{color:var(--text-primary);font-weight:500}\n";document.head.appendChild(st);
root.innerHTML="<div class=\"f\">\n<h3>견적 정보 입력</h3>\n<div class=\"note\" style=\"margin:0\"><span class=\"req\">붉은 글씨는 필수</span> · 금액은 만원, VAT 별도 · 제출하면 견적 대장이 최신 정보로 갱신됩니다</div>\n\n<div class=\"sec\">\n  <div class=\"lbl req\">1. 업체 구분 ＊</div>\n  <div class=\"pills\" id=\"kind\">\n    <button class=\"pill\" data-v=\"신규\">신규 업체</button>\n    <button class=\"pill\" data-v=\"기존\">기존 업체 (지난 견적 불러오기)</button>\n  </div>\n  <div id=\"oldBox\" class=\"hide\" style=\"margin-top:10px\">\n    <div class=\"lbl req\">업체명 또는 사업자번호 — 일부만 적어도 됩니다 ＊</div>\n    <input type=\"text\" id=\"coSearch\" placeholder=\"예: 한빛 / 123-45  (주식회사·㈜ 빼도 됨)\">\n    <div id=\"coList\"></div>\n    <div id=\"hist\"></div>\n  </div>\n  <div id=\"bizBox\" class=\"hide\">\n    <label class=\"drop\" id=\"drop\">\n      <i class=\"ti ti-file-upload\" aria-hidden=\"true\"></i>\n      <span><span id=\"dropT\" style=\"font-weight:500\">사업자등록증 업로드 (있으면)</span><br><span class=\"h\" id=\"dropS\">PDF를 올리면 아래 칸이 자동으로 채워집니다 · 끌어다 놓아도 됩니다</span></span>\n      <input type=\"file\" id=\"file\" accept=\".pdf,image/*\" style=\"display:none\">\n    </label>\n    <div class=\"bizg\">\n      <span class=\"req\">업체명 ＊</span><input type=\"text\" id=\"bName\" placeholder=\"상호 / 법인명\">\n      <span>사업자번호</span><input type=\"text\" id=\"bNo\" placeholder=\"000-00-00000\">\n      <span>대표자</span><input type=\"text\" id=\"bCeo\">\n      <span>주소</span><input type=\"text\" id=\"bAddr\">\n      <span>업태·종목</span><input type=\"text\" id=\"bType\">\n    </div>\n  </div>\n  <div class=\"banner\" id=\"banner\"></div>\n</div>\n\n<div class=\"sec\">\n  <div class=\"lbl req\">2. 담당자 성함과 직함 ＊</div>\n  <input type=\"text\" id=\"contact\" placeholder=\"예: 홍길동 과장\">\n  <div class=\"lbl\" style=\"margin-top:10px\">담당자 연락처 <span class=\"h\">(선택 · 비우면 \"-\")</span></div>\n  <div style=\"display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px\">\n    <input type=\"text\" id=\"phone\" placeholder=\"전화\"><input type=\"text\" id=\"fax\" placeholder=\"FAX\"><input type=\"text\" id=\"email\" placeholder=\"이메일 (메일 받는 사람)\">\n  </div>\n</div>\n\n<div class=\"sec\">\n  <div class=\"lbl req\">3. 품목 — 한 줄에 하나씩 ＊</div>\n  <textarea id=\"items\" rows=\"3\" placeholder=\"품목 A&#10;품목 B&#10;품목 C\"></textarea>\n  <div class=\"lbl req\" style=\"margin-top:12px\">4. 용역 종류 — 해당하는 것을 모두 고르세요 ＊</div>\n  <div class=\"pills\">\n    <button class=\"tg on\" id=\"tFood\"><span class=\"ic\"></span>식품검역</button>\n    <button class=\"tg\" id=\"tPlant\"><span class=\"ic\"></span>식물검역</button>\n    <button class=\"tg\" id=\"tEtc\"><span class=\"ic\"></span>그밖의 업무</button>\n  </div>\n  <div class=\"note\">식품+식물이면 둘 다 누르세요. 다시 누르면 해제됩니다.</div>\n</div>\n\n<div class=\"sec\">\n  <div class=\"lbl\">용역 비용 내역 <span class=\"h\">(숫자만 · 품목당 만원)</span></div>\n  <div class=\"row\">\n    <span></span><span class=\"h\">1회차</span><span class=\"h\">2회차부터</span><span></span>\n    <span class=\"rf\">식품검역</span><input class=\"num rf\" id=\"food1\"><input class=\"num rf\" id=\"food2\"><span class=\"rf\"></span>\n    <span class=\"rp hide\">식물검역</span><input class=\"num rp hide\" id=\"plant1\"><input class=\"num rp hide\" id=\"plant2\"><span class=\"rp hide\"></span>\n    <span>컨설팅</span><input class=\"num\" id=\"cons\"><span class=\"h\">최초 1회</span><span></span>\n  </div>\n  <label class=\"ck\"><input type=\"checkbox\" id=\"half\"> 동일 제조사 유사물품 50% (2번째 품목부터)</label>\n  <label class=\"ck\"><input type=\"checkbox\" id=\"etcCk\"> 기타 다른 컨설팅 금액 기준 적용</label>\n  <input type=\"text\" id=\"etc\" class=\"hide\" placeholder=\"예: 품목 C는 컨설팅 제외\" style=\"margin-top:6px\">\n\n  <div id=\"etcBox\" class=\"hide\" style=\"margin-top:12px\">\n    <div class=\"row\" style=\"grid-template-columns:1fr 90px 90px\">\n      <span class=\"h\">그밖의 업무 내용</span><span class=\"h\">1회차</span><span class=\"h\">2회차부터</span>\n      <input type=\"text\" id=\"eName\" placeholder=\"예: 수입식품 영업등록 대행\"><input class=\"num\" id=\"e1\"><input class=\"num\" id=\"e2\">\n    </div>\n    <input type=\"text\" id=\"eNote\" placeholder=\"비고 (선택 · 예: 품목 무관 건당)\" style=\"margin-top:6px\">\n  </div>\n\n  <div class=\"row\" style=\"margin-top:12px\">\n    <span></span><span class=\"h\">기본 (만원)</span><span class=\"h\">요율 (%)</span><span></span>\n    <span>통관</span><input class=\"num\" id=\"cfee\"><input class=\"num\" id=\"crate\"><span></span>\n  </div>\n  <div class=\"note\" id=\"cnote\"></div>\n\n  <div style=\"margin-top:14px\">\n    <div class=\"row\" style=\"grid-template-columns:120px 1fr\">\n      <span>시험분석비</span><input type=\"text\" id=\"test\" placeholder=\"품목당 비용 범위, 숫자만 (예: 45-50)\">\n    </div>\n    <div class=\"ex\" style=\"margin-left:130px\">입력 예: <b>45-50</b> → \"품목당 45-50 만원 예상\"<br>공란 → \"실비용 · 검사 항목 확정 후 안내\"</div>\n  </div>\n\n  <div style=\"margin-top:12px\">\n    <div class=\"row\" style=\"grid-template-columns:120px 1fr 1fr\">\n      <span>관세율 (%)</span><span class=\"h\">FTA 원산지증명서(CO) 발급 시</span><span class=\"h\">CO 없을 시</span>\n      <span></span><input type=\"text\" id=\"dutyFta\" placeholder=\"숫자만 (예: 0)\"><input type=\"text\" id=\"duty\" placeholder=\"숫자만 (예: 8)\">\n    </div>\n    <div class=\"ex\" style=\"margin-left:130px\">입력 예: <b>0 / 8</b> → \"관세율 0% (단, FTA CO 없을 시 8%)\"<br>하나라도 공란 → \"HS CODE 확정 후 관세율 안내드립니다.\"</div>\n  </div>\n  <div class=\"note\">창고료·운송료는 항상 \"실비용\"으로 나갑니다.</div>\n</div>\n\n<div class=\"sec\">\n  <div class=\"lbl\">발생 시 추가비용 <span class=\"h\">(고정 금액 · 바뀔 때만 수정 · 비우면 제외)</span></div>\n  <div class=\"row\">\n    <span></span><span class=\"h\">1회차</span><span class=\"h\">2회차부터</span><span></span>\n    <span>관세청 최초 등록</span><input class=\"num\" id=\"x1\"><span class=\"h\">최초 1회</span><span></span>\n    <span>해외제조업소 등록</span><input class=\"num\" id=\"x2\"><span class=\"h\">필요 시</span><span></span>\n    <span>세관 현품검사</span><input class=\"num\" id=\"x3\"><input class=\"num\" id=\"x4\"><span></span>\n    <span>라벨 제작</span><span>별도 견적</span><span></span><span></span>\n  </div>\n</div>\n\n<div class=\"sec\">\n  <div class=\"lbl req\">5. 착수금 ＊</div>\n  <div class=\"pills\" id=\"dep\">\n    <button class=\"pill on\" data-v=\"auto\">컨설팅 비용 합계 (자동)</button>\n    <button class=\"pill\" data-v=\"manual\">직접 입력</button>\n  </div>\n  <input type=\"text\" id=\"depAmt\" class=\"hide num\" placeholder=\"만원\" style=\"margin-top:6px\">\n  <div class=\"note\" id=\"depNote\"></div>\n  <div class=\"lbl\" style=\"margin-top:10px\">고객과 특별히 협의한 내용 <span class=\"h\">(선택)</span></div>\n  <textarea id=\"memo\" rows=\"2\" placeholder=\"예: 고객이 직접 라벨부착 작업하기로 함\"></textarea>\n</div>\n\n<div class=\"err\" id=\"err\"></div>\n<div class=\"foot\"><button class=\"go\" id=\"go\">견적 만들기</button></div>\n</div>";
var pj=document.createElement('script');pj.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';document.head.appendChild(pj);
const DB=window.CQ.DB;
const DEF=window.CQ.DEF;
const $=id=>document.getElementById(id);
const NUMS=['food1','food2','plant1','plant2','cons','cfee','crate','x1','x2','x3','x4'];
NUMS.forEach(k=>{if(DEF[k]!==undefined&&DEF[k]!==null)$(k).value=DEF[k]});
let kind="",dep="auto",picked=null,src=null,upFile="",upImage=false;
const svc={food:true,plant:false,etc:false};
const svcName=s=>[s.food&&'식품검역',s.plant&&'식물검역',s.etc&&'그밖의 업무'].filter(Boolean).join('+')||'-';
function pills(id,cb){$(id).querySelectorAll('.pill').forEach(b=>b.onclick=e=>{e.preventDefault();$(id).querySelectorAll('.pill').forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b.dataset.v)})}
function setPill(id,v){$(id).querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x.dataset.v===v))}
pills('kind',v=>{kind=v;$('oldBox').classList.toggle('hide',v!=='기존');$('bizBox').classList.toggle('hide',v!=='신규');$('banner').style.display='none';src=null;picked=null;if(v==='신규')['bName','bNo','bCeo','bAddr','bType'].forEach(k=>$(k).value='')});
pills('dep',v=>{dep=v;$('depAmt').classList.toggle('hide',v!=='manual');calc()});
function drawSvc(){$('tFood').classList.toggle('on',svc.food);$('tPlant').classList.toggle('on',svc.plant);$('tEtc').classList.toggle('on',svc.etc);
 document.querySelectorAll('.rf').forEach(x=>x.classList.toggle('hide',!svc.food));document.querySelectorAll('.rp').forEach(x=>x.classList.toggle('hide',!svc.plant));$('etcBox').classList.toggle('hide',!svc.etc)}
[['tFood','food'],['tPlant','plant'],['tEtc','etc']].forEach(([id,k])=>$(id).onclick=e=>{e.preventDefault();svc[k]=!svc[k];drawSvc()});
const norm=s=>(s||'').replace(/주식회사|유한회사|\(주\)|㈜|\(유\)|\s/g,'').toLowerCase();
const tel=i=>[i.phone,i.email].filter(Boolean).join(' · ')||'연락처 없음';
const short=a=>(a||'').length>28?a.slice(0,28)+'…':(a||'-');
$('coSearch').oninput=()=>{const q=norm($('coSearch').value);$('hist').innerHTML='';picked=null;$('bizBox').classList.add('hide');
 if(!q){$('coList').innerHTML='';return}
 const qd=q.replace(/-/g,'');
 const m=DB.companies.filter(c=>norm(c.name).includes(q)||(qd.length>=3&&(c.biz||'').replace(/-/g,'').includes(qd)));
 $('coList').innerHTML=m.length?'<div class="note">이 업체가 맞습니까?</div>'+m.map(c=>{const last=c.quotes[0];return `<div class="card co" data-i="${DB.companies.indexOf(c)}"><div class="t"><b>${c.name} <span class="h">${c.biz||''}</span></b>${last&&last.d?`<span class="tag">${svcName(last.d.svc)}</span>`:''}</div><span class="m">최근 견적 ${last?last.at:'없음'} · 견적 ${c.quotes.length}건<br>담당 ${c.info.contact||'-'} · ${tel(c.info)}<br>${short(c.addr)}</span></div>`}).join(''):'<div class="note">견적 대장에 없는 업체입니다. 신규 업체로 진행해 주세요.</div>';
 $('coList').querySelectorAll('.co').forEach(el=>el.onclick=()=>pickCo(+el.dataset.i))};
function pickCo(i){picked=DB.companies[i];$('coSearch').value=picked.name;$('coList').innerHTML='';
 $('bName').value=picked.name;$('bNo').value=picked.biz||'';$('bCeo').value=picked.ceo||'';$('bAddr').value=picked.addr||'';$('bType').value=picked.type||'';
 $('bizBox').classList.remove('hide');
 ['contact','phone','fax','email'].forEach(k=>$(k).value=picked.info[k]||'');
 const qs=picked.quotes.filter(q=>q.d);
 $('hist').innerHTML=qs.length?'<div class="note">지난 견적 — 누르면 아래 칸에 자동으로 채워집니다</div>'+qs.map((q,j)=>{const n=(q.d.items||'').split('\n').filter(Boolean);
   const txt=`<b>${q.no}</b> · ${q.at} · ${n.join(', ')} (${n.length}품목) · 착수금 ${q.dep} · ${q.d.contact||'-'} ${tel(q.d)}${q.d.memo?' · '+q.d.memo:''}`;
   return `<div class="card qline qc" data-j="${j}" title="${txt.replace(/<[^>]+>/g,'').replace(/"/g,'')}"><span class="tag">${svcName(q.d.svc)}</span><span class="tx">${txt}</span></div>`}).join(''):'<div class="note">불러올 수 있는 지난 견적이 없습니다. 아래 칸을 새로 채워 주세요.</div>';
 $('hist').querySelectorAll('.qc').forEach(el=>el.onclick=()=>{$('hist').querySelectorAll('.qc').forEach(x=>x.classList.remove('on'));el.classList.add('on');fill(qs[+el.dataset.j])})}
function fill(q){const d=q.d;src=q.no;
 ['contact','phone','fax','email','items','food1','food2','plant1','plant2','cons','etc','cfee','crate','test','dutyFta','duty','x1','x2','x3','x4','depAmt','memo','eName','e1','e2','eNote'].forEach(k=>{$(k).value=d[k]??DEF[k]??''});
 $('half').checked=!!d.half;$('etcCk').checked=!!d.etc;$('etc').classList.toggle('hide',!d.etc);
 Object.assign(svc,d.svc||{});drawSvc();dep=d.dep||'auto';setPill('dep',dep);$('depAmt').classList.toggle('hide',dep!=='manual');
 $('banner').style.display='block';$('banner').textContent=`${q.no} 내용을 불러왔습니다. 고칠 부분만 바꾸고 "견적 만들기"를 누르면 새 견적번호로 발급되고, 바뀐 정보는 견적 대장에 반영됩니다.`;calc()}

const L=w=>w.split('').join('\\s*');
function grab(t,re){const m=t.match(re);return m?m[1].trim().replace(/\s+/g,' '):''}
function parseBiz(t){
 const no=grab(t,new RegExp(L('등록번호')+'\\s*:?\\s*(\\d{3}\\s*-\\s*\\d{2}\\s*-\\s*\\d{5})'));
 let name=grab(t,new RegExp(L('법인명')+'\\s*\\(?\\s*'+L('단체명')+'\\s*\\)?\\s*:?\\s*(.+?)\\s+'+L('대표자')));
 if(!name)name=grab(t,new RegExp(L('상호')+'\\s*:?\\s*(.+?)\\s+(?:'+L('성명')+'|'+L('대표자')+')'));
 const cm=t.match(new RegExp('(?:'+L('대표자')+'|'+L('성명')+')\\s*:?\\s*([가-힣A-Za-z]{2,10})'));
 const addr=grab(t,new RegExp(L('사업장소재지')+'\\s*:?\\s*(.+?)\\s+(?:'+L('본점소재지')+'|'+L('사업의종류')+')'));
 const ty=t.match(new RegExp(L('업태')+'\\s*(.+?)\\s*'+L('종목')+'\\s*(.+?)\\s+(?:'+L('발급')+'|'+L('공동')+'|'+L('사업자단위')+'|$)'));
 return{no:no.replace(/\s/g,''),name,ceo:cm?cm[1]:'',addr,type:ty?ty[1].trim()+' / '+ty[2].trim():''}}
async function readFile(f){upFile=f.name;upImage=!/pdf$/i.test(f.name);$('dropT').textContent='올린 파일: '+f.name;
 if(upImage){$('dropS').textContent='이미지는 여기서 읽을 수 없습니다. "견적 만들기" 후 채팅창에 같은 파일을 첨부해 주세요.';return}
 $('dropS').textContent='읽는 중…';
 try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let t='';
  for(let p=1;p<=Math.min(pdf.numPages,2);p++){const c=await(await pdf.getPage(p)).getTextContent();t+=c.items.map(i=>i.str).join(' ')+' '}
  const b=parseBiz(t.replace(/\s+/g,' '));
  if(!b.no&&!b.name){upImage=true;$('dropS').textContent='글자를 읽지 못했습니다 (스캔 PDF). "견적 만들기" 후 채팅창에 첨부해 주세요.';return}
  if(b.name)$('bName').value=b.name;if(b.no)$('bNo').value=b.no;if(b.ceo)$('bCeo').value=b.ceo;if(b.addr)$('bAddr').value=b.addr;if(b.type)$('bType').value=b.type;
  $('dropS').innerHTML='<span class="ok">✓ 자동 입력했습니다. 틀린 곳이 있으면 고쳐 주세요.</span>';
  const dup=DB.companies.find(c=>c.biz===b.no);
  if(dup&&kind==='신규'){$('banner').style.display='block';$('banner').textContent=`${dup.name}은(는) 이미 견적 대장에 있는 업체입니다. "기존 업체"로 진행하면 지난 견적을 불러올 수 있습니다.`}
 }catch(e){upImage=true;$('dropS').textContent='파일을 읽지 못했습니다. "견적 만들기" 후 채팅창에 첨부해 주세요.'}}
$('file').onchange=e=>{if(e.target.files[0])readFile(e.target.files[0])};
const dz=$('drop');['dragover','dragenter'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over')}));
['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over')}));
dz.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)readFile(f)});

$('etcCk').onchange=()=>$('etc').classList.toggle('hide',!$('etcCk').checked);
const n=v=>parseFloat(v)||0;
function calc(){const fee=n($('cfee').value),r=n($('crate').value);
 if(fee&&r){const base=Math.round(fee/(r/100));$('cnote').textContent=`→ "수입금액 ${base.toLocaleString()}만원 이상 ${r}%" (예: ${base.toLocaleString()}만원 ${fee}만원, ${(base*2).toLocaleString()}만원 ${+(fee*2).toFixed(2)}만원)`}else $('cnote').textContent='';
 const k=$('items').value.split('\n').filter(s=>s.trim()).length,c=n($('cons').value);
 const tot=k?c+(k-1)*c*($('half').checked?0.5:1):0;
 $('depNote').textContent=dep==='auto'?(k?`자동 계산: 컨설팅 ${k}품목 = ${tot}만원 (VAT 별도)`:'품목을 적으면 자동 계산됩니다'):''}
['cfee','crate','items','cons'].forEach(i=>$(i).addEventListener('input',calc));$('half').onchange=calc;calc();drawSvc();
$('go').onclick=e=>{e.preventDefault();
 const co=$('bName').value.trim();
 const miss=[];if(!kind)miss.push('업체 구분');if(!co)miss.push(kind==='기존'?'업체 선택':'업체명');if(!$('contact').value.trim())miss.push('담당자');if(!$('items').value.trim())miss.push('품목');
 if(!svc.food&&!svc.plant&&!svc.etc)miss.push('용역 종류');if(svc.etc&&!$('eName').value.trim())miss.push('그밖의 업무 내용');if(dep==='manual'&&!$('depAmt').value.trim())miss.push('착수금');
 if(miss.length){$('err').textContent='필수 항목을 채워 주세요: '+miss.join(', ');return}$('err').textContent='';
 const it=$('items').value.split('\n').map(s=>s.trim()).filter(Boolean);
 const ch=[];if(picked){
  [['업체명',co,picked.name],['사업자번호',$('bNo').value,picked.biz],['대표자',$('bCeo').value,picked.ceo],['주소',$('bAddr').value,picked.addr],['업태·종목',$('bType').value,picked.type],['담당자',$('contact').value,picked.info.contact],['전화',$('phone').value,picked.info.phone],['FAX',$('fax').value,picked.info.fax],['이메일',$('email').value,picked.info.email]].forEach(([k,a,b])=>{if((a||'')!==(b||''))ch.push(`${k} ${b||'-'}→${a||'-'}`)})}
 const v=k=>$(k).value.trim();
 const J={kind,src,company:{name:co,biz:v('bNo'),ceo:v('bCeo'),addr:v('bAddr'),type:v('bType')},bizFile:upFile?{name:upFile,needsChat:upImage}:null,changed:ch,
  d:{contact:v('contact'),phone:v('phone'),fax:v('fax'),email:v('email'),items:it.join('\n'),svc:{...svc},eName:v('eName'),e1:v('e1'),e2:v('e2'),eNote:v('eNote'),
  food1:v('food1'),food2:v('food2'),plant1:v('plant1'),plant2:v('plant2'),cons:v('cons'),half:$('half').checked,etc:$('etcCk').checked?v('etc'):'',
  cfee:v('cfee'),crate:v('crate'),test:v('test'),dutyFta:v('dutyFta'),duty:v('duty'),x1:v('x1'),x2:v('x2'),x3:v('x3'),x4:v('x4'),dep,depAmt:v('depAmt'),memo:v('memo')}};
 const Ls=[`견적 정보 입력 — 업체 구분: ${kind} · 업체명: ${co}`+(src?` · 불러온 견적: ${src}`:''),
 `담당자: ${v('contact')} · 품목(${it.length}): ${it.join(', ')} · 용역 종류: ${svcName(svc)}`,
 `착수금: ${dep==='auto'?'컨설팅 비용 합계(자동)':v('depAmt')+'만원'}`+(v('memo')?` · 협의 내용: ${v('memo')}`:''),
 (upFile&&upImage?`사업자등록증 ${upFile}은 이미지/스캔이라 채팅창에 첨부하겠습니다.`:''),
 `견적 대장 반영: ${kind==='신규'?'업체 정보 새로 추가':(ch.length?'업체 정보 변경 — '+ch.join(', '):'업체 정보 변경 없음 (최종 확인일만 갱신)')} · 견적 이력 추가`,
 'FORM_JSON '+JSON.stringify(J)].filter(Boolean);
 sendPrompt(Ls.join('\n'))};

};
window.cqInit();
if(!done){var n=0,t=setInterval(function(){n++;window.cqInit();if(done||n>100)clearInterval(t)},50);}
})();
