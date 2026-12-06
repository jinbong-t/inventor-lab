/* ================= 재료 힌트 · 발명품 예시 12 (수업 슬라이드) ================= */
COMP.ideas = function(host){
    if (!document.getElementById('ideas-css')){ const st = document.createElement('style'); st.id = 'ideas-css'; st.textContent = `
.idb{display:grid;grid-template-columns:350px 1fr;gap:22px;height:100%;min-height:0}
.idb .mat{display:flex;flex-direction:column;gap:8px;min-height:0}
.idb .mat h4{margin:0 0 4px;font-family:var(--mono);font-size:17px;color:var(--muted);font-weight:400;letter-spacing:.06em}
.idb .mat button{display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center;text-align:left;background:rgba(11,36,71,.9);border:2px solid var(--line);color:var(--paper);padding:8px 12px;cursor:pointer;font:inherit}
.idb .mat button[aria-pressed="true"]{border-color:var(--pen);background:#173C6B}
.idb .mat button svg{width:58px;height:44px}
.idb .mat b{display:block;font-size:24px;line-height:1.2}
.idb .mat span{display:block;font-size:17px;color:#C9D8EC;line-height:1.3}
.idb .mat .tip{margin:auto 0 0;font-family:var(--hand);font-size:28px;color:var(--pen);line-height:1.15}
.idb .grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:12px;min-height:0}
.idb .card{background:rgba(11,36,71,.92);border:2px solid var(--line);padding:6px 12px 8px;overflow:hidden;display:flex;flex-direction:column;min-height:0;transition:opacity .25s,border-color .25s,transform .25s;cursor:pointer;text-align:left;color:var(--paper);font:inherit}
.idb .card svg{width:100%;height:80px;flex:none}
.idb .card b{font-size:22px;line-height:1.2;margin-top:4px}
.idb .card .pb,.idb .card .hw{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.idb .card .pb{font-size:15px;color:#C9D8EC;line-height:1.3;margin-top:2px}
.idb .card .hw{font-size:15px;color:var(--pen);line-height:1.3;margin-top:3px}
.idb .card .tg{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto;padding-top:4px}
.idb .card .tg i{font-style:normal;font-size:13px;padding:0 6px;border:1px solid var(--c);color:var(--c)}
.idb .card.dim{opacity:.22}
.idb .card.hit{border-color:var(--pen)}
.idb .card[aria-pressed="true"]{border-color:var(--accent);transform:scale(1.03);z-index:2;box-shadow:0 10px 30px rgba(0,0,0,.45)}
@media (max-width:900px){.idb{grid-template-columns:1fr}.idb .grid{grid-template-columns:repeat(2,1fr);grid-template-rows:none}}`; document.head.appendChild(st); }
    const MAT = {
      wood:{n:'우드락', v:'판 · 상자 · 칸막이 · 홈 끼우기', c:'#EEF4FB', ic:'<rect x="6" y="10" width="46" height="26" fill="#EEF4FB" stroke="#93AACB" stroke-width="2"/><path d="M6 10l6-6h46l-6 6M52 36l6-6V4" fill="#C9D8EC" stroke="#93AACB" stroke-width="2"/>'},
      pin:{n:'할핀', v:'회전 · 접기 (경첩)', c:'#F5C542', ic:'<circle cx="22" cy="22" r="11" fill="#F5C542" stroke="#9A7A12" stroke-width="2"/><path d="M28 26l22 8M28 20l22 -6" stroke="#F5C542" stroke-width="4" stroke-linecap="round"/>'},
      straw:{n:'빨대', v:'회전축 · 레일 · 통로', c:'#8FD3FF', ic:'<rect x="4" y="16" width="50" height="12" rx="6" fill="#EEF4FB"/><path d="M12 16l-4 12M22 16l-4 12M32 16l-4 12M42 16l-4 12M52 16l-4 12" stroke="#FF6B5B" stroke-width="3"/>'},
      tp:{n:'이쑤시개', v:'핀 · 걸쇠 · 보강', c:'#FF9F43', ic:'<path d="M4 34L54 10" stroke="#E8C48A" stroke-width="4" stroke-linecap="round"/><path d="M14 38L54 20" stroke="#E8C48A" stroke-width="4" stroke-linecap="round"/>'},
      band:{n:'고무줄', v:'당기기 · 조이기 · 탄성', c:'#3DD68C', ic:'<ellipse cx="29" cy="22" rx="22" ry="12" fill="none" stroke="#3DD68C" stroke-width="4"/>'},
      paper:{n:'색지', v:'표시 · 라벨 · 눈금 · 마감', c:'#FF6B9B', ic:'<rect x="4" y="12" width="22" height="26" fill="#FF6B5B"/><rect x="18" y="6" width="22" height="26" fill="#F5C542"/><rect x="32" y="12" width="22" height="26" fill="#5AA9FF"/>'},
    };
    const PAL = {w:'#EEF4FB', o:'#FF8A3D', y:'#FFD166', g:'#3DD68C', b:'#5AA9FF', p:'#B57BFF', k:'#6B84A8', c:'#8FD3FF', r:'#FF6B5B'};
    const sh = (hex, f) => '#' + [1,3,5].map(i => Math.round(parseInt(hex.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
    const IP = (x,y,z) => [(x-y)*.866, (x+y)*.5 - z];
    function draw(items){
      let svg = '', pts = [];
      const poly = (p3, f) => { const q = p3.map(p => IP(...p)); pts.push(...q); return `<polygon points="${q.map(v => v.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#0B2447" stroke-width="1.3" stroke-linejoin="round"/>`; };
      for (const it of items){
        const [t] = it;
        if (t === 'B'){ const [, x,y,z,w,d,h,c] = it, col = PAL[c] || c;
          svg += poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]], sh(col,.72));
          svg += poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]], sh(col,.86));
          svg += poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]], col); }
        if (t === 'L'){ const [, p3, c, w, dash] = it, q = p3.map(p => IP(...p)); pts.push(...q); svg += `<polyline points="${q.map(v => v.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${PAL[c] || c}" stroke-width="${w || 2.5}" stroke-linecap="round" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 3"' : ''}/>`; }
        if (t === 'D'){ const [, p, r, c] = it, q = IP(...p); pts.push([q[0]-r,q[1]-r],[q[0]+r,q[1]+r]); svg += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r}" fill="${PAL[c] || c}" stroke="#0B2447" stroke-width="1"/>`; }
        if (t === 'E'){ const [, p, rx, c, w, fill] = it, q = IP(...p); pts.push([q[0]-rx*1.2,q[1]-rx*.6],[q[0]+rx*1.2,q[1]+rx*.6]); svg += `<ellipse cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" rx="${(rx*1.2).toFixed(1)}" ry="${(rx*.6).toFixed(1)}" fill="${fill ? (PAL[fill] || fill) : 'none'}" stroke="${PAL[c] || c}" stroke-width="${w || 3}"/>`; }
        if (t === 'C'){ const [, p, r, h, c] = it, a = IP(...p), b = IP(p[0], p[1], p[2]+h), rx = r*1.2, ry = r*.6, col = PAL[c] || c; pts.push([a[0]-rx,a[1]+ry],[b[0]+rx,b[1]-ry]);
          svg += `<path d="M${a[0]-rx} ${a[1]} A${rx} ${ry} 0 0 0 ${a[0]+rx} ${a[1]} L${b[0]+rx} ${b[1]} L${b[0]-rx} ${b[1]} Z" fill="${sh(col,.8)}" stroke="#0B2447" stroke-width="1.3"/><ellipse cx="${b[0]}" cy="${b[1]}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#0B2447" stroke-width="1.3"/>`; }
        if (t === 'R'){ const [, p, r, c] = it, q = IP(...p), col = PAL[c] || c; pts.push([q[0]-r,q[1]-r],[q[0]+r,q[1]+r]);
          const a0 = -2.4, a1 = .9, sx = q[0]+r*Math.cos(a0), sy = q[1]+r*Math.sin(a0), ex = q[0]+r*Math.cos(a1), ey = q[1]+r*Math.sin(a1);
          svg += `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} A${r} ${r} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="5 3"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)} l-8 -1 l5 7 z" fill="${col}"/>`; }
        if (t === 'P'){ const [, p, r] = it, q = IP(...p), cs = ['#FF6B5B','#FFD166','#3DD68C','#5AA9FF']; pts.push([q[0]-r,q[1]-r],[q[0]+r,q[1]+r]);
          svg += cs.map((c,i) => { const a = i*Math.PI/2 - Math.PI/2, b = a + Math.PI/2; return `<path d="M${q[0]} ${q[1]} L${(q[0]+r*Math.cos(a)).toFixed(1)} ${(q[1]+r*Math.sin(a)).toFixed(1)} A${r} ${r} 0 0 1 ${(q[0]+r*Math.cos(b)).toFixed(1)} ${(q[1]+r*Math.sin(b)).toFixed(1)} Z" fill="${c}" stroke="#0B2447" stroke-width="1"/>`; }).join('') + `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#F5C542" stroke="#0B2447"/>`; }
      }
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), mx = Math.min(...xs)-8, my = Math.min(...ys)-8, w = Math.max(...xs)-mx+8, h = Math.max(...ys)-my+8;
      return `<svg viewBox="${mx.toFixed(1)} ${my.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${svg}</svg>`;
    }
    const IDEAS = [
      {n:'우산 물받이 걸이', p:'젖은 우산 때문에 바닥이 물바다', h:'걸이 + 물받이 결합', m:['wood','tp'], d:[['B',0,0,0,70,22,8,'b'],['B',0,-5,8,70,5,62,'w'],['B',14,0,60,5,14,3,'o'],['B',50,0,60,5,14,3,'o'],['L',[[17,12,62],[17,12,14]],'c',4],['L',[[53,12,62],[53,12,14]],'p',4],['D',[30,14,8],2.5,'c'],['D',[40,8,8],2.5,'c']]},
      {n:'모서리 펜 거치대', p:'필기구가 책상에서 굴러떨어짐', h:'책상 두께만큼 홈 끼우기', m:['wood','paper'], d:[['B',-10,-20,0,95,60,8,'k'],['B',4,40,-26,62,5,42,'w'],['B',4,40,8,62,5,6,'w'],['B',4,45,0,62,16,16,'o'],['L',[[16,52,14],[16,52,40]],'r',4],['L',[[28,54,14],[30,54,44]],'y',4],['L',[[42,52,14],[40,52,38]],'b',4],['L',[[54,54,14],[56,54,42]],'g',4]]},
      {n:'케이블 정리 홀더', p:'충전 케이블이 침대 뒤로 떨어짐', h:'빨대 통로 + 고무줄 조임', m:['wood','straw','band'], d:[['B',0,0,0,64,34,5,'w'],['B',6,6,5,52,5,5,'c'],['B',6,20,5,52,5,5,'c'],['E',[32,16,9],16,'g',3],['L',[[60,8,10],[76,4,10],[86,14,4],[90,30,0]],'k',3],['L',[[60,22,10],[78,28,8],[84,44,2]],'y',3]]},
      {n:'칸막이 정리함', p:'사물함 속 교과서가 안 찾아짐', h:'칸막이 + 과목별 색 라벨', m:['wood','paper'], d:[['B',0,0,0,66,44,4,'w'],['B',0,0,4,66,3,40,'w'],['B',0,3,4,3,41,30,'w'],['B',5,6,4,10,32,34,'r'],['B',22,3,4,3,41,30,'w'],['B',27,6,4,10,32,30,'y'],['B',44,3,4,3,41,30,'w'],['B',49,6,4,12,32,32,'b'],['B',63,3,4,3,41,30,'w'],['B',8,44,12,8,1,6,'r'],['B',30,44,12,8,1,6,'y'],['B',52,44,12,8,1,6,'b']]},
      {n:'물병 고정대', p:'물병이 책상에서 자꾸 넘어짐', h:'고리판 + 고무줄 고정', m:['wood','band'], d:[['B',0,0,0,56,5,72,'w'],['B',10,5,34,36,30,5,'o'],['C',[28,22,0],12,64,'c'],['E',[28,22,50],13,'g',3.5]]},
      {n:'이어폰 회전 케이스', p:'이어폰을 자꾸 잃어버림', h:'할핀 축으로 도는 뚜껑', m:['wood','pin'], d:[['B',0,0,0,86,26,18,'p'],['B',52,4,18,26,18,10,'w'],['B',56,-14,28,26,18,3,'o'],['D',[60,6,30],4,'#F5C542'],['R',[60,6,30],18,'y']]},
      {n:'집게 독서대', p:'펼쳐 둔 책이 자꾸 덮임', h:'고무줄 탄성 집게', m:['wood','band','tp'], d:[['B',0,0,0,74,30,5,'w'],['B',0,0,5,74,5,54,'w'],['B',4,5,10,32,3,42,'#FFF3D6'],['B',38,5,10,32,3,42,'#FFF3D6'],['B',14,8,46,8,6,8,'o'],['B',52,8,46,8,6,8,'o'],['L',[[18,8,54],[18,2,62],[56,2,62],[56,8,54]],'g',3]]},
      {n:'접이식 가방 걸이', p:'실내화 주머니 들기 귀찮음', h:'할핀으로 접는 고리', m:['wood','pin'], d:[['B',0,0,46,46,8,7,'w'],['B',40,0,6,6,8,40,'o'],['D',[43,8,49],4,'#F5C542'],['R',[43,8,49],16,'y'],['B',30,8,-28,26,10,30,'b'],['L',[[38,13,2],[43,13,8],[48,13,2]],'k',2.5]]},
      {n:'물 주기 알림판', p:'화분에 물 주는 걸 깜빡함', h:'할핀 회전판 요일 표시', m:['pin','paper','straw'], d:[['C',[28,28,0],18,26,'o'],['L',[[24,28,26],[14,22,44]],'g',4],['L',[[28,28,26],[34,30,48]],'g',4],['L',[[30,26,26],[42,20,40]],'g',4],['B',50,36,0,3,3,62,'c'],['P',[51,37,70],16],['R',[51,37,70],22,'y']]},
      {n:'리모컨 주머니', p:'리모컨이 어디 있는지 모름', h:'팔걸이에 거는 주머니', m:['wood','paper'], d:[['B',0,0,0,30,74,32,'k'],['B',0,16,32,34,40,3,'w'],['B',30,16,4,4,40,31,'w'],['B',38,30,22,6,12,18,'#374A66'],['B',34,16,0,10,40,24,'b'],['B',36,40,10,1,10,7,'y']]},
      {n:'식판 수저 홀더', p:'급식 수저가 바닥에 떨어짐', h:'테두리 홈 + 이쑤시개 핀', m:['wood','tp'], d:[['B',0,0,0,80,54,4,'k'],['B',6,6,4,30,20,2,'#8296B3'],['B',42,6,4,32,42,2,'#8296B3'],['B',80,12,-6,12,30,22,'w'],['L',[[86,20,16],[90,18,44]],'y',4],['L',[[86,30,16],[89,30,46]],'#C9D8EC',3],['L',[[86,34,16],[90,34,46]],'#C9D8EC',3]]},
      {n:'접는 순서 가이드판', p:'체육복이 가방 속에서 구겨짐', h:'할핀 경첩 3단 접기', m:['wood','pin'], d:[['B',0,0,0,4,44,32,'w'],['B',4,0,0,30,44,3,'o'],['B',36,0,0,30,44,3,'w'],['D',[34,10,3],3.5,'#F5C542'],['D',[34,34,3],3.5,'#F5C542'],['R',[2,22,30],14,'y'],['L',[[66,22,3],[76,22,22]],'y',3,1]]},
    ];
    host.classList.add('idb');
    host.innerHTML = `<div class="mat"><h4>재료 → 이렇게 쓸 수 있어</h4>${Object.entries(MAT).map(([k,m]) => `<button type="button" data-m="${k}" aria-pressed="false"><svg viewBox="0 0 58 44" aria-hidden="true">${m.ic}</svg><span><b>${m.n}</b><span>${m.v}</span></span></button>`).join('')}<p class="tip">우드락은 1인 2장!<br>실제보다 작게(1:2) 만들어도 OK</p></div>
      <div class="grid">${IDEAS.map((it,i) => `<button type="button" class="card" data-i="${i}" aria-pressed="false">${draw(it.d)}<b>${it.n}</b><span class="pb">${it.p}</span><span class="hw">→ ${it.h}</span><span class="tg">${it.m.map(k => `<i style="--c:${MAT[k].c}">${MAT[k].n}</i>`).join('')}</span></button>`).join('')}</div>`;
    let sel = null;
    const paint = () => { $$('.mat button', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === sel));
      $$('.card', host).forEach(c => { const has = !sel || IDEAS[+c.dataset.i].m.includes(sel); c.classList.toggle('dim', !has); c.classList.toggle('hit', !!sel && has); }); };
    $$('.mat button', host).forEach(b => b.addEventListener('click', () => { sel = sel === b.dataset.m ? null : b.dataset.m; paint(); }));
    $$('.card', host).forEach(c => c.addEventListener('click', () => { const on = c.getAttribute('aria-pressed') !== 'true'; $$('.card', host).forEach(x => x.setAttribute('aria-pressed', 'false')); c.setAttribute('aria-pressed', on); }));
  };


/* ================= 2027 개정: 새 활동지(발명가 연구 노트)에 맞춘 추가 기능 ================= */
// 미션 이름: 비유 없이 하는 일 그대로
MISSIONS.splice(0, MISSIONS.length,
  ['0','나를 소개해요','발명가 카드'],['1','불편한 점 찾기','문제 확인'],['2','아이디어 많이 내기','확산적 사고'],['3','아이디어 고르기','수렴적 사고'],
  ['4','스케치 그리기','스케치'],['5','도면 그리기','등각 투상도'],['6','모형 만들기','축척·제작'],['7','발명 박람회','평가·특허']);
if (!document.getElementById('next-css')){ const st = document.createElement('style'); st.id = 'next-css'; st.textContent = `
/* 8차시: 홈 차시 목록을 4칸 × 2줄로 */
@media (min-width:981px){.lessons{grid-template-columns:repeat(4,1fr)}.lessons button:nth-child(-n+4){border-bottom:1px solid var(--grid)}.lessons button:nth-child(4n){border-right:0}}
/* 등각 투상도 따라 그리기 */
.trc{display:flex;flex-direction:column;gap:14px;height:100%}
.trc .trbar{display:flex;gap:10px;align-items:center}
.trc .trbar .sp{flex:1}
.trc .trbar button{background:rgba(11,36,71,.9);border:1px solid var(--grid);color:var(--paper);padding:10px 20px;font-size:var(--tf,16px);font-weight:700}
.trc .trbar button[aria-pressed="true"]{background:var(--cyan);color:var(--ink);border-color:var(--cyan)}
.trc .trbar .ans{background:var(--accent);color:#1b0d00;border-color:var(--accent);box-shadow:3px 3px 0 #8a3c0c}
.trc .trbar .ans[aria-pressed="true"]{background:var(--pen);border-color:var(--pen);color:#1b0d00}
.trc .pic{flex:1;min-height:0;background:#fff;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;padding:10px}
.trc .pic svg{width:100%;height:100%;display:block}
.trc .tip{margin:0;font-family:var(--hand);color:var(--pen);font-size:calc(var(--tf,16px)*1.2)}
/* 축척 계산기 */
.scl{display:grid;grid-template-columns:1fr 1.5fr;gap:40px;height:100%;align-items:center;font-size:var(--sf,16px)}
.scl .ctl{display:flex;flex-direction:column;gap:14px}
.scl .ctl .mono{font-size:calc(var(--sf,16px)*.6)}
.scl .len{display:flex;align-items:center;gap:18px}
.scl .len input{flex:1;accent-color:var(--accent);height:28px}
.scl .len b{font-family:var(--display);font-size:calc(var(--sf,16px)*1.3);min-width:5.2em;text-align:right}
.scl .sc{display:flex;gap:10px}
.scl .sc button{flex:1;background:rgba(11,36,71,.9);border:1px solid var(--grid);color:var(--paper);padding:10px;font-family:var(--display);font-size:calc(var(--sf,16px)*1.1)}
.scl .sc button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#1b0d00}
.scl .fx{margin-top:10px;font-family:var(--display);font-size:calc(var(--sf,16px)*1.6);color:var(--paper)}
.scl .fx b{color:var(--pen);font-size:1.5em;font-weight:400}.scl .fx small{font-size:.5em;margin-left:4px}
.scl .fit{font-weight:700;padding:8px 14px;border:1px solid;display:inline-block;width:max-content}
.scl .fit.ok{color:var(--good);border-color:var(--good)}.scl .fit.no{color:var(--bad);border-color:var(--bad)}
.scl .bars{position:relative;display:flex;flex-direction:column;gap:34px;padding:40px 0 50px}
.scl .row{display:grid;grid-template-columns:3em 1fr 5em;align-items:center;gap:14px}
.scl .row span{font-weight:700;color:var(--muted)}.scl .row em{font-style:normal;font-family:var(--mono);color:var(--paper)}
.scl .bar{height:46px;background:rgba(29,67,115,.35);position:relative}
.scl .bar i{position:absolute;inset:0 auto 0 0;transition:width .35s}
.scl .bar.real i{background:var(--cyan)}.scl .bar.model i{background:var(--accent)}
.scl .wood{position:absolute;left:calc(3em + 14px);right:calc(5em + 14px);top:10px;bottom:0;pointer-events:none}
.scl .wood i{position:absolute;top:0;bottom:22px;border-left:2px dashed var(--pen)}
.scl .wood small{position:absolute;bottom:0;left:calc(297/400*100%);transform:translateX(-50%);color:var(--pen)}
`; document.head.appendChild(st); }
// 등각 투상도 따라 그리기 · 혼자 그려 보기 (연구 노트 미션 5-1과 같은 그림)
COMP.trace = function(host){
    host.classList.add('trc');
    host.innerHTML = `<div class="trbar"><button type="button" data-m="trace" aria-pressed="true">② 따라 그리기</button><button type="button" data-m="self" aria-pressed="false">③ 혼자 그려 보기</button><span class="sp"></span><button type="button" class="ans" aria-pressed="false">정답 보기</button></div><div class="pic"><svg role="img" aria-label="등각 투상도 연습 그림"></svg></div><p class="tip"></p>`;
    let m = 'trace', ans = false; const svg = $('svg', host), tip = $('.tip', host), ab = $('.ans', host);
    const a = 26, dx = a*Math.cos(Math.PI/6), PW = 380, PH = 400;
    const SETS = {trace:[['정육면체 (3 × 3 × 3칸)',[[0,3,0,3,0,3]]],['직육면체 (너비 5 · 안쪽 3 · 높이 2칸)',[[0,5,0,3,0,2]]],['ㄴ자 블록',[[0,5,0,3,0,1],[0,2,0,3,1,4]]]],
      self:[['A. 직육면체: 너비 4칸 · 안쪽 2칸 · 높이 3칸',[[0,4,0,2,0,3]]],['B. 참고 그림과 같은 계단 모양',[[0,3,0,2,0,1],[0,2,0,2,1,2],[0,1,0,2,2,3]],1]]};
    const solid = (P, boxes, st) => boxes.map(([x0,x1,y0,y1,z0,z1]) => { const f = pts => `<polygon points="${pts.map(p => P(...p).join(',')).join(' ')}" ${st}/>`;
      return f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]) + f([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]]) + f([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]]); }).join('');
    const panel = (i, n, title, boxes, ref) => {
      const w = 1160/n, X0 = i*w + 20, X1 = X0 + w - 40, Y0 = 46, Y1 = Y0 + PH - 70;
      const mx = Math.max(...boxes.map(b => b[1])), my = Math.max(...boxes.map(b => b[3])), mz = Math.max(...boxes.map(b => b[5]));
      const cx = (X0+X1)/2 - (ref ? 70 : 0), cy = (Y0+Y1)/2;
      const ox0 = cx - (mx - my)*dx/2, oy0 = cy - ((mx+my)*a/2 - mz*a)/2 - (mx+my)*a/4 + mz*a/2 + mz*a/2 - mz*a/2;
      const kx = Math.round((ox0 - X0)/dx), ox = X0 + kx*dx, ky = Math.round((oy0 - Y0 - (kx%2 ? a/2 : 0))/a), oy = Y0 + ky*a + (kx%2 ? a/2 : 0);
      const P = (x,y,z) => [+(ox+(x-y)*dx).toFixed(1), +(oy+(x+y)*a/2-z*a).toFixed(1)];
      let g = `<clipPath id="tc${m}${i}"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}"/></clipPath><g clip-path="url(#tc${m}${i})" stroke="#BFDDF2" stroke-width="1">`;
      for (let x = ox - Math.ceil((ox-X0)/dx)*dx; x <= X1; x += dx) g += `<line x1="${x}" y1="${Y0}" x2="${x}" y2="${Y1}"/>`;
      const t = Math.tan(Math.PI/6), span = X1 - X0;
      for (let c = oy - Math.ceil((oy-Y0+span)/a)*a - (ox-X0)*t; c <= Y1 + span; c += a){ g += `<line x1="${X0}" y1="${c}" x2="${X1}" y2="${c+span*t}"/>`; g += `<line x1="${X0}" y1="${c+span*t}" x2="${X1}" y2="${c}"/>`; }
      g += `</g><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" fill="none" stroke="#7FA6D6" stroke-width="1.5"/>`;
      g += `<text x="${(X0+X1)/2}" y="${Y0-14}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A63">${title}</text>`;
      const sorted = [...boxes].sort((p,q) => (p[0]+p[2]+p[4]) - (q[0]+q[2]+q[4]));
      if (m === 'trace' && !ans) g += solid(P, sorted, 'fill="#F8FAFC" stroke="#8AA0BC" stroke-width="2" stroke-dasharray="7 6" stroke-linejoin="round"');
      if (ans) g += solid(P, sorted, 'stroke="#C8102E" stroke-width="2.6" stroke-linejoin="round" fill="#FFE9EC"');
      if (m === 'self'){ const s = P(mx, my, 0); g += `<circle cx="${s[0]}" cy="${s[1]}" r="6" fill="#C8102E"/><text x="${s[0]}" y="${s[1]+26}" text-anchor="middle" font-size="13" font-weight="700" fill="#C8102E">시작점 (맨 앞 아래 꼭짓점)</text>`; }
      if (ref){ const bx = X1 - 128, by = Y0 + 10; g += `<rect x="${bx}" y="${by}" width="118" height="118" rx="10" fill="#fff" stroke="#97A3B6" stroke-width="1.5"/><text x="${bx+59}" y="${by+20}" text-anchor="middle" font-size="12" fill="#777">참고 그림</text>`;
        const s2 = 14, d2 = s2*Math.cos(Math.PI/6), Q = (x,y,z) => [+(bx+59+(x-y)*d2 - (mx-my)*d2/2).toFixed(1), +(by+74+(x+y)*s2/2-z*s2 - ((mx+my)*s2/2 - mz*s2)/2).toFixed(1)];
        g += solid(Q, sorted, 'fill="#E8EEF8" stroke="#1B2A44" stroke-width="1.6" stroke-linejoin="round"'); }
      return g; };
    const TIP = {trace:'연한 회색 점선을 연필로 진하게 그어 보세요. 세로선·30° 기운 선·나란히!', self:'빨간 시작점(맨 앞 아래 꼭짓점)에서 출발해 칸 수를 세며 그려요.'};
    const draw = () => { const S = SETS[m]; svg.setAttribute('viewBox', `0 0 1160 ${PH}`); svg.innerHTML = S.map((p,i) => panel(i, S.length, p[0], p[1], p[2])).join('');
      tip.textContent = ans ? '정답과 비교해 보고, 다른 곳을 고쳐 보세요.' : TIP[m]; ab.setAttribute('aria-pressed', ans); ab.textContent = ans ? '정답 숨기기' : '정답 보기'; $$('[data-m]', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); };
    $$('[data-m]', host).forEach(b => b.addEventListener('click', () => { m = b.dataset.m; ans = false; draw(); }));
    ab.addEventListener('click', () => { ans = !ans; draw(); }); draw();
  };
// 축척 계산기 (연구 노트 미션 6-1)
COMP.scale = function(host){
    host.classList.add('scl');
    host.innerHTML = `<div class="ctl"><label class="mono">실제 길이</label><div class="len"><input type="range" min="40" max="400" step="10" value="300" aria-label="실제 길이(mm)"><b><span class="rv">300</span> mm</b></div>
      <label class="mono">축척</label><div class="sc"><button type="button" data-k="1">1 : 1</button><button type="button" data-k="2" aria-pressed="true">1 : 2</button><button type="button" data-k="4">1 : 4</button></div>
      <div class="fx"></div><div class="fit"></div></div>
      <div class="bars"><div class="row"><span>실제</span><div class="bar real"><i></i></div><em class="rl"></em></div><div class="row"><span>모형</span><div class="bar model"><i></i></div><em class="ml"></em></div><div class="wood"><i></i><small class="mono">우드락 297mm</small></div></div>`;
    let k = 2; const rg = $('input', host);
    const draw = () => { const r = +rg.value, mdl = r / k, MAX = 400;
      $('.rv', host).textContent = r; $('.real i', host).style.width = r/MAX*100 + '%'; $('.model i', host).style.width = mdl/MAX*100 + '%';
      $('.rl', host).textContent = r + 'mm'; $('.ml', host).textContent = (Math.round(mdl*10)/10) + 'mm'; $('.wood i', host).style.left = 297/MAX*100 + '%';
      $('.fx', host).innerHTML = `<span>${r} ÷ ${k} =</span> <b>${Math.round(mdl*10)/10}<small>mm</small></b>`;
      const ok = mdl <= 297; const f = $('.fit', host); f.className = 'fit ' + (ok ? 'ok' : 'no'); f.textContent = ok ? '우드락(297mm)에 들어가요 ✓' : '우드락보다 커요 ✗ 축척을 키워요';
      $$('[data-k]', host).forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k)); };
    rg.addEventListener('input', draw); $$('[data-k]', host).forEach(b => b.addEventListener('click', () => { k = +b.dataset.k; draw(); })); draw();
  };
// 지식재산권 카드: 누르면 친숙한 예시, 「맞혀 봐!」 문제 풀기
COMP.rights = function(host){
    if (!document.getElementById('rights-css')){ const st = document.createElement('style'); st.id = 'rights-css'; st.textContent = `
.rgt{display:flex;flex-direction:column;gap:22px;height:100%}
.rgt .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.rgt .card{background:rgba(11,36,71,.92);border:3px solid var(--c);color:var(--paper);text-align:left;padding:18px 22px;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:6px;transition:transform .2s,background .2s,box-shadow .2s}
.rgt .card b{font-family:var(--display);font-weight:400;font-size:44px;color:var(--c);line-height:1.1}
.rgt .card i{font-style:normal;font-family:var(--mono);font-size:20px;color:var(--muted)}
.rgt .card span{font-size:25px;font-weight:700}
.rgt .card[aria-pressed="true"]{background:color-mix(in srgb,var(--c) 22%,#0B2447);transform:translateY(-6px);box-shadow:0 12px 30px rgba(0,0,0,.4)}
.rgt .card.ok{box-shadow:0 0 0 6px var(--good);transform:translateY(-6px)}
.rgt .card.no{box-shadow:0 0 0 6px var(--bad);animation:rgShake .35s}
@keyframes rgShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.rgt .panel{flex:1;min-height:0;background:rgba(6,23,46,.85);border:1px solid var(--line);padding:22px 28px;display:flex;flex-direction:column;gap:12px;position:relative}
.rgt .ph{display:flex;align-items:center;gap:14px}
.rgt .ph .lab{font-family:var(--mono);font-size:20px;color:var(--muted);letter-spacing:.06em}
.rgt .ph .sp{flex:1}
.rgt .qbtn{background:var(--accent);color:#1b0d00;border:0;padding:10px 22px;font-weight:800;font-size:24px;box-shadow:3px 3px 0 #8a3c0c;cursor:pointer}
.rgt .qbtn.ghost{background:transparent;color:var(--paper);border:1px solid var(--line);box-shadow:none}
.rgt .body{font-size:30px;line-height:1.45}
.rgt .body ul{margin:0;padding-left:1.1em}
.rgt .body li{margin:4px 0}
.rgt .body .ours{margin-top:10px;font-family:var(--hand);color:var(--pen);font-size:36px}
.rgt .q{font-size:38px;font-weight:800;line-height:1.35}
.rgt .q small{display:block;font-size:22px;font-weight:400;color:var(--muted);margin-bottom:6px;font-family:var(--mono)}
.rgt .fb{font-size:30px;line-height:1.4}
.rgt .fb b{font-family:var(--display);font-weight:400;font-size:40px}
.rgt .hint{font-family:var(--hand);color:var(--pen);font-size:32px}`; document.head.appendChild(st); }
    const R = [
      {n:'특허권', y:'20년', c:'#FF6B5B', one:'세상에 처음 나온 기술', ex:['화면을 손가락으로 밀어서 넘기는 기술','세상에 없던 새로운 약'], ours:'완전히 새로운 원리를 생각해 냈다면!'},
      {n:'실용신안권', y:'10년', c:'#F5C542', one:'있던 물건을 더 편하게', ex:['연필 끝에 지우개를 붙인 것','바퀴를 달아 끌고 다니는 여행 가방'], ours:'우리 발명품은 대부분 여기! (DRIP STOP, 펜 키퍼)'},
      {n:'디자인권', y:'20년', c:'#3DD68C', one:'모양과 색이 내 것', ex:['눈에 띄는 운동화 디자인','동그란 모양의 블루투스 스피커'], ours:'모양이 특별하다면 함께 신청!'},
      {n:'상표권', y:'10년 · 계속 연장', c:'#B57BFF', one:'이름과 로고가 내 것', ex:['과자 봉지의 캐릭터 이름과 로고','가게 간판의 이름과 로고'], ours:'「DRIP STOP」「펜 키퍼」 같은 이름과 로고'},
    ];
    const Q = [
      ['컵에 손잡이를 달아 뜨거워도 잡기 편하게 만들었다', 1, '있던 컵을 더 편하게 바꿨으니까!'],
      ['운동화 옆면에 붙은 브랜드 로고', 3, '로고는 상표권! 운동화 「모양」이라면 디자인권이에요.'],
      ['곡선이 독특한 음료수 병 모양', 2, '병의 「모양」을 지키니까 디자인권!'],
      ['지금까지 없던 방식으로 물을 깨끗하게 하는 장치', 0, '세상에 처음 나온 기술이니까 특허권!'],
      ['내 발명품 이름 「펜 키퍼」', 3, '발명품 이름과 로고는 상표권으로 지켜요.'],
      ['펜 거치대를 책상 모서리에 끼우게 바꾼 것', 1, '있던 필통·거치대를 더 편하게 바꿨으니까!'],
    ];
    host.classList.add('rgt');
    host.innerHTML = `<div class="cards">${R.map((r,i) => `<button type="button" class="card" data-i="${i}" aria-pressed="false" style="--c:${r.c}"><b>${r.n}</b><i>${r.y}</i><span>${r.one}</span></button>`).join('')}</div>
      <div class="panel"><div class="ph"><span class="lab"></span><span class="sp"></span><button type="button" class="qbtn"></button></div><div class="out"></div></div>`;
    const cards = $$('.card', host), lab = $('.lab', host), out = $('.out', host), qb = $('.qbtn', host);
    let quiz = false, qi = 0, done = false, score = 0;
    const clear = () => cards.forEach(c => { c.classList.remove('ok','no'); c.setAttribute('aria-pressed','false'); });
    const learn = i => { quiz = false; clear(); qb.textContent = '🎯 맞혀 봐!'; qb.className = 'qbtn';
      if (i == null){ lab.textContent = '카드를 눌러 보세요'; out.innerHTML = `<p class="hint">권리 카드를 누르면 우리 주변의 예시가 나와요.</p>`; return; }
      const r = R[i]; cards[i].setAttribute('aria-pressed','true'); lab.textContent = `${r.n} · ${r.y}`;
      out.innerHTML = `<div class="body"><b style="color:${r.c}">이런 거!</b><ul>${r.ex.map(x => `<li>${x}</li>`).join('')}</ul><p class="ours">→ ${r.ours}</p></div>`; };
    const ask = () => { clear(); done = false; const q = Q[qi]; lab.textContent = `문제 ${qi+1} / ${Q.length}`;
      out.innerHTML = `<p class="q"><small>이건 무슨 권리? 손가락 1~4로 답한 뒤 카드를 눌러요</small>${q[0]}</p>`; qb.textContent = '그만하기'; qb.className = 'qbtn ghost'; };
    const answer = i => { if (done) return; const q = Q[qi], ok = i === q[1]; done = true; if (ok) score++;
      cards[q[1]].classList.add('ok'); if (!ok) cards[i].classList.add('no');
      const last = qi === Q.length - 1;
      out.innerHTML = `<p class="q"><small>문제 ${qi+1} / ${Q.length}</small>${q[0]}</p><p class="fb"><b style="color:${ok ? 'var(--good)' : 'var(--bad)'}">${ok ? '정답!' : '땡!'}</b> ${ok ? '' : `정답은 <b style="color:${R[q[1]].c}">${R[q[1]].n}</b> — `}${q[2]}</p>`
        + `<p style="margin:0"><button type="button" class="qbtn nx">${last ? '결과 보기' : '다음 문제 ▶'}</button></p>`;
      $('.nx', out).addEventListener('click', () => { if (last){ clear(); lab.textContent = '다 풀었어요!'; out.innerHTML = `<p class="q">${Q.length}문제 중 <span style="color:var(--pen)">${score}문제</span> 맞혔어요!</p><p class="hint">이제 내 발명품은 어떤 권리로 지킬까? 특허 출원서에 써 봐요.</p>`; qb.textContent = '다시 하기'; qb.className = 'qbtn'; quiz = false; qb.dataset.again = '1'; } else { qi++; ask(); } }); };
    cards.forEach((c,i) => c.addEventListener('click', () => quiz ? answer(i) : learn(i)));
    qb.addEventListener('click', () => { if (quiz){ learn(null); return; } quiz = true; qi = 0; score = 0; ask(); });
    learn(null);
  };
// AI 채점: 새 연구 노트 쪽 구성으로 안내문 바꾸기 (app3.js의 gradePrompt를 감싸서)
window.addEventListener('DOMContentLoaded', () => {
  const orig = gradePrompt;
  gradePrompt = (n, part, of) => orig(n, part, of).replace('쪽 구성: 표지(MISSION 0), MISSION 1 불편함 수배서·문제 정의, MISSION 2 아이디어 팝콘·스캠퍼·BEST3, MISSION 3 PMI·평가 행렬·합격 아이디어, MISSION 4 프리핸드 스케치·부품 스펙, MISSION 5 등각 투상도, MISSION 6 재료표·재단 배치도·공정표·제작 일지, MISSION 7 셀프 심사·동료 의견·버전 2.0·모의 특허 출원서.', '쪽 구성: 표지(MISSION 0 나의 발명가 카드), MISSION 1 불편한 점 찾기(누가·언제·어디서·무엇이)·문제 한 문장·조건 3가지, MISSION 2 브레인스토밍(친구 3명)·스캠퍼·아이디어 3개, MISSION 3 PMI·점수 비교·합격 아이디어, MISSION 4 스케치·부품 설명표·사용 방법 3컷, MISSION 5-1 등각 투상도 연습(따라 그리기·혼자 그려 보기, 점수 없음)·MISSION 5-2 내 발명품 등각 투상도, MISSION 6-1 축척 연습·재료표(실제/모형 크기)·자르기 계획, MISSION 6-2 만드는 순서표·제작 일지, MISSION 7-1 특허 출원서·로고·30초 소개 말, MISSION 7-2 심사위원 쪽지 6장·쪽지 정리·스스로 평가·버전 2.0.');
});
