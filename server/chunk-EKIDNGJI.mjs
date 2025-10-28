import './polyfills.server.mjs';
import{$ as _2,A as z1,Aa as O3,B as s1,Ba as H3,C as u2,Ca as N2,D as S1,Da as P3,E as M1,Ea as R3,F as C3,G as z2,H as N,Ha as F3,I as H,J as _3,K as b3,L as i1,La as I3,M as M2,N as L2,O as T1,Oa as F1,P as D,Pa as V3,Q as k1,Qa as E3,R as D1,S as h,T as d,U as b,V as A1,W as g2,X as L1,Y as C2,Z as O1,_ as H1,a as d3,aa as v3,b as P,ba as x3,c as p3,ca as N3,d as r2,da as b2,e as f2,ea as M,f as V,fa as l1,g as h3,ga as v2,h as p1,ha as g1,i as u3,ia as v,j as w1,ja as x2,k as m2,l as z3,la as y3,m as M3,n as T,o as L3,oa as w3,p as d2,q as E,r as g,ra as P1,s as g3,sa as S3,t as x,ta as a1,u as C,v as _,va as R1,w as p2,wa as T3,x as h2,xa as k3,y as h1,ya as D3,z as u1,za as A3}from"./chunk-K2P3EC2G.mjs";import{a as o2,b as m3}from"./chunk-5XUXGTUW.mjs";var I1=class c{static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-navbar"]],standalone:!0,features:[v],decls:17,vars:1,consts:[[1,"navbar","navbar-expand-lg","bg-info","text-white"],[1,"container-fluid"],["routerLink","about",1,"navbar-brand","fw-bold","text-white"],["type","button","data-bs-toggle","collapse","data-bs-target","#navbarSupportedContent","aria-controls","navbarSupportedContent","aria-expanded","false","aria-label","Toggle navigation",1,"navbar-toggler"],[1,"navbar-toggler-icon"],["id","navbarSupportedContent",1,"collapse","navbar-collapse","justify-content-end"],[1,"navbar-nav","mb-2","mb-lg-0","text-white"],[1,"nav-item"],["aria-current","page","routerLink","about","routerLinkActive","active2",1,"nav-link"],[1,"nav-item","text-white"],["aria-current","page","routerLink","projects","routerLinkActive","active2",1,"nav-link"],["aria-current","page","routerLink","contact","routerLinkActive","active2",1,"nav-link","text-white"]],template:function(e,t){e&1&&(h(0,"nav",0)(1,"div",1)(2,"a",2),M(3,"Menna Amr"),d(),h(4,"button",3),b(5,"span",4),d(),h(6,"div",5)(7,"ul",6)(8,"li",7)(9,"a",8),M(10,"About"),d()(),h(11,"li",9)(12,"a",10),M(13,"Projects"),d()(),h(14,"li",7)(15,"a",11),M(16,"Contact"),d()()()()()()),e&2&&D("@slideIn",void 0)},dependencies:[F1,V3],styles:[".navbar[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%]{color:#fff!important;transition:color .3s ease}.navbar[_ngcontent-%COMP%]   .nav-link.active2[_ngcontent-%COMP%], .navbar[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%]:hover{color:purple!important}"],data:{animation:[O3("slideIn",[P3(":enter",[N2({transform:"translateY(-50%)",opacity:0}),H3("800ms ease-out",N2({transform:"translateY(0)",opacity:1}))])])]}})};function D0(c,n,e){return(n=O0(n))in c?Object.defineProperty(c,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):c[n]=e,c}function B3(c,n){var e=Object.keys(c);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(c);n&&(t=t.filter(function(s){return Object.getOwnPropertyDescriptor(c,s).enumerable})),e.push.apply(e,t)}return e}function o(c){for(var n=1;n<arguments.length;n++){var e=arguments[n]!=null?arguments[n]:{};n%2?B3(Object(e),!0).forEach(function(t){D0(c,t,e[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(c,Object.getOwnPropertyDescriptors(e)):B3(Object(e)).forEach(function(t){Object.defineProperty(c,t,Object.getOwnPropertyDescriptor(e,t))})}return c}function A0(c,n){if(typeof c!="object"||!c)return c;var e=c[Symbol.toPrimitive];if(e!==void 0){var t=e.call(c,n||"default");if(typeof t!="object")return t;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(c)}function O0(c){var n=A0(c,"string");return typeof n=="symbol"?n:n+""}var G3=()=>{},Z2={},h4={},u4=null,z4={mark:G3,measure:G3};try{typeof window<"u"&&(Z2=window),typeof document<"u"&&(h4=document),typeof MutationObserver<"u"&&(u4=MutationObserver),typeof performance<"u"&&(z4=performance)}catch{}var{userAgent:j3=""}=Z2.navigator||{},$=Z2,L=h4,q3=u4,V1=z4,N5=!!$.document,q=!!L.documentElement&&!!L.head&&typeof L.addEventListener=="function"&&typeof L.createElement=="function",M4=~j3.indexOf("MSIE")||~j3.indexOf("Trident/"),H0=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,P0=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,L4={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"}},R0={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},g4=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],w="classic",U1="duotone",F0="sharp",I0="sharp-duotone",C4=[w,U1,F0,I0],V0={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"}},E0={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"}},B0=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}]]),G0={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",brands:"fab"},duotone:{solid:"fad",regular:"fadr",light:"fadl",thin:"fadt"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds",regular:"fasdr",light:"fasdl",thin:"fasdt"}},j0=["fak","fa-kit","fakd","fa-kit-duotone"],U3={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},q0=["kit"],U0={kit:{"fa-kit":"fak"},"kit-duotone":{"fa-kit-duotone":"fakd"}},W0=["fak","fakd"],$0={kit:{fak:"fa-kit"},"kit-duotone":{fakd:"fa-kit-duotone"}},W3={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},E1={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Z0=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],Y0=["fak","fa-kit","fakd","fa-kit-duotone"],Q0={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},J0={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"}},K0={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"]},D2={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"}},X0=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands"],A2=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt",...Z0,...X0],c6=["solid","regular","light","thin","duotone","brands"],_4=[1,2,3,4,5,6,7,8,9,10],e6=_4.concat([11,12,13,14,15,16,17,18,19,20]),t6=[...Object.keys(K0),...c6,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",E1.GROUP,E1.SWAP_OPACITY,E1.PRIMARY,E1.SECONDARY].concat(_4.map(c=>"".concat(c,"x"))).concat(e6.map(c=>"w-".concat(c))),n6={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},G="___FONT_AWESOME___",O2=16,b4="fa",v4="svg-inline--fa",X="data-fa-i2svg",H2="data-fa-pseudo-element",s6="data-fa-pseudo-element-pending",Y2="data-prefix",Q2="data-icon",$3="fontawesome-i2svg",i6="async",l6=["HTML","HEAD","STYLE","SCRIPT"],x4=(()=>{try{return process.env.NODE_ENV==="production"}catch{return!1}})();function N1(c){return new Proxy(c,{get(n,e){return e in n?n[e]:n[w]}})}var N4=o({},L4);N4[w]=o(o(o(o({},{"fa-duotone":"duotone"}),L4[w]),U3.kit),U3["kit-duotone"]);var a6=N1(N4),P2=o({},G0);P2[w]=o(o(o(o({},{duotone:"fad"}),P2[w]),W3.kit),W3["kit-duotone"]);var Z3=N1(P2),R2=o({},D2);R2[w]=o(o({},R2[w]),$0.kit);var J2=N1(R2),F2=o({},J0);F2[w]=o(o({},F2[w]),U0.kit);var y5=N1(F2),o6=H0,y4="fa-layers-text",r6=P0,f6=o({},V0),w5=N1(f6),m6=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],y2=R0,d6=[...q0,...t6],_1=$.FontAwesomeConfig||{};function p6(c){var n=L.querySelector("script["+c+"]");if(n)return n.getAttribute(c)}function h6(c){return c===""?!0:c==="false"?!1:c==="true"?!0:c}L&&typeof L.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(n=>{let[e,t]=n,s=h6(p6(e));s!=null&&(_1[t]=s)});var w4={styleDefault:"solid",familyDefault:w,cssPrefix:b4,replacementClass:v4,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};_1.familyPrefix&&(_1.cssPrefix=_1.familyPrefix);var f1=o(o({},w4),_1);f1.autoReplaceSvg||(f1.observeMutations=!1);var m={};Object.keys(w4).forEach(c=>{Object.defineProperty(m,c,{enumerable:!0,set:function(n){f1[c]=n,b1.forEach(e=>e(m))},get:function(){return f1[c]}})});Object.defineProperty(m,"familyPrefix",{enumerable:!0,set:function(c){f1.cssPrefix=c,b1.forEach(n=>n(m))},get:function(){return f1.cssPrefix}});$.FontAwesomeConfig=m;var b1=[];function u6(c){return b1.push(c),()=>{b1.splice(b1.indexOf(c),1)}}var W=O2,R={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function z6(c){if(!c||!q)return;let n=L.createElement("style");n.setAttribute("type","text/css"),n.innerHTML=c;let e=L.head.childNodes,t=null;for(let s=e.length-1;s>-1;s--){let i=e[s],l=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(l)>-1&&(t=i)}return L.head.insertBefore(n,t),c}var M6="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function v1(){let c=12,n="";for(;c-- >0;)n+=M6[Math.random()*62|0];return n}function m1(c){let n=[];for(let e=(c||[]).length>>>0;e--;)n[e]=c[e];return n}function K2(c){return c.classList?m1(c.classList):(c.getAttribute("class")||"").split(" ").filter(n=>n)}function S4(c){return"".concat(c).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function L6(c){return Object.keys(c||{}).reduce((n,e)=>n+"".concat(e,'="').concat(S4(c[e]),'" '),"").trim()}function W1(c){return Object.keys(c||{}).reduce((n,e)=>n+"".concat(e,": ").concat(c[e].trim(),";"),"")}function X2(c){return c.size!==R.size||c.x!==R.x||c.y!==R.y||c.rotate!==R.rotate||c.flipX||c.flipY}function g6(c){let{transform:n,containerWidth:e,iconWidth:t}=c,s={transform:"translate(".concat(e/2," 256)")},i="translate(".concat(n.x*32,", ").concat(n.y*32,") "),l="scale(".concat(n.size/16*(n.flipX?-1:1),", ").concat(n.size/16*(n.flipY?-1:1),") "),a="rotate(".concat(n.rotate," 0 0)"),f={transform:"".concat(i," ").concat(l," ").concat(a)},r={transform:"translate(".concat(t/2*-1," -256)")};return{outer:s,inner:f,path:r}}function C6(c){let{transform:n,width:e=O2,height:t=O2,startCentered:s=!1}=c,i="";return s&&M4?i+="translate(".concat(n.x/W-e/2,"em, ").concat(n.y/W-t/2,"em) "):s?i+="translate(calc(-50% + ".concat(n.x/W,"em), calc(-50% + ").concat(n.y/W,"em)) "):i+="translate(".concat(n.x/W,"em, ").concat(n.y/W,"em) "),i+="scale(".concat(n.size/W*(n.flipX?-1:1),", ").concat(n.size/W*(n.flipY?-1:1),") "),i+="rotate(".concat(n.rotate,"deg) "),i}var _6=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;function T4(){let c=b4,n=v4,e=m.cssPrefix,t=m.replacementClass,s=_6;if(e!==c||t!==n){let i=new RegExp("\\.".concat(c,"\\-"),"g"),l=new RegExp("\\--".concat(c,"\\-"),"g"),a=new RegExp("\\.".concat(n),"g");s=s.replace(i,".".concat(e,"-")).replace(l,"--".concat(e,"-")).replace(a,".".concat(t))}return s}var Y3=!1;function w2(){m.autoAddCss&&!Y3&&(z6(T4()),Y3=!0)}var b6={mixout(){return{dom:{css:T4,insertCss:w2}}},hooks(){return{beforeDOMElementCreation(){w2()},beforeI2svg(){w2()}}}},j=$||{};j[G]||(j[G]={});j[G].styles||(j[G].styles={});j[G].hooks||(j[G].hooks={});j[G].shims||(j[G].shims=[]);var F=j[G],k4=[],D4=function(){L.removeEventListener("DOMContentLoaded",D4),j1=1,k4.map(c=>c())},j1=!1;q&&(j1=(L.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(L.readyState),j1||L.addEventListener("DOMContentLoaded",D4));function v6(c){q&&(j1?setTimeout(c,0):k4.push(c))}function y1(c){let{tag:n,attributes:e={},children:t=[]}=c;return typeof c=="string"?S4(c):"<".concat(n," ").concat(L6(e),">").concat(t.map(y1).join(""),"</").concat(n,">")}function Q3(c,n,e){if(c&&c[n]&&c[n][e])return{prefix:n,iconName:e,icon:c[n][e]}}var x6=function(n,e){return function(t,s,i,l){return n.call(e,t,s,i,l)}},S2=function(n,e,t,s){var i=Object.keys(n),l=i.length,a=s!==void 0?x6(e,s):e,f,r,p;for(t===void 0?(f=1,p=n[i[0]]):(f=0,p=t);f<l;f++)r=i[f],p=a(p,n[r],r,n);return p};function N6(c){let n=[],e=0,t=c.length;for(;e<t;){let s=c.charCodeAt(e++);if(s>=55296&&s<=56319&&e<t){let i=c.charCodeAt(e++);(i&64512)==56320?n.push(((s&1023)<<10)+(i&1023)+65536):(n.push(s),e--)}else n.push(s)}return n}function I2(c){let n=N6(c);return n.length===1?n[0].toString(16):null}function y6(c,n){let e=c.length,t=c.charCodeAt(n),s;return t>=55296&&t<=56319&&e>n+1&&(s=c.charCodeAt(n+1),s>=56320&&s<=57343)?(t-55296)*1024+s-56320+65536:t}function J3(c){return Object.keys(c).reduce((n,e)=>{let t=c[e];return!!t.icon?n[t.iconName]=t.icon:n[e]=t,n},{})}function V2(c,n){let e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},{skipHooks:t=!1}=e,s=J3(n);typeof F.hooks.addPack=="function"&&!t?F.hooks.addPack(c,J3(n)):F.styles[c]=o(o({},F.styles[c]||{}),s),c==="fas"&&V2("fa",n)}var{styles:x1,shims:w6}=F,A4=Object.keys(J2),S6=A4.reduce((c,n)=>(c[n]=Object.keys(J2[n]),c),{}),c3=null,O4={},H4={},P4={},R4={},F4={};function T6(c){return~d6.indexOf(c)}function k6(c,n){let e=n.split("-"),t=e[0],s=e.slice(1).join("-");return t===c&&s!==""&&!T6(s)?s:null}var I4=()=>{let c=t=>S2(x1,(s,i,l)=>(s[l]=S2(i,t,{}),s),{});O4=c((t,s,i)=>(s[3]&&(t[s[3]]=i),s[2]&&s[2].filter(a=>typeof a=="number").forEach(a=>{t[a.toString(16)]=i}),t)),H4=c((t,s,i)=>(t[i]=i,s[2]&&s[2].filter(a=>typeof a=="string").forEach(a=>{t[a]=i}),t)),F4=c((t,s,i)=>{let l=s[2];return t[i]=i,l.forEach(a=>{t[a]=i}),t});let n="far"in x1||m.autoFetchSvg,e=S2(w6,(t,s)=>{let i=s[0],l=s[1],a=s[2];return l==="far"&&!n&&(l="fas"),typeof i=="string"&&(t.names[i]={prefix:l,iconName:a}),typeof i=="number"&&(t.unicodes[i.toString(16)]={prefix:l,iconName:a}),t},{names:{},unicodes:{}});P4=e.names,R4=e.unicodes,c3=$1(m.styleDefault,{family:m.familyDefault})};u6(c=>{c3=$1(c.styleDefault,{family:m.familyDefault})});I4();function e3(c,n){return(O4[c]||{})[n]}function D6(c,n){return(H4[c]||{})[n]}function K(c,n){return(F4[c]||{})[n]}function V4(c){return P4[c]||{prefix:null,iconName:null}}function A6(c){let n=R4[c],e=e3("fas",c);return n||(e?{prefix:"fas",iconName:e}:null)||{prefix:null,iconName:null}}function Z(){return c3}var E4=()=>({prefix:null,iconName:null,rest:[]});function O6(c){let n=w,e=A4.reduce((t,s)=>(t[s]="".concat(m.cssPrefix,"-").concat(s),t),{});return C4.forEach(t=>{(c.includes(e[t])||c.some(s=>S6[t].includes(s)))&&(n=t)}),n}function $1(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{family:e=w}=n,t=a6[e][c];if(e===U1&&!c)return"fad";let s=Z3[e][c]||Z3[e][t],i=c in F.styles?c:null;return s||i||null}function H6(c){let n=[],e=null;return c.forEach(t=>{let s=k6(m.cssPrefix,t);s?e=s:t&&n.push(t)}),{iconName:e,rest:n}}function K3(c){return c.sort().filter((n,e,t)=>t.indexOf(n)===e)}function Z1(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{skipLookups:e=!1}=n,t=null,s=A2.concat(Y0),i=K3(c.filter(z=>s.includes(z))),l=K3(c.filter(z=>!A2.includes(z))),a=i.filter(z=>(t=z,!g4.includes(z))),[f=null]=a,r=O6(i),p=o(o({},H6(l)),{},{prefix:$1(f,{family:r})});return o(o(o({},p),I6({values:c,family:r,styles:x1,config:m,canonical:p,givenPrefix:t})),P6(e,t,p))}function P6(c,n,e){let{prefix:t,iconName:s}=e;if(c||!t||!s)return{prefix:t,iconName:s};let i=n==="fa"?V4(s):{},l=K(t,s);return s=i.iconName||l||s,t=i.prefix||t,t==="far"&&!x1.far&&x1.fas&&!m.autoFetchSvg&&(t="fas"),{prefix:t,iconName:s}}var R6=C4.filter(c=>c!==w||c!==U1),F6=Object.keys(D2).filter(c=>c!==w).map(c=>Object.keys(D2[c])).flat();function I6(c){let{values:n,family:e,canonical:t,givenPrefix:s="",styles:i={},config:l={}}=c,a=e===U1,f=n.includes("fa-duotone")||n.includes("fad"),r=l.familyDefault==="duotone",p=t.prefix==="fad"||t.prefix==="fa-duotone";if(!a&&(f||r||p)&&(t.prefix="fad"),(n.includes("fa-brands")||n.includes("fab"))&&(t.prefix="fab"),!t.prefix&&R6.includes(e)&&(Object.keys(i).find(u=>F6.includes(u))||l.autoFetchSvg)){let u=B0.get(e).defaultShortPrefixId;t.prefix=u,t.iconName=K(t.prefix,t.iconName)||t.iconName}return(t.prefix==="fa"||s==="fa")&&(t.prefix=Z()||"fas"),t}var E2=class{constructor(){this.definitions={}}add(){for(var n=arguments.length,e=new Array(n),t=0;t<n;t++)e[t]=arguments[t];let s=e.reduce(this._pullDefinitions,{});Object.keys(s).forEach(i=>{this.definitions[i]=o(o({},this.definitions[i]||{}),s[i]),V2(i,s[i]);let l=J2[w][i];l&&V2(l,s[i]),I4()})}reset(){this.definitions={}}_pullDefinitions(n,e){let t=e.prefix&&e.iconName&&e.icon?{0:e}:e;return Object.keys(t).map(s=>{let{prefix:i,iconName:l,icon:a}=t[s],f=a[2];n[i]||(n[i]={}),f.length>0&&f.forEach(r=>{typeof r=="string"&&(n[i][r]=a)}),n[i][l]=a}),n}},X3=[],o1={},r1={},V6=Object.keys(r1);function E6(c,n){let{mixoutsTo:e}=n;return X3=c,o1={},Object.keys(r1).forEach(t=>{V6.indexOf(t)===-1&&delete r1[t]}),X3.forEach(t=>{let s=t.mixout?t.mixout():{};if(Object.keys(s).forEach(i=>{typeof s[i]=="function"&&(e[i]=s[i]),typeof s[i]=="object"&&Object.keys(s[i]).forEach(l=>{e[i]||(e[i]={}),e[i][l]=s[i][l]})}),t.hooks){let i=t.hooks();Object.keys(i).forEach(l=>{o1[l]||(o1[l]=[]),o1[l].push(i[l])})}t.provides&&t.provides(r1)}),e}function B2(c,n){for(var e=arguments.length,t=new Array(e>2?e-2:0),s=2;s<e;s++)t[s-2]=arguments[s];return(o1[c]||[]).forEach(l=>{n=l.apply(null,[n,...t])}),n}function c1(c){for(var n=arguments.length,e=new Array(n>1?n-1:0),t=1;t<n;t++)e[t-1]=arguments[t];(o1[c]||[]).forEach(i=>{i.apply(null,e)})}function Y(){let c=arguments[0],n=Array.prototype.slice.call(arguments,1);return r1[c]?r1[c].apply(null,n):void 0}function G2(c){c.prefix==="fa"&&(c.prefix="fas");let{iconName:n}=c,e=c.prefix||Z();if(n)return n=K(e,n)||n,Q3(B4.definitions,e,n)||Q3(F.styles,e,n)}var B4=new E2,B6=()=>{m.autoReplaceSvg=!1,m.observeMutations=!1,c1("noAuto")},G6={i2svg:function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return q?(c1("beforeI2svg",c),Y("pseudoElements2svg",c),Y("i2svg",c)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{autoReplaceSvgRoot:n}=c;m.autoReplaceSvg===!1&&(m.autoReplaceSvg=!0),m.observeMutations=!0,v6(()=>{q6({autoReplaceSvgRoot:n}),c1("watch",c)})}},j6={icon:c=>{if(c===null)return null;if(typeof c=="object"&&c.prefix&&c.iconName)return{prefix:c.prefix,iconName:K(c.prefix,c.iconName)||c.iconName};if(Array.isArray(c)&&c.length===2){let n=c[1].indexOf("fa-")===0?c[1].slice(3):c[1],e=$1(c[0]);return{prefix:e,iconName:K(e,n)||n}}if(typeof c=="string"&&(c.indexOf("".concat(m.cssPrefix,"-"))>-1||c.match(o6))){let n=Z1(c.split(" "),{skipLookups:!0});return{prefix:n.prefix||Z(),iconName:K(n.prefix,n.iconName)||n.iconName}}if(typeof c=="string"){let n=Z();return{prefix:n,iconName:K(n,c)||c}}}},k={noAuto:B6,config:m,dom:G6,parse:j6,library:B4,findIconDefinition:G2,toHtml:y1},q6=function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{autoReplaceSvgRoot:n=L}=c;(Object.keys(F.styles).length>0||m.autoFetchSvg)&&q&&m.autoReplaceSvg&&k.dom.i2svg({node:n})};function Y1(c,n){return Object.defineProperty(c,"abstract",{get:n}),Object.defineProperty(c,"html",{get:function(){return c.abstract.map(e=>y1(e))}}),Object.defineProperty(c,"node",{get:function(){if(!q)return;let e=L.createElement("div");return e.innerHTML=c.html,e.children}}),c}function U6(c){let{children:n,main:e,mask:t,attributes:s,styles:i,transform:l}=c;if(X2(l)&&e.found&&!t.found){let{width:a,height:f}=e,r={x:a/f/2,y:.5};s.style=W1(o(o({},i),{},{"transform-origin":"".concat(r.x+l.x/16,"em ").concat(r.y+l.y/16,"em")}))}return[{tag:"svg",attributes:s,children:n}]}function W6(c){let{prefix:n,iconName:e,children:t,attributes:s,symbol:i}=c,l=i===!0?"".concat(n,"-").concat(m.cssPrefix,"-").concat(e):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:o(o({},s),{},{id:l}),children:t}]}]}function t3(c){let{icons:{main:n,mask:e},prefix:t,iconName:s,transform:i,symbol:l,title:a,maskId:f,titleId:r,extra:p,watchable:z=!1}=c,{width:u,height:y}=e.found?e:n,U=W0.includes(t),Q=[m.replacementClass,s?"".concat(m.cssPrefix,"-").concat(s):""].filter(n1=>p.classes.indexOf(n1)===-1).filter(n1=>n1!==""||!!n1).concat(p.classes).join(" "),A={children:[],attributes:o(o({},p.attributes),{},{"data-prefix":t,"data-icon":s,class:Q,role:p.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(u," ").concat(y)})},I=U&&!~p.classes.indexOf("fa-fw")?{width:"".concat(u/y*16*.0625,"em")}:{};z&&(A.attributes[X]=""),a&&(A.children.push({tag:"title",attributes:{id:A.attributes["aria-labelledby"]||"title-".concat(r||v1())},children:[a]}),delete A.attributes.title);let S=o(o({},A),{},{prefix:t,iconName:s,main:n,mask:e,maskId:f,transform:i,symbol:l,styles:o(o({},I),p.styles)}),{children:O,attributes:t1}=e.found&&n.found?Y("generateAbstractMask",S)||{children:[],attributes:{}}:Y("generateAbstractIcon",S)||{children:[],attributes:{}};return S.children=O,S.attributes=t1,l?W6(S):U6(S)}function c4(c){let{content:n,width:e,height:t,transform:s,title:i,extra:l,watchable:a=!1}=c,f=o(o(o({},l.attributes),i?{title:i}:{}),{},{class:l.classes.join(" ")});a&&(f[X]="");let r=o({},l.styles);X2(s)&&(r.transform=C6({transform:s,startCentered:!0,width:e,height:t}),r["-webkit-transform"]=r.transform);let p=W1(r);p.length>0&&(f.style=p);let z=[];return z.push({tag:"span",attributes:f,children:[n]}),i&&z.push({tag:"span",attributes:{class:"sr-only"},children:[i]}),z}function $6(c){let{content:n,title:e,extra:t}=c,s=o(o(o({},t.attributes),e?{title:e}:{}),{},{class:t.classes.join(" ")}),i=W1(t.styles);i.length>0&&(s.style=i);let l=[];return l.push({tag:"span",attributes:s,children:[n]}),e&&l.push({tag:"span",attributes:{class:"sr-only"},children:[e]}),l}var{styles:T2}=F;function j2(c){let n=c[0],e=c[1],[t]=c.slice(4),s=null;return Array.isArray(t)?s={tag:"g",attributes:{class:"".concat(m.cssPrefix,"-").concat(y2.GROUP)},children:[{tag:"path",attributes:{class:"".concat(m.cssPrefix,"-").concat(y2.SECONDARY),fill:"currentColor",d:t[0]}},{tag:"path",attributes:{class:"".concat(m.cssPrefix,"-").concat(y2.PRIMARY),fill:"currentColor",d:t[1]}}]}:s={tag:"path",attributes:{fill:"currentColor",d:t}},{found:!0,width:n,height:e,icon:s}}var Z6={found:!1,width:512,height:512};function Y6(c,n){!x4&&!m.showMissingIcons&&c&&console.error('Icon with name "'.concat(c,'" and prefix "').concat(n,'" is missing.'))}function q2(c,n){let e=n;return n==="fa"&&m.styleDefault!==null&&(n=Z()),new Promise((t,s)=>{if(e==="fa"){let i=V4(c)||{};c=i.iconName||c,n=i.prefix||n}if(c&&n&&T2[n]&&T2[n][c]){let i=T2[n][c];return t(j2(i))}Y6(c,n),t(o(o({},Z6),{},{icon:m.showMissingIcons&&c?Y("missingIconAbstract")||{}:{}}))})}var e4=()=>{},U2=m.measurePerformance&&V1&&V1.mark&&V1.measure?V1:{mark:e4,measure:e4},C1='FA "6.7.2"',Q6=c=>(U2.mark("".concat(C1," ").concat(c," begins")),()=>G4(c)),G4=c=>{U2.mark("".concat(C1," ").concat(c," ends")),U2.measure("".concat(C1," ").concat(c),"".concat(C1," ").concat(c," begins"),"".concat(C1," ").concat(c," ends"))},n3={begin:Q6,end:G4},B1=()=>{};function t4(c){return typeof(c.getAttribute?c.getAttribute(X):null)=="string"}function J6(c){let n=c.getAttribute?c.getAttribute(Y2):null,e=c.getAttribute?c.getAttribute(Q2):null;return n&&e}function K6(c){return c&&c.classList&&c.classList.contains&&c.classList.contains(m.replacementClass)}function X6(){return m.autoReplaceSvg===!0?G1.replace:G1[m.autoReplaceSvg]||G1.replace}function c8(c){return L.createElementNS("http://www.w3.org/2000/svg",c)}function e8(c){return L.createElement(c)}function j4(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{ceFn:e=c.tag==="svg"?c8:e8}=n;if(typeof c=="string")return L.createTextNode(c);let t=e(c.tag);return Object.keys(c.attributes||[]).forEach(function(i){t.setAttribute(i,c.attributes[i])}),(c.children||[]).forEach(function(i){t.appendChild(j4(i,{ceFn:e}))}),t}function t8(c){let n=" ".concat(c.outerHTML," ");return n="".concat(n,"Font Awesome fontawesome.com "),n}var G1={replace:function(c){let n=c[0];if(n.parentNode)if(c[1].forEach(e=>{n.parentNode.insertBefore(j4(e),n)}),n.getAttribute(X)===null&&m.keepOriginalSource){let e=L.createComment(t8(n));n.parentNode.replaceChild(e,n)}else n.remove()},nest:function(c){let n=c[0],e=c[1];if(~K2(n).indexOf(m.replacementClass))return G1.replace(c);let t=new RegExp("".concat(m.cssPrefix,"-.*"));if(delete e[0].attributes.id,e[0].attributes.class){let i=e[0].attributes.class.split(" ").reduce((l,a)=>(a===m.replacementClass||a.match(t)?l.toSvg.push(a):l.toNode.push(a),l),{toNode:[],toSvg:[]});e[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?n.removeAttribute("class"):n.setAttribute("class",i.toNode.join(" "))}let s=e.map(i=>y1(i)).join(`
`);n.setAttribute(X,""),n.innerHTML=s}};function n4(c){c()}function q4(c,n){let e=typeof n=="function"?n:B1;if(c.length===0)e();else{let t=n4;m.mutateApproach===i6&&(t=$.requestAnimationFrame||n4),t(()=>{let s=X6(),i=n3.begin("mutate");c.map(s),i(),e()})}}var s3=!1;function U4(){s3=!0}function W2(){s3=!1}var q1=null;function s4(c){if(!q3||!m.observeMutations)return;let{treeCallback:n=B1,nodeCallback:e=B1,pseudoElementsCallback:t=B1,observeMutationsRoot:s=L}=c;q1=new q3(i=>{if(s3)return;let l=Z();m1(i).forEach(a=>{if(a.type==="childList"&&a.addedNodes.length>0&&!t4(a.addedNodes[0])&&(m.searchPseudoElements&&t(a.target),n(a.target)),a.type==="attributes"&&a.target.parentNode&&m.searchPseudoElements&&t(a.target.parentNode),a.type==="attributes"&&t4(a.target)&&~m6.indexOf(a.attributeName))if(a.attributeName==="class"&&J6(a.target)){let{prefix:f,iconName:r}=Z1(K2(a.target));a.target.setAttribute(Y2,f||l),r&&a.target.setAttribute(Q2,r)}else K6(a.target)&&e(a.target)})}),q&&q1.observe(s,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function n8(){q1&&q1.disconnect()}function s8(c){let n=c.getAttribute("style"),e=[];return n&&(e=n.split(";").reduce((t,s)=>{let i=s.split(":"),l=i[0],a=i.slice(1);return l&&a.length>0&&(t[l]=a.join(":").trim()),t},{})),e}function i8(c){let n=c.getAttribute("data-prefix"),e=c.getAttribute("data-icon"),t=c.innerText!==void 0?c.innerText.trim():"",s=Z1(K2(c));return s.prefix||(s.prefix=Z()),n&&e&&(s.prefix=n,s.iconName=e),s.iconName&&s.prefix||(s.prefix&&t.length>0&&(s.iconName=D6(s.prefix,c.innerText)||e3(s.prefix,I2(c.innerText))),!s.iconName&&m.autoFetchSvg&&c.firstChild&&c.firstChild.nodeType===Node.TEXT_NODE&&(s.iconName=c.firstChild.data)),s}function l8(c){let n=m1(c.attributes).reduce((s,i)=>(s.name!=="class"&&s.name!=="style"&&(s[i.name]=i.value),s),{}),e=c.getAttribute("title"),t=c.getAttribute("data-fa-title-id");return m.autoA11y&&(e?n["aria-labelledby"]="".concat(m.replacementClass,"-title-").concat(t||v1()):(n["aria-hidden"]="true",n.focusable="false")),n}function a8(){return{iconName:null,title:null,titleId:null,prefix:null,transform:R,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function i4(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},{iconName:e,prefix:t,rest:s}=i8(c),i=l8(c),l=B2("parseNodeAttributes",{},c),a=n.styleParser?s8(c):[];return o({iconName:e,title:c.getAttribute("title"),titleId:c.getAttribute("data-fa-title-id"),prefix:t,transform:R,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:s,styles:a,attributes:i}},l)}var{styles:o8}=F;function W4(c){let n=m.autoReplaceSvg==="nest"?i4(c,{styleParser:!1}):i4(c);return~n.extra.classes.indexOf(y4)?Y("generateLayersText",c,n):Y("generateSvgReplacementMutation",c,n)}function r8(){return[...j0,...A2]}function l4(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!q)return Promise.resolve();let e=L.documentElement.classList,t=p=>e.add("".concat($3,"-").concat(p)),s=p=>e.remove("".concat($3,"-").concat(p)),i=m.autoFetchSvg?r8():g4.concat(Object.keys(o8));i.includes("fa")||i.push("fa");let l=[".".concat(y4,":not([").concat(X,"])")].concat(i.map(p=>".".concat(p,":not([").concat(X,"])"))).join(", ");if(l.length===0)return Promise.resolve();let a=[];try{a=m1(c.querySelectorAll(l))}catch{}if(a.length>0)t("pending"),s("complete");else return Promise.resolve();let f=n3.begin("onTree"),r=a.reduce((p,z)=>{try{let u=W4(z);u&&p.push(u)}catch(u){x4||u.name==="MissingIcon"&&console.error(u)}return p},[]);return new Promise((p,z)=>{Promise.all(r).then(u=>{q4(u,()=>{t("active"),t("complete"),s("pending"),typeof n=="function"&&n(),f(),p()})}).catch(u=>{f(),z(u)})})}function f8(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;W4(c).then(e=>{e&&q4([e],n)})}function m8(c){return function(n){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=(n||{}).icon?n:G2(n||{}),{mask:s}=e;return s&&(s=(s||{}).icon?s:G2(s||{})),c(t,o(o({},e),{},{mask:s}))}}var d8=function(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:e=R,symbol:t=!1,mask:s=null,maskId:i=null,title:l=null,titleId:a=null,classes:f=[],attributes:r={},styles:p={}}=n;if(!c)return;let{prefix:z,iconName:u,icon:y}=c;return Y1(o({type:"icon"},c),()=>(c1("beforeDOMElementCreation",{iconDefinition:c,params:n}),m.autoA11y&&(l?r["aria-labelledby"]="".concat(m.replacementClass,"-title-").concat(a||v1()):(r["aria-hidden"]="true",r.focusable="false")),t3({icons:{main:j2(y),mask:s?j2(s.icon):{found:!1,width:null,height:null,icon:{}}},prefix:z,iconName:u,transform:o(o({},R),e),symbol:t,title:l,maskId:i,titleId:a,extra:{attributes:r,styles:p,classes:f}})))},p8={mixout(){return{icon:m8(d8)}},hooks(){return{mutationObserverCallbacks(c){return c.treeCallback=l4,c.nodeCallback=f8,c}}},provides(c){c.i2svg=function(n){let{node:e=L,callback:t=()=>{}}=n;return l4(e,t)},c.generateSvgReplacementMutation=function(n,e){let{iconName:t,title:s,titleId:i,prefix:l,transform:a,symbol:f,mask:r,maskId:p,extra:z}=e;return new Promise((u,y)=>{Promise.all([q2(t,l),r.iconName?q2(r.iconName,r.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(U=>{let[Q,A]=U;u([n,t3({icons:{main:Q,mask:A},prefix:l,iconName:t,transform:a,symbol:f,maskId:p,title:s,titleId:i,extra:z,watchable:!0})])}).catch(y)})},c.generateAbstractIcon=function(n){let{children:e,attributes:t,main:s,transform:i,styles:l}=n,a=W1(l);a.length>0&&(t.style=a);let f;return X2(i)&&(f=Y("generateAbstractTransformGrouping",{main:s,transform:i,containerWidth:s.width,iconWidth:s.width})),e.push(f||s.icon),{children:e,attributes:t}}}},h8={mixout(){return{layer(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{classes:e=[]}=n;return Y1({type:"layer"},()=>{c1("beforeDOMElementCreation",{assembler:c,params:n});let t=[];return c(s=>{Array.isArray(s)?s.map(i=>{t=t.concat(i.abstract)}):t=t.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(m.cssPrefix,"-layers"),...e].join(" ")},children:t}]})}}}},u8={mixout(){return{counter(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{title:e=null,classes:t=[],attributes:s={},styles:i={}}=n;return Y1({type:"counter",content:c},()=>(c1("beforeDOMElementCreation",{content:c,params:n}),$6({content:c.toString(),title:e,extra:{attributes:s,styles:i,classes:["".concat(m.cssPrefix,"-layers-counter"),...t]}})))}}}},z8={mixout(){return{text(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:e=R,title:t=null,classes:s=[],attributes:i={},styles:l={}}=n;return Y1({type:"text",content:c},()=>(c1("beforeDOMElementCreation",{content:c,params:n}),c4({content:c,transform:o(o({},R),e),title:t,extra:{attributes:i,styles:l,classes:["".concat(m.cssPrefix,"-layers-text"),...s]}})))}}},provides(c){c.generateLayersText=function(n,e){let{title:t,transform:s,extra:i}=e,l=null,a=null;if(M4){let f=parseInt(getComputedStyle(n).fontSize,10),r=n.getBoundingClientRect();l=r.width/f,a=r.height/f}return m.autoA11y&&!t&&(i.attributes["aria-hidden"]="true"),Promise.resolve([n,c4({content:n.innerHTML,width:l,height:a,transform:s,title:t,extra:i,watchable:!0})])}}},M8=new RegExp('"',"ug"),a4=[1105920,1112319],o4=o(o(o(o({},{FontAwesome:{normal:"fas",400:"fas"}}),E0),n6),Q0),$2=Object.keys(o4).reduce((c,n)=>(c[n.toLowerCase()]=o4[n],c),{}),L8=Object.keys($2).reduce((c,n)=>{let e=$2[n];return c[n]=e[900]||[...Object.entries(e)][0][1],c},{});function g8(c){let n=c.replace(M8,""),e=y6(n,0),t=e>=a4[0]&&e<=a4[1],s=n.length===2?n[0]===n[1]:!1;return{value:I2(s?n[0]:n),isSecondary:t||s}}function C8(c,n){let e=c.replace(/^['"]|['"]$/g,"").toLowerCase(),t=parseInt(n),s=isNaN(t)?"normal":t;return($2[e]||{})[s]||L8[e]}function r4(c,n){let e="".concat(s6).concat(n.replace(":","-"));return new Promise((t,s)=>{if(c.getAttribute(e)!==null)return t();let l=m1(c.children).filter(u=>u.getAttribute(H2)===n)[0],a=$.getComputedStyle(c,n),f=a.getPropertyValue("font-family"),r=f.match(r6),p=a.getPropertyValue("font-weight"),z=a.getPropertyValue("content");if(l&&!r)return c.removeChild(l),t();if(r&&z!=="none"&&z!==""){let u=a.getPropertyValue("content"),y=C8(f,p),{value:U,isSecondary:Q}=g8(u),A=r[0].startsWith("FontAwesome"),I=e3(y,U),S=I;if(A){let O=A6(U);O.iconName&&O.prefix&&(I=O.iconName,y=O.prefix)}if(I&&!Q&&(!l||l.getAttribute(Y2)!==y||l.getAttribute(Q2)!==S)){c.setAttribute(e,S),l&&c.removeChild(l);let O=a8(),{extra:t1}=O;t1.attributes[H2]=n,q2(I,y).then(n1=>{let T0=t3(o(o({},O),{},{icons:{main:n1,mask:E4()},prefix:y,iconName:S,extra:t1,watchable:!0})),a2=L.createElementNS("http://www.w3.org/2000/svg","svg");n==="::before"?c.insertBefore(a2,c.firstChild):c.appendChild(a2),a2.outerHTML=T0.map(k0=>y1(k0)).join(`
`),c.removeAttribute(e),t()}).catch(s)}else t()}else t()})}function _8(c){return Promise.all([r4(c,"::before"),r4(c,"::after")])}function b8(c){return c.parentNode!==document.head&&!~l6.indexOf(c.tagName.toUpperCase())&&!c.getAttribute(H2)&&(!c.parentNode||c.parentNode.tagName!=="svg")}function f4(c){if(q)return new Promise((n,e)=>{let t=m1(c.querySelectorAll("*")).filter(b8).map(_8),s=n3.begin("searchPseudoElements");U4(),Promise.all(t).then(()=>{s(),W2(),n()}).catch(()=>{s(),W2(),e()})})}var v8={hooks(){return{mutationObserverCallbacks(c){return c.pseudoElementsCallback=f4,c}}},provides(c){c.pseudoElements2svg=function(n){let{node:e=L}=n;m.searchPseudoElements&&f4(e)}}},m4=!1,x8={mixout(){return{dom:{unwatch(){U4(),m4=!0}}}},hooks(){return{bootstrap(){s4(B2("mutationObserverCallbacks",{}))},noAuto(){n8()},watch(c){let{observeMutationsRoot:n}=c;m4?W2():s4(B2("mutationObserverCallbacks",{observeMutationsRoot:n}))}}}},d4=c=>{let n={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return c.toLowerCase().split(" ").reduce((e,t)=>{let s=t.toLowerCase().split("-"),i=s[0],l=s.slice(1).join("-");if(i&&l==="h")return e.flipX=!0,e;if(i&&l==="v")return e.flipY=!0,e;if(l=parseFloat(l),isNaN(l))return e;switch(i){case"grow":e.size=e.size+l;break;case"shrink":e.size=e.size-l;break;case"left":e.x=e.x-l;break;case"right":e.x=e.x+l;break;case"up":e.y=e.y-l;break;case"down":e.y=e.y+l;break;case"rotate":e.rotate=e.rotate+l;break}return e},n)},N8={mixout(){return{parse:{transform:c=>d4(c)}}},hooks(){return{parseNodeAttributes(c,n){let e=n.getAttribute("data-fa-transform");return e&&(c.transform=d4(e)),c}}},provides(c){c.generateAbstractTransformGrouping=function(n){let{main:e,transform:t,containerWidth:s,iconWidth:i}=n,l={transform:"translate(".concat(s/2," 256)")},a="translate(".concat(t.x*32,", ").concat(t.y*32,") "),f="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),r="rotate(".concat(t.rotate," 0 0)"),p={transform:"".concat(a," ").concat(f," ").concat(r)},z={transform:"translate(".concat(i/2*-1," -256)")},u={outer:l,inner:p,path:z};return{tag:"g",attributes:o({},u.outer),children:[{tag:"g",attributes:o({},u.inner),children:[{tag:e.icon.tag,children:e.icon.children,attributes:o(o({},e.icon.attributes),u.path)}]}]}}}},k2={x:0,y:0,width:"100%",height:"100%"};function p4(c){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return c.attributes&&(c.attributes.fill||n)&&(c.attributes.fill="black"),c}function y8(c){return c.tag==="g"?c.children:[c]}var w8={hooks(){return{parseNodeAttributes(c,n){let e=n.getAttribute("data-fa-mask"),t=e?Z1(e.split(" ").map(s=>s.trim())):E4();return t.prefix||(t.prefix=Z()),c.mask=t,c.maskId=n.getAttribute("data-fa-mask-id"),c}}},provides(c){c.generateAbstractMask=function(n){let{children:e,attributes:t,main:s,mask:i,maskId:l,transform:a}=n,{width:f,icon:r}=s,{width:p,icon:z}=i,u=g6({transform:a,containerWidth:p,iconWidth:f}),y={tag:"rect",attributes:o(o({},k2),{},{fill:"white"})},U=r.children?{children:r.children.map(p4)}:{},Q={tag:"g",attributes:o({},u.inner),children:[p4(o({tag:r.tag,attributes:o(o({},r.attributes),u.path)},U))]},A={tag:"g",attributes:o({},u.outer),children:[Q]},I="mask-".concat(l||v1()),S="clip-".concat(l||v1()),O={tag:"mask",attributes:o(o({},k2),{},{id:I,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[y,A]},t1={tag:"defs",children:[{tag:"clipPath",attributes:{id:S},children:y8(z)},O]};return e.push(t1,{tag:"rect",attributes:o({fill:"currentColor","clip-path":"url(#".concat(S,")"),mask:"url(#".concat(I,")")},k2)}),{children:e,attributes:t}}}},S8={provides(c){let n=!1;$.matchMedia&&(n=$.matchMedia("(prefers-reduced-motion: reduce)").matches),c.missingIconAbstract=function(){let e=[],t={fill:"currentColor"},s={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};e.push({tag:"path",attributes:o(o({},t),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});let i=o(o({},s),{},{attributeName:"opacity"}),l={tag:"circle",attributes:o(o({},t),{},{cx:"256",cy:"364",r:"28"}),children:[]};return n||l.children.push({tag:"animate",attributes:o(o({},s),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:o(o({},i),{},{values:"1;0;1;1;0;1;"})}),e.push(l),e.push({tag:"path",attributes:o(o({},t),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:n?[]:[{tag:"animate",attributes:o(o({},i),{},{values:"1;0;0;0;0;1;"})}]}),n||e.push({tag:"path",attributes:o(o({},t),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:o(o({},i),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:e}}}},T8={hooks(){return{parseNodeAttributes(c,n){let e=n.getAttribute("data-fa-symbol"),t=e===null?!1:e===""?!0:e;return c.symbol=t,c}}}},k8=[b6,p8,h8,u8,z8,v8,x8,N8,w8,S8,T8];E6(k8,{mixoutsTo:k});var S5=k.noAuto,$4=k.config,T5=k.library,Z4=k.dom,Y4=k.parse,k5=k.findIconDefinition,D5=k.toHtml,Q4=k.icon,A5=k.layer,D8=k.text,A8=k.counter;var P8=["*"],R8=c=>{throw new Error(`Could not find icon with iconName=${c.iconName} and prefix=${c.prefix} in the icon library.`)},F8=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")},I8=c=>{let n={[`fa-${c.animation}`]:c.animation!=null&&!c.animation.startsWith("spin"),"fa-spin":c.animation==="spin"||c.animation==="spin-reverse","fa-spin-pulse":c.animation==="spin-pulse"||c.animation==="spin-pulse-reverse","fa-spin-reverse":c.animation==="spin-reverse"||c.animation==="spin-pulse-reverse","fa-pulse":c.animation==="spin-pulse"||c.animation==="spin-pulse-reverse","fa-fw":c.fixedWidth,"fa-border":c.border,"fa-inverse":c.inverse,"fa-layers-counter":c.counter,"fa-flip-horizontal":c.flip==="horizontal"||c.flip==="both","fa-flip-vertical":c.flip==="vertical"||c.flip==="both",[`fa-${c.size}`]:c.size!==null,[`fa-rotate-${c.rotate}`]:c.rotate!==null,[`fa-pull-${c.pull}`]:c.pull!==null,[`fa-stack-${c.stackItemSize}`]:c.stackItemSize!=null};return Object.keys(n).map(e=>n[e]?e:null).filter(e=>e)},i3=new WeakSet,J4="fa-auto-css";function V8(c,n){if(!n.autoAddCss||i3.has(c))return;if(c.getElementById(J4)!=null){n.autoAddCss=!1,i3.add(c);return}let e=c.createElement("style");e.setAttribute("type","text/css"),e.setAttribute("id",J4),e.innerHTML=Z4.css();let t=c.head.childNodes,s=null;for(let i=t.length-1;i>-1;i--){let l=t[i],a=l.nodeName.toUpperCase();["STYLE","LINK"].indexOf(a)>-1&&(s=l)}c.head.insertBefore(e,s),n.autoAddCss=!1,i3.add(c)}var E8=c=>c.prefix!==void 0&&c.iconName!==void 0,B8=(c,n)=>E8(c)?c:Array.isArray(c)&&c.length===2?{prefix:c[0],iconName:c[1]}:{prefix:n,iconName:c},G8=(()=>{class c{constructor(){this.defaultPrefix="fas",this.fallbackIcon=null,this._autoAddCss=!0}set autoAddCss(e){$4.autoAddCss=e,this._autoAddCss=e}get autoAddCss(){return this._autoAddCss}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),j8=(()=>{class c{constructor(){this.definitions={}}addIcons(...e){for(let t of e){t.prefix in this.definitions||(this.definitions[t.prefix]={}),this.definitions[t.prefix][t.iconName]=t;for(let s of t.icon[2])typeof s=="string"&&(this.definitions[t.prefix][s]=t)}}addIconPacks(...e){for(let t of e){let s=Object.keys(t).map(i=>t[i]);this.addIcons(...s)}}getIconDefinition(e,t){return e in this.definitions&&t in this.definitions[e]?this.definitions[e][t]:null}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),q8=(()=>{class c{constructor(){this.stackItemSize="1x"}ngOnChanges(e){if("size"in e)throw new Error('fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.')}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275dir=p2({type:c,selectors:[["fa-icon","stackItemSize",""],["fa-duotone-icon","stackItemSize",""]],inputs:{stackItemSize:"stackItemSize",size:"size"},standalone:!0,features:[h1]})}}return c})(),U8=(()=>{class c{constructor(e,t){this.renderer=e,this.elementRef=t}ngOnInit(){this.renderer.addClass(this.elementRef.nativeElement,"fa-stack")}ngOnChanges(e){"size"in e&&(e.size.currentValue!=null&&this.renderer.addClass(this.elementRef.nativeElement,`fa-${e.size.currentValue}`),e.size.previousValue!=null&&this.renderer.removeClass(this.elementRef.nativeElement,`fa-${e.size.previousValue}`))}static{this.\u0275fac=function(t){return new(t||c)(H(b3),H(M1))}}static{this.\u0275cmp=C({type:c,selectors:[["fa-stack"]],inputs:{size:"size"},standalone:!0,features:[h1,v],ngContentSelectors:P8,decls:1,vars:0,template:function(t,s){t&1&&(O1(),H1(0))},encapsulation:2})}}return c})(),K4=(()=>{class c{constructor(e,t,s,i,l){this.sanitizer=e,this.config=t,this.iconLibrary=s,this.stackItem=i,this.document=x(a1),l!=null&&i==null&&console.error('FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x"></fa-icon>.')}ngOnChanges(e){if(this.icon==null&&this.config.fallbackIcon==null){F8();return}if(e){let t=this.findIconDefinition(this.icon??this.config.fallbackIcon);if(t!=null){let s=this.buildParams();V8(this.document,this.config);let i=Q4(t,s);this.renderedIconHTML=this.sanitizer.bypassSecurityTrustHtml(i.html.join(`
`))}}}render(){this.ngOnChanges({})}findIconDefinition(e){let t=B8(e,this.config.defaultPrefix);if("icon"in t)return t;let s=this.iconLibrary.getIconDefinition(t.prefix,t.iconName);return s??(R8(t),null)}buildParams(){let e={flip:this.flip,animation:this.animation,border:this.border,inverse:this.inverse,size:this.size||null,pull:this.pull||null,rotate:this.rotate||null,fixedWidth:typeof this.fixedWidth=="boolean"?this.fixedWidth:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize:null},t=typeof this.transform=="string"?Y4.transform(this.transform):this.transform;return{title:this.title,transform:t,classes:I8(e),mask:this.mask!=null?this.findIconDefinition(this.mask):null,symbol:this.symbol,attributes:{role:this.a11yRole}}}static{this.\u0275fac=function(t){return new(t||c)(H(D3),H(G8),H(j8),H(q8,8),H(U8,8))}}static{this.\u0275cmp=C({type:c,selectors:[["fa-icon"]],hostAttrs:[1,"ng-fa-icon"],hostVars:2,hostBindings:function(t,s){t&2&&(g2("innerHTML",s.renderedIconHTML,C3),T1("title",s.title))},inputs:{icon:"icon",title:"title",animation:"animation",mask:"mask",flip:"flip",size:"size",pull:"pull",border:"border",inverse:"inverse",symbol:"symbol",rotate:"rotate",fixedWidth:"fixedWidth",transform:"transform",a11yRole:"a11yRole"},standalone:!0,features:[h1,v],decls:0,vars:0,template:function(t,s){},encapsulation:2})}}return c})();var Q1=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var $8={prefix:"fas",iconName:"mug-saucer",icon:[640,512,["coffee"],"f0f4","M96 64c0-17.7 14.3-32 32-32l320 0 64 0c70.7 0 128 57.3 128 128s-57.3 128-128 128l-32 0c0 53-43 96-96 96l-192 0c-53 0-96-43-96-96L96 64zM480 224l32 0c35.3 0 64-28.7 64-64s-28.7-64-64-64l-32 0 0 128zM32 416l512 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32z"]},J1=$8;var X4={prefix:"fab",iconName:"google",icon:[488,512,[],"f1a0","M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"]};var c0={prefix:"fab",iconName:"linkedin",icon:[448,512,[],"f08c","M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"]};var e0={prefix:"fab",iconName:"facebook",icon:[512,512,[62e3],"f09a","M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"]};var t0={prefix:"fab",iconName:"github",icon:[496,512,[],"f09b","M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"]};var K1=class c{faCoffee=J1;faFacebook=e0;faGoogle=X4;faGithub=t0;faLinkedin=c0;static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-footer"]],standalone:!0,features:[v],decls:11,vars:3,consts:[[1,"text-center","fixed-bottom","bottom-0",2,"background-color","rgb(210,244,249)"],[1,"container","p-2","pb-0"],[1,"mb-1"],["data-mdb-ripple-init","","href","https://www.facebook.com/menna.amr123/","role","button","target","_blank",1,"btn","text-white","btn-floating","m-1","rounded-circle",2,"background-color","#3b5998"],[3,"icon"],["data-mdb-ripple-init","","href","https://www.linkedin.com/in/menna-amr-ahmed/","role","button","target","_blank",1,"btn","text-white","btn-floating","m-1","rounded-circle",2,"background-color","#0082ca"],["data-mdb-ripple-init","","href","https://github.com/Mennamr","role","button","target","_blank",1,"btn","text-white","btn-floating","m-1","rounded-circle",2,"background-color","#333333"],[1,"text-center","p-1","text-light",2,"background-color","rgb(27,99,223)"]],template:function(e,t){e&1&&(h(0,"footer",0)(1,"div",1)(2,"section",2)(3,"a",3),b(4,"fa-icon",4),d(),h(5,"a",5),b(6,"fa-icon",4),d(),h(7,"a",6),b(8,"fa-icon",4),d()()(),h(9,"div",7),M(10," \xA9 2025 Copyright "),d()()),e&2&&(N(4),D("icon",t.faFacebook),N(2),D("icon",t.faLinkedin),N(2),D("icon",t.faGithub))},dependencies:[Q1,K4]})};var X1=class c{title="portfolio";faCoffee=J1;static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-root"]],standalone:!0,features:[v],decls:3,vars:0,template:function(e,t){e&1&&b(0,"app-navbar")(1,"router-outlet")(2,"app-footer")},dependencies:[I3,I1,K1,Q1]})};var c2=class c{static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-about"]],standalone:!0,features:[v],decls:19,vars:0,consts:[[1,"py-5","bg-light","pb-5"],[1,"container","d-flex","flex-column-reverse","flex-md-row","align-items-center","justify-content-center","text-center","text-md-start","pb-5"],[1,"content","me-md-5",2,"max-width","550px"],[1,"subtitle","lead","mt-2","text-info","fw-semibold"],[1,"title","display-3"],[1,"text-secondary","display-5"],[1,"description","text-muted","mt-3"],[1,"button-container","mt-4","pb-5"],["routerLink","/contact",1,"btn","btn-info","text-white","me-2","px-4"],["type","button","routerLink","/projects",1,"btn","btn-outline-info","text-info","px-4","custom-btn"],[1,"image","text-center"],["src","assets/1734220029739.jpeg","alt","",1,"w-10","rounded-circle","shadow",2,"width","480px","height","480px","object-fit","cover"]],template:function(e,t){e&1&&(h(0,"section",0)(1,"div",1)(2,"div",2)(3,"p",3),M(4,"Welcome To My Portfolio!"),d(),h(5,"h1",4),M(6," Menna Amr "),b(7,"br"),h(8,"span",5),M(9,".Net FullStack Developer"),d()(),h(10,"p",6),M(11," Hi, I'm Menna \u2014 a computer science graduate and teaching assistant with a passion for software development and problem-solving. I enjoy building clean, functional web applications and exploring new technologies in .NET and Android development. I'm always eager to learn, collaborate, and create solutions that make a real impact. "),d(),h(12,"div",7)(13,"button",8),M(14,"Hire Me "),d(),h(15,"button",9),M(16,"View my projects"),d()()(),h(17,"div",10),b(18,"img",11),d()()())},dependencies:[F1],styles:[".custom-btn[_ngcontent-%COMP%]:hover{background-color:var(--bs-info);color:#fff!important;border-color:var(--bs-info);transition:all .3s ease}"]})};var e2=class c{static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-contact"]],standalone:!0,features:[v],decls:30,vars:0,consts:[[1,"d-flex","justify-content-center","align-items-center","bg-light","p-1","pb-5",2,"min-height","calc(100vh - 80px)","padding","40px 0","box-sizing","border-box"],[1,"container","shadow","m-1","pt-2","pb-3","rounded-2",2,"max-width","600px","width","90%"],[1,"display-5","text-center"],[1,"row","g-3","justify-content-center","p-3","d-flex","flex-column","align-items-center"],[1,"col-md-6"],["for","inputName",1,"form-label"],["type","text","id","inputName",1,"form-control"],["for","inputEmail",1,"form-label"],["type","email","id","inputEmail",1,"form-control"],["for","inputContactReason",1,"form-label"],["id","inputContactReason",1,"form-select"],["selected",""],[1,"mb-3","col-md-6","pb-0"],["for","inputMessage",1,"form-label"],["id","inputMessage","rows","3",1,"form-control"],[1,"col-12","text-center"],["type","submit",1,"btn","btn-info","text-white"]],template:function(e,t){e&1&&(h(0,"div",0)(1,"div",1)(2,"h1",2),M(3,"Contact Me"),d(),h(4,"form",3)(5,"div",4)(6,"label",5),M(7,"Name"),d(),b(8,"input",6),d(),h(9,"div",4)(10,"label",7),M(11,"Email"),d(),b(12,"input",8),d(),h(13,"div",4)(14,"label",9),M(15,"Reason for contact"),d(),h(16,"select",10)(17,"option",11),M(18,"Choose..."),d(),h(19,"option"),M(20,"Work"),d(),h(21,"option"),M(22,"Feedback"),d()()(),h(23,"div",12)(24,"label",13),M(25,"Enter your message"),d(),b(26,"textarea",14),d(),h(27,"div",15)(28,"button",16),M(29,"Send"),d()()()()())},styles:[".content[_ngcontent-%COMP%]{display:flex;flex-direction:column;justify-content:center}"]})};var Y8=["*"];var Q8=["dialog"];var n0={animation:!0,transitionTimerDelayMs:5},J8=(()=>{class c{constructor(){this.animation=n0.animation}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})();function K8(c){let{transitionDelay:n,transitionDuration:e}=window.getComputedStyle(c),t=parseFloat(n),s=parseFloat(e);return(t+s)*1e3}function s0(c){return typeof c=="string"}function l3(c){return c!=null}function X8(c){return c&&c.then}function i0(c){return(c||document.body).getBoundingClientRect()}function c5(c){return n=>new d3(e=>{let t=l=>c.run(()=>e.next(l)),s=l=>c.run(()=>e.error(l)),i=()=>c.run(()=>e.complete());return n.subscribe({next:t,error:s,complete:i})})}var e5=()=>{},{transitionTimerDelayMs:t5}=n0,t2=new Map,e1=(c,n,e,t)=>{let s=t.context||{},i=t2.get(n);if(i)switch(t.runningTransition){case"continue":return p3;case"stop":c.run(()=>i.transition$.complete()),s=Object.assign(i.context,s),t2.delete(n)}let l=e(n,t.animation,s)||e5;if(!t.animation||window.getComputedStyle(n).transitionProperty==="none")return c.run(()=>l()),r2(void 0).pipe(c5(c));let a=new P,f=new P,r=a.pipe(z3(!0));t2.set(n,{transition$:a,complete:()=>{f.next(),f.complete()},context:s});let p=K8(n);return c.runOutsideAngular(()=>{let z=V(n,"transitionend").pipe(T(r),p1(({target:y})=>y===n)),u=h3(p+t5).pipe(T(r));u3(u,z,f).pipe(T(r)).subscribe(()=>{t2.delete(n),c.run(()=>{l(),a.next(),a.complete()})})}),a.asObservable()};var l0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var a0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var o0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})(),r0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var p9=(()=>{let c=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints&&navigator.maxTouchPoints>2,n=()=>/Android/.test(navigator.userAgent);return typeof navigator<"u"?!!navigator.userAgent&&(c()||n()):!1})();var n5=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","[contenteditable]",'[tabindex]:not([tabindex="-1"])'].join(", ");function f0(c){let n=Array.from(c.querySelectorAll(n5)).filter(e=>e.tabIndex!==-1);return[n[0],n[n.length-1]]}var s5=(c,n,e,t=!1)=>{c.runOutsideAngular(()=>{let s=V(n,"focusin").pipe(T(e),f2(i=>i.target));V(n,"keydown").pipe(T(e),p1(i=>i.key==="Tab"),d2(s)).subscribe(([i,l])=>{let[a,f]=f0(n);(l===a||l===n)&&i.shiftKey&&(f.focus(),i.preventDefault()),l===f&&!i.shiftKey&&(a.focus(),i.preventDefault())}),t&&V(n,"click").pipe(T(e),d2(s),f2(i=>i[1])).subscribe(i=>i.focus())})};var h9=new Date(1882,10,12),u9=new Date(2174,10,25);var z9=1e3*60*60*24;var r3=1080,i5=24*r3,l5=12*r3+793,M9=29*i5+l5,L9=11*r3+204;var m0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var d0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})(),a5=(()=>{class c{constructor(){this._ngbConfig=x(J8),this.backdrop=!0,this.fullscreen=!1,this.keyboard=!0}get animation(){return this._animation??this._ngbConfig.animation}set animation(e){this._animation=e}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),d1=class{constructor(n,e,t){this.nodes=n,this.viewRef=e,this.componentRef=t}};var o5=(()=>{class c{constructor(){this._document=x(a1)}hide(){let e=Math.abs(window.innerWidth-this._document.documentElement.clientWidth),t=this._document.body,s=t.style,{overflow:i,paddingRight:l}=s;if(e>0){let a=parseFloat(window.getComputedStyle(t).paddingRight);s.paddingRight=`${a+e}px`}return s.overflow="hidden",()=>{e>0&&(s.paddingRight=l),s.overflow=i}}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),r5=(()=>{class c{constructor(){this._nativeElement=x(M1).nativeElement,this._zone=x(S1),this._injector=x(s1)}ngOnInit(){L2(()=>e1(this._zone,this._nativeElement,(e,t)=>{t&&i0(e),e.classList.add("show")},{animation:this.animation,runningTransition:"continue"}),{injector:this._injector,phase:M2.MixedReadWrite})}hide(){return e1(this._zone,this._nativeElement,({classList:e})=>e.remove("show"),{animation:this.animation,runningTransition:"stop"})}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275cmp=C({type:c,selectors:[["ngb-modal-backdrop"]],hostAttrs:[2,"z-index","1055"],hostVars:6,hostBindings:function(t,s){t&2&&(D1("modal-backdrop"+(s.backdropClass?" "+s.backdropClass:"")),k1("show",!s.animation)("fade",s.animation))},inputs:{animation:"animation",backdropClass:"backdropClass"},standalone:!0,features:[v],decls:0,vars:0,template:function(t,s){},encapsulation:2})}}return c})(),n2=class{update(n){}close(n){}dismiss(n){}},f5=["animation","ariaLabelledBy","ariaDescribedBy","backdrop","centered","fullscreen","keyboard","scrollable","size","windowClass","modalDialogClass"],m5=["animation","backdropClass"],a3=class{_applyWindowOptions(n,e){f5.forEach(t=>{l3(e[t])&&(n[t]=e[t])})}_applyBackdropOptions(n,e){m5.forEach(t=>{l3(e[t])&&(n[t]=e[t])})}update(n){this._applyWindowOptions(this._windowCmptRef.instance,n),this._backdropCmptRef&&this._backdropCmptRef.instance&&this._applyBackdropOptions(this._backdropCmptRef.instance,n)}get componentInstance(){if(this._contentRef&&this._contentRef.componentRef)return this._contentRef.componentRef.instance}get closed(){return this._closed.asObservable().pipe(T(this._hidden))}get dismissed(){return this._dismissed.asObservable().pipe(T(this._hidden))}get hidden(){return this._hidden.asObservable()}get shown(){return this._windowCmptRef.instance.shown.asObservable()}constructor(n,e,t,s){this._windowCmptRef=n,this._contentRef=e,this._backdropCmptRef=t,this._beforeDismiss=s,this._closed=new P,this._dismissed=new P,this._hidden=new P,n.instance.dismissEvent.subscribe(i=>{this.dismiss(i)}),this.result=new Promise((i,l)=>{this._resolve=i,this._reject=l}),this.result.then(null,()=>{})}close(n){this._windowCmptRef&&(this._closed.next(n),this._resolve(n),this._removeModalElements())}_dismiss(n){this._dismissed.next(n),this._reject(n),this._removeModalElements()}dismiss(n){if(this._windowCmptRef)if(!this._beforeDismiss)this._dismiss(n);else{let e=this._beforeDismiss();X8(e)?e.then(t=>{t!==!1&&this._dismiss(n)},()=>{}):e!==!1&&this._dismiss(n)}}_removeModalElements(){let n=this._windowCmptRef.instance.hide(),e=this._backdropCmptRef?this._backdropCmptRef.instance.hide():r2(void 0);n.subscribe(()=>{let{nativeElement:t}=this._windowCmptRef.location;t.parentNode.removeChild(t),this._windowCmptRef.destroy(),this._contentRef?.viewRef?.destroy(),this._windowCmptRef=null,this._contentRef=null}),e.subscribe(()=>{if(this._backdropCmptRef){let{nativeElement:t}=this._backdropCmptRef.location;t.parentNode.removeChild(t),this._backdropCmptRef.destroy(),this._backdropCmptRef=null}}),w1(n,e).subscribe(()=>{this._hidden.next(),this._hidden.complete()})}},o3=function(c){return c[c.BACKDROP_CLICK=0]="BACKDROP_CLICK",c[c.ESC=1]="ESC",c}(o3||{}),d5=(()=>{class c{constructor(){this._document=x(a1),this._elRef=x(M1),this._zone=x(S1),this._injector=x(s1),this._closed$=new P,this._elWithFocus=null,this.backdrop=!0,this.keyboard=!0,this.dismissEvent=new u2,this.shown=new P,this.hidden=new P}get fullscreenClass(){return this.fullscreen===!0?" modal-fullscreen":s0(this.fullscreen)?` modal-fullscreen-${this.fullscreen}-down`:""}dismiss(e){this.dismissEvent.emit(e)}ngOnInit(){this._elWithFocus=this._document.activeElement,L2(()=>this._show(),{injector:this._injector,phase:M2.MixedReadWrite})}ngOnDestroy(){this._disableEventHandling()}hide(){let{nativeElement:e}=this._elRef,t={animation:this.animation,runningTransition:"stop"},s=e1(this._zone,e,()=>e.classList.remove("show"),t),i=e1(this._zone,this._dialogEl.nativeElement,()=>{},t),l=w1(s,i);return l.subscribe(()=>{this.hidden.next(),this.hidden.complete()}),this._disableEventHandling(),this._restoreFocus(),l}_show(){let e={animation:this.animation,runningTransition:"continue"},t=e1(this._zone,this._elRef.nativeElement,(i,l)=>{l&&i0(i),i.classList.add("show")},e),s=e1(this._zone,this._dialogEl.nativeElement,()=>{},e);w1(t,s).subscribe(()=>{this.shown.next(),this.shown.complete()}),this._enableEventHandling(),this._setFocus()}_enableEventHandling(){let{nativeElement:e}=this._elRef;this._zone.runOutsideAngular(()=>{V(e,"keydown").pipe(T(this._closed$),p1(s=>s.key==="Escape")).subscribe(s=>{this.keyboard?requestAnimationFrame(()=>{s.defaultPrevented||this._zone.run(()=>this.dismiss(o3.ESC))}):this.backdrop==="static"&&this._bumpBackdrop()});let t=!1;V(this._dialogEl.nativeElement,"mousedown").pipe(T(this._closed$),L3(()=>t=!1),M3(()=>V(e,"mouseup").pipe(T(this._closed$),m2(1))),p1(({target:s})=>e===s)).subscribe(()=>{t=!0}),V(e,"click").pipe(T(this._closed$)).subscribe(({target:s})=>{e===s&&(this.backdrop==="static"?this._bumpBackdrop():this.backdrop===!0&&!t&&this._zone.run(()=>this.dismiss(o3.BACKDROP_CLICK))),t=!1})})}_disableEventHandling(){this._closed$.next()}_setFocus(){let{nativeElement:e}=this._elRef;if(!e.contains(document.activeElement)){let t=e.querySelector("[ngbAutofocus]"),s=f0(e)[0];(t||s||e).focus()}}_restoreFocus(){let e=this._document.body,t=this._elWithFocus,s;t&&t.focus&&e.contains(t)?s=t:s=e,this._zone.runOutsideAngular(()=>{setTimeout(()=>s.focus()),this._elWithFocus=null})}_bumpBackdrop(){this.backdrop==="static"&&e1(this._zone,this._elRef.nativeElement,({classList:e})=>(e.add("modal-static"),()=>e.remove("modal-static")),{animation:this.animation,runningTransition:"continue"})}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275cmp=C({type:c,selectors:[["ngb-modal-window"]],viewQuery:function(t,s){if(t&1&&v3(Q8,7),t&2){let i;x3(i=N3())&&(s._dialogEl=i.first)}},hostAttrs:["role","dialog","tabindex","-1"],hostVars:7,hostBindings:function(t,s){t&2&&(T1("aria-modal",!0)("aria-labelledby",s.ariaLabelledBy)("aria-describedby",s.ariaDescribedBy),D1("modal d-block"+(s.windowClass?" "+s.windowClass:"")),k1("fade",s.animation))},inputs:{animation:"animation",ariaLabelledBy:"ariaLabelledBy",ariaDescribedBy:"ariaDescribedBy",backdrop:"backdrop",centered:"centered",fullscreen:"fullscreen",keyboard:"keyboard",scrollable:"scrollable",size:"size",windowClass:"windowClass",modalDialogClass:"modalDialogClass"},outputs:{dismissEvent:"dismiss"},standalone:!0,features:[v],ngContentSelectors:Y8,decls:4,vars:2,consts:[["dialog",""],["role","document"],[1,"modal-content"]],template:function(t,s){t&1&&(O1(),h(0,"div",1,0)(2,"div",2),H1(3),d()()),t&2&&D1("modal-dialog"+(s.size?" modal-"+s.size:"")+(s.centered?" modal-dialog-centered":"")+s.fullscreenClass+(s.scrollable?" modal-dialog-scrollable":"")+(s.modalDialogClass?" "+s.modalDialogClass:""))},styles:[`ngb-modal-window .component-host-scrollable{display:flex;flex-direction:column;overflow:hidden}
`],encapsulation:2})}}return c})(),p5=(()=>{class c{constructor(){this._applicationRef=x(y3),this._injector=x(s1),this._environmentInjector=x(h2),this._document=x(a1),this._scrollBar=x(o5),this._activeWindowCmptHasChanged=new P,this._ariaHiddenValues=new Map,this._scrollBarRestoreFn=null,this._modalRefs=[],this._windowCmpts=[],this._activeInstances=new u2;let e=x(S1);this._activeWindowCmptHasChanged.subscribe(()=>{if(this._windowCmpts.length){let t=this._windowCmpts[this._windowCmpts.length-1];s5(e,t.location.nativeElement,this._activeWindowCmptHasChanged),this._revertAriaHidden(),this._setAriaHidden(t.location.nativeElement)}})}_restoreScrollBar(){let e=this._scrollBarRestoreFn;e&&(this._scrollBarRestoreFn=null,e())}_hideScrollBar(){this._scrollBarRestoreFn||(this._scrollBarRestoreFn=this._scrollBar.hide())}open(e,t,s){let i=s.container instanceof HTMLElement?s.container:l3(s.container)?this._document.querySelector(s.container):this._document.body;if(!i)throw new Error(`The specified modal container "${s.container||"body"}" was not found in the DOM.`);this._hideScrollBar();let l=new n2;e=s.injector||e;let a=e.get(h2,null)||this._environmentInjector,f=this._getContentRef(e,a,t,l,s),r=s.backdrop!==!1?this._attachBackdrop(i):void 0,p=this._attachWindowComponent(i,f.nodes),z=new a3(p,f,r,s.beforeDismiss);return this._registerModalRef(z),this._registerWindowCmpt(p),z.hidden.pipe(m2(1)).subscribe(()=>Promise.resolve(!0).then(()=>{this._modalRefs.length||(this._document.body.classList.remove("modal-open"),this._restoreScrollBar(),this._revertAriaHidden())})),l.close=u=>{z.close(u)},l.dismiss=u=>{z.dismiss(u)},l.update=u=>{z.update(u)},z.update(s),this._modalRefs.length===1&&this._document.body.classList.add("modal-open"),r&&r.instance&&r.changeDetectorRef.detectChanges(),p.changeDetectorRef.detectChanges(),z}get activeInstances(){return this._activeInstances}dismissAll(e){this._modalRefs.forEach(t=>t.dismiss(e))}hasOpenModals(){return this._modalRefs.length>0}_attachBackdrop(e){let t=P1(r5,{environmentInjector:this._applicationRef.injector,elementInjector:this._injector});return this._applicationRef.attachView(t.hostView),e.appendChild(t.location.nativeElement),t}_attachWindowComponent(e,t){let s=P1(d5,{environmentInjector:this._applicationRef.injector,elementInjector:this._injector,projectableNodes:t});return this._applicationRef.attachView(s.hostView),e.appendChild(s.location.nativeElement),s}_getContentRef(e,t,s,i,l){return s?s instanceof _3?this._createFromTemplateRef(s,i):s0(s)?this._createFromString(s):this._createFromComponent(e,t,s,i,l):new d1([])}_createFromTemplateRef(e,t){let s={$implicit:t,close(l){t.close(l)},dismiss(l){t.dismiss(l)}},i=e.createEmbeddedView(s);return this._applicationRef.attachView(i),new d1([i.rootNodes],i)}_createFromString(e){let t=this._document.createTextNode(`${e}`);return new d1([[t]])}_createFromComponent(e,t,s,i,l){let a=s1.create({providers:[{provide:n2,useValue:i}],parent:e}),f=P1(s,{environmentInjector:t,elementInjector:a}),r=f.location.nativeElement;return l.scrollable&&r.classList.add("component-host-scrollable"),this._applicationRef.attachView(f.hostView),new d1([[r]],f.hostView,f)}_setAriaHidden(e){let t=e.parentElement;t&&e!==this._document.body&&(Array.from(t.children).forEach(s=>{s!==e&&s.nodeName!=="SCRIPT"&&(this._ariaHiddenValues.set(s,s.getAttribute("aria-hidden")),s.setAttribute("aria-hidden","true"))}),this._setAriaHidden(t))}_revertAriaHidden(){this._ariaHiddenValues.forEach((e,t)=>{e?t.setAttribute("aria-hidden",e):t.removeAttribute("aria-hidden")}),this._ariaHiddenValues.clear()}_registerModalRef(e){let t=()=>{let s=this._modalRefs.indexOf(e);s>-1&&(this._modalRefs.splice(s,1),this._activeInstances.emit(this._modalRefs))};this._modalRefs.push(e),this._activeInstances.emit(this._modalRefs),e.result.then(t,t)}_registerWindowCmpt(e){this._windowCmpts.push(e),this._activeWindowCmptHasChanged.next(),e.onDestroy(()=>{let t=this._windowCmpts.indexOf(e);t>-1&&(this._windowCmpts.splice(t,1),this._activeWindowCmptHasChanged.next())})}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),f3=(()=>{class c{constructor(){this._injector=x(s1),this._modalStack=x(p5),this._config=x(a5)}open(e,t={}){let s=o2(m3(o2({},this._config),{animation:this._config.animation}),t);return this._modalStack.open(this._injector,e,s)}get activeInstances(){return this._modalStack.activeInstances}dismissAll(e){this._modalStack.dismissAll(e)}hasOpenModals(){return this._modalStack.hasOpenModals()}static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275prov=E({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),p0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({providers:[f3]})}}return c})();var h0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var u0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var z0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var M0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var L0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var g0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var C0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var _0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var b0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var g9=new g3("live announcer delay",{providedIn:"root",factory:()=>100});var v0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})();var x0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({})}}return c})(),h5=[l0,a0,o0,r0,m0,d0,p0,h0,x0,u0,z0,M0,L0,g0,C0,_0,b0,v0],N0=(()=>{class c{static{this.\u0275fac=function(t){return new(t||c)}}static{this.\u0275mod=_({type:c})}static{this.\u0275inj=g({imports:[h5,l0,a0,o0,r0,m0,d0,p0,h0,x0,u0,z0,M0,L0,g0,C0,_0,b0,v0]})}}return c})();function z5(c,n){if(c&1&&(h(0,"span",10),M(1),d()),c&2){let e=n.$implicit;N(),v2(" ",e," ")}}function M5(c,n){if(c&1){let e=A1();h(0,"div",11)(1,"h4",12),M(2),d(),h(3,"button",13),L1("click",function(){let s=u1(e).$implicit;return z1(s.dismiss())}),d()(),h(4,"div",14),b(5,"img",15),d(),h(6,"div",16)(7,"p"),M(8),d()(),h(9,"div",17)(10,"button",18),L1("click",function(){let s=u1(e).$implicit;return z1(s.close())}),M(11,"Close"),d()()}if(c&2){let e=C2();N(2),l1(e.project.name),N(3),_2("src",e.project.pictures,z2),N(3),l1(e.project.description)}}var s2=class c{constructor(n){this.modalService=n}open(n){this.modalService.open(n,{centered:!0})}project={};static \u0275fac=function(e){return new(e||c)(H(f3))};static \u0275cmp=C({type:c,selectors:[["app-project-card"]],inputs:{project:"project"},standalone:!0,features:[g1([]),v],decls:15,vars:4,consts:[["content",""],[1,"card","shadow","mt-5","project-card"],[1,"card-body","d-flex","flex-column"],[1,"card-title","text-center"],[1,"d-flex","flex-wrap","justify-content-center","gap-2","my-2"],["class","badge bg-info",4,"ngFor","ngForOf"],[1,"card-text","m-1"],[1,"text-center","mt-auto"],["target","_blank",1,"card-link",3,"href"],[1,"btn","btn-info","btn-sm","mx-2","text-white",3,"click"],[1,"badge","bg-info"],[1,"modal-header"],[1,"modal-title"],["type","button","aria-label","Close",1,"btn-close",3,"click"],[1,"modal-images"],["alt","",1,"w-100",3,"src"],[1,"modal-body"],[1,"modal-footer"],["type","button",1,"btn","btn-secondary",3,"click"]],template:function(e,t){if(e&1){let s=A1();h(0,"div",1)(1,"div",2)(2,"h5",3),M(3),d(),h(4,"div",4),i1(5,z5,2,1,"span",5),d(),h(6,"p",6),M(7),d(),h(8,"div",7)(9,"a",8),M(10,"Project Link"),d(),h(11,"button",9),L1("click",function(){u1(s);let l=b2(14);return z1(t.open(l))}),M(12,"View Project"),d()()()(),i1(13,M5,12,3,"ng-template",null,0,x2)}e&2&&(N(3),l1(t.project.name),N(2),D("ngForOf",t.project.tools),N(2),l1(t.project.summary),N(2),_2("href",t.project.projectLink,z2))},dependencies:[R1,T3,N0],styles:[".project-card[_ngcontent-%COMP%]{width:288px;height:300px;display:flex;flex-direction:column}"]})};function L5(c,n){if(c&1&&(h(0,"div",3),b(1,"app-project-card",4),d()),c&2){let e=n.$implicit;N(),D("project",e)}}var i2=class c{projects=[{id:0,name:"Recipes Website",summary:"An interactive project to showcase different tools and features of Bootstrap. It was the final project for the ITI's Bootstrap course",description:" ",projectLink:"https://github.com/Mennamr/recipesWebsite",tools:["HTML","CSS","JavaScript","Bootstrap5"],pictures:["/assets/recettes.png "]},{id:1,name:"To-Do List",summary:"A simple To-do list website using HTML, CSS and JavaScript. CRUD operations are implemented with a simple and effective design. The website is responsive and utilizes session storage to keep the data and session history available.",description:" ",projectLink:"https://github.com/Mennamr/ToDoList",tools:["HTML","CSS","JavaScript"],pictures:["/assets/todo.png"]},{id:2,name:"Connect Four Game",summary:"A connect four game (also know as four in a row) using visual C# winforms.",description:" ",projectLink:"https://github.com/Mennamr/ConnectFour",tools:["C#","Windows Forms"],pictures:["/assets/connectFour.png"]}];static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-projects"]],standalone:!0,features:[g1([]),v],decls:3,vars:1,consts:[[1,"container","pb-5"],[1,"row","justify-content-center","pb-5"],["class","col-lg-4 col-md-6 mb-4 pt-3","style","max-width: 380px; min-width: 380px",4,"ngFor","ngForOf"],[1,"col-lg-4","col-md-6","mb-4","pt-3",2,"max-width","380px","min-width","380px"],[3,"project"]],template:function(e,t){e&1&&(h(0,"div",0)(1,"div",1),i1(2,L5,2,1,"div",2),d()()),e&2&&(N(2),D("ngForOf",t.projects))},dependencies:[s2,R1]})};var l2=class c{static \u0275fac=function(e){return new(e||c)};static \u0275cmp=C({type:c,selectors:[["app-not-found"]],standalone:!0,features:[v],decls:2,vars:0,consts:[[1,"error-page"],["src","/assets/error404.png","alt","",1,"error"]],template:function(e,t){e&1&&(h(0,"div",0),b(1,"img",1),d())},styles:["html[_ngcontent-%COMP%], body[_ngcontent-%COMP%]{margin:0;overflow:hidden}.error-page[_ngcontent-%COMP%]{height:80vh;width:100vw;display:flex;align-items:center;justify-content:center;background-color:#000}.error-page[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}"]})};var y0=[{path:"",redirectTo:"about",pathMatch:"full"},{path:"about",component:c2},{path:"contact",component:e2},{path:"projects",component:i2},{path:"**",component:l2}];var w0={providers:[w3({eventCoalescing:!0}),E3(y0),R3(),A3()]};var g5={providers:[F3()]},S0=S3(w0,g5);var C5=c=>k3(X1,S0,c),J9=C5;export{J9 as a};
