import{n as e,r as t,t as n}from"./glass-core.DYrj56oT.js";var r=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,i=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;      // canvas size, px
uniform vec4 uCover;    // uv scale.xy, uv offset.xy (object-fit: cover)
uniform vec4 uLens;     // centre.xy, half size.xy (px)
uniform float uRadius;
uniform float uRefr;    // 0–1
uniform float uDisp;    // 0–1
uniform float uHigh;    // 0–1
uniform float uBlur;    // px
uniform float uScale;   // device pixels per CSS px

vec3 scene(vec2 px) {
  vec2 uv = px / uRes * uCover.xy + uCover.zw;
  // Past the picture's edge, mirror it (clamping would smear the last row into streaks).
  uv = 1.0 - abs(1.0 - mod(uv, 2.0));
  return texture2D(uTex, uv).rgb;
}

float sdRound(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 blurred(vec2 px, float rad) {
  if (rad < 0.5) return scene(px);
  vec3 acc = scene(px) * 2.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7853982;
    acc += scene(px + vec2(cos(a), sin(a)) * rad);
  }
  return acc / 10.0;
}

void main() {
  vec2 p = vUv * uRes;
  vec2 c = uLens.xy;
  vec2 hb = uLens.zw;
  float r = min(uRadius, min(hb.x, hb.y));
  vec2 rel = p - c;
  float d = sdRound(rel, hb, r);
  vec3 bg = scene(p);

  // Soft shadow under the lens, a little below it.
  float sd = sdRound(rel - vec2(0.0, 14.0 * uScale), hb, r);
  float shadow = (1.0 - smoothstep(-8.0 * uScale, 34.0 * uScale, sd)) * step(0.0, d);
  bg *= 1.0 - 0.38 * shadow;

  if (d > 1.0) { gl_FragColor = vec4(bg, 1.0); return; }

  // Outward normal of the outline.
  vec2 e = vec2(1.0, 0.0);
  vec2 n = vec2(sdRound(rel + e.xy, hb, r) - sdRound(rel - e.xy, hb, r), sdRound(rel + e.yx, hb, r) - sdRound(rel - e.yx, hb, r));
  n = length(n) > 1e-4 ? normalize(n) : vec2(0.0);

  float bevel = max(6.0 * uScale, min(hb.x, hb.y) * 0.55);
  float t = clamp(-d / bevel, 0.0, 1.0);          // 0 at the rim, 1 where the bevel ends
  float edge = pow(1.0 - t, 1.7);                 // steep at the rim, flat inside

  // Magnify the middle, then bend the bevel outwards (it reaches past the rim).
  float zoom = 1.0 + 0.24 * uRefr;
  vec2 target = c + rel / zoom + n * edge * bevel * 1.9 * uRefr;
  vec2 off = target - p;

  float k = uDisp * 0.14;
  float rb = uBlur * uScale;
  vec3 col;
  col.r = blurred(p + off * (1.0 + k), rb).r;
  col.g = blurred(p + off, rb).g;
  col.b = blurred(p + off * (1.0 - k), rb).b;

  // Volume: a touch brighter, a thin lit rim, a highlight on the top-left slope,
  // a darker bottom-right edge.
  vec2 L = normalize(vec2(-0.6, -0.8));
  float lit = max(0.0, dot(n, L));     // edges facing the light
  float away = max(0.0, dot(n, -L));
  float rim = 1.0 - smoothstep(0.0, 2.2 * uScale, abs(d + 1.2 * uScale));
  col = col * 1.03 + 0.015;
  col += uHigh * (rim * (0.35 + 0.65 * lit) + edge * lit * 0.22);
  col *= 1.0 - edge * away * 0.22;

  float a = clamp(0.5 - d, 0.0, 1.0);
  gl_FragColor = vec4(mix(bg, col, a), 1.0);
}`,a=new WeakMap,o=(e,t)=>e!==void 0&&e!==``&&!Number.isNaN(Number(e))?Number(e):t;function s(e){let t=e.dataset;return{x:o(t.x,50),y:o(t.y,50),width:o(t.w,260),height:o(t.h,340),radius:o(t.r,32),refraction:o(t.refraction,70),dispersion:o(t.dispersion,40),highlight:o(t.highlight,80),blur:o(t.blur,0)}}function c(o){let c=a.get(o);if(c)return c;let l=o.querySelector(`.lg-lens__gl`),u=o.querySelector(`.lg-lens__glass`),d=o.querySelector(`.lg-lens__img`);if(!l||!u)return null;let f=s(o),p=new n(f.x,16,.62),m=new n(f.y,16,.62),h=new n(1,18,.45),g=new n(1,18,.45),_=()=>Math.min(f.width,(o.clientWidth||f.width)*.86),v=()=>Math.min(f.height,(o.clientHeight||f.height)*.86),y=()=>{u.style.left=`${p.value}%`,u.style.top=`${m.value}%`,u.style.width=`${_()}px`,u.style.height=`${v()}px`,u.style.borderRadius=`${f.radius}px`,u.style.scale=`${h.value.toFixed(4)} ${g.value.toFixed(4)}`},b=l.getContext(`webgl`,{antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0}),x=null,S=!1,C=()=>{};if(b){let e=(e,t)=>{let n=b.createShader(e);return b.shaderSource(n,t),b.compileShader(n),b.getShaderParameter(n,b.COMPILE_STATUS)?n:null},t=e(b.VERTEX_SHADER,r),n=e(b.FRAGMENT_SHADER,i),a=t&&n?b.createProgram():null;if(a&&t&&n&&(b.attachShader(a,t),b.attachShader(a,n),b.linkProgram(a)),a&&b.getProgramParameter(a,b.LINK_STATUS)){b.useProgram(a),b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),b.STATIC_DRAW);let e=b.getAttribLocation(a,`aPos`);b.enableVertexAttribArray(e),b.vertexAttribPointer(e,2,b.FLOAT,!1,0,0);let t=b.createTexture();b.bindTexture(b.TEXTURE_2D,t),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE);let n=e=>b.getUniformLocation(a,e),r=n(`uRes`),i=n(`uCover`),s=n(`uLens`),c=n(`uRadius`),u=n(`uRefr`),d=n(`uDisp`),y=n(`uHigh`),w=n(`uBlur`),T=n(`uScale`),E=1,D=1,O=null;C=()=>{if(!x)return;let e=o.getBoundingClientRect();if(!e.width||!e.height)return;let t=Math.min(window.devicePixelRatio||1,2),n=Math.round(e.width*t),a=Math.round(e.height*t);if((l.width!==n||l.height!==a)&&(l.width=n,l.height=a),b.viewport(0,0,n,a),O!==x||x instanceof HTMLCanvasElement){try{b.texImage2D(b.TEXTURE_2D,0,b.RGBA,b.RGBA,b.UNSIGNED_BYTE,x)}catch{o.classList.remove(`is-gl`);return}O=x,E=x.naturalWidth||x.width||1,D=x.naturalHeight||x.height||1}let C=n/a,k=E/D,A=k>C?C/k:1,j=k>C?1:k/C;b.uniform2f(r,n,a),b.uniform4f(i,A,j,(1-A)/2,(1-j)/2),b.uniform4f(s,p.value/100*n,m.value/100*a,_()*h.value*t/2,v()*g.value*t/2),b.uniform1f(c,f.radius*t),b.uniform1f(u,f.refraction/100),b.uniform1f(d,f.dispersion/100),b.uniform1f(y,f.highlight/100),b.uniform1f(w,f.blur),b.uniform1f(T,t),b.drawArrays(b.TRIANGLE_STRIP,0,4),S||(S=!0,o.classList.add(`is-gl`))}}}let w=!1,T=()=>{y(),w||(w=!0,requestAnimationFrame(()=>{w=!1,C()}))},E=e=>{if(typeof e==`string`){let t=new Image;t.crossOrigin=`anonymous`,t.decoding=`async`,t.onload=()=>{x=t,T()},t.src=e,d&&(d.src=e)}else e instanceof HTMLImageElement&&!e.complete?e.addEventListener(`load`,()=>E(e),{once:!0}):(x=e,T())},D=[p,m,h,g],O=!1,k=()=>{O||(t()?(D.forEach(e=>e.snap()),T()):(O=!0,e(e=>(D.forEach(t=>t.step(e)),y(),C(),!D.every(e=>e.resting)||(D.forEach(e=>e.snap()),y(),C(),O=!1,!1)))))},A=e=>{let t=o.clientWidth||1,n=_()/2/t*100;return Math.min(100-n,Math.max(n,e))},j=e=>{let t=o.clientHeight||1,n=v()/2/t*100;return Math.min(100-n,Math.max(n,e))},M=(e,t)=>{let n=A(e),r=j(t),i=Math.abs(n-p.target),a=Math.abs(r-m.target);p.target=n,m.target=r,f.x=n,f.y=r,h.velocity+=Math.min(i,6)*.35-Math.min(a,6)*.15,g.velocity+=Math.min(a,6)*.35-Math.min(i,6)*.15,k(),o.dispatchEvent(new CustomEvent(`lens-move`,{detail:{x:n,y:r}}))},N=null,P=e=>{let t=o.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*100,y:(e.clientY-t.top)/t.height*100}};o.addEventListener(`pointerdown`,e=>{if(e.button!==0||e.target.closest(`a, button, input, textarea, select, [contenteditable]`))return;let t=P(e),n=u.contains(e.target);N={id:e.pointerId,ox:n?p.target-t.x:0,oy:n?m.target-t.y:0},o.setPointerCapture?.(e.pointerId),o.classList.add(`is-dragging`),n||M(t.x,t.y),e.preventDefault()}),o.addEventListener(`pointermove`,e=>{if(!N||e.pointerId!==N.id)return;let t=P(e);M(t.x+N.ox,t.y+N.oy)});let F=()=>{N=null,o.classList.remove(`is-dragging`)};o.addEventListener(`pointerup`,F),o.addEventListener(`pointercancel`,F),u.addEventListener(`keydown`,e=>{let t=e.shiftKey?8:2,n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];n&&(e.preventDefault(),M(p.target+n[0],m.target+n[1]))}),new ResizeObserver(()=>{p.snap(A(p.target)),m.snap(j(m.target)),T()}).observe(o);let I={set(e){Object.assign(f,e),(e.x!==void 0||e.y!==void 0)&&(p.snap(A(f.x)),m.snap(j(f.y))),T()},get:()=>({...f,x:p.target,y:m.target}),setSource:E,redraw:T};return a.set(o,I),y(),d&&E(d),I}var l=!1;function u(){if(l||typeof document>`u`)return;l=!0;let e=()=>document.querySelectorAll(`[data-lg-lens]`).forEach(e=>c(e));document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,e,{once:!0}):e(),document.addEventListener(`astro:page-load`,e)}u();