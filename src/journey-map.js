import { COAST } from './assets/nz-coast.js';
import { WORLD_COASTS } from './assets/world-coasts.js';
import { WORLD_OVERVIEW } from './assets/world-overview.js';

export const LANDMARKS = {
  'Cape Rēinga':[172.68,-34.43],Auckland:[174.76,-36.85],Tongariro:[175.6,-39.2],Wellington:[174.78,-41.29],Bluff:[168.33,-46.6],
  'Arthur’s Pass':[171.56,-42.94],'Aoraki / Mount Cook':[170.14,-43.6],'Lindis Pass':[169.64,-44.59],Wānaka:[169.14,-44.7],Piopiotahi:[167.93,-44.67],
  Gisborne:[178.02,-38.66],Ōpōtiki:[177.29,-38.01],Whakatāne:[176.99,-37.96],Tauranga:[176.17,-37.69],Coromandel:[175.5,-36.76],
  Queenstown:[168.66,-45.03],Arrowtown:[168.83,-44.94],Cromwell:[169.2,-45.04],Alexandra:[169.39,-45.25],Dunedin:[170.5,-45.87],
  Rotorua:[176.25,-38.14],Taupō:[176.07,-38.69],Whanganui:[175.05,-39.93],'New Plymouth':[174.08,-39.06],
  Picton:[174,-41.28],'Marlborough Sounds':[174.1,-41.2],Nelson:[173.28,-41.27],Kahurangi:[172.55,-41.12],Westport:[171.6,-41.75],
  Hamilton:[175.28,-37.79],Cambridge:[175.47,-37.89],Waitomo:[175.1,-38.26],Raglan:[174.87,-37.8],Kāwhia:[174.83,-38.07],
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
export function projectCoordinate(lon,lat){return {x:30+(lon-165)*55,y:30+(-33.7-lat)*65};}
const pointFor=(name,mark)=>LANDMARKS[name]?projectCoordinate(...LANDMARKS[name]):Number.isFinite(mark?.lon)&&Number.isFinite(mark?.lat)?projectCoordinate(mark.lon,mark.lat):{x:425,y:480};
function pointOnRoute(route,mark){
  if(route?.country&&route.country!=='nz'&&Number.isFinite(mark?.lon)){
    return foreignProject(route,mark.lon,mark.lat);
  } return pointFor(mark.name,mark);
}
function foreignBounds(route){const fixed={au:[112,154,-44,-10],jp:[129,146,30,46],uk:[-9,2,49,61]}[route.country];if(fixed)return fixed;const rings=WORLD_COASTS[route.country]||[],pts=rings.flat();const all=[...pts,...route.landmarks.map(m=>[m.lon,m.lat])],xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);return [Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)];}
function foreignProject(route,lon,lat){const [minX,maxX,minY,maxY]=foreignBounds(route),pad=70,w=710,h=760;return{x:pad+(lon-minX)/(maxX-minX||1)*w,y:100+(maxY-lat)/(maxY-minY||1)*h};}
function foreignPath(route,ring){return path(ring.map(([lon,lat])=>foreignProject(route,lon,lat)))+'Z';}
const path=points=>points.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
const coastPaths=COAST.map(r=>path(r.map(p=>projectCoordinate(...p)))+'Z');
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const legStops={
  'travel-nz':[[[175.28,-37.79],[175.6,-39.2],[175.61,-40.35]],[[174,-41.28],[173.69,-42.4]],[[170.48,-44.0],[169.2,-44.7]],[[168.35,-46.41]]],
  'cape-to-bluff':[[[173.26,-35.13],[173.95,-35.72],[174.45,-36.42]],[[175.28,-37.79],[175.24,-38.34],[175.39,-38.89]],[[175.81,-39.48],[175.61,-40.35],[175.02,-40.85]],[[174,-41.28],[173.69,-42.4],[172.63,-43.53],[170.48,-44.0],[169.2,-44.7],[168.66,-45.03],[168.35,-46.41]]],
  alpine:[[[171.61,-43.32],[170.5,-44.0]],[[170.09,-44.25],[169.97,-44.48]],[[169.54,-44.75]],[[168.66,-45.03],[167.72,-45.41],[168.0,-44.99]]],
  'east-coast':[[[177.82,-38.45],[177.47,-38.15]],[],[[176.74,-37.89]],[[175.85,-37.38],[175.55,-37.14]]],
  'southern-lakes':[[],[[169.02,-45.0]],[],[[169.86,-45.44],[170.04,-45.8]]],
  volcanic:[[[176.37,-38.34]],[[175.81,-39.01]],[[175.35,-39.61]],[[174.3,-39.59],[174.12,-39.43]]],
  'top-south':[[],[[173.73,-41.29]],[[172.93,-41.09]],[[172.25,-41.46],[171.92,-41.61]]],
  waikato:[[],[[175.32,-38.0]],[[175.17,-38.07],[175.01,-37.93]],[[174.8,-37.97]]],
};
export function routeGeometry(route){return route.landmarks.slice(1).map((mark,i)=>[pointOnRoute(route,route.landmarks[i]),...((!route.country||route.country==='nz')?(legStops[route.id]?.[i]||[]).map(p=>projectCoordinate(...p)):[]),pointOnRoute(route,mark)]);}
function along(points,fraction){
  const lengths=points.slice(1).map((p,i)=>distance(points[i],p));
  const target=lengths.reduce((a,b)=>a+b,0)*fraction;let walked=0;
  for(let i=0;i<lengths.length;i++){if(walked+lengths[i]>=target){const t=(target-walked)/(lengths[i]||1);return {point:{x:mix(points[i].x,points[i+1].x,t),y:mix(points[i].y,points[i+1].y,t)},prior:points.slice(0,i+1)};}walked+=lengths[i];}
  return {point:points.at(-1),prior:points.slice(0,-1)};
}
export function routeProgress(route,km=0){
  const score=clamp(Number(km)||0,0,700),geometry=routeGeometry(route),marks=route.landmarks;
  let index=marks.findIndex(m=>score<=m.km)-1;index=clamp(index,0,geometry.length-1);
  const t=clamp((score-marks[index].km)/(marks[index+1].km-marks[index].km),0,1);
  const pos=along(geometry[index],t);
  return {point:pos.point,trail:[...geometry.slice(0,index).flat(),...pos.prior,pos.point]};
}
export const scorePosition=(route,km)=>routeProgress(route,km).point;
export const routeProgressPosition=scorePosition;

const wildlifeShapes=[
  '<path d="M16 66 8 81 30 75 37 63" fill="#344f42"/><ellipse cx="44" cy="50" rx="25" ry="19" fill="#254f4a"/><path d="M25 47q21-19 35 1L38 64Z" fill="#4d7970"/><circle cx="64" cy="31" r="14" fill="#1d3938"/><path d="m75 29 18 5-18 4" fill="#37392c"/><circle cx="68" cy="28" r="2" fill="#f9ebc5"/><circle cx="66" cy="45" r="5" fill="#f1edcf"/><circle cx="61" cy="46" r="4" fill="#f1edcf"/><path d="m40 66-4 12m14-12 1 11" stroke="#b59d65" stroke-width="3"/>',
  '<path d="M41 56C1 48 0 16 15 11L42 45 26 6Q42-1 48 8L49 43 58 7Q75 8 77 19L57 47 86 31Q96 44 80 57L57 65Z" fill="#d5b17d" stroke="#4c5140" stroke-width="2"/><ellipse cx="49" cy="63" rx="15" ry="18" fill="#5a5141"/><circle cx="59" cy="55" r="11" fill="#3b453a"/><path d="m66 54 12 3-10 3" fill="#d4b674"/><path d="m51 53 13-5m-18 17 13 3" stroke="#f3e7c2" stroke-width="3"/><circle cx="61" cy="53" r="2" fill="#fff"/>',
  '<path d="M18 62 8 86 35 77" fill="#3b4e43"/><ellipse cx="43" cy="53" rx="25" ry="25" fill="#e9e9cf"/><path d="M19 54q5-31 34-26L57 56Z" fill="#4b6c66"/><path d="M22 44q20-14 29 9L29 69Z" fill="#627d6b"/><circle cx="61" cy="29" r="14" fill="#40655d"/><path d="m73 29 13 4-13 3" fill="#b45b49"/><circle cx="64" cy="27" r="3" fill="#b46745"/><circle cx="64" cy="27" r="1" fill="#162c28"/><path d="m40 77-3 9m15-12 1 10" stroke="#c47761" stroke-width="3"/>',
  '<ellipse cx="42" cy="53" rx="29" ry="23" fill="#365f68"/><path d="M17 49q14-24 36-8L42 66Z" fill="#587a57"/><path d="M55 54q-6-24 8-32 19 2 14 29" fill="#304a78"/><path d="m72 29 20 9-21 7Z" fill="#ca5b45"/><path d="m62 24 11 2 3 8-12-2Z" fill="#c75843"/><circle cx="67" cy="29" r="2" fill="#182f34"/><path d="m33 73-3 15-10 2m31-17 1 15 11 2" fill="none" stroke="#d76e54" stroke-width="4"/>',
  '<ellipse cx="47" cy="60" rx="27" ry="25" fill="#7d9151"/><path d="M22 53 10 87 36 78" fill="#536e44"/><ellipse cx="57" cy="33" rx="23" ry="24" fill="#a0ae66"/><ellipse cx="49" cy="31" rx="10" ry="12" fill="#d1ce8b"/><ellipse cx="66" cy="31" rx="10" ry="12" fill="#d1ce8b"/><circle cx="49" cy="31" r="3" fill="#293b2e"/><circle cx="66" cy="31" r="3" fill="#293b2e"/><path d="m53 39 5 10 5-10" fill="#a59c65"/><path d="m26 57 9 3m-8 7 11 3m2-18 5 5m-7 14 9 4m15-13 7 4" stroke="#b9be72" stroke-width="3"/>',
  '<path d="M24 59Q2 64 6 84 18 72 36 71" fill="#7d8960"/><ellipse cx="49" cy="58" rx="27" ry="13" fill="#899568"/><path d="M68 55q11-16 25-4l-3 11-22 5" fill="#a3aa76"/><path d="m27 48 5-8 5 6 5-10 6 8 7-10 5 10 8-6 2 8" fill="#d7ce91"/><path d="m34 64-11 13-9-1m42-10 7 13 11 1m-37-25-10-12-8 2m43 10 12-10 8 4" fill="none" stroke="#899568" stroke-width="5"/><circle cx="83" cy="51" r="2" fill="#233c2c"/><path d="m35 54 4 2m6-4 3 2m7 1 4 2m-13 6 5 1" stroke="#c5bf83" stroke-width="2"/>',
];
export function wildlifeIcon(bandIndex=0){return `<svg viewBox="0 0 100 100" aria-hidden="true">${wildlifeShapes[clamp(Number(bandIndex)||0,0,5)]}</svg>`;}
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 5V-12" stroke="#a99c66" stroke-width="2"/><path d="m0-26 10 18H5l8 13h-26l8-13h-5Z" fill="#294d37" stroke="#73905a" stroke-width=".7"/><path d="M0-23V1" stroke="#698259" stroke-width=".7"/></g>`;
const mountain=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="m-21 12 19-40 24 40Z" fill="#758372"/><path d="m-2-28 24 40H-2Z" fill="#435c51"/><path d="m-10-11 8-17 11 19-9-4-3 5-3-5Z" fill="#e4dfbb"/></g>`;
function inside(x,y,ring){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;}return hit;}
function terrain(){
  let out='',seed=81;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  for(let i=0;i<1500;i++){const lon=166+rand()*12.6,lat=-34.3-rand()*12.6;if(COAST.some(r=>inside(lon,lat,r))){const p=projectCoordinate(lon,lat);out+=tree(p.x.toFixed(1),p.y.toFixed(1),(.26+rand()*.32).toFixed(2));}}
  for(let i=0;i<35;i++){const t=i/34,lon=mix(167.5,172.5,t)+(rand()-.5)*.4,lat=mix(-45.55,-41.6,t);const p=projectCoordinate(lon,lat);out+=mountain(p.x,p.y,.55+rand()*.45);}
  for(const [lon,lat]of [[175.56,-39.28],[175.63,-39.12],[174.06,-39.3],[176.83,-38.8]]){const p=projectCoordinate(lon,lat);out+=mountain(p.x,p.y,.8);}
  for(const [lon,lat,rx,ry,angle]of [[175.9,-38.8,8,11,-20],[176.27,-38.08,6,6,0],[169.13,-44.54,4,14,30],[168.53,-45.0,4,17,-28],[167.82,-45.3,6,13,20],[170.18,-43.95,4,11,-10],[170.54,-43.87,4,12,10]]){const p=projectCoordinate(lon,lat);out+=`<ellipse cx="${p.x}" cy="${p.y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${p.x} ${p.y})" fill="#57918d" stroke="#a7bba1" stroke-width=".8"/>`;}
  return out;
}
function landmarkIcon(name){
  if(/Cape|Bluff/.test(name))return '<path d="m-5 0 2-23h6L6 0Z" fill="#dfdbc0"/><path d="M-6-23H6v-5H-6Z" fill="#b1684b"/><path d="M-8-28 0-34l8 6Z" fill="#b1684b"/><path d="M-4-15H5v5H-4Z" fill="#ad6548"/>';
  if(/Auckland/.test(name))return '<path d="M-1 1v-42M-4-18h8M-5-23h10" stroke="#ddd9b9" stroke-width="2"/><path d="M-16 0v-15h7V0m16 0v-12h6V0" fill="#80977b"/>';
  if(/Mount|Pass|Tongariro|Piopiotahi/.test(name))return mountain(0,-5,.75);
  if(/Sounds|Picton|Wānaka|Rotorua|Taupō/.test(name))return '<path d="M-14-2q14 9 28 0l-4 8H-9Z" fill="#dfd6ad"/><path d="M0-26v25m-2-22-12 18h12m4-16 11 16H2" stroke="#dfd6ad" stroke-width="1" fill="#d5c795"/>';
  if(/Kahurangi|Waitomo|Raglan|Kāwhia/.test(name))return tree(0,0,.8);
  return '<path d="M-16 0v-13h9V0m2 0v-21H5V0m3 0v-10h8V0" fill="#b6b495" stroke="#71836c"/><path d="M-7-21-1-26 6-21" fill="#b27c51"/><path d="M-1-16v3m-12 3v3m25 0v3" stroke="#f0d998" stroke-width="2"/>';
}
function svgMarkup(){return `<svg class="journey-svg" viewBox="0 0 850 960" role="img" aria-label="Map of New Zealand, with the North Island northeast of the South Island and Rakiura to the south">
  <defs><linearGradient id="land-shade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6c8053"/><stop offset=".5" stop-color="#3f6749"/><stop offset="1" stop-color="#2b513c"/></linearGradient><radialGradient id="ocean"><stop stop-color="#234a47"/><stop offset="1" stop-color="#0a292d"/></radialGradient><pattern id="ocean-hatch" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M4 23q7-4 14 0m11 1 7-2" fill="none" stroke="#a9b79a" opacity=".1" stroke-width=".7"/></pattern><clipPath id="nz-land">${coastPaths.map(d=>`<path d="${d}"/>`).join('')}</clipPath><filter id="trail-glow"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
  <rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#ocean)"/><rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#ocean-hatch)"/>
  <g class="coastal-water">${coastPaths.map(d=>`<path d="${d}" fill="none" stroke="#81a492" stroke-width="28" opacity=".05"/><path d="${d}" fill="none" stroke="#81a492" stroke-width="12" opacity=".08"/>`).join('')}</g>
  ${coastPaths.map(d=>`<path d="${d}" transform="translate(0 5)" fill="#071f22"/><path d="${d}" fill="url(#land-shade)" stroke="#97a278" stroke-width="1.1"/>`).join('')}
  <g clip-path="url(#nz-land)">${terrain()}</g>
  <g class="sea-labels"><text x="255" y="350" transform="rotate(-22 255 350)">TASMAN SEA</text><text x="590" y="690" transform="rotate(-22 590 690)">SOUTH PACIFIC OCEAN</text></g>
  <g class="ambient-wildlife" transform="translate(500 265) scale(.38)">${wildlifeShapes[0]}</g><g class="ambient-wildlife" transform="translate(230 715) scale(.42)">${wildlifeShapes[4]}</g><g class="ambient-wildlife" transform="translate(480 490) scale(.35)">${wildlifeShapes[5]}</g>
  <g class="compass" transform="translate(125 145)"><path d="M0-36 7-7 0 0-7-7ZM0 36 7 7 0 0-7 7Z" fill="#a8b99a"/><path d="m-27 0 20-5 7 5-7 5Zm54 0L7-5 0 0l7 5Z" fill="#688778"/><circle r="15" fill="none" stroke="#76917e" stroke-width=".5"/><text y="-45" text-anchor="middle">N</text></g>
  <g id="foreign-coast"></g><g id="route-layer"></g><g id="marker-layer"></g><g id="traveller" class="traveller"><circle r="18" fill="#edbd65" opacity=".16"/><g class="traveller-art"><circle r="7" fill="#edbd65" stroke="#fff2bc" stroke-width="1.5"/><path d="m0-4 3 7-3-1-3 1Z" fill="#183a2c"/></g></g>
  </svg><div class="map-caption"><span class="map-caption-kicker">THE ROAD AHEAD</span><strong></strong><span class="map-caption-distance"></span></div><div class="map-reward"></div><p class="map-a11y" aria-live="polite"></p>`;}
const escapeText=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function cameraBounds(route,focus){
  if(!focus)return [0,0,850,960];
  const points=routeGeometry(route).flat(),xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const width=Math.max(360,maxX-minX+180),height=Math.max(350,maxY-minY+170);
  return [(minX+maxX-width)/2,(minY+maxY-height)/2,width,height];
}
export function createJourneyMap(host){
  host.innerHTML=svgMarkup();
  const svg=host.querySelector('svg'),routes=svg.querySelector('#route-layer'),markers=svg.querySelector('#marker-layer'),foreign=svg.querySelector('#foreign-coast'),traveller=svg.querySelector('#traveller'),reward=host.querySelector('.map-reward'),a11y=host.querySelector('.map-a11y');
  let previousRoute=null,previousKm=0,frame=0,lastFocus=null,currentBand=null,flightTimer=0;
  const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function drawRoute(route,focus){
    const box=cameraBounds(route,focus);svg.setAttribute('viewBox',box.join(' '));
    const full=path(routeGeometry(route).flat());
    const overseas=route.country&&route.country!=='nz';
    foreign.innerHTML=overseas?`<rect x="-2000" y="-2000" width="5000" height="5000" class="foreign-ocean"/>${(WORLD_COASTS[route.country]||[]).map(r=>`<path class="foreign-land" d="${foreignPath(route,r)}"/>`).join('')}`:'';
    svg.setAttribute('aria-label',overseas?`Illustrated map of ${{au:'Australia',jp:'Japan',uk:'United Kingdom'}[route.country]} route`:'Illustrated map of Aotearoa New Zealand');
    routes.innerHTML=`<path d="${full}" class="route-underlay"/><path d="${full}" class="route-future"/><path class="route-glow"/><path class="route-gold"/>`;
    const scale=Math.max(.6,box[2]/650),labels=[];
    markers.innerHTML=route.landmarks.map((m,i)=>{
      const p=pointOnRoute(route,m);let labelY=p.y-30*scale;
      while(labels.some(l=>Math.abs(l.x-p.x)<145*scale&&Math.abs(l.y-labelY)<32*scale))labelY-=34*scale;
      labels.push({x:p.x,y:labelY});const left=p.x>box[0]+box[2]*.7;const dx=left?-12:12;
      return `<g class="map-marker" data-km="${m.km}"><path d="M${p.x} ${p.y}L${p.x} ${labelY}" class="label-leader"/><g transform="translate(${p.x} ${p.y}) scale(${scale})">${landmarkIcon(m.name)}<circle r="4"/><text x="${dx}" y="${(labelY-p.y)/scale}" text-anchor="${left?'end':'start'}">${escapeText(m.name)}</text><text class="marker-distance" x="${dx}" y="${(labelY-p.y)/scale+14}" text-anchor="${left?'end':'start'}">${m.km===0?'DEPARTURE':`${m.km} KM`}</text></g></g>`;
    }).join('');
    host.querySelector('.map-caption strong').textContent=route.name;
  }
  function paint(route,km){
    const current=routeProgress(route,km),d=path(current.trail);
    routes.querySelector('.route-gold').setAttribute('d',d);routes.querySelector('.route-glow').setAttribute('d',d);
    traveller.setAttribute('transform',`translate(${current.point.x} ${current.point.y})`);
    const art=traveller.querySelector('.traveller-art');
    art.innerHTML=currentBand==null?'<circle r="7" fill="#edbd65" stroke="#fff2bc" stroke-width="1.5"/><path d="m0-4 3 7-3-1-3 1Z" fill="#183a2c"/>':`<g transform="translate(-19 -19) scale(.38)">${wildlifeShapes[currentBand]}</g>`;
    markers.querySelectorAll('.map-marker').forEach(m=>m.classList.toggle('reached',km>=Number(m.dataset.km)));
    host.querySelector('.map-caption-distance').textContent=`${Math.round(km)} / 700 GAME KM`;
    host.dataset.km=String(Math.round(km));previousKm=km;
  }
  function showReward(band){reward.innerHTML=band==null?'':`${wildlifeIcon(band)}<span>A WILD ENCOUNTER<strong>${['Tūī','Pīwakawaka','Kererū','Takahē','Kākāpō','Tuatara'][band]}</strong></span>`;}
  function update({route,km=0,band=null,travellerBand=null,animate=false,focus=false}={}){
    if(!route?.landmarks)return;cancelAnimationFrame(frame);
    const target=clamp(Number(km)||0,0,700),same=previousRoute?.id===route.id;currentBand=travellerBand==null?null:clamp(Number(travellerBand),0,5);host.dataset.traveller=currentBand==null?'none':['tui','fantail','kereru','takahe','kakapo','tuatara'][currentBand];
    if(!same||lastFocus!==focus){drawRoute(route,focus);lastFocus=focus;}
    const canMove=animate&&same&&target>previousKm&&!reduced();
    if(!canMove){paint(route,target);showReward(band);previousRoute=route;a11y.textContent=`${route.name}: ${target} kilometres travelled.`;host.dataset.animating='false';return;}
    const start=previousKm,started=performance.now(),duration=1600+Math.min(600,(target-start)*5);showReward(null);host.dataset.animating='true';
    const step=now=>{const t=clamp((now-started)/duration,0,1),eased=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;paint(route,mix(start,target,eased));if(t<1)frame=requestAnimationFrame(step);else{showReward(band);previousRoute=route;a11y.textContent=`${route.name}: ${target} kilometres travelled.`;host.dataset.animating='false';}};
    frame=requestAnimationFrame(step);
  }
  function cancelFlight(){clearTimeout(flightTimer);host.querySelector('.flight-overlay')?.remove();}
  function flight({destinationId,onComplete}={}){cancelFlight();if(reduced()){onComplete?.();return;}const dest={au:[134,-25,'Australia'],jp:[138,36,'Japan'],uk:[-2,54,'United Kingdom']}[destinationId];if(!dest){onComplete?.();return;}const p=([lon,lat])=>[20+(lon+180)/360*760,30+(90-lat)/180*400],from=p([174,-41]),to=p(dest),cx=(from[0]+to[0])/2,cy=Math.min(from[1],to[1])-90;const rings=WORLD_OVERVIEW.map(r=>`<path d="${r.map(([lon,lat],i)=>`${i?'L':'M'}${p([lon,lat]).join(' ')}`).join(' ')}Z"/>`).join('');const overlay=document.createElement('div');overlay.className='flight-overlay';overlay.innerHTML=`<span>LEAVING AOTEAROA → ${dest[2].toUpperCase()}</span><svg viewBox="0 0 800 460" aria-label="Flight from New Zealand to ${dest[2]}"><g class="world-coasts">${rings}</g><path class="flight-arc" d="M${from} Q${cx} ${cy} ${to}"/><circle cx="${from[0]}" cy="${from[1]}" r="5"/><circle cx="${to[0]}" cy="${to[1]}" r="5"/><text x="${from[0]+8}" y="${from[1]+16}">NZ</text><text x="${to[0]+8}" y="${to[1]+16}">${dest[2]}</text><g class="flight-aircraft"><path d="M16 0 3-4-8-16-13-16-6-3-16-3-21-9-24-9-21 0-24 9-21 9-16 3-6 3-13 16-8 16 3 4Z" fill="#edc369" stroke="#173c36" stroke-width="1"/><animateMotion dur="2.5s" fill="freeze" rotate="auto" path="M${from} Q${cx} ${cy} ${to}"/></g></svg><button type="button" class="quiet flight-skip">Skip flight</button>`;host.append(overlay);overlay.querySelector('.flight-skip').addEventListener('click',()=>{cancelFlight();onComplete?.();});flightTimer=setTimeout(()=>{overlay.remove();onComplete?.();},2600);}
  return{update,flight,cancelFlight,destroy(){cancelAnimationFrame(frame);cancelFlight();host.innerHTML='';}};
}
