'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=n=>n==null?'—':(n>0?'+':'')+n.toLocaleString('es-ES');
const num=n=>n==null?'—':n.toLocaleString('es-ES');
const YEARS=[2021,2022,2023,2024,2025], countryNames={ES:'España',PT:'Portugal'};
let es,pt,spGeo,ptGeo,pop,meta,units,rows=[],ranked=[],selected=null,limit=80,zoom={k:1,x:0,y:0},view,drag=null,moved=false,lastScope='',shapesById=new Map(),thresholds=[];
const codeCountry=()=> $('country').value, level=()=> $('level').value, kind=()=>Number($('kind').value), sex=()=>Number($('sex').value), ysel=()=> $('year').value, metric=()=> $('metric').value, dim=()=> $('dimension').value;
const selectedYears=()=>ysel()==='all'?YEARS:[+ysel()];
const total=(a,strict=false)=>a.length&&(!strict||a.every(x=>x!=null))&&a.some(x=>x!=null)?a.reduce((s,v)=>s+(v??0),0):null;
const regionOf=r=>r.region;
const option=(s,v,n)=>s.add(new Option(n,v));
const selectedText=id=>$(id).selectedOptions[0]?.textContent??'';
function source(r,t){if(r.country==='ES')return r.level==='c'||r.level==='r'?'INE España · agregado de cifras oficiales':'INE España · 69767';if(t===0)return r.level==='p'?'INE Portugal · suma municipal (0013179)':'INE Portugal · 0013179';if(t===1)return r.level==='n'?'Cero por definición (ámbito nacional)':r.level==='r'?'Residual: total − exterior, incluye ajuste':'No disponible';return r.level==='n'||r.level==='r'?'INE Portugal · anexos Estadísticas Demográficas 2025, entradas − salidas':'No disponible';}
function build(){
 const R=es.records, p2r={},pnames={},rnames={};
 for(const [k,n,ps] of es.cc){rnames[k]=n;for(const p of ps.split(' '))p2r[p]=k;}
 const mm=Object.keys(R).filter(k=>k.length===5),pp=Object.keys(R).filter(k=>k.length===2&&k!=='00');
 const byP=Object.fromEntries(pp.map(p=>[p,mm.filter(k=>k.startsWith(p))]));
 const byR=Object.fromEntries(es.cc.map(([k,n,ps])=>[k,ps.split(' ')]));
 const byC={};for(const k of mm){let l=meta.labels[k];if(l){(byC[l[0]]??={n:l[1],m:[]}).m.push(k);}}
 function esrow(l,k,n,codes,mem,reg,sub,shape){return {id:'ES:'+k+':'+l,code:k,n,country:'ES',level:l,codes,mem,region:reg?'ES:'+reg:'',sub:sub?'ES:'+sub:'',shape,group:reg==='05'?'Canarias':'main'};}
 const ES={m:mm.map(k=>esrow('m',k,R[k][0],[k],[k],p2r[k.slice(0,2)],k.slice(0,2),spGeo.m[k])),
 p:pp.map(k=>esrow('p',k,R[k][0],[k],byP[k],p2r[k],k,spGeo.p[k])),
 r:es.cc.map(([k,n])=>esrow('r',k,n,byR[k],byR[k].flatMap(p=>byP[p]||[]),k,'',spGeo.r[k])),
 c:Object.entries(byC).map(([k,a])=>esrow('c',k,a.n,a.m,a.m,'','',spGeo.c[k])),
 n:[esrow('n','00','España',['00'],mm,'','',null)]};
 for(const r of ES.c){if(r.mem.every(k=>['35','38'].includes(k.slice(0,2))))r.group='Canarias';}
 const PT={};
 for(const [l,key] of [['m','municipal'],['p','nuts3'],['r','nuts2']]){
 PT[l]=Object.entries(pt[key]).map(([k,d])=>({id:'PT:'+k+':'+l,code:k,n:d.name,country:'PT',level:l,region:'PT:'+(l==='r'?k:d.n2),sub:l==='m'?'PT:'+d.n3:l==='p'?'PT:'+k:'',d,shape:ptGeo[l][k],group:(k.startsWith('2')?'Azores':k.startsWith('3')?'Madeira':'main')}));
 }
 PT.n=[{id:'PT:PT:n',code:'PT',n:'Portugal',country:'PT',level:'n',region:'',sub:'',d:pt.national,shape:null,group:'main'}];PT.c=[];
 units={ES,PT};
}
function allowedCountries(){return codeCountry()==='IB'?['ES','PT']:[codeCountry()];}
function fillFilters(resetRegion=false){
 let countries=allowedCountries(),reg=$('region').value,sub=$('subregion').value;
 if(resetRegion){reg='';sub='';}
 $('region').replaceChildren(new Option('Todas',''));
 for(const c of countries)for(const r of units[c].r)option($('region'),r.region,r.n+' · '+countryNames[c]);
 if([...$('region').options].some(o=>o.value===reg))$('region').value=reg;
 $('subregion').replaceChildren(new Option('Todas',''));
 for(const c of countries)for(const r of units[c].p.filter(r=>!$('region').value||r.region===$('region').value))option($('subregion'),r.sub,r.n);
 if([...$('subregion').options].some(o=>o.value===sub))$('subregion').value=sub;
 const allowReg=!['c','n'].includes(level()), allowSub=level()==='m';
 $('region').disabled=!allowReg;$('subregion').disabled=!allowSub;
 if(!allowReg)$('region').value='';if(!allowSub)$('subregion').value='';
}
function configure(){
 if(level()==='c'&&codeCountry()!=='ES'){$('country').value='ES';fillFilters(true);}
 $('level').querySelector('[value=c]').disabled=codeCountry()==='PT';
 $('metric').querySelector('[value=pct]').disabled=codeCountry()!=='ES';
 if(codeCountry()!=='ES')$('metric').value='abs';
 const ptExterior=codeCountry()==='PT'&&['r','n'].includes(level())&&kind()===2;
 $('ptFilters').hidden=!ptExterior;
 if(!ptExterior)$('dimension').value='total';
 const prev=$('category').value;$('category').replaceChildren();
 const cats=dim()==='edad'?Array.from({length:18},(_,i)=>i===17?['85 e +','85 y más']:[i*5+'-'+(i*5+4),i*5+'–'+(i*5+4)+' años']):dim()==='nacionalidad'?[['Portuguesa','Portuguesa'],['Estrangeira(1)','Extranjera (total)'],['União Europeia (sem Portugal)','UE (sin Portugal)'],['Extra-União Europeia','Fuera de la UE']]:[['Total','Total']];
 for(let [k,n] of cats)option($('category'),k,n);
 if(cats.some(x=>x[0]===prev))$('category').value=prev;
 $('categoryBox').hidden=dim()==='total';
 const sexAvailable=codeCountry()!=='PT'||ptExterior;
 $('sex').disabled=!sexAvailable;if(!sexAvailable)$('sex').value='0';
 $('headInt').textContent=codeCountry()==='ES'?'Interior':'Interior*';
 $('provenance').textContent=codeCountry()==='ES'?'INE España · saldos oficiales y agregaciones':codeCountry()==='PT'?'INE Portugal · 0013179 y Estadísticas Demográficas 2025':'INE España e INE Portugal · cobertura según territorio';
 $('provenance').className='provenance'+(codeCountry()!=='ES'&&kind()===1?' estimated':'');
 const notes=[];
 if(codeCountry()!=='ES'){
  notes.push('Portugal: interior* en NUTS II = residual con ajuste estadístico; no es un dato interior oficial.');
  if(['m','p'].includes(level())&&kind()!==0)notes.push('Portugal no tiene saldo '+(kind()===1?'interior':'exterior')+' a esta escala; los territorios se muestran sin dato.');
  if(sex()!==0&&kind()!==2)notes.push('Portugal: saldo total e interior solo para ambos sexos.');
  if(sex()!==0&&kind()===2&&['m','p'].includes(level()))notes.push('No existe desglose exterior municipal/NUTS III de Portugal.');
  if(dim()!=='total')notes.push('Desglose exterior independiente; no permite calcular el saldo interior ni el total migratorio para este grupo.');
  if(selectedYears().includes(2024))notes.push('Açores 2024: discrepancia de 522 entre suma municipal y saldo regional oficial.');
  if(selectedYears().includes(2025))notes.push('Portugal 2025: datos provisionales.');
 }
 if(codeCountry()!=='ES'&&metric()==='abs')notes.push('Porcentajes disponibles solo para España.');
 if(level()==='c')notes.push('Para filtrar comarcas por provincia, abre España · análisis detallado.');
 $('modeNote').textContent=notes.join(' ');
}
function visibleUnits(){
 return allowedCountries().flatMap(c=>units[c][level()]).filter(r=>(!$('region').value||r.region===$('region').value)&&(!$('subregion').value||r.sub===$('subregion').value));
}
function esAnnual(r,t,y){return total(r.codes.map(k=>es.records[k]?.[1]?.[sex()*15+t*5+y-2021]??null));}
function ptExt(r,y){
 const key=dim()+'|'+(dim()==='total'?'Total':$('category').value)+'|'+['HM','H','M'][sex()];
 return pt.exterior[r.code]?.[key]?.[y-2021]??null;
}
function annual(r,t,y){
 if(r.country==='ES')return esAnnual(r,t,y);
 if(t===2)return (r.level==='r'||r.level==='n')?ptExt(r,y)?.[2]??null:null;
 if(sex()!==0||dim()!=='total')return null;
 if(t===0)return r.d.total?.[y-2021]??null;
 if(r.level==='n')return 0;
 return r.level==='r'?r.d.residual?.[y-2021]??null:null;
}
function population(r,years){
 if(r.country!=='ES'||!years.length)return null;
 const pp=years.map(y=>{let b=r.mem.filter(k=>!(k==='48916'&&y<2024)).map(k=>pop[k]?.[y-2021]??null);return total(b,true)});
 return pp.every(v=>v!=null)?total(pp)/pp.length:null;
}
function raw(r,t,years=selectedYears()){
 return total(years.map(y=>annual(r,t,y)),r.country==='PT');
}
function value(r,t,years=selectedYears()){
 let n=raw(r,t,years);
 if(metric()==='abs')return n;
 let p=population(r,years.filter(y=>annual(r,t,y)!=null));return n==null||!p?null:100*n/p;
}
function shown(n){return n==null?'—':metric()==='pct'?(n>0?'+':'')+n.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' %':fmt(n);}
function classification(r){return countryNames[r.country]+(r.level==='m'&&r.sub?' · '+(units[r.country].p.find(x=>x.sub===r.sub)?.n??''):'');}
function updateRows(){
 rows=visibleUnits().map(r=>({...r,values:[0,1,2].map(t=>value(r,t)),raw:[0,1,2].map(t=>raw(r,t)),dataSource:source(r,kind())}));
}
const positive=['#c9e6d9','#85c8b3','#3c9b83','#126c70'],negative=['#f1d8ce','#e6a99a','#cd7262','#9c382c'];
function color(v){if(v==null)return '#c0c8ce';if(v===0)return '#f9f8f2';let a=Math.abs(v),i=thresholds.findIndex(t=>a<=t);if(i<0)i=3;return (v>0?positive:negative)[i];}
function scale(){
 let a=rows.map(r=>Math.abs(r.values[kind()]??0)).filter(v=>v>0).sort((a,b)=>a-b);
 if($('scaleMode').value==='fixed')thresholds=metric()==='pct'?[.1,.5,1.5]:level()==='m'?[25,100,500]:level()==='p'||level()==='c'?[250,1000,5000]:[1000,5000,20000];
 else {let q=a[Math.floor(.92*(a.length-1))]??1;thresholds=[.15,.4,.75].map(x=>Number((q*x).toPrecision(2)));if(thresholds[0]===0||!(thresholds[0]<thresholds[1]&&thresholds[1]<thresholds[2]))thresholds=[q*.15,q*.4,q*.75];}
 const unit=metric()==='pct'?' %':'',f=x=>x.toLocaleString('es-ES',{maximumFractionDigits:metric()==='pct'?3:1});
 let labs=['0–'+f(thresholds[0])+unit,f(thresholds[0])+'–'+f(thresholds[1])+unit,f(thresholds[1])+'–'+f(thresholds[2])+unit,'>'+f(thresholds[2])+unit];
 $('legend').innerHTML=[...negative.map((c,i)=>[c,'− '+labs[i]]).reverse(),['#f9f8f2','0'],...positive.map((c,i)=>[c,'+ '+labs[i]]),['#c0c8ce','Sin dato']].map(([c,n])=>'<span class="legendItem"><span class="swatch" style="background:'+c+'"></span>'+esc(n)+'</span>').join('');
 $('legendUnit').textContent=(metric()==='pct'?'Saldo / población de referencia (%)':'Saldo en personas')+' · '+($('scaleMode').value==='auto'?'escala adaptativa al ámbito':'escala fija por nivel')+'.';
}
function renderTable(){
 let q=norm($('search').value),s=$('sort').value,t=kind();
 ranked=rows.filter(r=>norm(r.n+' '+r.code+' '+countryNames[r.country]).includes(q)).sort((a,b)=>s==='name'?a.n.localeCompare(b.n,'es'):a.values[t]==null?(b.values[t]==null?a.n.localeCompare(b.n):1):b.values[t]==null?-1:s==='asc'?a.values[t]-b.values[t]:b.values[t]-a.values[t]);
 $('count').textContent=ranked.length.toLocaleString('es-ES')+' territorios · '+Math.min(limit,ranked.length).toLocaleString('es-ES')+' visibles';
 $('rows').innerHTML=ranked.slice(0,limit).map(r=>'<tr data-id="'+esc(r.id)+'" class="'+(r.id===selected?'sel':'')+'"><td><b>'+esc(r.n)+'</b><span class="source-tag">'+esc(classification(r))+'</span></td>'+[1,2,0].map(t=>'<td class="'+(r.values[t]==null?'no-data':r.values[t]<0?'negative':'positive')+'">'+shown(r.values[t])+(r.country==='PT'&&t===1&&r.level==='r'&&r.values[t]!=null?' *':'')+'</td>').join('')+'</tr>').join('');
 for(const tr of $('rows').querySelectorAll('tr'))tr.onclick=()=>select(tr.dataset.id);
 $('more').hidden=ranked.length<=limit;
}
function detail(r){
 if(!r){$('detailTitle').textContent='Detalle territorial';$('detail').textContent='Selecciona un territorio en el mapa o en la tabla para ver sus saldos anuales.';return;}
 $('detailTitle').textContent=r.n;let series=YEARS.map(y=>[y,value(r,kind(),[y])]),max=Math.max(.00001,...series.map(q=>Math.abs(q[1]??0)));
 let cells=[['Interior',1],['Exterior',2],['Total',0]].map(([l,t])=>'<div><small>'+l+(r.country==='PT'&&r.level==='r'&&t===1?'*':'')+'</small><strong class="'+(r.values[t]<0?'negative':'positive')+'">'+shown(r.values[t])+'</strong></div>').join('');
 let extras='';
 if(r.country==='PT'){
  if(['r','n'].includes(r.level)){
   let inout=selectedYears().map(y=>ptExt(r,y));let i=total(inout.map(x=>x?.[0]??null),true),e=total(inout.map(x=>x?.[1]??null),true);
   extras+='<p><b>Migración exterior:</b> '+num(i)+' entradas · '+num(e)+' salidas</p>';
  }
  if(r.level==='r'&&r.values[1]!=null)extras+='<p class="caution">* Interior residual = total − exterior. Incluye ajuste estadístico; no equivale de forma exacta al saldo de migración interior.</p>';
  if(r.level==='n'&&sex()===0&&dim()==='total')extras+='<p class="caution">Saldo interior nacional: 0. Ajuste estadístico residual: '+fmt(total(selectedYears().map(y=>r.d.residual[y-2021]),true))+'.</p>';
  if(['20','200','PT'].includes(r.code)&&selectedYears().includes(2024))extras+='<p class="caution">En 2024, la suma municipal de Açores fue 1.103; el total regional oficial fue 1.625. Diferencia: 522.</p>';
  if(dim()!=='total')extras+='<p class="muted">Categoría: '+esc(selectedText('category'))+'.</p>';
  if(r.values[kind()]==null)extras+='<p class="muted">Sin dato para el indicador, sexo o escala territorial seleccionados.</p>';
 }else{
  if(r.mem.includes('48916')&&selectedYears().some(y=>y<2024))extras+='<p class="muted">Usansolo solo dispone de datos desde 2024; no se imputan los años anteriores.</p>';
  extras+='<p class="mini-link"><a href="espana.html">Abrir el análisis detallado de España</a></p>';
 }
 $('detail').innerHTML='<div class="muted">'+esc(classification(r))+' · '+esc(selectedText('year'))+'</div><p><strong>'+esc(source(r,kind()))+'</strong></p><div class="kpis">'+cells+'</div><h3>Evolución anual del saldo seleccionado</h3><div class="timeline">'+series.map(([y,v])=>'<div class="yearcol"><b>'+shown(v)+'</b><div class="yearbar"><span class="axis"></span>'+(v!=null?'<i style="height:'+(Math.abs(v)/max*48)+'%;bottom:'+(v>=0?50:50-Math.abs(v)/max*48)+'%;background:'+(v<0?'#c16b5d':'#258d78')+'"></i>':'')+'</div>'+y+'</div>').join('')+'</div>'+extras;
}
function select(id){selected=id;detail(rows.find(r=>r.id===id));renderTable();for(const e of $('map').querySelectorAll('.area'))e.classList.toggle('active',e.dataset.id===id);}
function elem(tag,attrs={},parent){let e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(parent)parent.append(e);return e;}
function fit(items,rect){let b=items.map(x=>x.shape[1]),x0=Math.min(...b.map(x=>x[0])),y0=Math.min(...b.map(x=>x[1])),x1=Math.max(...b.map(x=>x[2])),y1=Math.max(...b.map(x=>x[3])),k=Math.min(rect[2]/Math.max(.001,x1-x0),rect[3]/Math.max(.001,y1-y0));return {k,tx:rect[0]+(rect[2]-k*(x1-x0))/2-k*x0,ty:rect[1]+(rect[3]-k*(y1-y0))/2-k*y0};}
function geometryRows(){
 if(level()!=='n')return rows.filter(r=>r.shape).map(r=>({row:r,group:r.group,shape:r.shape}));
 return rows.flatMap(r=>units[r.country].r.filter(x=>x.shape).map(x=>({row:r,group:x.group,shape:x.shape})));
}
function drawMap(force){
 let scope=[codeCountry(),level(),$('region').value,$('subregion').value].join('|');
 if(!force&&scope===lastScope&&view){let lookup=new Map(rows.map(r=>[r.id,r]));for(const e of $('map').querySelectorAll('.area')){let r=lookup.get(e.dataset.id);if(r)e.setAttribute('fill',color(r.values[kind()]));}return;}
 lastScope=scope;$('map').replaceChildren();view=elem('g',{},$('map'));zoom={k:1,x:0,y:0};
 let geo=geometryRows(),main=geo.filter(x=>x.group==='main'),insets=['Canarias','Madeira','Azores'].map(group=>[group,geo.filter(x=>x.group===group)]).filter(x=>x[1].length);
 let chunks=[];
 if(main.length){chunks.push([main,insets.length?[225,18,710,610]:[20,18,910,610]]);let h=Math.min(185,Math.floor(580/insets.length));for(let i=0;i<insets.length;i++){let [name,g]=insets[i],y=18+i*(h+12);elem('rect',{x:10,y,width:210,height:h,rx:5,fill:'#e5eef1',stroke:'#9fb4be'},view);elem('text',{x:20,y:y+15,class:'map-label'},view).textContent=name+' · escala propia';chunks.push([g,[20,y+23,190,h-28]]);}}
 else if(insets.length===1){chunks.push([insets[0][1],[24,24,902,596]]);}
 else if(insets.length){let w=900/insets.length;insets.forEach(([n,g],i)=>{elem('text',{x:24+i*w,y:25,class:'map-label'},view).textContent=n;chunks.push([g,[24+i*w,35,w-15,590]]);});}
 if(!chunks.length){elem('text',{x:475,y:325,'text-anchor':'middle',fill:'#60717b'},view).textContent='No hay geometrías para esta selección';return;}
 for(const [items,rect] of chunks){
  const {k,tx,ty}=fit(items,rect),g=elem('g',{transform:'translate('+tx+' '+ty+') scale('+k+')'},view);
  if(codeCountry()!=='PT'&&level()!=='n'){
   const grp=items[0].group;
   for(const [p,n,s] of meta.special||[]){
    if((['35','38'].includes(p)?'Canarias':'main')!==grp)continue;
    if(!$('region').value||units.ES.p.some(r=>r.code===p&&r.region===$('region').value)){
     if(!$('subregion').value||$('subregion').value==='ES:'+p)elem('path',{d:s[0],fill:'#c0c8ce',stroke:'#9ba7ad','stroke-width':'.35','vector-effect':'non-scaling-stroke','fill-rule':'evenodd'},g);
    }
   }
  }
  for(const item of items){const r=item.row,e=elem('path',{d:item.shape[0],fill:color(r.values[kind()]),'fill-rule':'evenodd',class:'area'+(r.id===selected?' active':''),'data-id':r.id,'aria-label':r.n},g);
   e.addEventListener('pointermove',ev=>{if(drag)return;let v=rows.find(x=>x.id===r.id);if(!v)return;const t=$('tip');t.style.display='block';t.style.left=Math.max(0,Math.min(ev.clientX+12,innerWidth-265))+'px';t.style.top=Math.max(0,Math.min(ev.clientY+12,innerHeight-115))+'px';t.innerHTML='<b>'+esc(v.n)+'</b><br>'+shown(v.values[kind()])+'<br>'+esc(source(v,kind()));});
   e.addEventListener('pointerleave',()=>{$('tip').style.display='none'});e.addEventListener('click',()=>{if(!moved)select(r.id)});
  }
  if(codeCountry()==='IB'&&!$('region').value&&!$('subregion').value&&items[0].group==='main'&&ptGeo.outline)elem('path',{d:ptGeo.outline,fill:'none',stroke:'#304e5a','stroke-width':'.85','vector-effect':'non-scaling-stroke','pointer-events':'none'},g);
 }
}
function applyZoom(){if(view)view.setAttribute('transform','translate('+zoom.x+' '+zoom.y+') scale('+zoom.k+')');}
function zoomAt(f,x=475,y=325){let k=Math.max(1,Math.min(60,zoom.k*f)),r=k/zoom.k;zoom={k,x:x-(x-zoom.x)*r,y:y-(y-zoom.y)*r};if(k===1)zoom={k:1,x:0,y:0};applyZoom();}
function mouse(e){let b=$('map').getBoundingClientRect();return [(e.clientX-b.left)*950/b.width,(e.clientY-b.top)*650/b.height];}
function updateStatus(){
 let has=rows.filter(r=>r.values[kind()]!=null),absent=rows.length-has.length;
 $('status').className=absent?'warn':'';
 $('status').textContent=rows.length.toLocaleString('es-ES')+' territorios · '+has.length.toLocaleString('es-ES')+' con dato'+(absent?' · '+absent.toLocaleString('es-ES')+' sin dato (no se imputan ceros)':'');
 let n=has.filter(r=>r.values[kind()]>0).length,neg=has.filter(r=>r.values[kind()]<0).length,agg=total(has.map(r=>r.raw[kind()]));
 if(metric()==='pct'){let p=total(has.map(r=>population(r,selectedYears().filter(y=>annual(r,kind(),y)!=null))),true);agg=agg==null||!p?null:100*agg/p;}
 $('kpis').innerHTML='<div><small>'+(absent?'Suma de territorios con dato':'Suma del ámbito')+'</small><strong>'+shown(agg)+'</strong></div><div><small>Saldo positivo</small><strong>'+num(n)+'</strong></div><div><small>Saldo negativo</small><strong>'+num(neg)+'</strong></div>';
}
function redraw(force=false){configure();updateRows();scale();renderTable();updateStatus();if(selected){let r=rows.find(r=>r.id===selected);if(!r)selected=null;detail(r);}drawMap(force);}
function csv(s){return '"'+String(s??'').replace(/"/g,'""')+'"';}
function download(){
 const hdr=['País','Nivel','Código','Territorio','Periodo','Sexo','Desglose exterior Portugal','Categoría','Unidad','Saldo total','Saldo interior (PT residual NUTS II)','Saldo exterior','Valor representado','Fuente indicador','Nota'];
 let lines=ranked.map(r=>[countryNames[r.country],selectedText('level'),r.code,r.n,selectedText('year'),selectedText('sex'),r.country==='PT'?selectedText('dimension'):'',r.country==='PT'&&dim()!=='total'?selectedText('category'):'',selectedText('metric'),...r.raw,r.values[kind()],source(r,kind()),r.country==='PT'&&r.level==='r'?'Interior residual incluye ajuste estadístico; 2025 provisional'+(r.code==='20'&&selectedYears().includes(2024)?'; Açores 2024: diferencia oficial vs suma municipal 522':''):r.country==='PT'&&r.level==='n'?'Interior nacional igual a 0; diferencia total-exterior es ajuste':r.country==='PT'&&r.code==='200'&&selectedYears().includes(2024)?'Açores 2024: suma municipal 1103; oficial 1625':''].map(csv).join(';'));
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+hdr.map(csv).join(';')+'\n'+lines.join('\n')],{type:'text/csv;charset=utf-8'}));a.download='atlas_iberico_'+codeCountry()+'_'+level()+'_'+ysel()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function connect(){
 $('country').onchange=()=>{if(codeCountry()!=='ES'&&level()==='c')$('level').value='p';fillFilters(true);selected=null;detail(null);limit=80;redraw(true)};
 $('level').onchange=()=>{if(level()==='c')$('country').value='ES';fillFilters();selected=null;detail(null);limit=80;redraw(true)};
 $('region').onchange=()=>{fillFilters();selected=null;detail(null);redraw(true)};
 $('subregion').onchange=()=>{selected=null;detail(null);redraw(true)};
 for(const id of ['kind','year','sex','metric','dimension','category','scaleMode'])$(id).onchange=()=>redraw();
 $('search').oninput=()=>{limit=80;renderTable()};$('sort').onchange=()=>{limit=80;renderTable()};$('more').onclick=()=>{limit+=100;renderTable()};$('download').onclick=download;
 $('reset').onclick=()=>{zoom={k:1,x:0,y:0};applyZoom()};$('zin').onclick=()=>zoomAt(1.5);$('zout').onclick=()=>zoomAt(1/1.5);
 $('map').addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.18:1/1.18,...mouse(e))},{passive:false});
 $('map').addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={p:mouse(e),x:zoom.x,y:zoom.y};moved=false});
 window.addEventListener('pointermove',e=>{if(!drag)return;let [x,y]=mouse(e),dx=x-drag.p[0],dy=y-drag.p[1];if(Math.abs(dx)+Math.abs(dy)>4)moved=true;if(moved){zoom.x=drag.x+dx;zoom.y=drag.y+dy;applyZoom();$('tip').style.display='none';}});
 window.addEventListener('pointerup',()=>{drag=null});
}
(async()=>{
 $('retry').onclick=()=>location.reload();
 try{
  if(location.protocol==='file:')throw Error('Abre esta edición mediante GitHub Pages o un servidor HTTP local (consulta README.md).');
  let done=0;const get=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path+' · HTTP '+r.status);const j=await r.json();$('loadProgress').value=++done;$('loadMessage').textContent='Cargando archivos: '+done+' de 9';return j;};
  let [esD,popD,metaD,ptD,ptG,m,p,r,c]=await Promise.all(['datos/saldos-69767.json','datos/poblacion-68065.json','cartografia/metadatos.json','datos/portugal-migraciones.json','cartografia/portugal.json','cartografia/municipios.json','cartografia/provincias.json','cartografia/ccaa.json','cartografia/comarcas.json'].map(get));
  es=esD;pop=popD;meta=metaD;pt=ptD;ptGeo=ptG;spGeo={m,p,r,c};build();fillFilters();connect();redraw(true);$('loading').hidden=true;$('atlas').hidden=false;
 }catch(e){console.error(e);$('loadMessage').textContent='No se ha podido iniciar el atlas.';$('loadError').hidden=false;$('loadError').textContent=e.message;$('retry').hidden=false;}
})();
