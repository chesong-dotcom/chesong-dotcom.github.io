import{t as e}from"./rolldown-runtime-BrVfq_k5.js";import{o as t,s as n}from"./sfx-BdQKH-TL.js";import{n as r,r as i}from"./main3d-BZjCg6ax.js";import{aboutClosed as a,aboutOpened as o,renderAbout as s,t as c}from"./sections-CgBKkEJq.js";import{initWork as l,t as u}from"./work--9gz4Zdp.js";import{initAsk as d,t as f}from"./ask-xn4zLBHA.js";var p=e((()=>{n(),i(),c(),u(),f(),t.registerPlugin(r),s(document.querySelector(`[data-panel="about"]`)),l(document.getElementById(`work`)),d(document.querySelector(`[data-panel="ask"]`));var e=Math.cos(Math.PI/6),p=.5,m=(t,n,r)=>[(t-n)*e,(t+n)*p-r],h=e=>e.toFixed(2),g=e=>e.map(e=>m(...e).map(h).join(`,`)).join(` `);function _(e,t,n,r,i,a,{cls:o=``,tone:s=``,fill:c={}}={}){let l=[[e,t,n+a],[e+r,t,n+a],[e+r,t+i,n+a],[e,t+i,n+a]],u=[[e+r,t,n],[e+r,t+i,n],[e+r,t+i,n+a],[e+r,t,n+a]],d=[[e,t+i,n],[e+r,t+i,n],[e+r,t+i,n+a],[e,t+i,n+a]],f=e=>c[e]?` style="fill:${c[e]}"`:``;return`<g class="box ${s?`t-`+s:``} ${o}">
    <polygon class="f-top" points="${g(l)}"${f(`top`)}/>
    <polygon class="f-x" points="${g(u)}"${f(`x`)}/>
    <polygon class="f-y" points="${g(d)}"${f(`y`)}/>
  </g>`}var v=(e,t)=>`<polygon points="${g(e)}" ${t}/>`,y=(e,t,n,r,i,a)=>v([[e,t,i],[e+n,t,i],[e+n,t+r,i],[e,t+r,i]],a),b=(e,t,n,r,i=0,a=.14,o=1.2)=>y(e-o*.4,t-o*.2,n+o,r+o*1.6,i,`class="shadow" fill="#2b2a28" fill-opacity="${a}"`),x=([e,t,n],r,i)=>{let[a,o]=m(e,t,n);return`<ellipse cx="${h(a)}" cy="${h(o)}" rx="${r[0]}" ry="${r[1]}" ${i}/>`};function S(e,[t,n,r]){let[i,a]=m(t,n,r),o=e.length*2.9+8;return`<g class="label" transform="translate(${h(i)} ${h(a)})">
    <rect x="${-o/2}" y="-3.6" width="${o}" height="7.2" rx="3.6"/>
    <text>${e}</text>
  </g>`}function C(e,t,n,r){return`<g class="zone" data-zone="${e}" tabindex="0" role="button" aria-label="${t}">
    <g class="zone-body">${n}</g>
    ${S(t.toUpperCase(),r)}
  </g>`}var w=(e,t,n,r)=>{let[i,a]=m(...t),[o,s]=m(...n);return`<linearGradient id="${e}" gradientUnits="userSpaceOnUse" x1="${h(i)}" y1="${h(a)}" x2="${h(o)}" y2="${h(s)}">
    ${r.map(([e,t,n])=>`<stop offset="${e}" stop-color="${t}" stop-opacity="${n}"/>`).join(``)}
  </linearGradient>`},T=[[0,`#3a3833`,.11],[1,`#3a3833`,0]],[ee,te]=m(53,10,28.5),E=`Song Bot`,D=(e,t,n)=>[[t,n],[-n,t],[-t,-n],[n,-t]][e];function O(e,t,n,r=20){let i=[];for(let a=0;a<r;a++){let o=a/r*Math.PI*2,s=Math.cos(o)*t,c=Math.sin(o)*t;i.push(n===`x`?[e[0],e[1]+s,e[2]+c]:[e[0]+s,e[1],e[2]+c])}return i}function ne(e){let t=[[[-1,-2,0,2.4,1.5,.8],`foot`,`leg-a`],[[-1,.5,0,2.4,1.5,.8],`foot`,`leg-b`],[[-.3,-1.65,.8,.8,.8,2.4],`joint`,`leg-a`],[[-.3,.85,.8,.8,.8,2.4],`joint`,`leg-b`],[[-1.2,-1.7,3.2,2.4,3.4,1.8],`shell`,`bot-top`],[[-.35,-.4,5,.8,.8,1.6],`joint`,`bot-top`],[[-1.8,-2,6.6,4,4,.55],`bill`,`bot-top`],[[-1.6,-1.9,7.15,3.8,3.8,2.5],`shell`,`bot-top`],[[-1.1,-2.35,7.9,1.5,.45,1.7],`ear`,`bot-top`],[[-1.1,1.9,7.9,1.5,.45,1.7],`ear`,`bot-top`]].map(([[t,n,r,i,a,o],s,c])=>{let[l,u]=D(e,t,n),[d,f]=D(e,t+i,n+a),p=Math.min(l,d),m=Math.min(u,f),h=Math.abs(d-l),g=Math.abs(f-u);return{key:p+h/2+m+g/2+(r+o/2)*2,grp:c,svg:_(p,m,r,h,g,o,{cls:`bot-`+s})}});if(e<2){let n=e===0?`x`:`y`,r=e===0?[2.22,0,8.35]:[0,2.22,8.35],i=O(r,1.15,n),a=O(r,.62,n),o=O(e===0?[2.23,-.25,8.6]:[.25,2.23,8.6],.2,n,10);t.push({key:17.3+.01,grp:`bot-top`,svg:`<polygon class="bot-eye-ring" points="${g(i)}"/><polygon class="bot-eye" points="${g(a)}"/><polygon class="bot-shine" points="${g(o)}"/>`})}return t.sort((e,t)=>e.key-t.key),t.map(e=>`<g class="${e.grp}">${e.svg}</g>`).join(``)}var k=document.getElementById(`room`);k.innerHTML=`
  <defs>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9"/></filter>
    <filter id="softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="wallShadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0.6" dy="1.4" stdDeviation="0.7" flood-color="#2b2a28" flood-opacity="0.18"/>
    </filter>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="#8ee6a0" flood-opacity="1"/>
    </filter>
    ${w(`aoFloorL`,[0,50,0],[10,50,0],T)}
    ${w(`aoFloorB`,[50,0,0],[50,10,0],T)}
    ${w(`aoCornerL`,[0,0,35],[0,12,35],T)}
    ${w(`aoCornerB`,[0,0,35],[12,0,35],T)}
    ${w(`wallFadeL`,[0,50,0],[0,50,70],[[0,`#3a3833`,.08],[.5,`#3a3833`,0]])}
    ${w(`wallFadeB`,[50,0,0],[50,0,70],[[0,`#3a3833`,.08],[.5,`#3a3833`,0]])}
    ${w(`glass`,[16,0,24],[38,0,54],[[0,`#dfe8ee`,1],[1,`#f7fafb`,1]])}
    <radialGradient id="lampGlow" gradientUnits="userSpaceOnUse" cx="${h(ee)}" cy="${h(te)}" r="16">
      <stop offset="0" stop-color="#ffd9a0" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g id="world">
    <!-- 바닥과 벽 -->
    ${_(-4,-4,-4,104,104,4,{cls:`floor`})}
    ${_(-4,-4,0,4,104,70,{cls:`wall`})}
    ${_(0,-4,0,100,4,70,{cls:`wall`})}

    <!-- 벽의 음영: 모서리와 바닥 가까운 쪽이 살짝 어둡게 -->
    ${v([[0,0,0],[0,100,0],[0,100,70],[0,0,70]],`fill="url(#wallFadeL)"`)}
    ${v([[0,0,0],[100,0,0],[100,0,70],[0,0,70]],`fill="url(#wallFadeB)"`)}
    ${v([[0,0,0],[0,12,0],[0,12,70],[0,0,70]],`fill="url(#aoCornerL)"`)}
    ${v([[0,0,0],[12,0,0],[12,0,70],[0,0,70]],`fill="url(#aoCornerB)"`)}

    <!-- 걸레받이 -->
    ${_(0,0,0,.6,100,2.2,{cls:`trim`})}
    ${_(.6,0,0,99.4,.6,2.2,{cls:`trim`})}

    <!-- 창문 (틀 + 유리 + 창턱) -->
    ${_(15,0,23,24,.5,32,{cls:`frame`})}
    ${v([[16,.55,24],[38,.55,24],[38,.55,54],[16,.55,54]],`fill="url(#glass)"`)}
    ${v([[27,.6,24],[27.4,.6,24],[27.4,.6,54],[27,.6,54]],`class="mullion"`)}
    ${_(14.5,0,22.2,25,2.2,.8,{cls:`frame`})}

    <!-- 바닥 음영 + 창문으로 들어온 빛 -->
    ${y(0,0,10,100,0,`fill="url(#aoFloorL)"`)}
    ${y(0,0,100,10,0,`fill="url(#aoFloorB)"`)}
    ${v([[22,22,0],[44,22,0],[56,54,0],[34,54,0]],`class="sunpatch" filter="url(#softer)"`)}

    <!-- 러그 -->
    ${b(28,42,46,40,0,.05,.6)}
    ${_(28,42,0,46,40,.5,{cls:`rug`})}

    <!-- 바닥 그림자 -->
    <g filter="url(#soft)">
      ${b(48,2,44,20,0,.1,2)}
      ${b(64,26,11,11,.5,.18)}
      ${b(6,84,8,8,0,.16)}
    </g>

    <!-- 식물 (창가 반대편 구석) -->
    ${_(6,84,0,8,8,9,{cls:`pot`})}
    ${x([10,88,15],[5.2,4.6],`class="leaf l3"`)}
    ${x([8.5,90,19],[4.2,3.8],`class="leaf l2"`)}
    ${x([11.5,87,21.5],[3.6,3.4],`class="leaf l1"`)}

    ${C(`about`,`About`,`
      <g filter="url(#wallShadow)">
        ${_(0,28,44,9,36,1.5,{cls:`wood`})}
        ${_(0,31,45.5,6,3,9,{tone:`dark`})}
        ${_(0,34.2,45.5,6,2.5,7.5,{cls:`book2`})}
        ${_(0,36.9,45.5,6,1.8,8.4,{cls:`book3`})}
        ${_(0,52,45.5,6,9,3,{cls:`book2`})}
        ${_(0,28,57,9,36,1.5,{cls:`wood`})}
        ${_(0,44,58.5,5,6,6,{cls:`frame`})}
        ${_(0,70,22,1,16,20,{cls:`frame`})}
        ${_(0,88,26,1,8,11,{cls:`frame`})}
      </g>
      ${v([[1.05,71.5,23.5],[1.05,84.5,23.5],[1.05,84.5,40.5],[1.05,71.5,40.5]],`class="photo"`)}
      ${v([[1.05,89.2,27.2],[1.05,94.8,27.2],[1.05,94.8,35.8],[1.05,89.2,35.8]],`class="photo p2"`)}
      ${v([[5.05,45,59.5],[5.05,49,59.5],[5.05,49,63.5],[5.05,45,63.5]],`class="photo p2"`)}
    `,[0,46,70])}

    ${C(`work`,`Work`,`
      ${_(48,2,0,2,20,26,{cls:`deskleg`})}
      ${_(90,2,0,2,20,26,{cls:`deskleg`})}
      ${_(48,2,26,44,20,2.5,{cls:`desk`})}
      ${y(48,2,44,20,28.52,`fill="url(#lampGlow)" class="lamp-light"`)}
      <g filter="url(#soft)">
        ${b(68,3.5,4,3,28.55,.2,1.5)}
        ${b(63.5,11.5,13,5,28.55,.12,.8)}
        ${b(51,7,5,5,28.55,.18,.8)}
      </g>
      ${_(69,4,28.5,3,2,5,{tone:`dark`})}
      ${_(60,4,33.5,22,1.5,14,{tone:`dark`})}
      ${v([[60.8,5.52,34.3],[81.2,5.52,34.3],[81.2,5.52,46.7],[60.8,5.52,46.7]],`class="screen-face"`)}
      ${_(64,12,28.5,12,4,.6,{cls:`keys`})}
      ${_(78,13,28.5,2.6,2.6,3.2,{cls:`mug`})}
      <!-- 장식용 램프 (따뜻한 빛) -->
      ${_(51,7,28.5,4,4,.8,{tone:`dark`})}
      ${_(52.6,8.6,29.3,.8,.8,14,{tone:`dark`})}
      ${_(50,7.4,43.3,9,3.2,1.2,{tone:`dark`})}
      ${x([54.5,9,43.2],[3.2,.9],`class="bulb"`)}
    `,[71,5,55])}

    <!-- 책상에 앉아 있는 나 (시안: 낮은 똥머리, 남색 반팔 원피스, 키보드 위 두 팔) -->
    <g class="me" id="me">
      ${_(68.5,30.5,0,2,2,14,{tone:`dark`})}
      ${_(64,26,14,11,11,3,{cls:`chair`})}
      ${_(65.8,18.6,28.6,1.6,6.6,1.4,{cls:`skin`})}
      ${_(71.8,18.6,28.6,1.6,6.6,1.4,{cls:`skin`})}
      ${_(65.4,24.6,27.4,2.4,4,2.4,{cls:`dress`})}
      ${_(71.4,24.6,27.4,2.4,4,2.4,{cls:`dress`})}
      ${_(66.2,27.6,17,6.6,5.4,10,{cls:`dress`})}
      ${_(65.4,27.8,26.4,8.2,5,3.8,{cls:`dress`})}
      ${_(68.3,29.2,30.2,2.4,2.4,1.8,{cls:`skin`})}
      ${_(67.4,28.3,31.6,4.2,4.4,4.8,{cls:`hair`})}
      ${x([69.5,33.3,33.6],[1.9,1.7],`class="bun"`)}
      ${x([69.5,32.9,34.5],[.9,.45],`class="hair-tie"`)}
      ${_(64,36,15,11,1.5,11,{cls:`chair`})}
    </g>

    <!-- Song AI: 바닥을 돌아다니는 로봇 (위치는 아래 코드가 움직입니다) -->
    <g class="zone" data-zone="ask" tabindex="0" role="button" aria-label="Ask ${E}">
      <g id="bot">
        <g class="zone-body">
          ${x([0,0,0],[3.6,1.9],`class="shadow" fill="#2b2a28" fill-opacity="0.18" filter="url(#soft)"`)}
          <g class="bot-hop">
            ${[0,1,2,3].map(e=>`<g class="bot-h" data-h="${e}"${e===1?``:` style="display:none"`}>${ne(e)}</g>`).join(``)}
          </g>
        </g>
        <g transform="scale(0.6667)">${S(`ASK `+E.toUpperCase(),[0,0,19])}</g>
      </g>
    </g>
  </g>`;var re=document.getElementById(`world`),A={x:0,y:0,w:100,h:100},ie=()=>k.setAttribute(`viewBox`,`${A.x} ${A.y} ${A.w} ${A.h}`),j=()=>k.clientWidth/k.clientHeight||16/9;function ae(e,t){let n=j(),r=e.width+t*2,i=e.height+t*2;return r/i>n?i=r/n:r=i*n,{x:e.x+e.width/2-r/2,y:e.y+e.height/2-i/2,w:r,h:i}}var M=()=>{let e=re.getBBox();return ae({x:e.x,y:e.y-6,width:e.width,height:e.height+14},8)},oe=()=>{let[t,n]=m(71,5.52,40.5),r=j(),i=12.4/(1+r*p/e)*.85,a=i*r;return{x:t-a/2,y:n-i/2,w:a,h:i}},N={},P={p:0},F=null;function se(e){let t=k.querySelector(`[data-zone="${e}"]`).getBBox(),n=.5;if(e===`ask`){let[e,r]=m(G.x,G.y,0);t={x:e-8,y:r-20,width:16,height:22},n=.34}let r=ae(t,10),i=M().w*n;if(r.w<i){let e=i/r.w,t=r.x+r.w/2,n=r.y+r.h/2;r={w:r.w*e,h:r.h*e,x:t-r.w*e/2,y:n-r.h*e/2}}return j()>1&&(r.x+=r.w*(e===`about`?.3:.12)),r}var I=()=>F?se(F):M();function L(){let e=P.p;if(e<=0)Object.assign(A,N);else{let t=oe(),n=N.w*(t.w/N.w)**+e,r=n*(N.h/N.w),i=(N.w-n)/(N.w-t.w),a=N.x+N.w/2,o=N.y+N.h/2,s=t.x+t.w/2,c=t.y+t.h/2;A.w=n,A.h=r,A.x=a+(s-a)*i-n/2,A.y=o+(c-o)*i-r/2}ie()}Object.assign(N,M()),L();var R=document.querySelector(`.scene`),z=document.getElementById(`panel`),B=[...k.querySelectorAll(`.zone`)],V=null,H=!1;B.forEach(e=>{e.addEventListener(`pointerenter`,()=>e.classList.add(`is-hot`)),e.addEventListener(`pointerleave`,()=>e.classList.remove(`is-hot`)),e.addEventListener(`focus`,()=>e.classList.add(`is-hot`)),e.addEventListener(`blur`,()=>e.classList.remove(`is-hot`)),e.addEventListener(`click`,()=>Q(e.dataset.zone)),e.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),Q(e.dataset.zone))})}),document.querySelectorAll(`[data-go]`).forEach(e=>e.addEventListener(`click`,t=>{t.preventDefault(),Q(e.dataset.go)}));var U=document.getElementById(`bot`),ce=U.querySelector(`.bot-hop`),le=[...U.querySelectorAll(`.bot-h`)],W=k.querySelector(`[data-zone="ask"]`),G={x:34,y:70,h:1},ue={x:[20,84],y:[46,88]},K=(e,t)=>e+Math.random()*(t-e),q=null;function J(){let[e,t]=m(G.x,G.y,0);U.setAttribute(`transform`,`translate(${h(e)} ${h(t)}) scale(1.5)`)}function Y(e){G.h=e,le.forEach((t,n)=>t.style.display=n===e?``:`none`)}function X(){if(H||!z.hidden)return;q?.kill();let e=K(...ue.x),n=K(...ue.y),r=e-G.x,i=n-G.y;q=t.timeline({onComplete:X}),q.call(()=>{Y(r>=0?0:2),U.classList.add(`walking`)}).to(G,{x:e,duration:Math.abs(r)/9+.01,ease:`none`,onUpdate:J}).call(()=>Y(i>=0?1:3)).to(G,{y:n,duration:Math.abs(i)/9+.01,ease:`none`,onUpdate:J}).call(()=>{U.classList.remove(`walking`),Y(Math.random()<.5?0:1)}).to({},{duration:K(1.2,3.2)})}function Z(){q?.kill(),q=null,U.classList.remove(`walking`),Y(+(G.x-G.y>10))}function de(){H||t.fromTo(ce,{y:0},{y:-1.6,duration:.18,ease:`power2.out`,yoyo:!0,repeat:3})}W.addEventListener(`pointerenter`,Z),W.addEventListener(`pointerleave`,()=>z.hidden&&X()),J();function Q(e){if(e===`work`){$(!1);let e=document.getElementById(`work`).offsetTop;window.scrollTo({top:e,behavior:H?`auto`:`smooth`})}else fe(e)}function fe(e){window.scrollY>0&&(window.scrollTo({top:0,behavior:`auto`}),r.update(),V?.getTween?.()?.progress(1)),z.hidden=!1,z.dataset.mode=e,z.scrollTop=0,e===`about`?requestAnimationFrame(o):a(),z.querySelectorAll(`[data-panel]`).forEach(t=>t.hidden=t.dataset.panel!==e),document.body.style.overflow=`hidden`,B.forEach(t=>t.classList.toggle(`is-hot`,t.dataset.zone===e)),e===`ask`&&(Z(),de()),F=e,R.classList.add(`is-zoomed`),pe(1.1,!H),z.querySelector(`.panel-close`).focus({preventScroll:!0})}function $(e=!0){z.hidden||(z.hidden=!0,a(),document.body.style.overflow=``,B.forEach(e=>e.classList.remove(`is-hot`)),F=null,R.classList.remove(`is-zoomed`),pe(.9,e&&!H),setTimeout(X,900))}function pe(e,n){let r=I();n?t.to(N,{...r,duration:e,ease:`power3.inOut`,onUpdate:L,overwrite:!0}):(t.killTweensOf(N),Object.assign(N,r),L())}z.querySelector(`.panel-close`).addEventListener(`click`,()=>$()),document.addEventListener(`keydown`,e=>e.key===`Escape`&&$());var me=t.matchMedia();me.add(`(prefers-reduced-motion: no-preference)`,()=>{H=!1;let e=t.timeline({scrollTrigger:{trigger:R,start:`top top`,end:`+=140%`,scrub:.6,pin:!0,invalidateOnRefresh:!0,onUpdate:e=>R.classList.toggle(`is-diving`,e.progress>.02)}});V=e.scrollTrigger,e.to(P,{p:1,ease:`power1.in`,duration:1,onUpdate:L}).to(`.hint`,{opacity:0,duration:.2},0).to(`.screen-fill`,{opacity:1,duration:.25},.8);let n=t.to(`#me`,{y:-.5,duration:1.8,ease:`sine.inOut`,yoyo:!0,repeat:-1});return t.delayedCall(.8,X),()=>{n.kill(),Z(),t.set(`#me`,{clearProps:`all`}),V=null,R.classList.remove(`is-diving`)}}),me.add(`(prefers-reduced-motion: reduce)`,()=>{H=!0,P.p=0,L(),Z(),J()}),window.addEventListener(`resize`,()=>{t.killTweensOf(N),Object.assign(N,I()),L()})}));export default p();