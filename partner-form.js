// 업체 추가 입력창. 데이터는 window.CP로 받고, 결과는 sendPrompt로 보낸다. 업체 정보는 넣지 않는다.
(()=>{
window.cpInit=function(){
const root=document.getElementById('cp');
if(!root||!window.CP||root.dataset.ready)return;
root.dataset.ready='1';
root.innerHTML="<style>.c{background:var(--surface-2);border:.5px solid var(--border);border-radius:12px;padding:1rem}.q{font-size:14px;font-weight:500;margin:14px 0 6px;display:block}.r{color:var(--text-danger);font-size:12px;font-weight:400}.o{color:var(--text-secondary);font-size:12px;font-weight:400}.ps{display:flex;flex-wrap:wrap;gap:8px}.p{font-size:13px;min-height:40px;padding:0 12px;border-radius:var(--radius)}.p{background:0 0;color:inherit;border:1px solid var(--border-strong);cursor:pointer;touch-action:manipulation}.p.on,.p.on:hover,.p.on:focus,.p.on:active{background:#1f2a5c!important;color:#fff!important;border-color:#1f2a5c!important}.p.on::before{content:'✓ ';color:#f28c28;font-weight:500}.go,.go:hover,.go:focus{background:#1f2a5c!important;color:#fff!important;border-color:#1f2a5c!important;cursor:pointer}.c input,.c textarea{width:100%;box-sizing:border-box}.g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.g .s{margin-top:4px}</style><h2 class=\"sr-only\">협력업체 추가 입력창</h2><div class=\"c\"><div style=\"font-size:16px;font-weight:500\"><i class=\"ti ti-building-warehouse\" aria-hidden=\"true\"></i> 협력업체 추가</div><div class=\"g\"><div><label class=\"q\" for=\"n\">업체명 <span class=\"r\">필수</span></label><input id=\"n\" aria-describedby=\"err\"></div><div><label class=\"q\" for=\"m\">담당자 <span class=\"r\">필수</span></label><input id=\"m\" placeholder=\"홍길동 과장\" aria-describedby=\"err\"></div></div><p id=\"ph\" class=\"r\" style=\"margin:16px 0 0\">휴대폰 또는 일반전화 중 하나 필수(가급적 휴대전화 입력)</p><div class=\"g\"><div><label class=\"q s\" for=\"t\">휴대폰(카톡)</label><input id=\"t\" type=\"tel\" placeholder=\"010-0000-0000\" aria-describedby=\"ph err\"></div><div><label class=\"q s\" for=\"l\">일반전화</label><input id=\"l\" type=\"tel\" placeholder=\"032-000-0000\" aria-describedby=\"ph err\"></div></div><span class=\"q\" id=\"la\">지역 <span class=\"r\">필수</span> <span class=\"o\">중복 선택</span></span><div class=\"ps\" id=\"a\" role=\"group\" aria-labelledby=\"la\"></div><span class=\"q\" id=\"lb\">용역업무 <span class=\"r\">필수</span> <span class=\"o\">중복 선택</span></span><div class=\"ps\" id=\"b\" role=\"group\" aria-labelledby=\"lb\"></div><label class=\"q\" for=\"f\">수수료 메모 <span class=\"o\">가급적 입력</span></label><textarea id=\"f\" rows=\"2\" placeholder=\"예: 검사 입회 건당 3만원\"></textarea><label class=\"q\" for=\"x\">특이사항 <span class=\"o\">선택</span></label><textarea id=\"x\" rows=\"2\" placeholder=\"예: 야간 대응 가능, 계산서 발급 가능\"></textarea><p id=\"err\" aria-live=\"polite\" style=\"color:var(--text-danger);font-size:13px;margin:6px 0 0\"></p><button type=\"button\" class=\"go\" id=\"s\" style=\"width:100%;min-height:44px;margin-top:8px\">협력업체 등록 ↗</button></div>";
const P=Object.assign({name:"",person:"",mobile:"",tel:"",regions:[],services:[],fee:"",note:"",extra:{}},window.CP);
const R=['인천항','인천신항','인천공항','부산항','부산신항','평택항','광양항','서울·경기','영남·호남','전국','기타'],
S=['창고','냉동·냉장창고','보수작업','검사대행','서류제출대행','검역준비작업 대행','운송','폐기','KC인증','기타'];
const $=i=>document.getElementById(i),F={n:'name',m:'person',t:'mobile',l:'tel',f:'fee',x:'note'},clr=()=>{$('err').textContent=''};
function mk(id,l,on){l.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='p';b.textContent=v;const set=y=>{b.classList.toggle('on',y);b.setAttribute('aria-pressed',y)};set(on.includes(v));b.onclick=e=>{e.preventDefault();set(!b.classList.contains('on'));clr()};$(id).append(b)})}
mk('a',R,P.regions);mk('b',S,P.services);
for(const i in F){$(i).value=P[F[i]]||'';$(i).oninput=clr}
const g=i=>[...$(i).querySelectorAll('.p.on')].map(e=>e.textContent);
$('s').onclick=e=>{e.preventDefault();const d={extra:P.extra};for(const i in F)d[F[i]]=$(i).value.trim();d.regions=g('a');d.services=g('b');
const k=[['업체명',d.name],['담당자',d.person],['휴대폰 또는 일반전화',d.mobile||d.tel],['지역',d.regions.length],['용역업무',d.services.length]].filter(e=>!e[1]).map(e=>e[0]);
if(k.length){$('err').textContent='입력해 주세요: '+k.join(', ');return}
$('s').disabled=true;$('s').textContent='등록 요청을 보냈습니다';
sendPrompt('협력업체 등록: '+d.name+' / '+d.regions.join('·')+' / '+d.services.join('·')+'\nPARTNER_JSON '+JSON.stringify(d))};
};
window.cpInit();
let n=0;const w=setInterval(()=>{window.cpInit();const r=document.getElementById('cp');if((r&&r.dataset.ready)||++n>100)clearInterval(w)},50);
})();
