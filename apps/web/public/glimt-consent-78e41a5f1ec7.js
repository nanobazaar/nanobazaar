var U=/^[a-z][a-z0-9-]{1,39}$/,H=/^[a-z][a-z0-9_-]{0,47}$/;var V=/^(?:account|admin|api|auth|book|booking|bookings|callback|checkout|clients?|customers?|dashboard|edit|invites?|login|magic|orders?|password|patients?|private|profile|reset|share|sign-in|signin|sso|tokens?|users?|verify)$/i,st=/^[a-z0-9][a-z0-9._~-]{0,47}$/i,lt=/^\d+$|\d{6}|[a-f0-9]{12}|[A-Za-z0-9_]{20}|\.{2}|^(?:eyJ|sk_|pk_)/i,at=t=>t&&st.test(t)&&!lt.test(t)?t:null;function ct(t){let n=t.split(/[?#]/,1)[0];if(!n.startsWith("/")||n.length>2048)return"/:other";let l=n.split("/").filter(Boolean),o=[];for(let i of l){if(o.length>=6||o.join("/").length+i.length>144){o.push(":other");break}if(!at(i)||i===":id"||i===":other"){o.push(i===":other"?i:":id");break}if(o.push(i),V.test(i)){l.length>o.length&&o.push(":id");break}}return"/"+o.join("/")}var Z=t=>t.match(/^#glimt-check=([a-f0-9]{64})$/)?.[1],q=/^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,gt=20,dt=5;function ut(t){return t===ct(t)&&/^\/[A-Za-z0-9._~/-]*$/.test(t)&&!t.split("/").some(n=>n===":id"||n===":other"||V.test(n))}function K(t){if(!t||typeof t!="object"||Array.isArray(t))return null;let n=Object.entries(t);if(n.length>gt)return null;let l={};for(let[o,i]of n.sort(([s],[g])=>s<g?-1:s>g?1:0)){if(!ut(o)||!Array.isArray(i)||i.length>dt||!i.every(g=>typeof g=="string"&&H.test(g)))return null;let s=[...new Set(i)].sort();if(s.length!==i.length)return null;l[o]=s}return l}var Y="glimt:client";function O(){return navigator.globalPrivacyControl===!0||navigator.doNotTrack==="1"}var mt=864e5,$="http://www.w3.org/2000/svg",Q=`@layer glimt-consent {
.glimt-consent, .glimt-consent-settings {
  --_bg: #fff;
  --_fg: #1f2328;
  --_border: rgb(31 35 40 / 0.16);
  --_button-bg: #fff;
  --_button-fg: #1f2328;
  --_button-border: #1f2328;
  --_accent: #086354;
  --_on-accent: #fff;
  --_focus: #0969da;
  --_shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  --_chip-bg: rgb(255 255 255 / 0.68);
  --_chip-bg-hover: rgb(255 255 255 / 0.94);
  --_chip-fg: #1f2328;
  --_chip-border: rgb(31 35 40 / 0.14);
  --_chip-border-hover: rgb(31 35 40 / 0.24);
  color-scheme: light;
}
.glimt-consent[data-theme="dark"], .glimt-consent-settings[data-theme="dark"] {
  --_bg: #18181b;
  --_fg: #f4f4f5;
  --_border: rgb(255 255 255 / 0.14);
  --_button-bg: #27272a;
  --_button-fg: #f4f4f5;
  --_button-border: rgb(255 255 255 / 0.3);
  --_accent: #0f766e;
  --_on-accent: #fff;
  --_focus: #60a5fa;
  --_shadow: 0 12px 32px rgb(0 0 0 / 0.5);
  --_chip-bg: rgb(24 24 27 / 0.52);
  --_chip-bg-hover: rgb(24 24 27 / 0.92);
  --_chip-fg: #e4e4e7;
  --_chip-border: rgb(255 255 255 / 0.14);
  --_chip-border-hover: rgb(255 255 255 / 0.24);
  color-scheme: dark;
}
.glimt-consent {
  position: fixed; z-index: var(--glimt-consent-z, 2147483000);
  inset-inline: var(--glimt-consent-inset, 1rem); bottom: var(--glimt-consent-inset, 1rem);
  max-width: var(--glimt-consent-width, 34rem); margin-inline: auto; box-sizing: border-box;
  max-height: calc(100% - 2 * var(--glimt-consent-inset, 1rem)); overflow-y: auto; overflow-wrap: anywhere;
  padding: 1rem 1.25rem; border-radius: var(--glimt-consent-radius, 0.75rem);
  background: var(--glimt-consent-bg, var(--_bg)); color: var(--glimt-consent-fg, var(--_fg));
  border: 1px solid var(--glimt-consent-border, var(--_border));
  box-shadow: var(--glimt-consent-shadow, var(--_shadow)); font: inherit; font-size: 0.9375rem; line-height: 1.5;
}
.glimt-consent[hidden], .glimt-consent-settings[hidden] { display: none; }
.glimt-consent__title { margin: 0 0 0.5rem; font-size: 1.125rem; line-height: 1.3; font-weight: 700; text-wrap: balance; outline: none; }
.glimt-consent__body, .glimt-consent__state { margin: 0 0 0.75rem; }
.glimt-consent__body { white-space: pre-line; text-wrap: pretty; }
.glimt-consent__actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.glimt-consent__button {
  flex: 1 1 7.5rem; box-sizing: border-box; min-height: 2.75rem; padding: 0.5rem; cursor: pointer; font: inherit; font-weight: 600;
  border-radius: var(--glimt-consent-button-radius, 0.5rem);
  border: 1px solid var(--glimt-consent-button-border, var(--_button-border));
  background: var(--glimt-consent-button-bg, var(--_button-bg)); color: var(--glimt-consent-button-fg, var(--_button-fg));
}
.glimt-consent--initial .glimt-consent__accept {
  background: var(--glimt-consent-accent, var(--_accent)); border-color: var(--glimt-consent-accent, var(--_accent));
  color: var(--glimt-consent-on-accent, var(--_on-accent));
}
.glimt-consent__link {
  flex-basis: 100%; color: var(--glimt-consent-link, inherit); font-size: 0.875rem;
  text-align: center; text-decoration: underline; text-underline-offset: 0.15em;
}
@media (max-width: 24rem) {
  .glimt-consent { inset-inline: var(--glimt-consent-inset, 0.5rem); padding: 0.875rem; font-size: 0.875rem; }
}
.glimt-consent__button:focus-visible, .glimt-consent__link:focus-visible,
.glimt-consent-settings:focus-visible, .glimt-consent__title:focus-visible {
  outline: 2px solid var(--glimt-consent-focus, var(--_focus)); outline-offset: 2px;
}
.glimt-consent-settings {
  position: fixed; z-index: var(--glimt-consent-z, 2147483000);
  left: var(--glimt-consent-inset, 0.75rem); bottom: var(--glimt-consent-settings-bottom, 0.75rem);
  display: inline-flex; align-items: center; box-sizing: border-box;
  height: 1.875rem; min-width: 1.875rem; max-width: calc(100vw - 2 * var(--glimt-consent-inset, 0.75rem));
  padding: 0 0.4375rem; margin: 0; cursor: pointer; font: inherit; font-size: 0.75rem; line-height: 1;
  border-radius: 9999px;
  border: 1px solid var(--glimt-consent-settings-border, var(--glimt-consent-border, var(--_chip-border)));
  background: var(--glimt-consent-settings-bg, var(--glimt-consent-bg, var(--_chip-bg)));
  color: var(--glimt-consent-fg, var(--_chip-fg));
  opacity: var(--glimt-consent-settings-opacity, 0.48);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  transition: opacity 180ms ease, background-color 180ms ease, border-color 180ms ease, padding 200ms ease;
}
.glimt-consent-settings__icon {
  display: block; flex: none; width: 0.875rem; height: 0.875rem;
  fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round;
}
.glimt-consent-settings__label {
  max-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; opacity: 0; margin-left: 0;
  transition: max-width 200ms ease, opacity 160ms ease, margin-left 200ms ease;
}
.glimt-consent-settings:focus-visible {
  opacity: 1; padding-right: 0.6875rem;
  background: var(--glimt-consent-settings-bg-hover, var(--glimt-consent-bg, var(--_chip-bg-hover)));
  border-color: var(--glimt-consent-settings-border-hover, var(--glimt-consent-border, var(--_chip-border-hover)));
  color: var(--glimt-consent-fg, var(--_fg));
}
.glimt-consent-settings:focus-visible .glimt-consent-settings__label {
  max-width: 16rem; opacity: 1; margin-left: 0.375rem;
}
@media (hover: hover) {
  .glimt-consent-settings:hover {
    opacity: 1; padding-right: 0.6875rem;
    background: var(--glimt-consent-settings-bg-hover, var(--glimt-consent-bg, var(--_chip-bg-hover)));
    border-color: var(--glimt-consent-settings-border-hover, var(--glimt-consent-border, var(--_chip-border-hover)));
    color: var(--glimt-consent-fg, var(--_fg));
  }
  .glimt-consent-settings:hover .glimt-consent-settings__label {
    max-width: 16rem; opacity: 1; margin-left: 0.375rem;
  }
}
@media (pointer: coarse) {
  .glimt-consent-settings::after { content: ''; position: absolute; inset: -0.4375rem; }
}
@media (prefers-reduced-motion: reduce) {
  .glimt-consent-settings, .glimt-consent-settings__label { transition: none; }
}
}`;function X(t){let n=t.trim().toLowerCase();if(!n||n==="transparent")return null;let l=n.indexOf("/");if(l!==-1){let g=parseFloat(n.slice(l+1));if(Number.isNaN(g)||g<=0)return null}let i=(l===-1?n:n.slice(0,l)).replace(/^color\(\S+\s+/,"").match(/-?[\d.]+%?/g);if(!i||i.length===0)return null;let s=(g,A=1)=>{let h=i[g],u=parseFloat(h);return h.endsWith("%")?u/100:u/A};return n.startsWith("oklch(")||n.startsWith("oklab(")?s(0,1):n.startsWith("lab(")||n.startsWith("lch(")?s(0,100):i.length<3||n.startsWith("rgba(")&&i.length>=4&&parseFloat(i[3])<=0?null:n.startsWith("rgb")?.2126*s(0,255)+.7152*s(1,255)+.0722*s(2,255):n.startsWith("color(")?.2126*s(0,1)+.7152*s(1,1)+.0722*s(2,1):null}function tt(t){if(!t)return null;for(let l of["data-theme","data-color-mode"]){let o=t.getAttribute(l)?.trim().toLowerCase();if(o==="dark"||o==="light")return o}if(t.classList.contains("dark"))return"dark";if(t.classList.contains("light"))return"light";let n=getComputedStyle(t).colorScheme.trim().toLowerCase();return n==="dark"||n==="only dark"?"dark":n==="light"||n==="only light"?"light":null}function ft(){let t=tt(document.documentElement)??tt(document.body);if(t)return t==="dark";for(let n of[document.body,document.documentElement]){if(!n)continue;let l=X(getComputedStyle(n).backgroundColor);if(l!==null)return l<.5}if(document.body){let n=X(getComputedStyle(document.body).color);if(n!==null&&n>.65)return!0}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function bt(){let t=document.createElementNS($,"svg");t.setAttribute("class","glimt-consent-settings__icon"),t.setAttribute("viewBox","0 0 16 16"),t.setAttribute("width","14"),t.setAttribute("height","14"),t.setAttribute("aria-hidden","true"),t.setAttribute("focusable","false");let n=document.createElementNS($,"path");n.setAttribute("d","M2 5h2.5M7.5 5H14M2 11h6.5M11.5 11H14"),t.append(n);for(let[l,o]of[["6","5"],["10","11"]]){let i=document.createElementNS($,"circle");i.setAttribute("cx",l),i.setAttribute("cy",o),i.setAttribute("r","1.5"),t.append(i)}return t}var pt=()=>{var t;return window[t=Symbol.for("glimt-consent")]??(window[t]=new Map)};function xt(t){let n=pt(),l=n.get(String(t?.site));if(l)return l;let o=K(t?.pages),i=null;try{i=new URL(t.collector).origin}catch{}let s=!!o&&Object.keys(o).length>0&&!!i&&U.test(t.site)&&q.test(t.version)&&location.origin===t.origin,g="glimt-consent:"+t?.site,A=(Number(t?.maxAgeDays)>0?Number(t.maxAgeDays):180)*mt,h=s?t.adapter:void 0,u=!1,P=!1,v=null,m=null,T=null,y=null,M=!1;function E(){if(P)return"denied";if(h)try{let e=h.read();return e===!0?"granted":e===!1?"denied":null}catch{return null}try{let e=localStorage.getItem(g);if(!e)return null;let r=JSON.parse(e),c=Date.now();return r.choice!=="granted"&&r.choice!=="denied"||r.version!==t.version||typeof r.at!="number"||typeof r.expires!="number"||r.at>c||r.expires<=c||r.expires-r.at>A?null:r.choice}catch{return null}}function et(e){let r=Date.now();try{let c={choice:e,version:t.version,at:r,expires:r+A};localStorage.setItem(g,JSON.stringify(c)),P=!1}catch{if(e==="denied"){P=!0;try{localStorage.removeItem(g)}catch{}}}}let nt=()=>{if(!s||u)return"off";let e=E();return O()?"blocked":e??"unset"},F=()=>!u&&s&&!O()&&E()==="granted";function R(){m&&(m.revoke(),m.destroy()),m=null}function rt(){if(m||M)return;if(T){m=T({site:t.site,version:t.version,pages:o,collector:i,allowed:F}),m.grant();return}if(y)return;let e=document.createElement("script");e.src=t.client||new URL("/v2/glimt.js",i).href,e.integrity="sha384-FVokh9L+/nGufg8Ix7Nj+bSQac8uEtLvkKdMRMqE9LTV5HCxuIIiDX7nDT8T5sZ/",e.crossOrigin="anonymous",e.referrerPolicy="no-referrer",e.async=!0,e.addEventListener(Y,r=>{let c=r.detail;typeof c=="function"&&(T=c)}),e.addEventListener("load",()=>{e.remove(),y===e&&(y=null,T||(M=!0),_())}),e.addEventListener("error",()=>{e.remove(),y===e&&(y=null,M=!0)}),y=e,document.head.append(e)}function _(){if(u)return;if(!F()){y=null,R();return}if(!(!!v&&v.eligible&&v.path===location.pathname&&Object.hasOwn(o,v.path))){m?.leave();return}rt(),m?.page(v.path,!0)}let it=t?.name||(s?new URL(t.origin).hostname.replace(/^www\./,""):""),ot=!!o&&Object.values(o).some(e=>e.length>0),p={title:`Dit ja hj\xE6lper os med at g\xF8re ${it} bedre`,body:`M\xE5 vi t\xE6lle sidevisninger${ot?" og klik p\xE5 udvalgte knapper":""}? Du kan altid tr\xE6kke dit ja tilbage.`,deny:"Nej til statistik",accept:"Ja til statistik",policy:"Statistik og privatliv",settings:"Statistikindstillinger",granted:"Du har sagt ja til statistik.",denied:"Du har sagt nej til statistik.",...t?.text},a=null,d=null,x=null,k=null,S=null,z=null,L=null,C=new AbortController;function N(){let e=t.theme==="dark"||t.theme==="light"?t.theme:ft()?"dark":"light";a?.setAttribute("data-theme",e),d?.setAttribute("data-theme",e)}function b(e,r,c){let w=document.createElement(e);return w.className=r,c!==void 0&&(w.textContent=c),w}function W(e){et(e),I(),_()}function I(){if(!a||a.hidden)return;let e=a.contains(document.activeElement);a.hidden=!0,d&&(d.hidden=!1),e&&(z?.isConnected?z:d)?.focus(),z=null}function j(e){if(!a||!x||!k)return;N();let r=E();a.classList.toggle("glimt-consent--initial",!r),k.textContent=r?p.settings:p.title,x.textContent=r==="granted"?p.granted:r==="denied"?p.denied:"",x.hidden=!r;let c=document.activeElement;e&&c instanceof HTMLElement&&c!==document.body&&!a.contains(c)&&(z=c),a.hidden=!1,d&&(d.hidden=!0),e&&k.focus()}function B(){let e="glimt-consent-"+t.site;a=b("section","glimt-consent"),a.id=e,a.setAttribute("aria-labelledby",e+"-title"),a.setAttribute("aria-describedby",e+"-body"),a.hidden=!0,k=b("h2","glimt-consent__title"),k.id=e+"-title",k.tabIndex=-1;let r=b("p","glimt-consent__body",p.body);r.id=e+"-body",x=b("p","glimt-consent__state"),x.setAttribute("role","status"),x.hidden=!0;let c=b("div","glimt-consent__actions"),w=b("button","glimt-consent__button glimt-consent__deny",p.deny),D=b("button","glimt-consent__button glimt-consent__accept",p.accept);if(w.type=D.type="button",w.addEventListener("click",()=>W("denied")),D.addEventListener("click",()=>W("granted")),c.append(D,w),t.policy){let f=b("a","glimt-consent__link",p.policy);f.href=t.policy,c.append(f)}if(a.append(k,r,x,c),a.addEventListener("keydown",f=>{f.key==="Escape"&&I()}),t.settingsButton!==!1){d=b("button","glimt-consent-settings"),d.type="button",d.setAttribute("aria-controls",e),d.setAttribute("aria-label",p.settings);let f=b("span","glimt-consent-settings__label",p.settings);f.setAttribute("aria-hidden","true"),d.append(bt(),f),d.addEventListener("click",()=>j(!0))}try{let f=new CSSStyleSheet;f.replaceSync(Q),document.adoptedStyleSheets=[...document.adoptedStyleSheets,f],S=f}catch{S=b("style","",Q),document.head.append(S)}if(N(),(!t.theme||t.theme==="auto")&&(window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener("change",N,{signal:C.signal}),typeof MutationObserver=="function")){L=new MutationObserver(N);let J={attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]};L.observe(document.documentElement,J),L.observe(document.body,J)}d?document.body.append(a,d):document.body.append(a),E()||j(!1)}if(s){let e=Z(location.hash);if(e&&fetch(new URL("/v2/check",i),{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",headers:{"Content-Type":"text/plain"},body:JSON.stringify({token:e,site:t.site,version:t.version,pages:o})}).catch(()=>{}),h)try{let r=h.subscribe(_);typeof r=="function"&&C.signal.addEventListener("abort",r)}catch{}else O()||(document.body?B():document.addEventListener("DOMContentLoaded",()=>u||B(),{once:!0,signal:C.signal}),addEventListener("storage",r=>{r.key!==g&&r.key!==null||(E()&&I(),_())},{signal:C.signal}));addEventListener("pageshow",r=>{r.persisted&&(m?.leave(),_())},{signal:C.signal})}let G={page(e,r){u||!s||typeof e!="string"||(v?.path!==e&&(M=!1),v={path:e,eligible:r?.eligible!==!1},_())},leave(){u||(v=null,m?.leave())},track(e){u||typeof e!="string"||!H.test(e)||(_(),m?.track(e))},openSettings(){u||!s||(h?h.open?.():j(!0))},status:nt,destroy(){u||(R(),u=!0,n.get(String(t?.site))===G&&n.delete(String(t?.site)),y=null,L?.disconnect(),L=null,C.abort(),a?.remove(),d?.remove(),S instanceof CSSStyleSheet?document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==S):S?.remove())}};return n.set(String(t?.site),G),G}export{xt as mountGlimtConsent};
