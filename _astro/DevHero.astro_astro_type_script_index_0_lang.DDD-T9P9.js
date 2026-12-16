import{a as e,i as t,n,o as r,s as i,t as a}from"./kc-runtime.D6ZHPsfG.js";var o=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`,s=`
  precision highp float;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uGrid;
  uniform float uOpacity;
  uniform float uScroll;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float aspect = uResolution.x / uResolution.y;
    vec2 st = vUv - 0.5;
    st.x *= aspect;
    vec2 mouse = uMouse - 0.5;
    mouse.x *= aspect;

    float mouseForce = smoothstep(0.55, 0.0, length(st - mouse));
    vec2 warped = st + normalize(st - mouse + vec2(0.0001)) * mouseForce * 0.04;

    vec2 grid = warped * uGrid;
    vec2 cell = floor(grid);
    vec2 cellUv = fract(grid) - 0.5;

    float t = uTime * 0.4;
    float w1 = sin(cell.x * 0.13 + t) * cos(cell.y * 0.13 + t * 0.85);
    float w2 = sin(length(cell * 0.055) * 3.2 - t * 1.4);
    float w3 = sin((cell.x + cell.y) * 0.09 + t * 0.6);
    float breath = (w1 + w2 * 0.55 + w3 * 0.45) * 0.5 + 0.5;

    float radius = 0.12 * (0.5 + 0.5 * breath + mouseForce * 0.45);
    float dotMask = 1.0 - smoothstep(radius - 0.05, radius + 0.02, length(cellUv));
    float radial = smoothstep(2.5, 0.5, length(st));
    float edge = smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

    float alpha = dotMask * radial * edge * (0.25 + 0.75 * breath + mouseForce * 0.45) * uOpacity;
    alpha *= 1.0 - uScroll * 0.7;
    if (alpha <= 0.001) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;function c(i,c,l={}){let{density:u=65,opacity:d=.42,fadeOnScroll:f=!0}=l,p=t(),m=new c.WebGLRenderer({alpha:!0,antialias:!0});m.setClearColor(0,0),m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.domElement.setAttribute(`aria-hidden`,`true`),m.domElement.style.display=`block`,i.appendChild(m.domElement);let h=new c.Scene,g=new c.OrthographicCamera(-1,1,1,-1,.1,10);g.position.z=1;let _={uResolution:{value:new c.Vector2(1,1)},uMouse:{value:new c.Vector2(.5,.5)},uTime:{value:0},uGrid:{value:u},uOpacity:{value:d},uScroll:{value:0},uColor:{value:new c.Color(e(i).ink)}},v=new c.ShaderMaterial({vertexShader:o,fragmentShader:s,uniforms:_,transparent:!0,depthWrite:!1}),y=new c.PlaneGeometry(2,2);h.add(new c.Mesh(y,v));let b=()=>{let e=i.clientWidth,t=i.clientHeight;e&&t&&(m.setSize(e,t),_.uResolution.value.set(e,t),T.renderOnce())},x=.5,S=.5,C=e=>{let t=i.getBoundingClientRect();t.width&&t.height&&(x=(e.clientX-t.left)/t.width,S=1-(e.clientY-t.top)/t.height)},w=()=>{f&&(_.uScroll.value=Math.min(window.scrollY/(window.innerHeight||800),1))},T=a(i,(e,t)=>{if(!p){_.uTime.value=t;let r=_.uMouse.value;r.set(n(r.x,x,3.5,e),n(r.y,S,3.5,e))}m.render(h,g)}),E=new ResizeObserver(b);E.observe(i),b(),p||window.addEventListener(`pointermove`,C,{passive:!0}),window.addEventListener(`scroll`,w,{passive:!0});let D=r(()=>{_.uColor.value.setStyle(e(i).ink),T.renderOnce()});return()=>{T.dispose(),E.disconnect(),D(),window.removeEventListener(`pointermove`,C),window.removeEventListener(`scroll`,w),y.dispose(),v.dispose(),m.dispose(),m.domElement.remove()}}var l=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.querySelectorAll(`[data-dev-hero]:not([data-bound])`).forEach(e=>{e.dataset.bound=``;let t=e.querySelector(`[data-dots]`);t&&c(t,i);let n=JSON.parse(e.dataset.titles||`[]`),r={base:e.querySelector(`[data-base]`),ext:e.querySelector(`[data-ext]`),role:e.querySelector(`[data-role]`)},a=async(e,t,n=50)=>{if(!e)return;let r=e.textContent??``;for(let t=r.length;t>=0;t--)e.textContent=r.slice(0,t),await new Promise(e=>setTimeout(e,n/2));for(let r=1;r<=t.length;r++)e.textContent=t.slice(0,r),await new Promise(e=>setTimeout(e,n))};if(n.length>1&&!l){let t=0;window.setInterval(()=>{if(document.hidden)return;t=(t+1)%n.length;let e=n[t];a(r.base,e.base),a(r.ext,e.ext),a(r.role,e.role)},Number(e.dataset.interval)||4500)}window.matchMedia(`(hover: none)`).matches&&e.classList.add(`is-revealed`);let o=e.querySelector(`[data-tip]`);if(!o)return;document.body.appendChild(o);let s=e=>{o.querySelector(`[data-tip-cat]`).textContent=e.dataset.cat??``,o.querySelector(`[data-tip-name]`).textContent=e.dataset.name??``,o.querySelector(`[data-tip-desc]`).textContent=e.dataset.desc??``},u=(e,t)=>{let n=o.getBoundingClientRect(),r=e+16,i=t+16;r+n.width>window.innerWidth-12&&(r=e-n.width-14),i+n.height>window.innerHeight-12&&(i=t-n.height-14),o.style.transform=`translate3d(${Math.max(12,Math.round(r))}px, ${Math.max(12,Math.round(i))}px, 0)`},d=()=>o.classList.add(`is-visible`),f=()=>o.classList.remove(`is-visible`);e.addEventListener(`pointerover`,e=>{let t=e.target.closest(`.dvhr__pill`);t&&(s(t),u(e.clientX,e.clientY),d())}),e.addEventListener(`pointermove`,e=>{e.target.closest(`.dvhr__pill`)?u(e.clientX,e.clientY):f()}),e.addEventListener(`pointerleave`,f),e.addEventListener(`focusin`,e=>{let t=e.target.closest(`.dvhr__pill`);if(!t)return;s(t);let n=t.getBoundingClientRect();u(n.left,n.bottom),d()}),e.addEventListener(`focusout`,f),document.addEventListener(`keydown`,e=>e.key===`Escape`&&f())});