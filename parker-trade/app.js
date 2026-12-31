'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={down:'<path d="m6 9 6 6 6-6"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-3v-.2"/>',
share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.5 10.5 7-4m-7 7 7 4"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
chart:'<path d="M3 3v17h18M6 14l4-5 4 3 6-8"/><circle cx="20" cy="4" r="1"/>',
radar:'<circle cx="12" cy="12" r="9.3"/><path d="M17 12a5 5 0 1 1-5-5m0 5 8-8"/><circle cx="12" cy="12" r="1.3"/>',
pairs:'<path d="m10 13 4-4m-1 7-3 3a4.3 4.3 0 0 1-6-6l4-4q2-2 5 0m-2 6q3 2 5 0l4-4a4.3 4.3 0 0 0-6-6l-3 3"/>',
search:'<circle cx="10.6" cy="10.6" r="7"/><path d="m16 16 5 5"/>',
cursor:'<path d="m6 5 14 6-6 2-2 6zM3 2l1 1m6-1v1M2 9h1m11 6 5 5"/>',
sort:'<path d="M8 20V4L4 8m12-4v16l4-4"/>',
close:'<path d="m5 5 14 14M5 19 19 5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
threads:'<path d="M20 8c-1-4-3.6-6-8-6C6 2 3.5 6.5 3.5 12s3 10 8.7 10c4.6 0 8.3-2.3 8.3-6.3 0-3-3-5-7.4-5-3.1 0-5 1.2-5 3.3 0 3.8 7.7 4.3 7.7-2.5 0-4.8-4.9-6-7.4-3.1"/>'
};
const svg=n=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[n]+'</svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
$$('[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const source='https://www.threads.com/@parkerpedia0/post/';
const posts=[
[11,'DgzC0xdmtDg','進場','14:05','首筆進場','第一篇只有附圖。第二張成交單顯示買進 1 口華航期，12/14 的平倉明細也列出這筆成本。'],
[14,'Dg68DCknBgO','出場','15:39','損益 +2,600 元','平倉明細顯示，20.75 元買進的 1 口以 22.05 元賣出，損益 +2,600 元。截圖未列成交時刻，日期依原文。',2600],
[15,'Dg9NNBnHIBY','進場','12:48','買進 1 月合約','買進 1 口 2027 年 1 月合約。依合約月份、口數與價差，推定對應 12/16 的出場文。'],
[16,'Dg_y3tPmjW5','出場','12:55','損益 +400 元','賣出 1 口，貼文記載損益 +400 元。與 12/15 的買價相差 0.20 元，依合約和口數推定配對。',400],
[17,'DhCpQsLHDsF','進場','15:29','再次進場','買進 1 口。12/21 平倉明細列出這口的成本為 21.70 元，對應當天較早的賣單。'],
[18,'DhKPuUqnAGy','加倉','14:20','加倉後共 2 口','12/18 加買 1 口，兩口平均成本為 21.60 元。這篇在 12/20 週日發布，圖上依成交日定位。'],
[21,'DhMoiJGIwgY','出場','12:35','損益 +1,700 元','兩口價差合計 0.90 元，未扣成本試算為 +1,800 元。原文寫 +1,700 元，第三張明細為 +1,696 元，未列差額原因。',1700],
[22,'DhPURWaHECQ','進場','13:36','再次進場','12/22 13:33:28 買進華航期 202701 一口，成交價 21.70 元，於 12/30 平倉。'],
[23,'DhRwOeAo5ji','加倉','12:19','加倉後持有 2 口','12:12:48 買進華航期 202701 一口，成交價 21.40 元。未平倉共 2 口，平均成本 21.55 元。這口於 12/31 平倉。'],
[28,'DhexQhko_DY','進場','13:38','首次買進正新期','12/28 13:30:14 買進正新期 202701 一口，成交價 28.05 元，尚無出場貼文。'],
[30,'Dhj5UZeo43d','出場','13:24','損益 −1,000 元','華航期 202701 平倉 1 口，對應 12/22 買進 21.70 元。原文列 −1,000 元，截圖列 −1,052 元。成交價 21.20 元，時間未揭露。',-1000],
[31,'Dhmf-7NI9IX','出場','13:41','損益 +600 元','華航期 202701 以 21.70 元平倉 1 口，對應 12/23 買進 21.40 元。貼文列平倉損益 +600 元，成交時間未揭露。',600]
].map(([day,id,type,posted,title,note,realized],i)=>({day,id,type,posted,title,note,realized,i,code:id==="DhexQhko_DY"?"2105":"2610",name:id==="DhexQhko_DY"?"正新":"華航",pub:i===5?20:day,symbol:i<2?'202612':'202701',side:type==='出場'?'sell':'buy',items:[]}));
const trades=[
[0,20.75,'12:56:49',1],[1,22.05,'未揭露',0],
[2,21.50,'12:43:53',3],[3,21.70,'12:51:47',2],
[4,21.70,'13:27:50',6],[5,21.50,'13:24:26',7],
[6,21.95,'09:39:44',4],[6,22.15,'09:47:51',5],[7,21.70,'13:33:28',11],[8,21.40,'12:12:48',12],[9,28.05,'13:30:14',null],[10,21.20,'未揭露',8],[11,21.70,'未揭露',9]
].map(([i,price,time,mate],k)=>{const p=posts[i],obj={k,p,price,time,mate,close:MARKET[p.code].find(row=>row[0]==='2026-12-'+p.day)[4]};p.items.push(obj);return obj});
const pairs=[0,2,4,5,8,9].map(k=>[trades[k],trades[trades[k].mate]]);
const money=n=>n==null?"未揭露":n.toFixed(2),date=d=>'12/'+d,aggr=p=>p.items.map(t=>money(t.price)).join(' / '),badge=p=>'<span class="badge '+p.side+'"><b class="tri"></b>'+p.type+'</span>';
const params=new URLSearchParams(location.search);
let selected=trades.find(t=>String(t.k)===params.get('trade'))||trades.at(-1),period=[0,1,2].includes(Number(params.get('range')))?Number(params.get('range')):0;
let type='全部',reverse=true,geometry;
function saveState(){
 const url=new URL(location.href);url.search='';url.searchParams.set('trade',selected.k);url.searchParams.set('range',period);url.hash='';
 history.replaceState(null,'',url)
}
function matches(p){
 const tokens=$('#q').value.trim().toLowerCase().replace(/年|月|-/g,'/').replace(/(12)\.(\d{2})\b/g,'$1/$2').replace(/日/g,'').split(/\s+/);
 const body=[p.name,p.code,p.name+'期','期貨 帕克交易 parkerpedia0',p.type,p.side==='sell'?'賣出 平倉':'買進 買入 新倉',p.title,p.note,p.posted,p.symbol,'2026/'+date(p.day),'2026/'+date(p.pub),aggr(p),p.items.length+'口',...p.items.map(t=>t.time)].join(' ').toLowerCase();
 return (type==='全部'||p.type===type)&&tokens.every(t=>/^\d{1,2}\.\d+$/.test(t)?p.items.some(v=>v.price===Number(t)):body.includes(t)||body.replace(/[\/,]/g,'').includes(t.replace(/\//g,'')))
}
const expanded=new Set();
const PAGE_SIZE=10;
let more=false;
function pagePosts(rows,showAll){
 return {visible:showAll?rows:rows.slice(0,PAGE_SIZE),remaining:Math.max(0,rows.length-PAGE_SIZE)}
}
function setRow(btn,open){
 const key=+btn.dataset.post;
 btn.setAttribute('aria-expanded',String(open));
 $('#body'+key).hidden=!open;
 if(open)expanded.add(key);else expanded.delete(key);
}
function foldText(){
 $('#allPosts').hidden=!$('.post');
 $('#allPosts').textContent=$('.post[aria-expanded="false"]')?'展開全部':'收合全部'
}
function foldList(fold){
 $('#postBody').hidden=fold;
 $('#fold').setAttribute('aria-expanded',String(!fold));$('#fold span').textContent=fold?'展開清單':'收合清單';
 $('#allPosts').hidden=fold||!$('.post')
}
const titles=['首筆買進華航期','12 月合約平倉','買進 1 月合約','1 月合約平倉','再次買進華航期','加倉後持有 2 口','分兩筆平倉 2 口','再次買進華航期'];
function feed(keep=false){
 if(!keep)more=false;
 const all=posts.filter(matches);if(reverse)all.reverse();
 const {visible:list,remaining}=pagePosts(all,more);
 $('#count').textContent=all.length;
 const mb=$('#morePosts');
 mb.hidden=!remaining;mb.setAttribute('aria-expanded',String(more));
 mb.innerHTML=(more?'收合至前 10 篇':'展開更多（另 '+remaining+' 篇）')+icon('down');
 const header='<div class="postGrid feedHead"><span>成交日</span><span>操作</span><span>貼文摘要</span><span>期貨成交價</span><span>現股價</span><span>發文時間</span><span></span></div>';
 $('#feed').innerHTML=list.length?header+'<div class="rows">'+list.map(p=>{
 const t=p.items[0],open=expanded.has(p.i);
 return `<article><button class="post postGrid" data-post="${p.i}" aria-expanded="${open}" aria-controls="body${p.i}"><time datetime="2026-12-${p.day}">${date(p.day)}</time>${badge(p)}<span class="headline">${p.name} · ${(titles[p.i]||p.title).replace(p.name+"期","")}${p.side==='sell'?'<small>'+p.title.replace('損益 ','')+'</small>':''}</span><span class="amount">${aggr(p)}</span><span class="closing">${money(t.close)}</span><span class="posted">${date(p.pub)} ${p.posted}</span>${icon('down')}</button>
 <div class="postBody" id="body${p.i}" ${open?'':'hidden'}><div class="expandedInfo"><span>${p.name}期 ${p.symbol}</span><span>發文於 ${date(p.pub)} ${p.posted}</span><span>現股收盤 ${money(t.close)} 元</span></div>
 <p>${p.note}</p><div class="locate">${p.items.map(item=>`<button data-locate="${item.k}" aria-label="對照股價 ${date(p.day)} ${money(item.price)}">${icon('chart')}${item.time==='未揭露'?'時間未列':item.time} · ${item.price==null?'成交價未揭露':money(item.price)+' 元'} × 1 口<span>對照股價</span></button>`).join('')}<a href="${source+p.id}" target="_blank" rel="noopener noreferrer">${icon('threads')}查看原文</a></div></div></article>`
 }).join('')+'</div>':`<div class="empty">${icon('search')}查無符合的貼文<button id="reset">清除搜尋與篩選</button></div>`;
 $('#sort span').textContent=reverse?'最新優先':'最早優先';
 $$('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===type));highlight();foldText()
}
function highlight(){
 $$('.post').forEach(b=>{let on=+b.dataset.post===selected.p.i;b.classList.toggle('on',on);b.setAttribute('aria-current',on?'true':'false')});
}
function details(){
 let p=selected.p;
 $('#selected').innerHTML=`<div class="tradeTop"><div class="postTitle">${badge(p)}<h2>${date(p.day)} ${p.name}期${p.side==='sell'?'平倉':p.type==='進場'?'買進':'加倉'} ${p.items.length} 口</h2></div><button data-share aria-label="複製定位連結" title="複製定位連結">${icon('pairs')}</button></div>
 <button type="button" class="pnl" data-info aria-label="貼文累計已實現損益正 4,300 元，查看計算差異"><span>貼文累計已實現損益</span><strong>+4,300 元</strong>${icon('info')}</button>
 <div class="tradeLine"><span>合約 <b>${p.symbol}</b></span><span>現股收盤 <b>${money(selected.close)}</b></span></div>
 <div class="facts">${p.items.map(t=>{let m=trades[t.mate];if(!m)return `<div class="fact buy"><span><strong>${money(t.price)}</strong><time>${t.time}</time></span><span>待出場</span></div>`;return `<button class="fact ${p.side} ${p.items.length>1&&t===selected?'selectedRow':''}" data-goto="${m.k}" title="查看對應的${m.p.type}貼文"><span><strong>${money(t.price)}</strong><time>${t.time==='未揭露'?'時間未列':t.time}</time></span><span class="other">${date(m.p.day)} ${m.p.type} ${money(m.price)}</span></button>`}).join('')}</div>
 <p class="explain">${p.note}</p><div class="postTime">${icon('clock')}發文於 2026/${date(p.pub)} ${p.posted}</div><a class="source" target="_blank" rel="noopener noreferrer" href="${source+p.id}">${icon('threads')}查看 Threads 原文</a>`;
 $('#pairList').innerHTML='<div class="pairrow"><span>華航期合約</span><span>進場價</span><span>出場價</span><span>口數</span><span>價差（元）</span></div>'+pairs.map(pair=>`<div class="pairrow"><span>${pair[0].p.symbol}</span>${pair.map(t=>`<button class="${t.p.side} ${t===selected?'active':''}" data-goto="${t.k}" aria-label="查看 ${date(t.p.day)} ${t.p.type} ${money(t.price)}">${date(t.p.day)} <b>${money(t.price)}</b></button>`).join('')}<span>1 口</span><b>${pair[1].price==null?"—":(pair[1].price>=pair[0].price?"+":"")+money(pair[1].price-pair[0].price)}</b></div>`).join('')
}
const plot=$('#plot'),tooltip=$('#hover');
function draw(){
 const {code,name}=selected.p;
 $$('[data-code]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.code===code));
 $('#ticker').textContent=name+' '+code+' 收盤價';
 plot.setAttribute('aria-label',name+'收盤價走勢與期貨成交價');
 const active=trades.filter(t=>t.p.code===code);
 const rows=MARKET[code].filter(d=>d[0]>=['2026-12-09','2026-11-28','2026-09-28'][period]),W=plot.clientWidth,H=plot.clientHeight,n=rows.length;
 const small=W<510,compact=period>0,barWidth=(W-68)/(n-1);
 const l=small?37:49,r=W-(small?23:36),top=24,bot=H-37;
 const min=Math.floor(Math.min(...rows.map(d=>d[4]))*2)/2,max=Math.ceil(Math.max(...rows.map(d=>d[4]))*2)/2;
 const x=i=>l+i*(r-l)/(n-1),y=a=>top+(max-a)/(max-min)*(bot-top),dayIndex=d=>rows.findIndex(a=>a[0]==='2026-12-'+d);
 geometry={x,y,rows,l,r,W,H,top,bot,dayIndex};
 const a=dayIndex(selected.p.day);
 let guides='',ticks='',coords=[],dots='',stems='',pins='';
 for(let v=min;v<=max;v+=(max-min>4?1:.5)){
 let yy=y(v);
 guides+=`<path d="M${l} ${yy}H${r}" stroke="#dce5f2" stroke-dasharray="4 4"/><text x="${l-10}" y="${yy+4}" text-anchor="end">${v.toFixed(1)}</text>`;
 }
 const step=Math.ceil((n-1)/(small?4:8));
 rows.forEach((d,i)=>{
  coords.push([x(i),y(d[4])]);
  if(i===n-1||i%step===0&&n-1-i>=step*.7)ticks+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle" ${i===a?'style="fill:#205dd7;font-weight:700"':''}>${d[0].slice(5).replace('-','/')}</text>`;
  if(n<30||i===a)dots+=`<circle cx="${x(i)}" cy="${y(d[4])}" r="${i===a?5:compact?2.7:4}" fill="white" stroke="#3074f8" stroke-width="2.2"/>`;
 });
 const line='M'+coords.map(c=>c.join(' ')).join('L');
 active.forEach(t=>{
 const on=selected===t,p=t.p,i=dayIndex(p.day),cx=x(i),cy=y(t.price??t.close),buy=p.side==='buy',color=buy?'#e54a5c':'#009778';
 let dx=0,dy=buy?32:-32,visible=!compact||on;
 if(t.k===7)dy=-32;
 if(t.k===8)dy=32;
 if(t.k===10)dy=-38;
 if(t.k===6){dx=small?0:-12;dy=small?61:38}
 if(t.k===2)dy=small?46:34;
 if(t.k===4)dy=small?46:34;
 if(small&&!compact&&t.k===5)dy=80;
 if(small&&!compact&&t.k===3)dy=-35;
 if(small&&!compact&&t.k===0){dx=-8;dy=33}
 let lx=Math.max(23,Math.min(W-(small?24:30),cx+dx)),ly=Math.max(13,Math.min(bot+1,cy+dy));
 if(compact&&on){ly=Math.min(bot-6,Math.max(top-4,cy+(buy?46:-46)));lx=Math.max(25,Math.min(W-31,cx-14))}
 if(visible)stems+=`<path d="M${cx} ${cy} L${lx} ${ly}" fill="none" stroke="${color}" stroke-width="1.3" stroke-dasharray="3 2" opacity=".83"/>`;
 const size=compact&&!on?Math.max(9,Math.min(16,barWidth+3)):small?18:21;
 pins+=`<button class="pin ${p.side} ${on?'active':''}" data-pin="${t.k}" style="left:${cx}px;top:${cy}px;width:${compact&&!on?Math.max(8,Math.min((r-l)/(n-1),21)):22}px;height:${size}px" aria-label="${date(p.day)} ${t.time} ${p.type} ${money(t.price)} 元" aria-pressed="${on}"><svg viewBox="0 0 20 20" aria-hidden="true" style="width:${size}px;height:${size}px"><path d="M10 1 19 18H1Z" transform="rotate(${buy?0:180} 10 10)" stroke="white" stroke-width="1.8" stroke-linejoin="round" fill="${color}"/></svg>${visible?`<span class="label" style="left:calc(50% + ${lx-cx}px);top:calc(50% + ${ly-cy}px);transform:translate(-50%,-50%)">${t.price==null?"平倉日":money(t.price)}</span>`:''}</button>`
 });
 $('#graph').setAttribute('viewBox','0 0 '+W+' '+H);
 $('#graph').innerHTML=`<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#5597ff" stop-opacity=".24"/><stop offset="1" stop-color="#5194ff" stop-opacity=".015"/></linearGradient></defs>${guides}<path d="${line} L${r} ${bot} H${l}Z" fill="url(#fill)"/><path d="M${x(a)} ${top}V${bot}" stroke="#8bb5ff" stroke-dasharray="4 4" stroke-width="1.3"/><path d="${line}" fill="none" stroke="#3074f8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}${stems}${ticks}<g id="cross"></g>`;
 $('#points').innerHTML=pins;$('#span').textContent=rows[0][0].replaceAll('-','/')+' – '+rows.at(-1)[0].slice(5).replace('-','/');
 $$('[data-range]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.range===period));
 tooltip.hidden=true
}
function hideTip(){tooltip.hidden=true;if($('#cross'))$('#cross').innerHTML=''}
function inspectPlot(e){
 let g=geometry,pin=e.target.closest('[data-pin]'),mx=e.clientX-plot.getBoundingClientRect().left;
 let index=pin?g.dayIndex(trades[pin.dataset.pin].p.day):Math.round((mx-g.l)/(g.r-g.l)*(g.rows.length-1));
 if(!g.rows[index])return hideTip();
 let d=g.rows[index],p=posts.find(p=>p.code===selected.p.code&&'2026-12-'+p.day===d[0]),left=g.x(index),yy=g.y(d[4]);
 $('#cross').innerHTML=`<path stroke="#7493bb" stroke-dasharray="3 4" d="M${left} ${g.top}V${g.bot}"/><circle cx="${left}" cy="${yy}" r="4" fill="#3176ff" stroke="white" stroke-width="2"/>`;
 tooltip.innerHTML=`<strong>${d[0].replaceAll('-','/')}</strong><br>現股收盤　${money(d[4])}<br>高 ${money(d[2])}　低 ${money(d[3])}${p?`<div class="diff">期貨${p.type}　${aggr(p)}</div>`:''}`;
 tooltip.hidden=false;
 tooltip.style.left=Math.max(0,Math.min(g.W-tooltip.offsetWidth,left>g.W*.53?left-tooltip.offsetWidth-18:left+18))+'px';
 tooltip.style.top=Math.max(0,Math.min(g.H-tooltip.offsetHeight,yy-tooltip.offsetHeight/2))+'px'
}
plot.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')inspectPlot(e)});
plot.addEventListener('pointerleave',hideTip);
plot.addEventListener('click',e=>{if(e.target.closest('[data-pin]'))return;
 let {l,r,rows}=geometry,i=Math.round((e.clientX-plot.getBoundingClientRect().left-l)/(r-l)*(rows.length-1));
 let p=posts.find(p=>p.code===selected.p.code&&'2026-12-'+p.day===rows[i]?.[0]);
 if(p)select(p.items.at(-1),false);else inspectPlot(e)
});
function reset(){type='全部';$('#q').value='';feed()}
function select(t,scroll){
 selected=t;saveState();
 if(!matches(t.p))reset();
 if(!$('.post[data-post="'+t.p.i+'"]')){more=true;feed(true)}
 highlight(true);draw();details();
 if(scroll&&($('#chart').getBoundingClientRect().top<70||$('#selected').getBoundingClientRect().bottom>innerHeight))$('#chart').scrollIntoView({block:'start'})
}
let toastTimer;
async function share(){
 let url=new URL(location.href);url.search='';url.hash='chart';url.searchParams.set('trade',selected.k);url.searchParams.set('range',period);
 try{await navigator.clipboard.writeText(url.toString());let b=$('#toast');b.textContent='已複製這筆交易的連結';b.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>b.hidden=true,2400)}
 catch{window.prompt('複製這筆交易的連結',url.toString())}
}
$('#q').addEventListener('input',()=>feed());
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!plot.contains(e.target))hideTip();
 if(!b)return;
 const d=b.dataset;
 if(d.code)select(trades.filter(t=>t.p.code===d.code).at(-1),false);
 if(d.range!==undefined){period=+d.range;saveState();draw()}
 if(d.type){type=d.type;feed()}
 if(d.post!==undefined){
  let p=posts[+d.post],box=$('#body'+d.post);
  setRow(b,box.hidden);foldText();
  if(!box.hidden)select(p.items.at(-1),false);
 }
 if(b.id==='fold')foldList(!$('#postBody').hidden);
 if(b.id==='allPosts'){
  const open=!!$('.post[aria-expanded="false"]');
  $$('.post').forEach(row=>setRow(row,open));foldText();
 }
 if(d.locate!==undefined)select(trades[+d.locate],true);
 
 if(d.pin!==undefined){select(trades[d.pin],e.detail!==0);if(e.detail===0)$('[data-pin="'+d.pin+'"]').focus({preventScroll:true})}
 if(d.goto!==undefined)select(trades[d.goto],true);
 if(b.id==='morePosts'){
 more=!more;feed(true);
 if(!more)$('#radar').scrollIntoView({block:'start'});
 }
 if(b.id==='sort'){reverse=!reverse;feed()}
 if(b.id==='reset')reset();
 if(b.hasAttribute('data-info')){
 const dialog=$('dialog');dialog.showModal();dialog.scrollTop=0;
 if(b.closest('.pnl,.summary'))dialog.scrollTop=Math.max(0,$('#calculation').offsetTop-85)
 }
 if(b.hasAttribute('data-close'))$('dialog').close();
 if(b.hasAttribute('data-share'))share()
});
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog')&&e.target.getBoundingClientRect().left>e.clientX)$('dialog').close()});
function navTo(id){$$('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+id))}
$$('nav a').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();let id=a.hash.slice(1);if(id==='radar')foldList(false);navTo(id);
 if(id==='overview')window.scrollTo({top:0});
 else {$(a.hash).scrollIntoView({block:'start'});if(id==='radar'&&innerWidth>940)$('#q').focus({preventScroll:true})}
}));
window.addEventListener('scroll',()=>{
 if(window.scrollY<30)navTo('overview');
 else if($('#pairs').getBoundingClientRect().top<innerHeight*.7)navTo('pairs');
 else if($('#radar').getBoundingClientRect().top<innerHeight*.5)navTo('radar');
 else navTo('overview');
},{passive:true});
feed();details();draw();highlight(true);
new ResizeObserver(draw).observe(plot);

function drawPerformance(){
 const chart=$('#performance-chart');
 const number=new Intl.NumberFormat('zh-TW');
 let balance=0;
 const results=posts.filter(p=>Number.isFinite(p.realized)).map(p=>{
  balance+=p.realized;
  return {day:p.day,balance,change:p.realized};
 });
 if(!results.length)return;
 $('#performance-total').textContent=new Intl.NumberFormat('zh-TW',{signDisplay:'exceptZero'}).format(balance)+' 元';
 const points=[{day:posts[0].day,balance:0},...results];
 const width=Math.max(280,chart.clientWidth),height=206,left=52,right=width-18,top=26,bottom=171;
 const low=Math.min(0,...points.map(p=>p.balance)),high=Math.max(1000,...points.map(p=>p.balance));
 const x=day=>left+(day-points[0].day)/(points.at(-1).day-points[0].day||1)*(right-left);
 const y=value=>bottom-(value-low)/(high-low)*(bottom-top);
 const ticks=[low,Math.round((high+low)/2/100)*100,high];
 chart.setAttribute('viewBox','0 0 '+width+' '+height);
 const line=points.slice(1).map(p=>'H'+x(p.day)+'V'+y(p.balance)).join(' ');
 chart.innerHTML=ticks.map(value=>`<path d="M${left} ${y(value)}H${right}" stroke="#dce5f2" stroke-dasharray="4 4"/><text x="${left-8}" y="${y(value)+4}" text-anchor="end">${number.format(value)}</text>`).join('')
  +`<path d="M${x(points[0].day)} ${y(0)} ${line}" fill="none" stroke="#3074f8" stroke-width="3" stroke-linejoin="round"/>`
  +points.map((point,index)=>`<circle cx="${x(point.day)}" cy="${y(point.balance)}" r="4.5" fill="#fff" stroke="#3074f8" stroke-width="2"><title>${date(point.day)}　累計 ${number.format(point.balance)} 元${index?'（本次 '+number.format(point.change)+' 元）':''}</title></circle>`).join('')
  +points.map((point,index)=>index===points.length-2&&width<430?'':`<text x="${x(point.day)}" y="194" text-anchor="middle">${date(point.day)}</text>`).join('');
}
drawPerformance();
new ResizeObserver(drawPerformance).observe($('#performance-chart'));

