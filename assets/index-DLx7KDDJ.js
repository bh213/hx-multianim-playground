var bd=Object.defineProperty;var vd=(e,n,t)=>n in e?bd(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var tn=(e,n,t)=>vd(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var ni=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Xi(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ts={exports:{}},sr={},as={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var na=Symbol.for("react.element"),wd=Symbol.for("react.portal"),yd=Symbol.for("react.fragment"),_d=Symbol.for("react.strict_mode"),Sd=Symbol.for("react.profiler"),Fd=Symbol.for("react.provider"),kd=Symbol.for("react.context"),Cd=Symbol.for("react.forward_ref"),$d=Symbol.for("react.suspense"),Pd=Symbol.for("react.memo"),Td=Symbol.for("react.lazy"),qo=Symbol.iterator;function Rd(e){return e===null||typeof e!="object"?null:(e=qo&&e[qo]||e["@@iterator"],typeof e=="function"?e:null)}var rs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},is=Object.assign,os={};function pt(e,n,t){this.props=e,this.context=n,this.refs=os,this.updater=t||rs}pt.prototype.isReactComponent={};pt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};pt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ls(){}ls.prototype=pt.prototype;function Ki(e,n,t){this.props=e,this.context=n,this.refs=os,this.updater=t||rs}var Zi=Ki.prototype=new ls;Zi.constructor=Ki;is(Zi,pt.prototype);Zi.isPureReactComponent=!0;var Qo=Array.isArray,ss=Object.prototype.hasOwnProperty,Ji={current:null},ds={key:!0,ref:!0,__self:!0,__source:!0};function cs(e,n,t){var a,r={},i=null,o=null;if(n!=null)for(a in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)ss.call(n,a)&&!ds.hasOwnProperty(a)&&(r[a]=n[a]);var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){for(var c=Array(l),p=0;p<l;p++)c[p]=arguments[p+2];r.children=c}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)r[a]===void 0&&(r[a]=l[a]);return{$$typeof:na,type:e,key:i,ref:o,props:r,_owner:Ji.current}}function Ed(e,n){return{$$typeof:na,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function eo(e){return typeof e=="object"&&e!==null&&e.$$typeof===na}function Ad(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Yo=/\/+/g;function Pr(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Ad(""+e.key):n.toString(36)}function ka(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case na:case wd:o=!0}}if(o)return o=e,r=r(o),e=a===""?"."+Pr(o,0):a,Qo(r)?(t="",e!=null&&(t=e.replace(Yo,"$&/")+"/"),ka(r,n,t,"",function(p){return p})):r!=null&&(eo(r)&&(r=Ed(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Yo,"$&/")+"/")+e)),n.push(r)),1;if(o=0,a=a===""?".":a+":",Qo(e))for(var l=0;l<e.length;l++){i=e[l];var c=a+Pr(i,l);o+=ka(i,n,t,c,r)}else if(c=Rd(e),typeof c=="function")for(e=c.call(e),l=0;!(i=e.next()).done;)i=i.value,c=a+Pr(i,l++),o+=ka(i,n,t,c,r);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function la(e,n,t){if(e==null)return e;var a=[],r=0;return ka(e,a,"","",function(i){return n.call(t,i,r++)}),a}function Bd(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Ca={transition:null},Dd={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Ca,ReactCurrentOwner:Ji};function us(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:la,forEach:function(e,n,t){la(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return la(e,function(){n++}),n},toArray:function(e){return la(e,function(n){return n})||[]},only:function(e){if(!eo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=pt;A.Fragment=yd;A.Profiler=Sd;A.PureComponent=Ki;A.StrictMode=_d;A.Suspense=$d;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dd;A.act=us;A.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var a=is({},e.props),r=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=Ji.current),n.key!==void 0&&(r=""+n.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in n)ss.call(n,c)&&!ds.hasOwnProperty(c)&&(a[c]=n[c]===void 0&&l!==void 0?l[c]:n[c])}var c=arguments.length-2;if(c===1)a.children=t;else if(1<c){l=Array(c);for(var p=0;p<c;p++)l[p]=arguments[p+2];a.children=l}return{$$typeof:na,type:e.type,key:r,ref:i,props:a,_owner:o}};A.createContext=function(e){return e={$$typeof:kd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Fd,_context:e},e.Consumer=e};A.createElement=cs;A.createFactory=function(e){var n=cs.bind(null,e);return n.type=e,n};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:Cd,render:e}};A.isValidElement=eo;A.lazy=function(e){return{$$typeof:Td,_payload:{_status:-1,_result:e},_init:Bd}};A.memo=function(e,n){return{$$typeof:Pd,type:e,compare:n===void 0?null:n}};A.startTransition=function(e){var n=Ca.transition;Ca.transition={};try{e()}finally{Ca.transition=n}};A.unstable_act=us;A.useCallback=function(e,n){return ce.current.useCallback(e,n)};A.useContext=function(e){return ce.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};A.useEffect=function(e,n){return ce.current.useEffect(e,n)};A.useId=function(){return ce.current.useId()};A.useImperativeHandle=function(e,n,t){return ce.current.useImperativeHandle(e,n,t)};A.useInsertionEffect=function(e,n){return ce.current.useInsertionEffect(e,n)};A.useLayoutEffect=function(e,n){return ce.current.useLayoutEffect(e,n)};A.useMemo=function(e,n){return ce.current.useMemo(e,n)};A.useReducer=function(e,n,t){return ce.current.useReducer(e,n,t)};A.useRef=function(e){return ce.current.useRef(e)};A.useState=function(e){return ce.current.useState(e)};A.useSyncExternalStore=function(e,n,t){return ce.current.useSyncExternalStore(e,n,t)};A.useTransition=function(){return ce.current.useTransition()};A.version="18.3.1";as.exports=A;var ie=as.exports;const Ld=Xi(ie);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zd=ie,Id=Symbol.for("react.element"),Nd=Symbol.for("react.fragment"),Od=Object.prototype.hasOwnProperty,Wd=zd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Hd={key:!0,ref:!0,__self:!0,__source:!0};function ps(e,n,t){var a,r={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(a in n)Od.call(n,a)&&!Hd.hasOwnProperty(a)&&(r[a]=n[a]);if(e&&e.defaultProps)for(a in n=e.defaultProps,n)r[a]===void 0&&(r[a]=n[a]);return{$$typeof:Id,type:e,key:i,ref:o,props:r,_owner:Wd.current}}sr.Fragment=Nd;sr.jsx=ps;sr.jsxs=ps;ts.exports=sr;var B=ts.exports,ti={},fs={exports:{}},_e={},ms={exports:{}},hs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(k,R){var E=k.length;k.push(R);e:for(;0<E;){var N=E-1>>>1,z=k[N];if(0<r(z,R))k[N]=R,k[E]=z,E=N;else break e}}function t(k){return k.length===0?null:k[0]}function a(k){if(k.length===0)return null;var R=k[0],E=k.pop();if(E!==R){k[0]=E;e:for(var N=0,z=k.length,On=z>>>1;N<On;){var te=2*(N+1)-1,Ve=k[te],Fe=te+1,je=k[Fe];if(0>r(Ve,E))Fe<z&&0>r(je,Ve)?(k[N]=je,k[Fe]=E,N=Fe):(k[N]=Ve,k[te]=E,N=te);else if(Fe<z&&0>r(je,E))k[N]=je,k[Fe]=E,N=Fe;else break e}}return R}function r(k,R){var E=k.sortIndex-R.sortIndex;return E!==0?E:k.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var c=[],p=[],b=1,x=null,m=3,v=!1,S=!1,w=!1,$=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,s=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(k){for(var R=t(p);R!==null;){if(R.callback===null)a(p);else if(R.startTime<=k)a(p),R.sortIndex=R.expirationTime,n(c,R);else break;R=t(p)}}function f(k){if(w=!1,d(k),!S)if(t(c)!==null)S=!0,gt(h);else{var R=t(p);R!==null&&Nn(f,R.startTime-k)}}function h(k,R){S=!1,w&&(w=!1,u(_),_=-1),v=!0;var E=m;try{for(d(R),x=t(c);x!==null&&(!(x.expirationTime>R)||k&&!L());){var N=x.callback;if(typeof N=="function"){x.callback=null,m=x.priorityLevel;var z=N(x.expirationTime<=R);R=e.unstable_now(),typeof z=="function"?x.callback=z:x===t(c)&&a(c),d(R)}else a(c);x=t(c)}if(x!==null)var On=!0;else{var te=t(p);te!==null&&Nn(f,te.startTime-R),On=!1}return On}finally{x=null,m=E,v=!1}}var g=!1,y=null,_=-1,C=5,T=-1;function L(){return!(e.unstable_now()-T<C)}function pe(){if(y!==null){var k=e.unstable_now();T=k;var R=!0;try{R=y(!0,k)}finally{R?nn():(g=!1,y=null)}}else g=!1}var nn;if(typeof s=="function")nn=function(){s(pe)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,Fr=ht.port2;ht.port1.onmessage=pe,nn=function(){Fr.postMessage(null)}}else nn=function(){$(pe,0)};function gt(k){y=k,g||(g=!0,nn())}function Nn(k,R){_=$(function(){k(e.unstable_now())},R)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(k){k.callback=null},e.unstable_continueExecution=function(){S||v||(S=!0,gt(h))},e.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<k?Math.floor(1e3/k):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return t(c)},e.unstable_next=function(k){switch(m){case 1:case 2:case 3:var R=3;break;default:R=m}var E=m;m=R;try{return k()}finally{m=E}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(k,R){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var E=m;m=k;try{return R()}finally{m=E}},e.unstable_scheduleCallback=function(k,R,E){var N=e.unstable_now();switch(typeof E=="object"&&E!==null?(E=E.delay,E=typeof E=="number"&&0<E?N+E:N):E=N,k){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=E+z,k={id:b++,callback:R,priorityLevel:k,startTime:E,expirationTime:z,sortIndex:-1},E>N?(k.sortIndex=E,n(p,k),t(c)===null&&k===t(p)&&(w?(u(_),_=-1):w=!0,Nn(f,E-N))):(k.sortIndex=z,n(c,k),S||v||(S=!0,gt(h))),k},e.unstable_shouldYield=L,e.unstable_wrapCallback=function(k){var R=m;return function(){var E=m;m=R;try{return k.apply(this,arguments)}finally{m=E}}}})(hs);ms.exports=hs;var Md=ms.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vd=ie,ye=Md;function F(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var gs=new Set,Nt={};function zn(e,n){it(e,n),it(e+"Capture",n)}function it(e,n){for(Nt[e]=n,e=0;e<n.length;e++)gs.add(n[e])}var Xe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ai=Object.prototype.hasOwnProperty,jd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xo={},Ko={};function Gd(e){return ai.call(Ko,e)?!0:ai.call(Xo,e)?!1:jd.test(e)?Ko[e]=!0:(Xo[e]=!0,!1)}function Ud(e,n,t,a){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function qd(e,n,t,a){if(n===null||typeof n>"u"||Ud(e,n,t,a))return!0;if(a)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ue(e,n,t,a,r,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ne[n]=new ue(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var no=/[\-:]([a-z])/g;function to(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(no,to);ne[n]=new ue(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(no,to);ne[n]=new ue(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(no,to);ne[n]=new ue(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function ao(e,n,t,a){var r=ne.hasOwnProperty(n)?ne[n]:null;(r!==null?r.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(qd(n,t,r,a)&&(t=null),a||r===null?Gd(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):r.mustUseProperty?e[r.propertyName]=t===null?r.type===3?!1:"":t:(n=r.attributeName,a=r.attributeNamespace,t===null?e.removeAttribute(n):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,a?e.setAttributeNS(a,n,t):e.setAttribute(n,t))))}var en=Vd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sa=Symbol.for("react.element"),Hn=Symbol.for("react.portal"),Mn=Symbol.for("react.fragment"),ro=Symbol.for("react.strict_mode"),ri=Symbol.for("react.profiler"),xs=Symbol.for("react.provider"),bs=Symbol.for("react.context"),io=Symbol.for("react.forward_ref"),ii=Symbol.for("react.suspense"),oi=Symbol.for("react.suspense_list"),oo=Symbol.for("react.memo"),rn=Symbol.for("react.lazy"),vs=Symbol.for("react.offscreen"),Zo=Symbol.iterator;function xt(e){return e===null||typeof e!="object"?null:(e=Zo&&e[Zo]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,Tr;function kt(e){if(Tr===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Tr=n&&n[1]||""}return`
`+Tr+e}var Rr=!1;function Er(e,n){if(!e||Rr)return"";Rr=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(p){var a=p}Reflect.construct(e,[],n)}else{try{n.call()}catch(p){a=p}e.call(n.prototype)}else{try{throw Error()}catch(p){a=p}e()}}catch(p){if(p&&a&&typeof p.stack=="string"){for(var r=p.stack.split(`
`),i=a.stack.split(`
`),o=r.length-1,l=i.length-1;1<=o&&0<=l&&r[o]!==i[l];)l--;for(;1<=o&&0<=l;o--,l--)if(r[o]!==i[l]){if(o!==1||l!==1)do if(o--,l--,0>l||r[o]!==i[l]){var c=`
`+r[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=l);break}}}finally{Rr=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?kt(e):""}function Qd(e){switch(e.tag){case 5:return kt(e.type);case 16:return kt("Lazy");case 13:return kt("Suspense");case 19:return kt("SuspenseList");case 0:case 2:case 15:return e=Er(e.type,!1),e;case 11:return e=Er(e.type.render,!1),e;case 1:return e=Er(e.type,!0),e;default:return""}}function li(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mn:return"Fragment";case Hn:return"Portal";case ri:return"Profiler";case ro:return"StrictMode";case ii:return"Suspense";case oi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case bs:return(e.displayName||"Context")+".Consumer";case xs:return(e._context.displayName||"Context")+".Provider";case io:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case oo:return n=e.displayName||null,n!==null?n:li(e.type)||"Memo";case rn:n=e._payload,e=e._init;try{return li(e(n))}catch{}}return null}function Yd(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return li(n);case 8:return n===ro?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function vn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ws(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Xd(e){var n=ws(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),a=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function da(e){e._valueTracker||(e._valueTracker=Xd(e))}function ys(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=ws(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}function Ia(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function si(e,n){var t=n.checked;return G({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Jo(e,n){var t=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;t=vn(n.value!=null?n.value:t),e._wrapperState={initialChecked:a,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function _s(e,n){n=n.checked,n!=null&&ao(e,"checked",n,!1)}function di(e,n){_s(e,n);var t=vn(n.value),a=n.type;if(t!=null)a==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(a==="submit"||a==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?ci(e,n.type,t):n.hasOwnProperty("defaultValue")&&ci(e,n.type,vn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function el(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function ci(e,n,t){(n!=="number"||Ia(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Ct=Array.isArray;function Jn(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+vn(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function ui(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(F(91));return G({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function nl(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(F(92));if(Ct(t)){if(1<t.length)throw Error(F(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:vn(t)}}function Ss(e,n){var t=vn(n.value),a=vn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),a!=null&&(e.defaultValue=""+a)}function tl(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Fs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pi(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Fs(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ca,ks=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,a,r){MSApp.execUnsafeLocalFunction(function(){return e(n,t,a,r)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(ca=ca||document.createElement("div"),ca.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ca.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Ot(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Tt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Kd=["Webkit","ms","Moz","O"];Object.keys(Tt).forEach(function(e){Kd.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Tt[n]=Tt[e]})});function Cs(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Tt.hasOwnProperty(e)&&Tt[e]?(""+n).trim():n+"px"}function $s(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var a=t.indexOf("--")===0,r=Cs(t,n[t],a);t==="float"&&(t="cssFloat"),a?e.setProperty(t,r):e[t]=r}}var Zd=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fi(e,n){if(n){if(Zd[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(F(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(F(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(F(61))}if(n.style!=null&&typeof n.style!="object")throw Error(F(62))}}function mi(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hi=null;function lo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gi=null,et=null,nt=null;function al(e){if(e=ra(e)){if(typeof gi!="function")throw Error(F(280));var n=e.stateNode;n&&(n=fr(n),gi(e.stateNode,e.type,n))}}function Ps(e){et?nt?nt.push(e):nt=[e]:et=e}function Ts(){if(et){var e=et,n=nt;if(nt=et=null,al(e),n)for(e=0;e<n.length;e++)al(n[e])}}function Rs(e,n){return e(n)}function Es(){}var Ar=!1;function As(e,n,t){if(Ar)return e(n,t);Ar=!0;try{return Rs(e,n,t)}finally{Ar=!1,(et!==null||nt!==null)&&(Es(),Ts())}}function Wt(e,n){var t=e.stateNode;if(t===null)return null;var a=fr(t);if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(F(231,n,typeof t));return t}var xi=!1;if(Xe)try{var bt={};Object.defineProperty(bt,"passive",{get:function(){xi=!0}}),window.addEventListener("test",bt,bt),window.removeEventListener("test",bt,bt)}catch{xi=!1}function Jd(e,n,t,a,r,i,o,l,c){var p=Array.prototype.slice.call(arguments,3);try{n.apply(t,p)}catch(b){this.onError(b)}}var Rt=!1,Na=null,Oa=!1,bi=null,ec={onError:function(e){Rt=!0,Na=e}};function nc(e,n,t,a,r,i,o,l,c){Rt=!1,Na=null,Jd.apply(ec,arguments)}function tc(e,n,t,a,r,i,o,l,c){if(nc.apply(this,arguments),Rt){if(Rt){var p=Na;Rt=!1,Na=null}else throw Error(F(198));Oa||(Oa=!0,bi=p)}}function In(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Bs(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function rl(e){if(In(e)!==e)throw Error(F(188))}function ac(e){var n=e.alternate;if(!n){if(n=In(e),n===null)throw Error(F(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return rl(r),e;if(i===a)return rl(r),n;i=i.sibling}throw Error(F(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,l=r.child;l;){if(l===t){o=!0,t=r,a=i;break}if(l===a){o=!0,a=r,t=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===t){o=!0,t=i,a=r;break}if(l===a){o=!0,a=i,t=r;break}l=l.sibling}if(!o)throw Error(F(189))}}if(t.alternate!==a)throw Error(F(190))}if(t.tag!==3)throw Error(F(188));return t.stateNode.current===t?e:n}function Ds(e){return e=ac(e),e!==null?Ls(e):null}function Ls(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ls(e);if(n!==null)return n;e=e.sibling}return null}var zs=ye.unstable_scheduleCallback,il=ye.unstable_cancelCallback,rc=ye.unstable_shouldYield,ic=ye.unstable_requestPaint,q=ye.unstable_now,oc=ye.unstable_getCurrentPriorityLevel,so=ye.unstable_ImmediatePriority,Is=ye.unstable_UserBlockingPriority,Wa=ye.unstable_NormalPriority,lc=ye.unstable_LowPriority,Ns=ye.unstable_IdlePriority,dr=null,He=null;function sc(e){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(dr,e,void 0,(e.current.flags&128)===128)}catch{}}var Le=Math.clz32?Math.clz32:uc,dc=Math.log,cc=Math.LN2;function uc(e){return e>>>=0,e===0?32:31-(dc(e)/cc|0)|0}var ua=64,pa=4194304;function $t(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ha(e,n){var t=e.pendingLanes;if(t===0)return 0;var a=0,r=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var l=o&~r;l!==0?a=$t(l):(i&=o,i!==0&&(a=$t(i)))}else o=t&~r,o!==0?a=$t(o):i!==0&&(a=$t(i));if(a===0)return 0;if(n!==0&&n!==a&&!(n&r)&&(r=a&-a,i=n&-n,r>=i||r===16&&(i&4194240)!==0))return n;if(a&4&&(a|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=a;0<n;)t=31-Le(n),r=1<<t,a|=e[t],n&=~r;return a}function pc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fc(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Le(i),l=1<<o,c=r[o];c===-1?(!(l&t)||l&a)&&(r[o]=pc(l,n)):c<=n&&(e.expiredLanes|=l),i&=~l}}function vi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Os(){var e=ua;return ua<<=1,!(ua&4194240)&&(ua=64),e}function Br(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function ta(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Le(n),e[n]=t}function mc(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var a=e.eventTimes;for(e=e.expirationTimes;0<t;){var r=31-Le(t),i=1<<r;n[r]=0,a[r]=-1,e[r]=-1,t&=~i}}function co(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Le(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}var I=0;function Ws(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Hs,uo,Ms,Vs,js,wi=!1,fa=[],un=null,pn=null,fn=null,Ht=new Map,Mt=new Map,ln=[],hc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ol(e,n){switch(e){case"focusin":case"focusout":un=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":fn=null;break;case"pointerover":case"pointerout":Ht.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mt.delete(n.pointerId)}}function vt(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=ra(n),n!==null&&uo(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function gc(e,n,t,a,r){switch(n){case"focusin":return un=vt(un,e,n,t,a,r),!0;case"dragenter":return pn=vt(pn,e,n,t,a,r),!0;case"mouseover":return fn=vt(fn,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Ht.set(i,vt(Ht.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Mt.set(i,vt(Mt.get(i)||null,e,n,t,a,r)),!0}return!1}function Gs(e){var n=Cn(e.target);if(n!==null){var t=In(n);if(t!==null){if(n=t.tag,n===13){if(n=Bs(t),n!==null){e.blockedOn=n,js(e.priority,function(){Ms(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $a(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=yi(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);hi=a,t.target.dispatchEvent(a),hi=null}else return n=ra(t),n!==null&&uo(n),e.blockedOn=t,!1;n.shift()}return!0}function ll(e,n,t){$a(e)&&t.delete(n)}function xc(){wi=!1,un!==null&&$a(un)&&(un=null),pn!==null&&$a(pn)&&(pn=null),fn!==null&&$a(fn)&&(fn=null),Ht.forEach(ll),Mt.forEach(ll)}function wt(e,n){e.blockedOn===n&&(e.blockedOn=null,wi||(wi=!0,ye.unstable_scheduleCallback(ye.unstable_NormalPriority,xc)))}function Vt(e){function n(r){return wt(r,e)}if(0<fa.length){wt(fa[0],e);for(var t=1;t<fa.length;t++){var a=fa[t];a.blockedOn===e&&(a.blockedOn=null)}}for(un!==null&&wt(un,e),pn!==null&&wt(pn,e),fn!==null&&wt(fn,e),Ht.forEach(n),Mt.forEach(n),t=0;t<ln.length;t++)a=ln[t],a.blockedOn===e&&(a.blockedOn=null);for(;0<ln.length&&(t=ln[0],t.blockedOn===null);)Gs(t),t.blockedOn===null&&ln.shift()}var tt=en.ReactCurrentBatchConfig,Ma=!0;function bc(e,n,t,a){var r=I,i=tt.transition;tt.transition=null;try{I=1,po(e,n,t,a)}finally{I=r,tt.transition=i}}function vc(e,n,t,a){var r=I,i=tt.transition;tt.transition=null;try{I=4,po(e,n,t,a)}finally{I=r,tt.transition=i}}function po(e,n,t,a){if(Ma){var r=yi(e,n,t,a);if(r===null)Vr(e,n,a,Va,t),ol(e,a);else if(gc(r,e,n,t,a))a.stopPropagation();else if(ol(e,a),n&4&&-1<hc.indexOf(e)){for(;r!==null;){var i=ra(r);if(i!==null&&Hs(i),i=yi(e,n,t,a),i===null&&Vr(e,n,a,Va,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Vr(e,n,a,null,t)}}var Va=null;function yi(e,n,t,a){if(Va=null,e=lo(a),e=Cn(e),e!==null)if(n=In(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Bs(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Va=e,null}function Us(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(oc()){case so:return 1;case Is:return 4;case Wa:case lc:return 16;case Ns:return 536870912;default:return 16}default:return 16}}var dn=null,fo=null,Pa=null;function qs(){if(Pa)return Pa;var e,n=fo,t=n.length,a,r="value"in dn?dn.value:dn.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return Pa=r.slice(e,1<a?1-a:void 0)}function Ta(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ma(){return!0}function sl(){return!1}function Se(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ma:sl,this.isPropagationStopped=sl,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ma)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ma)},persist:function(){},isPersistent:ma}),n}var ft={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mo=Se(ft),aa=G({},ft,{view:0,detail:0}),wc=Se(aa),Dr,Lr,yt,cr=G({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ho,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yt&&(yt&&e.type==="mousemove"?(Dr=e.screenX-yt.screenX,Lr=e.screenY-yt.screenY):Lr=Dr=0,yt=e),Dr)},movementY:function(e){return"movementY"in e?e.movementY:Lr}}),dl=Se(cr),yc=G({},cr,{dataTransfer:0}),_c=Se(yc),Sc=G({},aa,{relatedTarget:0}),zr=Se(Sc),Fc=G({},ft,{animationName:0,elapsedTime:0,pseudoElement:0}),kc=Se(Fc),Cc=G({},ft,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$c=Se(Cc),Pc=G({},ft,{data:0}),cl=Se(Pc),Tc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ec={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ac(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ec[e])?!!n[e]:!1}function ho(){return Ac}var Bc=G({},aa,{key:function(e){if(e.key){var n=Tc[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ta(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ho,charCode:function(e){return e.type==="keypress"?Ta(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ta(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dc=Se(Bc),Lc=G({},cr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ul=Se(Lc),zc=G({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ho}),Ic=Se(zc),Nc=G({},ft,{propertyName:0,elapsedTime:0,pseudoElement:0}),Oc=Se(Nc),Wc=G({},cr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Hc=Se(Wc),Mc=[9,13,27,32],go=Xe&&"CompositionEvent"in window,Et=null;Xe&&"documentMode"in document&&(Et=document.documentMode);var Vc=Xe&&"TextEvent"in window&&!Et,Qs=Xe&&(!go||Et&&8<Et&&11>=Et),pl=" ",fl=!1;function Ys(e,n){switch(e){case"keyup":return Mc.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vn=!1;function jc(e,n){switch(e){case"compositionend":return Xs(n);case"keypress":return n.which!==32?null:(fl=!0,pl);case"textInput":return e=n.data,e===pl&&fl?null:e;default:return null}}function Gc(e,n){if(Vn)return e==="compositionend"||!go&&Ys(e,n)?(e=qs(),Pa=fo=dn=null,Vn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Qs&&n.locale!=="ko"?null:n.data;default:return null}}var Uc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ml(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Uc[e.type]:n==="textarea"}function Ks(e,n,t,a){Ps(a),n=ja(n,"onChange"),0<n.length&&(t=new mo("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var At=null,jt=null;function qc(e){s0(e,0)}function ur(e){var n=Un(e);if(ys(n))return e}function Qc(e,n){if(e==="change")return n}var Zs=!1;if(Xe){var Ir;if(Xe){var Nr="oninput"in document;if(!Nr){var hl=document.createElement("div");hl.setAttribute("oninput","return;"),Nr=typeof hl.oninput=="function"}Ir=Nr}else Ir=!1;Zs=Ir&&(!document.documentMode||9<document.documentMode)}function gl(){At&&(At.detachEvent("onpropertychange",Js),jt=At=null)}function Js(e){if(e.propertyName==="value"&&ur(jt)){var n=[];Ks(n,jt,e,lo(e)),As(qc,n)}}function Yc(e,n,t){e==="focusin"?(gl(),At=n,jt=t,At.attachEvent("onpropertychange",Js)):e==="focusout"&&gl()}function Xc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ur(jt)}function Kc(e,n){if(e==="click")return ur(n)}function Zc(e,n){if(e==="input"||e==="change")return ur(n)}function Jc(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ie=typeof Object.is=="function"?Object.is:Jc;function Gt(e,n){if(Ie(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!ai.call(n,r)||!Ie(e[r],n[r]))return!1}return!0}function xl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bl(e,n){var t=xl(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=xl(t)}}function e0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?e0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function n0(){for(var e=window,n=Ia();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Ia(e.document)}return n}function xo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function eu(e){var n=n0(),t=e.focusedElem,a=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&e0(t.ownerDocument.documentElement,t)){if(a!==null&&xo(t)){if(n=a.start,e=a.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var r=t.textContent.length,i=Math.min(a.start,r);a=a.end===void 0?i:Math.min(a.end,r),!e.extend&&i>a&&(r=a,a=i,i=r),r=bl(t,i);var o=bl(t,a);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(r.node,r.offset),e.removeAllRanges(),i>a?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var nu=Xe&&"documentMode"in document&&11>=document.documentMode,jn=null,_i=null,Bt=null,Si=!1;function vl(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Si||jn==null||jn!==Ia(a)||(a=jn,"selectionStart"in a&&xo(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Bt&&Gt(Bt,a)||(Bt=a,a=ja(_i,"onSelect"),0<a.length&&(n=new mo("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=jn)))}function ha(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Gn={animationend:ha("Animation","AnimationEnd"),animationiteration:ha("Animation","AnimationIteration"),animationstart:ha("Animation","AnimationStart"),transitionend:ha("Transition","TransitionEnd")},Or={},t0={};Xe&&(t0=document.createElement("div").style,"AnimationEvent"in window||(delete Gn.animationend.animation,delete Gn.animationiteration.animation,delete Gn.animationstart.animation),"TransitionEvent"in window||delete Gn.transitionend.transition);function pr(e){if(Or[e])return Or[e];if(!Gn[e])return e;var n=Gn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in t0)return Or[e]=n[t];return e}var a0=pr("animationend"),r0=pr("animationiteration"),i0=pr("animationstart"),o0=pr("transitionend"),l0=new Map,wl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yn(e,n){l0.set(e,n),zn(n,[e])}for(var Wr=0;Wr<wl.length;Wr++){var Hr=wl[Wr],tu=Hr.toLowerCase(),au=Hr[0].toUpperCase()+Hr.slice(1);yn(tu,"on"+au)}yn(a0,"onAnimationEnd");yn(r0,"onAnimationIteration");yn(i0,"onAnimationStart");yn("dblclick","onDoubleClick");yn("focusin","onFocus");yn("focusout","onBlur");yn(o0,"onTransitionEnd");it("onMouseEnter",["mouseout","mouseover"]);it("onMouseLeave",["mouseout","mouseover"]);it("onPointerEnter",["pointerout","pointerover"]);it("onPointerLeave",["pointerout","pointerover"]);zn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zn("onBeforeInput",["compositionend","keypress","textInput","paste"]);zn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ru=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pt));function yl(e,n,t){var a=e.type||"unknown-event";e.currentTarget=t,tc(a,n,void 0,e),e.currentTarget=null}function s0(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var l=a[o],c=l.instance,p=l.currentTarget;if(l=l.listener,c!==i&&r.isPropagationStopped())break e;yl(r,l,p),i=c}else for(o=0;o<a.length;o++){if(l=a[o],c=l.instance,p=l.currentTarget,l=l.listener,c!==i&&r.isPropagationStopped())break e;yl(r,l,p),i=c}}}if(Oa)throw e=bi,Oa=!1,bi=null,e}function W(e,n){var t=n[Pi];t===void 0&&(t=n[Pi]=new Set);var a=e+"__bubble";t.has(a)||(d0(n,e,2,!1),t.add(a))}function Mr(e,n,t){var a=0;n&&(a|=4),d0(t,e,a,n)}var ga="_reactListening"+Math.random().toString(36).slice(2);function Ut(e){if(!e[ga]){e[ga]=!0,gs.forEach(function(t){t!=="selectionchange"&&(ru.has(t)||Mr(t,!1,e),Mr(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ga]||(n[ga]=!0,Mr("selectionchange",!1,n))}}function d0(e,n,t,a){switch(Us(n)){case 1:var r=bc;break;case 4:r=vc;break;default:r=po}t=r.bind(null,n,t,e),r=void 0,!xi||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Vr(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(o===4)for(o=a.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;l!==null;){if(o=Cn(l),o===null)return;if(c=o.tag,c===5||c===6){a=i=o;continue e}l=l.parentNode}}a=a.return}As(function(){var p=i,b=lo(t),x=[];e:{var m=l0.get(e);if(m!==void 0){var v=mo,S=e;switch(e){case"keypress":if(Ta(t)===0)break e;case"keydown":case"keyup":v=Dc;break;case"focusin":S="focus",v=zr;break;case"focusout":S="blur",v=zr;break;case"beforeblur":case"afterblur":v=zr;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=dl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=_c;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Ic;break;case a0:case r0:case i0:v=kc;break;case o0:v=Oc;break;case"scroll":v=wc;break;case"wheel":v=Hc;break;case"copy":case"cut":case"paste":v=$c;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=ul}var w=(n&4)!==0,$=!w&&e==="scroll",u=w?m!==null?m+"Capture":null:m;w=[];for(var s=p,d;s!==null;){d=s;var f=d.stateNode;if(d.tag===5&&f!==null&&(d=f,u!==null&&(f=Wt(s,u),f!=null&&w.push(qt(s,f,d)))),$)break;s=s.return}0<w.length&&(m=new v(m,S,null,t,b),x.push({event:m,listeners:w}))}}if(!(n&7)){e:{if(m=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",m&&t!==hi&&(S=t.relatedTarget||t.fromElement)&&(Cn(S)||S[Ke]))break e;if((v||m)&&(m=b.window===b?b:(m=b.ownerDocument)?m.defaultView||m.parentWindow:window,v?(S=t.relatedTarget||t.toElement,v=p,S=S?Cn(S):null,S!==null&&($=In(S),S!==$||S.tag!==5&&S.tag!==6)&&(S=null)):(v=null,S=p),v!==S)){if(w=dl,f="onMouseLeave",u="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(w=ul,f="onPointerLeave",u="onPointerEnter",s="pointer"),$=v==null?m:Un(v),d=S==null?m:Un(S),m=new w(f,s+"leave",v,t,b),m.target=$,m.relatedTarget=d,f=null,Cn(b)===p&&(w=new w(u,s+"enter",S,t,b),w.target=d,w.relatedTarget=$,f=w),$=f,v&&S)n:{for(w=v,u=S,s=0,d=w;d;d=Wn(d))s++;for(d=0,f=u;f;f=Wn(f))d++;for(;0<s-d;)w=Wn(w),s--;for(;0<d-s;)u=Wn(u),d--;for(;s--;){if(w===u||u!==null&&w===u.alternate)break n;w=Wn(w),u=Wn(u)}w=null}else w=null;v!==null&&_l(x,m,v,w,!1),S!==null&&$!==null&&_l(x,$,S,w,!0)}}e:{if(m=p?Un(p):window,v=m.nodeName&&m.nodeName.toLowerCase(),v==="select"||v==="input"&&m.type==="file")var h=Qc;else if(ml(m))if(Zs)h=Zc;else{h=Xc;var g=Yc}else(v=m.nodeName)&&v.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(h=Kc);if(h&&(h=h(e,p))){Ks(x,h,t,b);break e}g&&g(e,m,p),e==="focusout"&&(g=m._wrapperState)&&g.controlled&&m.type==="number"&&ci(m,"number",m.value)}switch(g=p?Un(p):window,e){case"focusin":(ml(g)||g.contentEditable==="true")&&(jn=g,_i=p,Bt=null);break;case"focusout":Bt=_i=jn=null;break;case"mousedown":Si=!0;break;case"contextmenu":case"mouseup":case"dragend":Si=!1,vl(x,t,b);break;case"selectionchange":if(nu)break;case"keydown":case"keyup":vl(x,t,b)}var y;if(go)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Vn?Ys(e,t)&&(_="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(_="onCompositionStart");_&&(Qs&&t.locale!=="ko"&&(Vn||_!=="onCompositionStart"?_==="onCompositionEnd"&&Vn&&(y=qs()):(dn=b,fo="value"in dn?dn.value:dn.textContent,Vn=!0)),g=ja(p,_),0<g.length&&(_=new cl(_,e,null,t,b),x.push({event:_,listeners:g}),y?_.data=y:(y=Xs(t),y!==null&&(_.data=y)))),(y=Vc?jc(e,t):Gc(e,t))&&(p=ja(p,"onBeforeInput"),0<p.length&&(b=new cl("onBeforeInput","beforeinput",null,t,b),x.push({event:b,listeners:p}),b.data=y))}s0(x,n)})}function qt(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ja(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;r.tag===5&&i!==null&&(r=i,i=Wt(e,t),i!=null&&a.unshift(qt(e,i,r)),i=Wt(e,n),i!=null&&a.push(qt(e,i,r))),e=e.return}return a}function Wn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _l(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var l=t,c=l.alternate,p=l.stateNode;if(c!==null&&c===a)break;l.tag===5&&p!==null&&(l=p,r?(c=Wt(t,i),c!=null&&o.unshift(qt(t,c,l))):r||(c=Wt(t,i),c!=null&&o.push(qt(t,c,l)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var iu=/\r\n?/g,ou=/\u0000|\uFFFD/g;function Sl(e){return(typeof e=="string"?e:""+e).replace(iu,`
`).replace(ou,"")}function xa(e,n,t){if(n=Sl(n),Sl(e)!==n&&t)throw Error(F(425))}function Ga(){}var Fi=null,ki=null;function Ci(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $i=typeof setTimeout=="function"?setTimeout:void 0,lu=typeof clearTimeout=="function"?clearTimeout:void 0,Fl=typeof Promise=="function"?Promise:void 0,su=typeof queueMicrotask=="function"?queueMicrotask:typeof Fl<"u"?function(e){return Fl.resolve(null).then(e).catch(du)}:$i;function du(e){setTimeout(function(){throw e})}function jr(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(a===0){e.removeChild(r),Vt(n);return}a--}else t!=="$"&&t!=="$?"&&t!=="$!"||a++;t=r}while(t);Vt(n)}function mn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function kl(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var mt=Math.random().toString(36).slice(2),We="__reactFiber$"+mt,Qt="__reactProps$"+mt,Ke="__reactContainer$"+mt,Pi="__reactEvents$"+mt,cu="__reactListeners$"+mt,uu="__reactHandles$"+mt;function Cn(e){var n=e[We];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ke]||t[We]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=kl(e);e!==null;){if(t=e[We])return t;e=kl(e)}return n}e=t,t=e.parentNode}return null}function ra(e){return e=e[We]||e[Ke],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Un(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(F(33))}function fr(e){return e[Qt]||null}var Ti=[],qn=-1;function _n(e){return{current:e}}function H(e){0>qn||(e.current=Ti[qn],Ti[qn]=null,qn--)}function O(e,n){qn++,Ti[qn]=e.current,e.current=n}var wn={},le=_n(wn),he=_n(!1),En=wn;function ot(e,n){var t=e.type.contextTypes;if(!t)return wn;var a=e.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var r={},i;for(i in t)r[i]=n[i];return a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=r),r}function ge(e){return e=e.childContextTypes,e!=null}function Ua(){H(he),H(le)}function Cl(e,n,t){if(le.current!==wn)throw Error(F(168));O(le,n),O(he,t)}function c0(e,n,t){var a=e.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return t;a=a.getChildContext();for(var r in a)if(!(r in n))throw Error(F(108,Yd(e)||"Unknown",r));return G({},t,a)}function qa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||wn,En=le.current,O(le,e),O(he,he.current),!0}function $l(e,n,t){var a=e.stateNode;if(!a)throw Error(F(169));t?(e=c0(e,n,En),a.__reactInternalMemoizedMergedChildContext=e,H(he),H(le),O(le,e)):H(he),O(he,t)}var Ue=null,mr=!1,Gr=!1;function u0(e){Ue===null?Ue=[e]:Ue.push(e)}function pu(e){mr=!0,u0(e)}function Sn(){if(!Gr&&Ue!==null){Gr=!0;var e=0,n=I;try{var t=Ue;for(I=1;e<t.length;e++){var a=t[e];do a=a(!0);while(a!==null)}Ue=null,mr=!1}catch(r){throw Ue!==null&&(Ue=Ue.slice(e+1)),zs(so,Sn),r}finally{I=n,Gr=!1}}return null}var Qn=[],Yn=0,Qa=null,Ya=0,ke=[],Ce=0,An=null,qe=1,Qe="";function Fn(e,n){Qn[Yn++]=Ya,Qn[Yn++]=Qa,Qa=e,Ya=n}function p0(e,n,t){ke[Ce++]=qe,ke[Ce++]=Qe,ke[Ce++]=An,An=e;var a=qe;e=Qe;var r=32-Le(a)-1;a&=~(1<<r),t+=1;var i=32-Le(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,qe=1<<32-Le(n)+r|t<<r|a,Qe=i+e}else qe=1<<i|t<<r|a,Qe=e}function bo(e){e.return!==null&&(Fn(e,1),p0(e,1,0))}function vo(e){for(;e===Qa;)Qa=Qn[--Yn],Qn[Yn]=null,Ya=Qn[--Yn],Qn[Yn]=null;for(;e===An;)An=ke[--Ce],ke[Ce]=null,Qe=ke[--Ce],ke[Ce]=null,qe=ke[--Ce],ke[Ce]=null}var we=null,ve=null,M=!1,De=null;function f0(e,n){var t=$e(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Pl(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,we=e,ve=mn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,we=e,ve=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=An!==null?{id:qe,overflow:Qe}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=$e(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,we=e,ve=null,!0):!1;default:return!1}}function Ri(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ei(e){if(M){var n=ve;if(n){var t=n;if(!Pl(e,n)){if(Ri(e))throw Error(F(418));n=mn(t.nextSibling);var a=we;n&&Pl(e,n)?f0(a,t):(e.flags=e.flags&-4097|2,M=!1,we=e)}}else{if(Ri(e))throw Error(F(418));e.flags=e.flags&-4097|2,M=!1,we=e}}}function Tl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;we=e}function ba(e){if(e!==we)return!1;if(!M)return Tl(e),M=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ci(e.type,e.memoizedProps)),n&&(n=ve)){if(Ri(e))throw m0(),Error(F(418));for(;n;)f0(e,n),n=mn(n.nextSibling)}if(Tl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){ve=mn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}ve=null}}else ve=we?mn(e.stateNode.nextSibling):null;return!0}function m0(){for(var e=ve;e;)e=mn(e.nextSibling)}function lt(){ve=we=null,M=!1}function wo(e){De===null?De=[e]:De.push(e)}var fu=en.ReactCurrentBatchConfig;function _t(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(F(309));var a=t.stateNode}if(!a)throw Error(F(147,e));var r=a,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var l=r.refs;o===null?delete l[i]:l[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(F(284));if(!t._owner)throw Error(F(290,e))}return e}function va(e,n){throw e=Object.prototype.toString.call(n),Error(F(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Rl(e){var n=e._init;return n(e._payload)}function h0(e){function n(u,s){if(e){var d=u.deletions;d===null?(u.deletions=[s],u.flags|=16):d.push(s)}}function t(u,s){if(!e)return null;for(;s!==null;)n(u,s),s=s.sibling;return null}function a(u,s){for(u=new Map;s!==null;)s.key!==null?u.set(s.key,s):u.set(s.index,s),s=s.sibling;return u}function r(u,s){return u=bn(u,s),u.index=0,u.sibling=null,u}function i(u,s,d){return u.index=d,e?(d=u.alternate,d!==null?(d=d.index,d<s?(u.flags|=2,s):d):(u.flags|=2,s)):(u.flags|=1048576,s)}function o(u){return e&&u.alternate===null&&(u.flags|=2),u}function l(u,s,d,f){return s===null||s.tag!==6?(s=Zr(d,u.mode,f),s.return=u,s):(s=r(s,d),s.return=u,s)}function c(u,s,d,f){var h=d.type;return h===Mn?b(u,s,d.props.children,f,d.key):s!==null&&(s.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===rn&&Rl(h)===s.type)?(f=r(s,d.props),f.ref=_t(u,s,d),f.return=u,f):(f=za(d.type,d.key,d.props,null,u.mode,f),f.ref=_t(u,s,d),f.return=u,f)}function p(u,s,d,f){return s===null||s.tag!==4||s.stateNode.containerInfo!==d.containerInfo||s.stateNode.implementation!==d.implementation?(s=Jr(d,u.mode,f),s.return=u,s):(s=r(s,d.children||[]),s.return=u,s)}function b(u,s,d,f,h){return s===null||s.tag!==7?(s=Rn(d,u.mode,f,h),s.return=u,s):(s=r(s,d),s.return=u,s)}function x(u,s,d){if(typeof s=="string"&&s!==""||typeof s=="number")return s=Zr(""+s,u.mode,d),s.return=u,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case sa:return d=za(s.type,s.key,s.props,null,u.mode,d),d.ref=_t(u,null,s),d.return=u,d;case Hn:return s=Jr(s,u.mode,d),s.return=u,s;case rn:var f=s._init;return x(u,f(s._payload),d)}if(Ct(s)||xt(s))return s=Rn(s,u.mode,d,null),s.return=u,s;va(u,s)}return null}function m(u,s,d,f){var h=s!==null?s.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return h!==null?null:l(u,s,""+d,f);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case sa:return d.key===h?c(u,s,d,f):null;case Hn:return d.key===h?p(u,s,d,f):null;case rn:return h=d._init,m(u,s,h(d._payload),f)}if(Ct(d)||xt(d))return h!==null?null:b(u,s,d,f,null);va(u,d)}return null}function v(u,s,d,f,h){if(typeof f=="string"&&f!==""||typeof f=="number")return u=u.get(d)||null,l(s,u,""+f,h);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case sa:return u=u.get(f.key===null?d:f.key)||null,c(s,u,f,h);case Hn:return u=u.get(f.key===null?d:f.key)||null,p(s,u,f,h);case rn:var g=f._init;return v(u,s,d,g(f._payload),h)}if(Ct(f)||xt(f))return u=u.get(d)||null,b(s,u,f,h,null);va(s,f)}return null}function S(u,s,d,f){for(var h=null,g=null,y=s,_=s=0,C=null;y!==null&&_<d.length;_++){y.index>_?(C=y,y=null):C=y.sibling;var T=m(u,y,d[_],f);if(T===null){y===null&&(y=C);break}e&&y&&T.alternate===null&&n(u,y),s=i(T,s,_),g===null?h=T:g.sibling=T,g=T,y=C}if(_===d.length)return t(u,y),M&&Fn(u,_),h;if(y===null){for(;_<d.length;_++)y=x(u,d[_],f),y!==null&&(s=i(y,s,_),g===null?h=y:g.sibling=y,g=y);return M&&Fn(u,_),h}for(y=a(u,y);_<d.length;_++)C=v(y,u,_,d[_],f),C!==null&&(e&&C.alternate!==null&&y.delete(C.key===null?_:C.key),s=i(C,s,_),g===null?h=C:g.sibling=C,g=C);return e&&y.forEach(function(L){return n(u,L)}),M&&Fn(u,_),h}function w(u,s,d,f){var h=xt(d);if(typeof h!="function")throw Error(F(150));if(d=h.call(d),d==null)throw Error(F(151));for(var g=h=null,y=s,_=s=0,C=null,T=d.next();y!==null&&!T.done;_++,T=d.next()){y.index>_?(C=y,y=null):C=y.sibling;var L=m(u,y,T.value,f);if(L===null){y===null&&(y=C);break}e&&y&&L.alternate===null&&n(u,y),s=i(L,s,_),g===null?h=L:g.sibling=L,g=L,y=C}if(T.done)return t(u,y),M&&Fn(u,_),h;if(y===null){for(;!T.done;_++,T=d.next())T=x(u,T.value,f),T!==null&&(s=i(T,s,_),g===null?h=T:g.sibling=T,g=T);return M&&Fn(u,_),h}for(y=a(u,y);!T.done;_++,T=d.next())T=v(y,u,_,T.value,f),T!==null&&(e&&T.alternate!==null&&y.delete(T.key===null?_:T.key),s=i(T,s,_),g===null?h=T:g.sibling=T,g=T);return e&&y.forEach(function(pe){return n(u,pe)}),M&&Fn(u,_),h}function $(u,s,d,f){if(typeof d=="object"&&d!==null&&d.type===Mn&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case sa:e:{for(var h=d.key,g=s;g!==null;){if(g.key===h){if(h=d.type,h===Mn){if(g.tag===7){t(u,g.sibling),s=r(g,d.props.children),s.return=u,u=s;break e}}else if(g.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===rn&&Rl(h)===g.type){t(u,g.sibling),s=r(g,d.props),s.ref=_t(u,g,d),s.return=u,u=s;break e}t(u,g);break}else n(u,g);g=g.sibling}d.type===Mn?(s=Rn(d.props.children,u.mode,f,d.key),s.return=u,u=s):(f=za(d.type,d.key,d.props,null,u.mode,f),f.ref=_t(u,s,d),f.return=u,u=f)}return o(u);case Hn:e:{for(g=d.key;s!==null;){if(s.key===g)if(s.tag===4&&s.stateNode.containerInfo===d.containerInfo&&s.stateNode.implementation===d.implementation){t(u,s.sibling),s=r(s,d.children||[]),s.return=u,u=s;break e}else{t(u,s);break}else n(u,s);s=s.sibling}s=Jr(d,u.mode,f),s.return=u,u=s}return o(u);case rn:return g=d._init,$(u,s,g(d._payload),f)}if(Ct(d))return S(u,s,d,f);if(xt(d))return w(u,s,d,f);va(u,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,s!==null&&s.tag===6?(t(u,s.sibling),s=r(s,d),s.return=u,u=s):(t(u,s),s=Zr(d,u.mode,f),s.return=u,u=s),o(u)):t(u,s)}return $}var st=h0(!0),g0=h0(!1),Xa=_n(null),Ka=null,Xn=null,yo=null;function _o(){yo=Xn=Ka=null}function So(e){var n=Xa.current;H(Xa),e._currentValue=n}function Ai(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function at(e,n){Ka=e,yo=Xn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(me=!0),e.firstContext=null)}function Te(e){var n=e._currentValue;if(yo!==e)if(e={context:e,memoizedValue:n,next:null},Xn===null){if(Ka===null)throw Error(F(308));Xn=e,Ka.dependencies={lanes:0,firstContext:e}}else Xn=Xn.next=e;return n}var $n=null;function Fo(e){$n===null?$n=[e]:$n.push(e)}function x0(e,n,t,a){var r=n.interleaved;return r===null?(t.next=t,Fo(n)):(t.next=r.next,r.next=t),n.interleaved=t,Ze(e,a)}function Ze(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var on=!1;function ko(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function b0(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ye(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function hn(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,D&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,Ze(e,t)}return r=a.interleaved,r===null?(n.next=n,Fo(a)):(n.next=r.next,r.next=n),a.interleaved=n,Ze(e,t)}function Ra(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,co(e,t)}}function El(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,effects:a.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Za(e,n,t,a){var r=e.updateQueue;on=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,p=c.next;c.next=null,o===null?i=p:o.next=p,o=c;var b=e.alternate;b!==null&&(b=b.updateQueue,l=b.lastBaseUpdate,l!==o&&(l===null?b.firstBaseUpdate=p:l.next=p,b.lastBaseUpdate=c))}if(i!==null){var x=r.baseState;o=0,b=p=c=null,l=i;do{var m=l.lane,v=l.eventTime;if((a&m)===m){b!==null&&(b=b.next={eventTime:v,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var S=e,w=l;switch(m=n,v=t,w.tag){case 1:if(S=w.payload,typeof S=="function"){x=S.call(v,x,m);break e}x=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=w.payload,m=typeof S=="function"?S.call(v,x,m):S,m==null)break e;x=G({},x,m);break e;case 2:on=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=r.effects,m===null?r.effects=[l]:m.push(l))}else v={eventTime:v,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},b===null?(p=b=v,c=x):b=b.next=v,o|=m;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;m=l,l=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(b===null&&(c=x),r.baseState=c,r.firstBaseUpdate=p,r.lastBaseUpdate=b,n=r.shared.interleaved,n!==null){r=n;do o|=r.lane,r=r.next;while(r!==n)}else i===null&&(r.shared.lanes=0);Dn|=o,e.lanes=o,e.memoizedState=x}}function Al(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var a=e[n],r=a.callback;if(r!==null){if(a.callback=null,a=t,typeof r!="function")throw Error(F(191,r));r.call(a)}}}var ia={},Me=_n(ia),Yt=_n(ia),Xt=_n(ia);function Pn(e){if(e===ia)throw Error(F(174));return e}function Co(e,n){switch(O(Xt,n),O(Yt,e),O(Me,ia),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:pi(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=pi(n,e)}H(Me),O(Me,n)}function dt(){H(Me),H(Yt),H(Xt)}function v0(e){Pn(Xt.current);var n=Pn(Me.current),t=pi(n,e.type);n!==t&&(O(Yt,e),O(Me,t))}function $o(e){Yt.current===e&&(H(Me),H(Yt))}var V=_n(0);function Ja(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ur=[];function Po(){for(var e=0;e<Ur.length;e++)Ur[e]._workInProgressVersionPrimary=null;Ur.length=0}var Ea=en.ReactCurrentDispatcher,qr=en.ReactCurrentBatchConfig,Bn=0,j=null,Y=null,K=null,er=!1,Dt=!1,Kt=0,mu=0;function ae(){throw Error(F(321))}function To(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ie(e[t],n[t]))return!1;return!0}function Ro(e,n,t,a,r,i){if(Bn=i,j=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ea.current=e===null||e.memoizedState===null?bu:vu,e=t(a,r),Dt){i=0;do{if(Dt=!1,Kt=0,25<=i)throw Error(F(301));i+=1,K=Y=null,n.updateQueue=null,Ea.current=wu,e=t(a,r)}while(Dt)}if(Ea.current=nr,n=Y!==null&&Y.next!==null,Bn=0,K=Y=j=null,er=!1,n)throw Error(F(300));return e}function Eo(){var e=Kt!==0;return Kt=0,e}function Oe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return K===null?j.memoizedState=K=e:K=K.next=e,K}function Re(){if(Y===null){var e=j.alternate;e=e!==null?e.memoizedState:null}else e=Y.next;var n=K===null?j.memoizedState:K.next;if(n!==null)K=n,Y=e;else{if(e===null)throw Error(F(310));Y=e,e={memoizedState:Y.memoizedState,baseState:Y.baseState,baseQueue:Y.baseQueue,queue:Y.queue,next:null},K===null?j.memoizedState=K=e:K=K.next=e}return K}function Zt(e,n){return typeof n=="function"?n(e):n}function Qr(e){var n=Re(),t=n.queue;if(t===null)throw Error(F(311));t.lastRenderedReducer=e;var a=Y,r=a.baseQueue,i=t.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}a.baseQueue=r=i,t.pending=null}if(r!==null){i=r.next,a=a.baseState;var l=o=null,c=null,p=i;do{var b=p.lane;if((Bn&b)===b)c!==null&&(c=c.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),a=p.hasEagerState?p.eagerState:e(a,p.action);else{var x={lane:b,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};c===null?(l=c=x,o=a):c=c.next=x,j.lanes|=b,Dn|=b}p=p.next}while(p!==null&&p!==i);c===null?o=a:c.next=l,Ie(a,n.memoizedState)||(me=!0),n.memoizedState=a,n.baseState=o,n.baseQueue=c,t.lastRenderedState=a}if(e=t.interleaved,e!==null){r=e;do i=r.lane,j.lanes|=i,Dn|=i,r=r.next;while(r!==e)}else r===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Yr(e){var n=Re(),t=n.queue;if(t===null)throw Error(F(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Ie(i,n.memoizedState)||(me=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function w0(){}function y0(e,n){var t=j,a=Re(),r=n(),i=!Ie(a.memoizedState,r);if(i&&(a.memoizedState=r,me=!0),a=a.queue,Ao(F0.bind(null,t,a,e),[e]),a.getSnapshot!==n||i||K!==null&&K.memoizedState.tag&1){if(t.flags|=2048,Jt(9,S0.bind(null,t,a,r,n),void 0,null),Z===null)throw Error(F(349));Bn&30||_0(t,n,r)}return r}function _0(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=j.updateQueue,n===null?(n={lastEffect:null,stores:null},j.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function S0(e,n,t,a){n.value=t,n.getSnapshot=a,k0(n)&&C0(e)}function F0(e,n,t){return t(function(){k0(n)&&C0(e)})}function k0(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ie(e,t)}catch{return!0}}function C0(e){var n=Ze(e,1);n!==null&&ze(n,e,1,-1)}function Bl(e){var n=Oe();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Zt,lastRenderedState:e},n.queue=e,e=e.dispatch=xu.bind(null,j,e),[n.memoizedState,e]}function Jt(e,n,t,a){return e={tag:e,create:n,destroy:t,deps:a,next:null},n=j.updateQueue,n===null?(n={lastEffect:null,stores:null},j.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e)),e}function $0(){return Re().memoizedState}function Aa(e,n,t,a){var r=Oe();j.flags|=e,r.memoizedState=Jt(1|n,t,void 0,a===void 0?null:a)}function hr(e,n,t,a){var r=Re();a=a===void 0?null:a;var i=void 0;if(Y!==null){var o=Y.memoizedState;if(i=o.destroy,a!==null&&To(a,o.deps)){r.memoizedState=Jt(n,t,i,a);return}}j.flags|=e,r.memoizedState=Jt(1|n,t,i,a)}function Dl(e,n){return Aa(8390656,8,e,n)}function Ao(e,n){return hr(2048,8,e,n)}function P0(e,n){return hr(4,2,e,n)}function T0(e,n){return hr(4,4,e,n)}function R0(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function E0(e,n,t){return t=t!=null?t.concat([e]):null,hr(4,4,R0.bind(null,n,e),t)}function Bo(){}function A0(e,n){var t=Re();n=n===void 0?null:n;var a=t.memoizedState;return a!==null&&n!==null&&To(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function B0(e,n){var t=Re();n=n===void 0?null:n;var a=t.memoizedState;return a!==null&&n!==null&&To(n,a[1])?a[0]:(e=e(),t.memoizedState=[e,n],e)}function D0(e,n,t){return Bn&21?(Ie(t,n)||(t=Os(),j.lanes|=t,Dn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,me=!0),e.memoizedState=t)}function hu(e,n){var t=I;I=t!==0&&4>t?t:4,e(!0);var a=qr.transition;qr.transition={};try{e(!1),n()}finally{I=t,qr.transition=a}}function L0(){return Re().memoizedState}function gu(e,n,t){var a=xn(e);if(t={lane:a,action:t,hasEagerState:!1,eagerState:null,next:null},z0(e))I0(n,t);else if(t=x0(e,n,t,a),t!==null){var r=de();ze(t,e,a,r),N0(t,n,a)}}function xu(e,n,t){var a=xn(e),r={lane:a,action:t,hasEagerState:!1,eagerState:null,next:null};if(z0(e))I0(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,l=i(o,t);if(r.hasEagerState=!0,r.eagerState=l,Ie(l,o)){var c=n.interleaved;c===null?(r.next=r,Fo(n)):(r.next=c.next,c.next=r),n.interleaved=r;return}}catch{}finally{}t=x0(e,n,r,a),t!==null&&(r=de(),ze(t,e,a,r),N0(t,n,a))}}function z0(e){var n=e.alternate;return e===j||n!==null&&n===j}function I0(e,n){Dt=er=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function N0(e,n,t){if(t&4194240){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,co(e,t)}}var nr={readContext:Te,useCallback:ae,useContext:ae,useEffect:ae,useImperativeHandle:ae,useInsertionEffect:ae,useLayoutEffect:ae,useMemo:ae,useReducer:ae,useRef:ae,useState:ae,useDebugValue:ae,useDeferredValue:ae,useTransition:ae,useMutableSource:ae,useSyncExternalStore:ae,useId:ae,unstable_isNewReconciler:!1},bu={readContext:Te,useCallback:function(e,n){return Oe().memoizedState=[e,n===void 0?null:n],e},useContext:Te,useEffect:Dl,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Aa(4194308,4,R0.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Aa(4194308,4,e,n)},useInsertionEffect:function(e,n){return Aa(4,2,e,n)},useMemo:function(e,n){var t=Oe();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var a=Oe();return n=t!==void 0?t(n):n,a.memoizedState=a.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=gu.bind(null,j,e),[a.memoizedState,e]},useRef:function(e){var n=Oe();return e={current:e},n.memoizedState=e},useState:Bl,useDebugValue:Bo,useDeferredValue:function(e){return Oe().memoizedState=e},useTransition:function(){var e=Bl(!1),n=e[0];return e=hu.bind(null,e[1]),Oe().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var a=j,r=Oe();if(M){if(t===void 0)throw Error(F(407));t=t()}else{if(t=n(),Z===null)throw Error(F(349));Bn&30||_0(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,Dl(F0.bind(null,a,i,e),[e]),a.flags|=2048,Jt(9,S0.bind(null,a,i,t,n),void 0,null),t},useId:function(){var e=Oe(),n=Z.identifierPrefix;if(M){var t=Qe,a=qe;t=(a&~(1<<32-Le(a)-1)).toString(32)+t,n=":"+n+"R"+t,t=Kt++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=mu++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},vu={readContext:Te,useCallback:A0,useContext:Te,useEffect:Ao,useImperativeHandle:E0,useInsertionEffect:P0,useLayoutEffect:T0,useMemo:B0,useReducer:Qr,useRef:$0,useState:function(){return Qr(Zt)},useDebugValue:Bo,useDeferredValue:function(e){var n=Re();return D0(n,Y.memoizedState,e)},useTransition:function(){var e=Qr(Zt)[0],n=Re().memoizedState;return[e,n]},useMutableSource:w0,useSyncExternalStore:y0,useId:L0,unstable_isNewReconciler:!1},wu={readContext:Te,useCallback:A0,useContext:Te,useEffect:Ao,useImperativeHandle:E0,useInsertionEffect:P0,useLayoutEffect:T0,useMemo:B0,useReducer:Yr,useRef:$0,useState:function(){return Yr(Zt)},useDebugValue:Bo,useDeferredValue:function(e){var n=Re();return Y===null?n.memoizedState=e:D0(n,Y.memoizedState,e)},useTransition:function(){var e=Yr(Zt)[0],n=Re().memoizedState;return[e,n]},useMutableSource:w0,useSyncExternalStore:y0,useId:L0,unstable_isNewReconciler:!1};function Ae(e,n){if(e&&e.defaultProps){n=G({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Bi(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:G({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var gr={isMounted:function(e){return(e=e._reactInternals)?In(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var a=de(),r=xn(e),i=Ye(a,r);i.payload=n,t!=null&&(i.callback=t),n=hn(e,i,r),n!==null&&(ze(n,e,r,a),Ra(n,e,r))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=de(),r=xn(e),i=Ye(a,r);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=hn(e,i,r),n!==null&&(ze(n,e,r,a),Ra(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=de(),a=xn(e),r=Ye(t,a);r.tag=2,n!=null&&(r.callback=n),n=hn(e,r,a),n!==null&&(ze(n,e,a,t),Ra(n,e,a))}};function Ll(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!Gt(t,a)||!Gt(r,i):!0}function O0(e,n,t){var a=!1,r=wn,i=n.contextType;return typeof i=="object"&&i!==null?i=Te(i):(r=ge(n)?En:le.current,a=n.contextTypes,i=(a=a!=null)?ot(e,r):wn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=gr,e.stateNode=n,n._reactInternals=e,a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=i),n}function zl(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&gr.enqueueReplaceState(n,n.state,null)}function Di(e,n,t,a){var r=e.stateNode;r.props=t,r.state=e.memoizedState,r.refs={},ko(e);var i=n.contextType;typeof i=="object"&&i!==null?r.context=Te(i):(i=ge(n)?En:le.current,r.context=ot(e,i)),r.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Bi(e,n,i,t),r.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(n=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),n!==r.state&&gr.enqueueReplaceState(r,r.state,null),Za(e,t,r,a),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function ct(e,n){try{var t="",a=n;do t+=Qd(a),a=a.return;while(a);var r=t}catch(i){r=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:r,digest:null}}function Xr(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Li(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var yu=typeof WeakMap=="function"?WeakMap:Map;function W0(e,n,t){t=Ye(-1,t),t.tag=3,t.payload={element:null};var a=n.value;return t.callback=function(){ar||(ar=!0,Gi=a),Li(e,n)},t}function H0(e,n,t){t=Ye(-1,t),t.tag=3;var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var r=n.value;t.payload=function(){return a(r)},t.callback=function(){Li(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Li(e,n),typeof a!="function"&&(gn===null?gn=new Set([this]):gn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function Il(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new yu;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(r.add(t),e=Lu.bind(null,e,n,t),n.then(e,e))}function Nl(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Ol(e,n,t,a,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ye(-1,1),n.tag=2,hn(t,n,1))),t.lanes|=1),e)}var _u=en.ReactCurrentOwner,me=!1;function se(e,n,t,a){n.child=e===null?g0(n,null,t,a):st(n,e.child,t,a)}function Wl(e,n,t,a,r){t=t.render;var i=n.ref;return at(n,r),a=Ro(e,n,t,a,i,r),t=Eo(),e!==null&&!me?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r,Je(e,n,r)):(M&&t&&bo(n),n.flags|=1,se(e,n,a,r),n.child)}function Hl(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Ho(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,M0(e,n,i,a,r)):(e=za(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Gt,t(o,a)&&e.ref===n.ref)return Je(e,n,r)}return n.flags|=1,e=bn(i,a),e.ref=n.ref,e.return=n,n.child=e}function M0(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Gt(i,a)&&e.ref===n.ref)if(me=!1,n.pendingProps=a=i,(e.lanes&r)!==0)e.flags&131072&&(me=!0);else return n.lanes=e.lanes,Je(e,n,r)}return zi(e,n,t,a,r)}function V0(e,n,t){var a=n.pendingProps,r=a.children,i=e!==null?e.memoizedState:null;if(a.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},O(Zn,be),be|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,O(Zn,be),be|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=i!==null?i.baseLanes:t,O(Zn,be),be|=a}else i!==null?(a=i.baseLanes|t,n.memoizedState=null):a=t,O(Zn,be),be|=a;return se(e,n,r,t),n.child}function j0(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function zi(e,n,t,a,r){var i=ge(t)?En:le.current;return i=ot(n,i),at(n,r),t=Ro(e,n,t,a,i,r),a=Eo(),e!==null&&!me?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r,Je(e,n,r)):(M&&a&&bo(n),n.flags|=1,se(e,n,t,r),n.child)}function Ml(e,n,t,a,r){if(ge(t)){var i=!0;qa(n)}else i=!1;if(at(n,r),n.stateNode===null)Ba(e,n),O0(n,t,a),Di(n,t,a,r),a=!0;else if(e===null){var o=n.stateNode,l=n.memoizedProps;o.props=l;var c=o.context,p=t.contextType;typeof p=="object"&&p!==null?p=Te(p):(p=ge(t)?En:le.current,p=ot(n,p));var b=t.getDerivedStateFromProps,x=typeof b=="function"||typeof o.getSnapshotBeforeUpdate=="function";x||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==a||c!==p)&&zl(n,o,a,p),on=!1;var m=n.memoizedState;o.state=m,Za(n,a,o,r),c=n.memoizedState,l!==a||m!==c||he.current||on?(typeof b=="function"&&(Bi(n,t,b,a),c=n.memoizedState),(l=on||Ll(n,t,l,a,m,c,p))?(x||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=c),o.props=a,o.state=c,o.context=p,a=l):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{o=n.stateNode,b0(e,n),l=n.memoizedProps,p=n.type===n.elementType?l:Ae(n.type,l),o.props=p,x=n.pendingProps,m=o.context,c=t.contextType,typeof c=="object"&&c!==null?c=Te(c):(c=ge(t)?En:le.current,c=ot(n,c));var v=t.getDerivedStateFromProps;(b=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==x||m!==c)&&zl(n,o,a,c),on=!1,m=n.memoizedState,o.state=m,Za(n,a,o,r);var S=n.memoizedState;l!==x||m!==S||he.current||on?(typeof v=="function"&&(Bi(n,t,v,a),S=n.memoizedState),(p=on||Ll(n,t,p,a,m,S,c)||!1)?(b||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,S,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,S,c)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=S),o.props=a,o.state=S,o.context=c,a=p):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),a=!1)}return Ii(e,n,t,a,i,r)}function Ii(e,n,t,a,r,i){j0(e,n);var o=(n.flags&128)!==0;if(!a&&!o)return r&&$l(n,t,!1),Je(e,n,i);a=n.stateNode,_u.current=n;var l=o&&typeof t.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,e!==null&&o?(n.child=st(n,e.child,null,i),n.child=st(n,null,l,i)):se(e,n,l,i),n.memoizedState=a.state,r&&$l(n,t,!0),n.child}function G0(e){var n=e.stateNode;n.pendingContext?Cl(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Cl(e,n.context,!1),Co(e,n.containerInfo)}function Vl(e,n,t,a,r){return lt(),wo(r),n.flags|=256,se(e,n,t,a),n.child}var Ni={dehydrated:null,treeContext:null,retryLane:0};function Oi(e){return{baseLanes:e,cachePool:null,transitions:null}}function U0(e,n,t){var a=n.pendingProps,r=V.current,i=!1,o=(n.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(r&2)!==0),l?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),O(V,r&1),e===null)return Ei(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=a.children,e=a.fallback,i?(a=n.mode,i=n.child,o={mode:"hidden",children:o},!(a&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=vr(o,a,0,null),e=Rn(e,a,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Oi(t),n.memoizedState=Ni,e):Do(n,o));if(r=e.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return Su(e,n,o,a,l,r,t);if(i){i=a.fallback,o=n.mode,r=e.child,l=r.sibling;var c={mode:"hidden",children:a.children};return!(o&1)&&n.child!==r?(a=n.child,a.childLanes=0,a.pendingProps=c,n.deletions=null):(a=bn(r,c),a.subtreeFlags=r.subtreeFlags&14680064),l!==null?i=bn(l,i):(i=Rn(i,o,t,null),i.flags|=2),i.return=n,a.return=n,a.sibling=i,n.child=a,a=i,i=n.child,o=e.child.memoizedState,o=o===null?Oi(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=Ni,a}return i=e.child,e=i.sibling,a=bn(i,{mode:"visible",children:a.children}),!(n.mode&1)&&(a.lanes=t),a.return=n,a.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=a,n.memoizedState=null,a}function Do(e,n){return n=vr({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function wa(e,n,t,a){return a!==null&&wo(a),st(n,e.child,null,t),e=Do(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Su(e,n,t,a,r,i,o){if(t)return n.flags&256?(n.flags&=-257,a=Xr(Error(F(422))),wa(e,n,o,a)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=a.fallback,r=n.mode,a=vr({mode:"visible",children:a.children},r,0,null),i=Rn(i,r,o,null),i.flags|=2,a.return=n,i.return=n,a.sibling=i,n.child=a,n.mode&1&&st(n,e.child,null,o),n.child.memoizedState=Oi(o),n.memoizedState=Ni,i);if(!(n.mode&1))return wa(e,n,o,null);if(r.data==="$!"){if(a=r.nextSibling&&r.nextSibling.dataset,a)var l=a.dgst;return a=l,i=Error(F(419)),a=Xr(i,a,void 0),wa(e,n,o,a)}if(l=(o&e.childLanes)!==0,me||l){if(a=Z,a!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(a.suspendedLanes|o)?0:r,r!==0&&r!==i.retryLane&&(i.retryLane=r,Ze(e,r),ze(a,e,r,-1))}return Wo(),a=Xr(Error(F(421))),wa(e,n,o,a)}return r.data==="$?"?(n.flags|=128,n.child=e.child,n=zu.bind(null,e),r._reactRetry=n,null):(e=i.treeContext,ve=mn(r.nextSibling),we=n,M=!0,De=null,e!==null&&(ke[Ce++]=qe,ke[Ce++]=Qe,ke[Ce++]=An,qe=e.id,Qe=e.overflow,An=n),n=Do(n,a.children),n.flags|=4096,n)}function jl(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ai(e.return,n,t)}function Kr(e,n,t,a,r){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=t,i.tailMode=r)}function q0(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;if(se(e,n,a.children,t),a=V.current,a&2)a=a&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jl(e,t,n);else if(e.tag===19)jl(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}if(O(V,a),!(n.mode&1))n.memoizedState=null;else switch(r){case"forwards":for(t=n.child,r=null;t!==null;)e=t.alternate,e!==null&&Ja(e)===null&&(r=t),t=t.sibling;t=r,t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Kr(n,!1,r,t,i);break;case"backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Ja(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Kr(n,!0,t,null,i);break;case"together":Kr(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ba(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Je(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Dn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(F(153));if(n.child!==null){for(e=n.child,t=bn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=bn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Fu(e,n,t){switch(n.tag){case 3:G0(n),lt();break;case 5:v0(n);break;case 1:ge(n.type)&&qa(n);break;case 4:Co(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,r=n.memoizedProps.value;O(Xa,a._currentValue),a._currentValue=r;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(O(V,V.current&1),n.flags|=128,null):t&n.child.childLanes?U0(e,n,t):(O(V,V.current&1),e=Je(e,n,t),e!==null?e.sibling:null);O(V,V.current&1);break;case 19:if(a=(t&n.childLanes)!==0,e.flags&128){if(a)return q0(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),O(V,V.current),a)break;return null;case 22:case 23:return n.lanes=0,V0(e,n,t)}return Je(e,n,t)}var Q0,Wi,Y0,X0;Q0=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Wi=function(){};Y0=function(e,n,t,a){var r=e.memoizedProps;if(r!==a){e=n.stateNode,Pn(Me.current);var i=null;switch(t){case"input":r=si(e,r),a=si(e,a),i=[];break;case"select":r=G({},r,{value:void 0}),a=G({},a,{value:void 0}),i=[];break;case"textarea":r=ui(e,r),a=ui(e,a),i=[];break;default:typeof r.onClick!="function"&&typeof a.onClick=="function"&&(e.onclick=Ga)}fi(t,a);var o;t=null;for(p in r)if(!a.hasOwnProperty(p)&&r.hasOwnProperty(p)&&r[p]!=null)if(p==="style"){var l=r[p];for(o in l)l.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Nt.hasOwnProperty(p)?i||(i=[]):(i=i||[]).push(p,null));for(p in a){var c=a[p];if(l=r!=null?r[p]:void 0,a.hasOwnProperty(p)&&c!==l&&(c!=null||l!=null))if(p==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(t||(t={}),t[o]=c[o])}else t||(i||(i=[]),i.push(p,t)),t=c;else p==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(i=i||[]).push(p,c)):p==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(p,""+c):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Nt.hasOwnProperty(p)?(c!=null&&p==="onScroll"&&W("scroll",e),i||l===c||(i=[])):(i=i||[]).push(p,c))}t&&(i=i||[]).push("style",t);var p=i;(n.updateQueue=p)&&(n.flags|=4)}};X0=function(e,n,t,a){t!==a&&(n.flags|=4)};function St(e,n){if(!M)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function re(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&14680064,a|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function ku(e,n,t){var a=n.pendingProps;switch(vo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(n),null;case 1:return ge(n.type)&&Ua(),re(n),null;case 3:return a=n.stateNode,dt(),H(he),H(le),Po(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ba(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,De!==null&&(Qi(De),De=null))),Wi(e,n),re(n),null;case 5:$o(n);var r=Pn(Xt.current);if(t=n.type,e!==null&&n.stateNode!=null)Y0(e,n,t,a,r),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(F(166));return re(n),null}if(e=Pn(Me.current),ba(n)){a=n.stateNode,t=n.type;var i=n.memoizedProps;switch(a[We]=n,a[Qt]=i,e=(n.mode&1)!==0,t){case"dialog":W("cancel",a),W("close",a);break;case"iframe":case"object":case"embed":W("load",a);break;case"video":case"audio":for(r=0;r<Pt.length;r++)W(Pt[r],a);break;case"source":W("error",a);break;case"img":case"image":case"link":W("error",a),W("load",a);break;case"details":W("toggle",a);break;case"input":Jo(a,i),W("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!i.multiple},W("invalid",a);break;case"textarea":nl(a,i),W("invalid",a)}fi(t,i),r=null;for(var o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="children"?typeof l=="string"?a.textContent!==l&&(i.suppressHydrationWarning!==!0&&xa(a.textContent,l,e),r=["children",l]):typeof l=="number"&&a.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&xa(a.textContent,l,e),r=["children",""+l]):Nt.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&W("scroll",a)}switch(t){case"input":da(a),el(a,i,!0);break;case"textarea":da(a),tl(a);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(a.onclick=Ga)}a=r,n.updateQueue=a,a!==null&&(n.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fs(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof a.is=="string"?e=o.createElement(t,{is:a.is}):(e=o.createElement(t),t==="select"&&(o=e,a.multiple?o.multiple=!0:a.size&&(o.size=a.size))):e=o.createElementNS(e,t),e[We]=n,e[Qt]=a,Q0(e,n,!1,!1),n.stateNode=e;e:{switch(o=mi(t,a),t){case"dialog":W("cancel",e),W("close",e),r=a;break;case"iframe":case"object":case"embed":W("load",e),r=a;break;case"video":case"audio":for(r=0;r<Pt.length;r++)W(Pt[r],e);r=a;break;case"source":W("error",e),r=a;break;case"img":case"image":case"link":W("error",e),W("load",e),r=a;break;case"details":W("toggle",e),r=a;break;case"input":Jo(e,a),r=si(e,a),W("invalid",e);break;case"option":r=a;break;case"select":e._wrapperState={wasMultiple:!!a.multiple},r=G({},a,{value:void 0}),W("invalid",e);break;case"textarea":nl(e,a),r=ui(e,a),W("invalid",e);break;default:r=a}fi(t,r),l=r;for(i in l)if(l.hasOwnProperty(i)){var c=l[i];i==="style"?$s(e,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&ks(e,c)):i==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Ot(e,c):typeof c=="number"&&Ot(e,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Nt.hasOwnProperty(i)?c!=null&&i==="onScroll"&&W("scroll",e):c!=null&&ao(e,i,c,o))}switch(t){case"input":da(e),el(e,a,!1);break;case"textarea":da(e),tl(e);break;case"option":a.value!=null&&e.setAttribute("value",""+vn(a.value));break;case"select":e.multiple=!!a.multiple,i=a.value,i!=null?Jn(e,!!a.multiple,i,!1):a.defaultValue!=null&&Jn(e,!!a.multiple,a.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Ga)}switch(t){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return re(n),null;case 6:if(e&&n.stateNode!=null)X0(e,n,e.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(F(166));if(t=Pn(Xt.current),Pn(Me.current),ba(n)){if(a=n.stateNode,t=n.memoizedProps,a[We]=n,(i=a.nodeValue!==t)&&(e=we,e!==null))switch(e.tag){case 3:xa(a.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&xa(a.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else a=(t.nodeType===9?t:t.ownerDocument).createTextNode(a),a[We]=n,n.stateNode=a}return re(n),null;case 13:if(H(V),a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(M&&ve!==null&&n.mode&1&&!(n.flags&128))m0(),lt(),n.flags|=98560,i=!1;else if(i=ba(n),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(F(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(F(317));i[We]=n}else lt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;re(n),i=!1}else De!==null&&(Qi(De),De=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(a=a!==null,a!==(e!==null&&e.memoizedState!==null)&&a&&(n.child.flags|=8192,n.mode&1&&(e===null||V.current&1?X===0&&(X=3):Wo())),n.updateQueue!==null&&(n.flags|=4),re(n),null);case 4:return dt(),Wi(e,n),e===null&&Ut(n.stateNode.containerInfo),re(n),null;case 10:return So(n.type._context),re(n),null;case 17:return ge(n.type)&&Ua(),re(n),null;case 19:if(H(V),i=n.memoizedState,i===null)return re(n),null;if(a=(n.flags&128)!==0,o=i.rendering,o===null)if(a)St(i,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Ja(e),o!==null){for(n.flags|=128,St(i,!1),a=o.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=t,t=n.child;t!==null;)i=t,e=a,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return O(V,V.current&1|2),n.child}e=e.sibling}i.tail!==null&&q()>ut&&(n.flags|=128,a=!0,St(i,!1),n.lanes=4194304)}else{if(!a)if(e=Ja(o),e!==null){if(n.flags|=128,a=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),St(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!M)return re(n),null}else 2*q()-i.renderingStartTime>ut&&t!==1073741824&&(n.flags|=128,a=!0,St(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=q(),n.sibling=null,t=V.current,O(V,a?t&1|2:t&1),n):(re(n),null);case 22:case 23:return Oo(),a=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==a&&(n.flags|=8192),a&&n.mode&1?be&1073741824&&(re(n),n.subtreeFlags&6&&(n.flags|=8192)):re(n),null;case 24:return null;case 25:return null}throw Error(F(156,n.tag))}function Cu(e,n){switch(vo(n),n.tag){case 1:return ge(n.type)&&Ua(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return dt(),H(he),H(le),Po(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return $o(n),null;case 13:if(H(V),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(F(340));lt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H(V),null;case 4:return dt(),null;case 10:return So(n.type._context),null;case 22:case 23:return Oo(),null;case 24:return null;default:return null}}var ya=!1,oe=!1,$u=typeof WeakSet=="function"?WeakSet:Set,P=null;function Kn(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(a){U(e,n,a)}else t.current=null}function Hi(e,n,t){try{t()}catch(a){U(e,n,a)}}var Gl=!1;function Pu(e,n){if(Fi=Ma,e=n0(),xo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var r=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,l=-1,c=-1,p=0,b=0,x=e,m=null;n:for(;;){for(var v;x!==t||r!==0&&x.nodeType!==3||(l=o+r),x!==i||a!==0&&x.nodeType!==3||(c=o+a),x.nodeType===3&&(o+=x.nodeValue.length),(v=x.firstChild)!==null;)m=x,x=v;for(;;){if(x===e)break n;if(m===t&&++p===r&&(l=o),m===i&&++b===a&&(c=o),(v=x.nextSibling)!==null)break;x=m,m=x.parentNode}x=v}t=l===-1||c===-1?null:{start:l,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(ki={focusedElem:e,selectionRange:t},Ma=!1,P=n;P!==null;)if(n=P,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,P=e;else for(;P!==null;){n=P;try{var S=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var w=S.memoizedProps,$=S.memoizedState,u=n.stateNode,s=u.getSnapshotBeforeUpdate(n.elementType===n.type?w:Ae(n.type,w),$);u.__reactInternalSnapshotBeforeUpdate=s}break;case 3:var d=n.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(F(163))}}catch(f){U(n,n.return,f)}if(e=n.sibling,e!==null){e.return=n.return,P=e;break}P=n.return}return S=Gl,Gl=!1,S}function Lt(e,n,t){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var r=a=a.next;do{if((r.tag&e)===e){var i=r.destroy;r.destroy=void 0,i!==void 0&&Hi(n,t,i)}r=r.next}while(r!==a)}}function xr(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var a=t.create;t.destroy=a()}t=t.next}while(t!==n)}}function Mi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function K0(e){var n=e.alternate;n!==null&&(e.alternate=null,K0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[We],delete n[Qt],delete n[Pi],delete n[cu],delete n[uu])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Z0(e){return e.tag===5||e.tag===3||e.tag===4}function Ul(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Z0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vi(e,n,t){var a=e.tag;if(a===5||a===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ga));else if(a!==4&&(e=e.child,e!==null))for(Vi(e,n,t),e=e.sibling;e!==null;)Vi(e,n,t),e=e.sibling}function ji(e,n,t){var a=e.tag;if(a===5||a===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(a!==4&&(e=e.child,e!==null))for(ji(e,n,t),e=e.sibling;e!==null;)ji(e,n,t),e=e.sibling}var J=null,Be=!1;function an(e,n,t){for(t=t.child;t!==null;)J0(e,n,t),t=t.sibling}function J0(e,n,t){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(dr,t)}catch{}switch(t.tag){case 5:oe||Kn(t,n);case 6:var a=J,r=Be;J=null,an(e,n,t),J=a,Be=r,J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):J.removeChild(t.stateNode));break;case 18:J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?jr(e.parentNode,t):e.nodeType===1&&jr(e,t),Vt(e)):jr(J,t.stateNode));break;case 4:a=J,r=Be,J=t.stateNode.containerInfo,Be=!0,an(e,n,t),J=a,Be=r;break;case 0:case 11:case 14:case 15:if(!oe&&(a=t.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){r=a=a.next;do{var i=r,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Hi(t,n,o),r=r.next}while(r!==a)}an(e,n,t);break;case 1:if(!oe&&(Kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=t.memoizedProps,a.state=t.memoizedState,a.componentWillUnmount()}catch(l){U(t,n,l)}an(e,n,t);break;case 21:an(e,n,t);break;case 22:t.mode&1?(oe=(a=oe)||t.memoizedState!==null,an(e,n,t),oe=a):an(e,n,t);break;default:an(e,n,t)}}function ql(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new $u),n.forEach(function(a){var r=Iu.bind(null,e,a);t.has(a)||(t.add(a),a.then(r,r))})}}function Ee(e,n){var t=n.deletions;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];try{var i=e,o=n,l=o;e:for(;l!==null;){switch(l.tag){case 5:J=l.stateNode,Be=!1;break e;case 3:J=l.stateNode.containerInfo,Be=!0;break e;case 4:J=l.stateNode.containerInfo,Be=!0;break e}l=l.return}if(J===null)throw Error(F(160));J0(i,o,r),J=null,Be=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(p){U(r,n,p)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)ed(n,e),n=n.sibling}function ed(e,n){var t=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ee(n,e),Ne(e),a&4){try{Lt(3,e,e.return),xr(3,e)}catch(w){U(e,e.return,w)}try{Lt(5,e,e.return)}catch(w){U(e,e.return,w)}}break;case 1:Ee(n,e),Ne(e),a&512&&t!==null&&Kn(t,t.return);break;case 5:if(Ee(n,e),Ne(e),a&512&&t!==null&&Kn(t,t.return),e.flags&32){var r=e.stateNode;try{Ot(r,"")}catch(w){U(e,e.return,w)}}if(a&4&&(r=e.stateNode,r!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,l=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&_s(r,i),mi(l,o);var p=mi(l,i);for(o=0;o<c.length;o+=2){var b=c[o],x=c[o+1];b==="style"?$s(r,x):b==="dangerouslySetInnerHTML"?ks(r,x):b==="children"?Ot(r,x):ao(r,b,x,p)}switch(l){case"input":di(r,i);break;case"textarea":Ss(r,i);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!i.multiple;var v=i.value;v!=null?Jn(r,!!i.multiple,v,!1):m!==!!i.multiple&&(i.defaultValue!=null?Jn(r,!!i.multiple,i.defaultValue,!0):Jn(r,!!i.multiple,i.multiple?[]:"",!1))}r[Qt]=i}catch(w){U(e,e.return,w)}}break;case 6:if(Ee(n,e),Ne(e),a&4){if(e.stateNode===null)throw Error(F(162));r=e.stateNode,i=e.memoizedProps;try{r.nodeValue=i}catch(w){U(e,e.return,w)}}break;case 3:if(Ee(n,e),Ne(e),a&4&&t!==null&&t.memoizedState.isDehydrated)try{Vt(n.containerInfo)}catch(w){U(e,e.return,w)}break;case 4:Ee(n,e),Ne(e);break;case 13:Ee(n,e),Ne(e),r=e.child,r.flags&8192&&(i=r.memoizedState!==null,r.stateNode.isHidden=i,!i||r.alternate!==null&&r.alternate.memoizedState!==null||(Io=q())),a&4&&ql(e);break;case 22:if(b=t!==null&&t.memoizedState!==null,e.mode&1?(oe=(p=oe)||b,Ee(n,e),oe=p):Ee(n,e),Ne(e),a&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!b&&e.mode&1)for(P=e,b=e.child;b!==null;){for(x=P=b;P!==null;){switch(m=P,v=m.child,m.tag){case 0:case 11:case 14:case 15:Lt(4,m,m.return);break;case 1:Kn(m,m.return);var S=m.stateNode;if(typeof S.componentWillUnmount=="function"){a=m,t=m.return;try{n=a,S.props=n.memoizedProps,S.state=n.memoizedState,S.componentWillUnmount()}catch(w){U(a,t,w)}}break;case 5:Kn(m,m.return);break;case 22:if(m.memoizedState!==null){Yl(x);continue}}v!==null?(v.return=m,P=v):Yl(x)}b=b.sibling}e:for(b=null,x=e;;){if(x.tag===5){if(b===null){b=x;try{r=x.stateNode,p?(i=r.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=x.stateNode,c=x.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Cs("display",o))}catch(w){U(e,e.return,w)}}}else if(x.tag===6){if(b===null)try{x.stateNode.nodeValue=p?"":x.memoizedProps}catch(w){U(e,e.return,w)}}else if((x.tag!==22&&x.tag!==23||x.memoizedState===null||x===e)&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===e)break e;for(;x.sibling===null;){if(x.return===null||x.return===e)break e;b===x&&(b=null),x=x.return}b===x&&(b=null),x.sibling.return=x.return,x=x.sibling}}break;case 19:Ee(n,e),Ne(e),a&4&&ql(e);break;case 21:break;default:Ee(n,e),Ne(e)}}function Ne(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Z0(t)){var a=t;break e}t=t.return}throw Error(F(160))}switch(a.tag){case 5:var r=a.stateNode;a.flags&32&&(Ot(r,""),a.flags&=-33);var i=Ul(e);ji(e,i,r);break;case 3:case 4:var o=a.stateNode.containerInfo,l=Ul(e);Vi(e,l,o);break;default:throw Error(F(161))}}catch(c){U(e,e.return,c)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Tu(e,n,t){P=e,nd(e)}function nd(e,n,t){for(var a=(e.mode&1)!==0;P!==null;){var r=P,i=r.child;if(r.tag===22&&a){var o=r.memoizedState!==null||ya;if(!o){var l=r.alternate,c=l!==null&&l.memoizedState!==null||oe;l=ya;var p=oe;if(ya=o,(oe=c)&&!p)for(P=r;P!==null;)o=P,c=o.child,o.tag===22&&o.memoizedState!==null?Xl(r):c!==null?(c.return=o,P=c):Xl(r);for(;i!==null;)P=i,nd(i),i=i.sibling;P=r,ya=l,oe=p}Ql(e)}else r.subtreeFlags&8772&&i!==null?(i.return=r,P=i):Ql(e)}}function Ql(e){for(;P!==null;){var n=P;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:oe||xr(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!oe)if(t===null)a.componentDidMount();else{var r=n.elementType===n.type?t.memoizedProps:Ae(n.type,t.memoizedProps);a.componentDidUpdate(r,t.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&Al(n,i,a);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Al(n,o,t)}break;case 5:var l=n.stateNode;if(t===null&&n.flags&4){t=l;var c=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var p=n.alternate;if(p!==null){var b=p.memoizedState;if(b!==null){var x=b.dehydrated;x!==null&&Vt(x)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(F(163))}oe||n.flags&512&&Mi(n)}catch(m){U(n,n.return,m)}}if(n===e){P=null;break}if(t=n.sibling,t!==null){t.return=n.return,P=t;break}P=n.return}}function Yl(e){for(;P!==null;){var n=P;if(n===e){P=null;break}var t=n.sibling;if(t!==null){t.return=n.return,P=t;break}P=n.return}}function Xl(e){for(;P!==null;){var n=P;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{xr(4,n)}catch(c){U(n,t,c)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var r=n.return;try{a.componentDidMount()}catch(c){U(n,r,c)}}var i=n.return;try{Mi(n)}catch(c){U(n,i,c)}break;case 5:var o=n.return;try{Mi(n)}catch(c){U(n,o,c)}}}catch(c){U(n,n.return,c)}if(n===e){P=null;break}var l=n.sibling;if(l!==null){l.return=n.return,P=l;break}P=n.return}}var Ru=Math.ceil,tr=en.ReactCurrentDispatcher,Lo=en.ReactCurrentOwner,Pe=en.ReactCurrentBatchConfig,D=0,Z=null,Q=null,ee=0,be=0,Zn=_n(0),X=0,ea=null,Dn=0,br=0,zo=0,zt=null,fe=null,Io=0,ut=1/0,Ge=null,ar=!1,Gi=null,gn=null,_a=!1,cn=null,rr=0,It=0,Ui=null,Da=-1,La=0;function de(){return D&6?q():Da!==-1?Da:Da=q()}function xn(e){return e.mode&1?D&2&&ee!==0?ee&-ee:fu.transition!==null?(La===0&&(La=Os()),La):(e=I,e!==0||(e=window.event,e=e===void 0?16:Us(e.type)),e):1}function ze(e,n,t,a){if(50<It)throw It=0,Ui=null,Error(F(185));ta(e,t,a),(!(D&2)||e!==Z)&&(e===Z&&(!(D&2)&&(br|=t),X===4&&sn(e,ee)),xe(e,a),t===1&&D===0&&!(n.mode&1)&&(ut=q()+500,mr&&Sn()))}function xe(e,n){var t=e.callbackNode;fc(e,n);var a=Ha(e,e===Z?ee:0);if(a===0)t!==null&&il(t),e.callbackNode=null,e.callbackPriority=0;else if(n=a&-a,e.callbackPriority!==n){if(t!=null&&il(t),n===1)e.tag===0?pu(Kl.bind(null,e)):u0(Kl.bind(null,e)),su(function(){!(D&6)&&Sn()}),t=null;else{switch(Ws(a)){case 1:t=so;break;case 4:t=Is;break;case 16:t=Wa;break;case 536870912:t=Ns;break;default:t=Wa}t=dd(t,td.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function td(e,n){if(Da=-1,La=0,D&6)throw Error(F(327));var t=e.callbackNode;if(rt()&&e.callbackNode!==t)return null;var a=Ha(e,e===Z?ee:0);if(a===0)return null;if(a&30||a&e.expiredLanes||n)n=ir(e,a);else{n=a;var r=D;D|=2;var i=rd();(Z!==e||ee!==n)&&(Ge=null,ut=q()+500,Tn(e,n));do try{Bu();break}catch(l){ad(e,l)}while(!0);_o(),tr.current=i,D=r,Q!==null?n=0:(Z=null,ee=0,n=X)}if(n!==0){if(n===2&&(r=vi(e),r!==0&&(a=r,n=qi(e,r))),n===1)throw t=ea,Tn(e,0),sn(e,a),xe(e,q()),t;if(n===6)sn(e,a);else{if(r=e.current.alternate,!(a&30)&&!Eu(r)&&(n=ir(e,a),n===2&&(i=vi(e),i!==0&&(a=i,n=qi(e,i))),n===1))throw t=ea,Tn(e,0),sn(e,a),xe(e,q()),t;switch(e.finishedWork=r,e.finishedLanes=a,n){case 0:case 1:throw Error(F(345));case 2:kn(e,fe,Ge);break;case 3:if(sn(e,a),(a&130023424)===a&&(n=Io+500-q(),10<n)){if(Ha(e,0)!==0)break;if(r=e.suspendedLanes,(r&a)!==a){de(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=$i(kn.bind(null,e,fe,Ge),n);break}kn(e,fe,Ge);break;case 4:if(sn(e,a),(a&4194240)===a)break;for(n=e.eventTimes,r=-1;0<a;){var o=31-Le(a);i=1<<o,o=n[o],o>r&&(r=o),a&=~i}if(a=r,a=q()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Ru(a/1960))-a,10<a){e.timeoutHandle=$i(kn.bind(null,e,fe,Ge),a);break}kn(e,fe,Ge);break;case 5:kn(e,fe,Ge);break;default:throw Error(F(329))}}}return xe(e,q()),e.callbackNode===t?td.bind(null,e):null}function qi(e,n){var t=zt;return e.current.memoizedState.isDehydrated&&(Tn(e,n).flags|=256),e=ir(e,n),e!==2&&(n=fe,fe=t,n!==null&&Qi(n)),e}function Qi(e){fe===null?fe=e:fe.push.apply(fe,e)}function Eu(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Ie(i(),r))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function sn(e,n){for(n&=~zo,n&=~br,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Le(n),a=1<<t;e[t]=-1,n&=~a}}function Kl(e){if(D&6)throw Error(F(327));rt();var n=Ha(e,0);if(!(n&1))return xe(e,q()),null;var t=ir(e,n);if(e.tag!==0&&t===2){var a=vi(e);a!==0&&(n=a,t=qi(e,a))}if(t===1)throw t=ea,Tn(e,0),sn(e,n),xe(e,q()),t;if(t===6)throw Error(F(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,kn(e,fe,Ge),xe(e,q()),null}function No(e,n){var t=D;D|=1;try{return e(n)}finally{D=t,D===0&&(ut=q()+500,mr&&Sn())}}function Ln(e){cn!==null&&cn.tag===0&&!(D&6)&&rt();var n=D;D|=1;var t=Pe.transition,a=I;try{if(Pe.transition=null,I=1,e)return e()}finally{I=a,Pe.transition=t,D=n,!(D&6)&&Sn()}}function Oo(){be=Zn.current,H(Zn)}function Tn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,lu(t)),Q!==null)for(t=Q.return;t!==null;){var a=t;switch(vo(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Ua();break;case 3:dt(),H(he),H(le),Po();break;case 5:$o(a);break;case 4:dt();break;case 13:H(V);break;case 19:H(V);break;case 10:So(a.type._context);break;case 22:case 23:Oo()}t=t.return}if(Z=e,Q=e=bn(e.current,null),ee=be=n,X=0,ea=null,zo=br=Dn=0,fe=zt=null,$n!==null){for(n=0;n<$n.length;n++)if(t=$n[n],a=t.interleaved,a!==null){t.interleaved=null;var r=a.next,i=t.pending;if(i!==null){var o=i.next;i.next=r,a.next=o}t.pending=a}$n=null}return e}function ad(e,n){do{var t=Q;try{if(_o(),Ea.current=nr,er){for(var a=j.memoizedState;a!==null;){var r=a.queue;r!==null&&(r.pending=null),a=a.next}er=!1}if(Bn=0,K=Y=j=null,Dt=!1,Kt=0,Lo.current=null,t===null||t.return===null){X=1,ea=n,Q=null;break}e:{var i=e,o=t.return,l=t,c=n;if(n=ee,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var p=c,b=l,x=b.tag;if(!(b.mode&1)&&(x===0||x===11||x===15)){var m=b.alternate;m?(b.updateQueue=m.updateQueue,b.memoizedState=m.memoizedState,b.lanes=m.lanes):(b.updateQueue=null,b.memoizedState=null)}var v=Nl(o);if(v!==null){v.flags&=-257,Ol(v,o,l,i,n),v.mode&1&&Il(i,p,n),n=v,c=p;var S=n.updateQueue;if(S===null){var w=new Set;w.add(c),n.updateQueue=w}else S.add(c);break e}else{if(!(n&1)){Il(i,p,n),Wo();break e}c=Error(F(426))}}else if(M&&l.mode&1){var $=Nl(o);if($!==null){!($.flags&65536)&&($.flags|=256),Ol($,o,l,i,n),wo(ct(c,l));break e}}i=c=ct(c,l),X!==4&&(X=2),zt===null?zt=[i]:zt.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var u=W0(i,c,n);El(i,u);break e;case 1:l=c;var s=i.type,d=i.stateNode;if(!(i.flags&128)&&(typeof s.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(gn===null||!gn.has(d)))){i.flags|=65536,n&=-n,i.lanes|=n;var f=H0(i,l,n);El(i,f);break e}}i=i.return}while(i!==null)}od(t)}catch(h){n=h,Q===t&&t!==null&&(Q=t=t.return);continue}break}while(!0)}function rd(){var e=tr.current;return tr.current=nr,e===null?nr:e}function Wo(){(X===0||X===3||X===2)&&(X=4),Z===null||!(Dn&268435455)&&!(br&268435455)||sn(Z,ee)}function ir(e,n){var t=D;D|=2;var a=rd();(Z!==e||ee!==n)&&(Ge=null,Tn(e,n));do try{Au();break}catch(r){ad(e,r)}while(!0);if(_o(),D=t,tr.current=a,Q!==null)throw Error(F(261));return Z=null,ee=0,X}function Au(){for(;Q!==null;)id(Q)}function Bu(){for(;Q!==null&&!rc();)id(Q)}function id(e){var n=sd(e.alternate,e,be);e.memoizedProps=e.pendingProps,n===null?od(e):Q=n,Lo.current=null}function od(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=Cu(t,n),t!==null){t.flags&=32767,Q=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,Q=null;return}}else if(t=ku(t,n,be),t!==null){Q=t;return}if(n=n.sibling,n!==null){Q=n;return}Q=n=e}while(n!==null);X===0&&(X=5)}function kn(e,n,t){var a=I,r=Pe.transition;try{Pe.transition=null,I=1,Du(e,n,t,a)}finally{Pe.transition=r,I=a}return null}function Du(e,n,t,a){do rt();while(cn!==null);if(D&6)throw Error(F(327));t=e.finishedWork;var r=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(F(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(mc(e,i),e===Z&&(Q=Z=null,ee=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||_a||(_a=!0,dd(Wa,function(){return rt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Pe.transition,Pe.transition=null;var o=I;I=1;var l=D;D|=4,Lo.current=null,Pu(e,t),ed(t,e),eu(ki),Ma=!!Fi,ki=Fi=null,e.current=t,Tu(t),ic(),D=l,I=o,Pe.transition=i}else e.current=t;if(_a&&(_a=!1,cn=e,rr=r),i=e.pendingLanes,i===0&&(gn=null),sc(t.stateNode),xe(e,q()),n!==null)for(a=e.onRecoverableError,t=0;t<n.length;t++)r=n[t],a(r.value,{componentStack:r.stack,digest:r.digest});if(ar)throw ar=!1,e=Gi,Gi=null,e;return rr&1&&e.tag!==0&&rt(),i=e.pendingLanes,i&1?e===Ui?It++:(It=0,Ui=e):It=0,Sn(),null}function rt(){if(cn!==null){var e=Ws(rr),n=Pe.transition,t=I;try{if(Pe.transition=null,I=16>e?16:e,cn===null)var a=!1;else{if(e=cn,cn=null,rr=0,D&6)throw Error(F(331));var r=D;for(D|=4,P=e.current;P!==null;){var i=P,o=i.child;if(P.flags&16){var l=i.deletions;if(l!==null){for(var c=0;c<l.length;c++){var p=l[c];for(P=p;P!==null;){var b=P;switch(b.tag){case 0:case 11:case 15:Lt(8,b,i)}var x=b.child;if(x!==null)x.return=b,P=x;else for(;P!==null;){b=P;var m=b.sibling,v=b.return;if(K0(b),b===p){P=null;break}if(m!==null){m.return=v,P=m;break}P=v}}}var S=i.alternate;if(S!==null){var w=S.child;if(w!==null){S.child=null;do{var $=w.sibling;w.sibling=null,w=$}while(w!==null)}}P=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,P=o;else e:for(;P!==null;){if(i=P,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Lt(9,i,i.return)}var u=i.sibling;if(u!==null){u.return=i.return,P=u;break e}P=i.return}}var s=e.current;for(P=s;P!==null;){o=P;var d=o.child;if(o.subtreeFlags&2064&&d!==null)d.return=o,P=d;else e:for(o=s;P!==null;){if(l=P,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:xr(9,l)}}catch(h){U(l,l.return,h)}if(l===o){P=null;break e}var f=l.sibling;if(f!==null){f.return=l.return,P=f;break e}P=l.return}}if(D=r,Sn(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(dr,e)}catch{}a=!0}return a}finally{I=t,Pe.transition=n}}return!1}function Zl(e,n,t){n=ct(t,n),n=W0(e,n,1),e=hn(e,n,1),n=de(),e!==null&&(ta(e,1,n),xe(e,n))}function U(e,n,t){if(e.tag===3)Zl(e,e,t);else for(;n!==null;){if(n.tag===3){Zl(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gn===null||!gn.has(a))){e=ct(t,e),e=H0(n,e,1),n=hn(n,e,1),e=de(),n!==null&&(ta(n,1,e),xe(n,e));break}}n=n.return}}function Lu(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),n=de(),e.pingedLanes|=e.suspendedLanes&t,Z===e&&(ee&t)===t&&(X===4||X===3&&(ee&130023424)===ee&&500>q()-Io?Tn(e,0):zo|=t),xe(e,n)}function ld(e,n){n===0&&(e.mode&1?(n=pa,pa<<=1,!(pa&130023424)&&(pa=4194304)):n=1);var t=de();e=Ze(e,n),e!==null&&(ta(e,n,t),xe(e,t))}function zu(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),ld(e,t)}function Iu(e,n){var t=0;switch(e.tag){case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;default:throw Error(F(314))}a!==null&&a.delete(n),ld(e,t)}var sd;sd=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||he.current)me=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return me=!1,Fu(e,n,t);me=!!(e.flags&131072)}else me=!1,M&&n.flags&1048576&&p0(n,Ya,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ba(e,n),e=n.pendingProps;var r=ot(n,le.current);at(n,t),r=Ro(null,n,a,e,r,t);var i=Eo();return n.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,ge(a)?(i=!0,qa(n)):i=!1,n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ko(n),r.updater=gr,n.stateNode=r,r._reactInternals=n,Di(n,a,e,t),n=Ii(null,n,a,!0,i,t)):(n.tag=0,M&&i&&bo(n),se(null,n,r,t),n=n.child),n;case 16:a=n.elementType;e:{switch(Ba(e,n),e=n.pendingProps,r=a._init,a=r(a._payload),n.type=a,r=n.tag=Ou(a),e=Ae(a,e),r){case 0:n=zi(null,n,a,e,t);break e;case 1:n=Ml(null,n,a,e,t);break e;case 11:n=Wl(null,n,a,e,t);break e;case 14:n=Hl(null,n,a,Ae(a.type,e),t);break e}throw Error(F(306,a,""))}return n;case 0:return a=n.type,r=n.pendingProps,r=n.elementType===a?r:Ae(a,r),zi(e,n,a,r,t);case 1:return a=n.type,r=n.pendingProps,r=n.elementType===a?r:Ae(a,r),Ml(e,n,a,r,t);case 3:e:{if(G0(n),e===null)throw Error(F(387));a=n.pendingProps,i=n.memoizedState,r=i.element,b0(e,n),Za(n,a,null,t);var o=n.memoizedState;if(a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){r=ct(Error(F(423)),n),n=Vl(e,n,a,t,r);break e}else if(a!==r){r=ct(Error(F(424)),n),n=Vl(e,n,a,t,r);break e}else for(ve=mn(n.stateNode.containerInfo.firstChild),we=n,M=!0,De=null,t=g0(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(lt(),a===r){n=Je(e,n,t);break e}se(e,n,a,t)}n=n.child}return n;case 5:return v0(n),e===null&&Ei(n),a=n.type,r=n.pendingProps,i=e!==null?e.memoizedProps:null,o=r.children,Ci(a,r)?o=null:i!==null&&Ci(a,i)&&(n.flags|=32),j0(e,n),se(e,n,o,t),n.child;case 6:return e===null&&Ei(n),null;case 13:return U0(e,n,t);case 4:return Co(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=st(n,null,a,t):se(e,n,a,t),n.child;case 11:return a=n.type,r=n.pendingProps,r=n.elementType===a?r:Ae(a,r),Wl(e,n,a,r,t);case 7:return se(e,n,n.pendingProps,t),n.child;case 8:return se(e,n,n.pendingProps.children,t),n.child;case 12:return se(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(a=n.type._context,r=n.pendingProps,i=n.memoizedProps,o=r.value,O(Xa,a._currentValue),a._currentValue=o,i!==null)if(Ie(i.value,o)){if(i.children===r.children&&!he.current){n=Je(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var l=i.dependencies;if(l!==null){o=i.child;for(var c=l.firstContext;c!==null;){if(c.context===a){if(i.tag===1){c=Ye(-1,t&-t),c.tag=2;var p=i.updateQueue;if(p!==null){p=p.shared;var b=p.pending;b===null?c.next=c:(c.next=b.next,b.next=c),p.pending=c}}i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Ai(i.return,t,n),l.lanes|=t;break}c=c.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(F(341));o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Ai(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}se(e,n,r.children,t),n=n.child}return n;case 9:return r=n.type,a=n.pendingProps.children,at(n,t),r=Te(r),a=a(r),n.flags|=1,se(e,n,a,t),n.child;case 14:return a=n.type,r=Ae(a,n.pendingProps),r=Ae(a.type,r),Hl(e,n,a,r,t);case 15:return M0(e,n,n.type,n.pendingProps,t);case 17:return a=n.type,r=n.pendingProps,r=n.elementType===a?r:Ae(a,r),Ba(e,n),n.tag=1,ge(a)?(e=!0,qa(n)):e=!1,at(n,t),O0(n,a,r),Di(n,a,r,t),Ii(null,n,a,!0,e,t);case 19:return q0(e,n,t);case 22:return V0(e,n,t)}throw Error(F(156,n.tag))};function dd(e,n){return zs(e,n)}function Nu(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $e(e,n,t,a){return new Nu(e,n,t,a)}function Ho(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ou(e){if(typeof e=="function")return Ho(e)?1:0;if(e!=null){if(e=e.$$typeof,e===io)return 11;if(e===oo)return 14}return 2}function bn(e,n){var t=e.alternate;return t===null?(t=$e(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function za(e,n,t,a,r,i){var o=2;if(a=e,typeof e=="function")Ho(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Mn:return Rn(t.children,r,i,n);case ro:o=8,r|=8;break;case ri:return e=$e(12,t,n,r|2),e.elementType=ri,e.lanes=i,e;case ii:return e=$e(13,t,n,r),e.elementType=ii,e.lanes=i,e;case oi:return e=$e(19,t,n,r),e.elementType=oi,e.lanes=i,e;case vs:return vr(t,r,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case xs:o=10;break e;case bs:o=9;break e;case io:o=11;break e;case oo:o=14;break e;case rn:o=16,a=null;break e}throw Error(F(130,e==null?e:typeof e,""))}return n=$e(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Rn(e,n,t,a){return e=$e(7,e,a,n),e.lanes=t,e}function vr(e,n,t,a){return e=$e(22,e,a,n),e.elementType=vs,e.lanes=t,e.stateNode={isHidden:!1},e}function Zr(e,n,t){return e=$e(6,e,null,n),e.lanes=t,e}function Jr(e,n,t){return n=$e(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Wu(e,n,t,a,r){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Br(0),this.expirationTimes=Br(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Br(0),this.identifierPrefix=a,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Mo(e,n,t,a,r,i,o,l,c){return e=new Wu(e,n,t,l,c),n===1?(n=1,i===!0&&(n|=8)):n=0,i=$e(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:a,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ko(i),e}function Hu(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Hn,key:a==null?null:""+a,children:e,containerInfo:n,implementation:t}}function cd(e){if(!e)return wn;e=e._reactInternals;e:{if(In(e)!==e||e.tag!==1)throw Error(F(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(ge(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(F(171))}if(e.tag===1){var t=e.type;if(ge(t))return c0(e,t,n)}return n}function ud(e,n,t,a,r,i,o,l,c){return e=Mo(t,a,!0,e,r,i,o,l,c),e.context=cd(null),t=e.current,a=de(),r=xn(t),i=Ye(a,r),i.callback=n??null,hn(t,i,r),e.current.lanes=r,ta(e,r,a),xe(e,a),e}function wr(e,n,t,a){var r=n.current,i=de(),o=xn(r);return t=cd(t),n.context===null?n.context=t:n.pendingContext=t,n=Ye(i,o),n.payload={element:e},a=a===void 0?null:a,a!==null&&(n.callback=a),e=hn(r,n,o),e!==null&&(ze(e,r,o,i),Ra(e,r,o)),o}function or(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Jl(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Vo(e,n){Jl(e,n),(e=e.alternate)&&Jl(e,n)}function Mu(){return null}var pd=typeof reportError=="function"?reportError:function(e){console.error(e)};function jo(e){this._internalRoot=e}yr.prototype.render=jo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(F(409));wr(e,n,null,null)};yr.prototype.unmount=jo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Ln(function(){wr(null,e,null,null)}),n[Ke]=null}};function yr(e){this._internalRoot=e}yr.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vs();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ln.length&&n!==0&&n<ln[t].priority;t++);ln.splice(t,0,e),t===0&&Gs(e)}};function Go(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _r(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function es(){}function Vu(e,n,t,a,r){if(r){if(typeof a=="function"){var i=a;a=function(){var p=or(o);i.call(p)}}var o=ud(n,a,e,0,null,!1,!1,"",es);return e._reactRootContainer=o,e[Ke]=o.current,Ut(e.nodeType===8?e.parentNode:e),Ln(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof a=="function"){var l=a;a=function(){var p=or(c);l.call(p)}}var c=Mo(e,0,!1,null,null,!1,!1,"",es);return e._reactRootContainer=c,e[Ke]=c.current,Ut(e.nodeType===8?e.parentNode:e),Ln(function(){wr(n,c,t,a)}),c}function Sr(e,n,t,a,r){var i=t._reactRootContainer;if(i){var o=i;if(typeof r=="function"){var l=r;r=function(){var c=or(o);l.call(c)}}wr(n,o,e,r)}else o=Vu(t,n,e,r,a);return or(o)}Hs=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=$t(n.pendingLanes);t!==0&&(co(n,t|1),xe(n,q()),!(D&6)&&(ut=q()+500,Sn()))}break;case 13:Ln(function(){var a=Ze(e,1);if(a!==null){var r=de();ze(a,e,1,r)}}),Vo(e,1)}};uo=function(e){if(e.tag===13){var n=Ze(e,134217728);if(n!==null){var t=de();ze(n,e,134217728,t)}Vo(e,134217728)}};Ms=function(e){if(e.tag===13){var n=xn(e),t=Ze(e,n);if(t!==null){var a=de();ze(t,e,n,a)}Vo(e,n)}};Vs=function(){return I};js=function(e,n){var t=I;try{return I=e,n()}finally{I=t}};gi=function(e,n,t){switch(n){case"input":if(di(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=fr(a);if(!r)throw Error(F(90));ys(a),di(a,r)}}}break;case"textarea":Ss(e,t);break;case"select":n=t.value,n!=null&&Jn(e,!!t.multiple,n,!1)}};Rs=No;Es=Ln;var ju={usingClientEntryPoint:!1,Events:[ra,Un,fr,Ps,Ts,No]},Ft={findFiberByHostInstance:Cn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gu={bundleType:Ft.bundleType,version:Ft.version,rendererPackageName:Ft.rendererPackageName,rendererConfig:Ft.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:en.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ds(e),e===null?null:e.stateNode},findFiberByHostInstance:Ft.findFiberByHostInstance||Mu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sa.isDisabled&&Sa.supportsFiber)try{dr=Sa.inject(Gu),He=Sa}catch{}}_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ju;_e.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Go(n))throw Error(F(200));return Hu(e,n,null,t)};_e.createRoot=function(e,n){if(!Go(e))throw Error(F(299));var t=!1,a="",r=pd;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(r=n.onRecoverableError)),n=Mo(e,1,!1,null,null,t,!1,a,r),e[Ke]=n.current,Ut(e.nodeType===8?e.parentNode:e),new jo(n)};_e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(F(188)):(e=Object.keys(e).join(","),Error(F(268,e)));return e=Ds(n),e=e===null?null:e.stateNode,e};_e.flushSync=function(e){return Ln(e)};_e.hydrate=function(e,n,t){if(!_r(n))throw Error(F(200));return Sr(null,e,n,!0,t)};_e.hydrateRoot=function(e,n,t){if(!Go(e))throw Error(F(405));var a=t!=null&&t.hydratedSources||null,r=!1,i="",o=pd;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=ud(n,null,e,1,t??null,r,!1,i,o),e[Ke]=n.current,Ut(e),a)for(e=0;e<a.length;e++)t=a[e],r=t._getVersion,r=r(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,r]:n.mutableSourceEagerHydrationData.push(t,r);return new yr(n)};_e.render=function(e,n,t){if(!_r(n))throw Error(F(200));return Sr(null,e,n,!1,t)};_e.unmountComponentAtNode=function(e){if(!_r(e))throw Error(F(40));return e._reactRootContainer?(Ln(function(){Sr(null,null,e,!1,function(){e._reactRootContainer=null,e[Ke]=null})}),!0):!1};_e.unstable_batchedUpdates=No;_e.unstable_renderSubtreeIntoContainer=function(e,n,t,a){if(!_r(t))throw Error(F(200));if(e==null||e._reactInternals===void 0)throw Error(F(38));return Sr(e,n,t,!1,a)};_e.version="18.3.1-next-f1338f8080-20240426";function fd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fd)}catch(e){console.error(e)}}fd(),fs.exports=_e;var Uu=fs.exports,ns=Uu;ti.createRoot=ns.createRoot,ti.hydrateRoot=ns.hydrateRoot;const qu=`package screens.advanced;

import bh.multianim.ExtCatalog;
import bh.multianim.Extensions;

/**
	An integration point written outside hx-multianim, as a library would write one: \`ext vine(...)\`, a rope that
	hangs from where it is placed and sways, simulated as a chain of points (Verlet).

	A point is three things:
	1. Its description (\`INFO\`): the inputs a \`.manim\` may set, typed as a shader's parameters are; the outputs it
	   gives (settled ones a \`.manim\` may read, live ones only game code reads); its events; its licence. Tools read
	   it with no Heaps: this demo's control panel is drawn from it.
	2. The element it makes for each \`ext vine(...)\` (\`VineElement\`): \`set\` takes an input as it changes, \`out\` and
	   \`point\` give the settled outputs, \`advance\` is the screen's clock, \`handle\` is the object game code gets.
	3. \`install()\`, which registers it: \`Extensions.register\`.
**/
class VinePoint {
	public static final INFO:ExtPointInfo = {
		name: "vine",
		says: "A rope, vine or chain that hangs from where it is placed and sways in the wind",
		library: "hx-multianim-playground",
		install: "screens.advanced.VinePoint.install()",
		handle: "screens.advanced.VinePoint.VineElement",
		files: [],
		inputs: [
			{name: "style", type: CFWord, defaultValue: "vine", choices: ["vine", "rope", "chain"], label: "Style"},
			{name: "length", type: CFFloat, defaultValue: 160., min: 40, max: 220, step: 1, unit: "px", label: "Length"},
			{name: "segments", type: CFInt, defaultValue: 14, min: 4, max: 40, step: 1, label: "Segments"},
			{name: "stiffness", type: CFFloat, defaultValue: 0.6, min: 0, max: 1, step: 0.05, label: "Stiffness"},
			{name: "gravity", type: CFFloat, defaultValue: 600., min: 0, max: 1500, step: 10, unit: "px/s^2", label: "Gravity"},
			{name: "wind", type: CFFloat, defaultValue: 60., min: -300, max: 300, step: 5, unit: "px/s^2", label: "Wind"},
			{name: "gust", type: CFFloat, defaultValue: 0.5, min: 0, max: 1, step: 0.05, label: "Gusts"},
			{name: "width", type: CFFloat, defaultValue: 5., min: 1, max: 14, step: 0.5, unit: "px", label: "Width"},
			{name: "color", type: CFColor, defaultValue: 0xFF5DAA3C, label: "Colour"},
			{name: "leaves", type: CFBool, defaultValue: true, label: "Leaves"},
		],
		outputs: [
			{name: "restLength", type: OutFloat, settled: true, says: "How long it hangs, in pixels"},
			{name: "segmentLength", type: OutFloat, settled: true, says: "The length of one segment"},
			{name: "anchor", type: OutPoint, settled: true, says: "Where it hangs from"},
			{name: "restTip", type: OutPoint, settled: true, says: "Where its end hangs when still"},
			{name: "size", type: OutSize, settled: true, says: "The box it takes"},
			{name: "tip", type: OutPoint, settled: false, says: "Where its end is now"},
			{name: "stretch", type: OutFloat, settled: false, says: "How far its end is from the anchor, over its length"},
		],
		events: [
			{name: "grabbed", says: "Game code took hold of its end"},
			{name: "snapped", says: "Pulled past 1.6 times its length, it slipped free"},
		],
		licence: {name: "MIT", url: "https://opensource.org/license/mit", personNeedsOne: false},
	};

	/** Registers the point. A game calls its libraries' \`install()\` once as it starts. **/
	public static function install():Void {
		Extensions.register({info: INFO, create: (args, ctx) -> new VineElement(args)});
	}
}

/**
	One vine: its points, simulated every \`advance\`, drawn into one \`h2d.Graphics\`. This is also its handle: game code
	takes it with \`result.getExt("rope").handle\` and calls \`grab\`, \`dragTo\`, \`release\`, \`pluck\`, \`tipPosition\`.
**/
class VineElement implements ExtElement {
	static inline var STEP = 1 / 120;
	static inline var SNAP = 1.6;

	// the inputs, as set
	var style = "vine";
	var length = 160.;
	var segments = 14;
	var stiffness = 0.6;
	var gravity = 600.;
	var wind = 60.;
	var gust = 0.5;
	var width = 5.;
	var color = 0xFF5DAA3C;
	var leaves = true;

	final xs:Array<Float> = [];
	final ys:Array<Float> = [];
	final pxs:Array<Float> = [];
	final pys:Array<Float> = [];
	final g = new h2d.Graphics();
	var time = Math.random() * 100;
	var carried = 0.;
	var held:Null<{x:Float, y:Float}> = null;

	/** Game code's: an event of the point (\`grabbed\`, \`snapped\`). **/
	public var onEvent:Null<(name:String) -> Void> = null;

	public function new(args:Map<String, Dynamic>) {
		for (name => value in args)
			apply(name, value);
		reset();
		draw();
	}

	// ---- ExtElement ----

	public var object(get, never):h2d.Object;

	function get_object():h2d.Object
		return g;

	public var handle(get, never):Dynamic;

	function get_handle():Dynamic
		return this;

	public var size(get, never):Null<ExtBox>;

	function get_size():Null<ExtBox>
		return {x: -24, y: 0, width: 48, height: length};

	public function set(input:String, value:Dynamic):Void {
		final before = segments;
		apply(input, value);
		// a new count of points starts again from hanging still; anything else keeps the swing it has
		if (segments != before)
			reset();
		draw();
	}

	public function out(name:String):Dynamic {
		return switch name {
			case "restLength": length;
			case "segmentLength": Math.round(segmentLength() * 100) / 100;
			case "size": {width: 48, height: length};
			case "stretch": stretch();
			default: null;
		};
	}

	/** Settled points only: a \`.manim\` reads these when it is built and when an input changes. **/
	public function point(name:String):Null<h2d.col.Point> {
		return switch name {
			case "anchor": new h2d.col.Point(0, 0);
			case "restTip": new h2d.col.Point(0, length);
			default: null;
		};
	}

	public function advance(dt:Float):Void {
		carried += Math.min(dt, 0.1);
		while (carried >= STEP) {
			carried -= STEP;
			step(STEP);
		}
		draw();
	}

	public function dispose():Void {
		onEvent = null;
	}

	// ---- The handle, for game code ----

	/** Where its end is now, in its own space (live: a \`.manim\` never reads it). **/
	public function tipPosition():h2d.col.Point {
		return new h2d.col.Point(xs[segments], ys[segments]);
	}

	/** How far its end is from the anchor, over its length (live). **/
	public function stretch():Float {
		return Math.sqrt(xs[segments] * xs[segments] + ys[segments] * ys[segments]) / length;
	}

	/** Takes hold of its end, which then follows \`dragTo\` until \`release\`. **/
	public function grab(x:Float, y:Float):Void {
		held = {x: x, y: y};
		emit("grabbed");
	}

	public function dragTo(x:Float, y:Float):Void {
		if (held != null)
			held = {x: x, y: y};
	}

	public function release():Void {
		held = null;
	}

	public function isHeld():Bool {
		return held != null;
	}

	/** A push on every point, stronger towards its end. **/
	public function pluck(force:Float):Void {
		for (i in 1...segments + 1)
			pxs[i] -= force * (i / segments) * STEP;
	}

	// ---- The simulation ----

	function apply(input:String, value:Dynamic):Void {
		switch input {
			case "style": style = value;
			case "length": length = value;
			case "segments": segments = Std.int(Math.max(2, value));
			case "stiffness": stiffness = value;
			case "gravity": gravity = value;
			case "wind": wind = value;
			case "gust": gust = value;
			case "width": width = value;
			case "color": color = value;
			case "leaves": leaves = value;
			default:
		}
	}

	function segmentLength():Float {
		return length / segments;
	}

	function reset():Void {
		xs.resize(0);
		ys.resize(0);
		pxs.resize(0);
		pys.resize(0);
		final s = segmentLength();
		for (i in 0...segments + 1) {
			xs.push(0);
			ys.push(i * s);
			pxs.push(0);
			pys.push(i * s);
		}
	}

	function step(dt:Float):Void {
		time += dt;
		// wind that comes in gusts: a few slow waves, at least a little left of what was set
		final wave = Math.sin(time * 0.9) * 0.6 + Math.sin(time * 2.3 + 1.7) * 0.3 + Math.sin(time * 5.1) * 0.1;
		final ax = wind * (1 - gust + gust * (0.5 + wave));
		final ay = gravity;
		final damping = 0.995;
		for (i in 1...segments + 1) {
			final vx = (xs[i] - pxs[i]) * damping;
			final vy = (ys[i] - pys[i]) * damping;
			pxs[i] = xs[i];
			pys[i] = ys[i];
			// the end feels the wind most
			final reach = 0.4 + 0.6 * i / segments;
			xs[i] += vx + ax * reach * dt * dt;
			ys[i] += vy + ay * dt * dt;
		}
		final h = held;
		if (h != null) {
			if (Math.sqrt(h.x * h.x + h.y * h.y) > length * SNAP) {
				held = null;
				emit("snapped");
			} else {
				xs[segments] = h.x;
				ys[segments] = h.y;
			}
		}
		final s = segmentLength();
		final rounds = 2 + Std.int(stiffness * 22);
		for (_ in 0...rounds) {
			xs[0] = 0;
			ys[0] = 0;
			for (i in 0...segments) {
				final dx = xs[i + 1] - xs[i];
				final dy = ys[i + 1] - ys[i];
				final d = Math.sqrt(dx * dx + dy * dy);
				if (d < 0.0001)
					continue;
				final diff = (d - s) / d;
				final aFixed = i == 0;
				final bFixed = held != null && i + 1 == segments;
				if (aFixed && bFixed)
					continue;
				final wa = aFixed ? 0. : bFixed ? 1. : 0.5;
				final wb = bFixed ? 0. : aFixed ? 1. : 0.5;
				xs[i] += dx * diff * wa;
				ys[i] += dy * diff * wa;
				xs[i + 1] -= dx * diff * wb;
				ys[i + 1] -= dy * diff * wb;
			}
		}
	}

	function emit(name:String):Void {
		final f = onEvent;
		if (f != null)
			f(name);
	}

	// ---- Drawing ----

	function draw():Void {
		g.clear();
		final rgb = color & 0xFFFFFF;
		final alpha = ((color >>> 24) & 0xFF) / 255;
		switch style {
			case "chain":
				for (i in 0...segments + 1) {
					g.lineStyle(Math.max(1, width * 0.4), rgb, alpha);
					g.drawCircle(xs[i], ys[i], Math.max(2, width * 0.8));
				}
			case "rope":
				g.lineStyle(width, darker(rgb), alpha);
				line();
				g.lineStyle(Math.max(1, width * 0.45), rgb, alpha);
				line();
			default:
				// a stem that thins towards its end
				for (i in 0...segments) {
					final w = width * (1 - 0.6 * i / segments);
					g.lineStyle(w, rgb, alpha);
					g.moveTo(xs[i], ys[i]);
					g.lineTo(xs[i + 1], ys[i + 1]);
				}
				if (leaves) {
					g.lineStyle();
					var i = 2;
					while (i <= segments) {
						final side = (i % 2 == 0) ? 1 : -1;
						final dx = xs[i] - xs[i - 1];
						final dy = ys[i] - ys[i - 1];
						final d = Math.max(0.001, Math.sqrt(dx * dx + dy * dy));
						final nx = -dy / d * side;
						final ny = dx / d * side;
						final r = width * 1.1 + 2;
						g.beginFill(lighter(rgb), alpha);
						g.drawEllipse(xs[i] + nx * r, ys[i] + ny * r, r, r * 0.55, Math.atan2(ny, nx));
						g.endFill();
						i += 2;
					}
				}
		}
		// the knot it hangs from
		g.lineStyle();
		g.beginFill(0x3A2A1A, alpha);
		g.drawCircle(0, 0, Math.max(3, width * 0.7));
		g.endFill();
	}

	function line():Void {
		g.moveTo(xs[0], ys[0]);
		for (i in 1...segments + 1)
			g.lineTo(xs[i], ys[i]);
	}

	static function darker(rgb:Int):Int {
		return (Std.int(((rgb >> 16) & 0xFF) * 0.55) << 16) | (Std.int(((rgb >> 8) & 0xFF) * 0.55) << 8) | Std.int((rgb & 0xFF) * 0.55);
	}

	static function lighter(rgb:Int):Int {
		inline function up(c:Int)
			return Std.int(c + (255 - c) * 0.3);
		return (up((rgb >> 16) & 0xFF) << 16) | (up((rgb >> 8) & 0xFF) << 8) | up(rgb & 0xFF);
	}
}
`,Qu=`package screens.advanced;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimSlider.UIStandardMultiAnimSlider;
import bh.multianim.MultiAnimBuilder;
import bh.multianim.Extensions;
import bh.multianim.ExtCatalog;
import bh.multianim.ShaderCatalog.ShaderParamInfo;
import bh.base.FontManager;
import screens.advanced.VinePoint.VineElement;

/**
	Integration points: \`ext vine(...)\` in demos/advanced/extensions.manim, a point written in the playground
	(VinePoint.hx) as a library would write one.

	- Top, by itself: every input bound to a parameter; the panel on the right is drawn from the point's
	  description (\`ExtCatalog.find("vine")\`), and each control calls \`setParameter\`, which sets the input in place.
	- Bottom, by game logic: this screen takes the rope (\`getExt("rope")\`) and drags its end through the handle,
	  reads its live outputs and hears its events.
	- Uninstall takes the point away (\`Extensions.unregister\`): the same file then draws a marked box where each
	  vine was (\`Extensions.whenMissing = Box\`, as a playground or a check build has it).
**/
class ExtensionsDemoScreen extends DemoScreenBase {
	static inline var PANEL_X = 790;
	static inline var GRAB_RADIUS = 26.;

	var demoBuilder:Null<MultiAnimBuilder>;
	var garden:Null<BuilderResult>;
	var grabScene:Null<BuilderResult>;
	var panel:Null<h2d.Object>;
	var sparks:Null<h2d.Graphics>;
	var status:Null<h2d.Text>;
	var events:Null<h2d.Text>;
	var installButton:Null<h2d.Text>;

	/** The values the panel has set, by input: kept over a rebuild. **/
	final values:Map<String, Dynamic> = [];
	final sliders:Array<{slider:UIStandardMultiAnimSlider, def:ShaderParamInfo, label:h2d.Text}> = [];
	final refreshers:Array<() -> Void> = [];
	final sparkList:Array<{x:Float, y:Float, vx:Float, vy:Float, life:Float}> = [];
	final eventLines:Array<String> = [];
	var wasDown = false;

	override public function load():Void {
		setupDemo("Integration Points", "ext vine(...): a point written in the playground, set from parameters by itself, or driven by game logic");

		VinePoint.install();
		// a playground draws a marked box for a point not installed; a game's build would fail, naming the library
		Extensions.whenMissing = Box;

		demoBuilder = screenManager.buildFromResourceName("demos/advanced/extensions.manim", false);
		buildScenes();
		buildPanel();
	}

	// ---- The two scenes ----

	function buildScenes():Void {
		final b = demoBuilder;
		if (b == null)
			return;
		final g = garden;
		if (g != null)
			g.object.remove();
		final s = grabScene;
		if (s != null)
			s.object.remove();

		garden = b.buildWithParameters("vineGarden", values.copy(), null, null, true);
		garden.object.setPosition(40, 120);
		addBuilderResult(garden);

		grabScene = b.buildWithParameters("vineGrab", [], null, null, true);
		grabScene.object.setPosition(40, 450);
		addBuilderResult(grabScene);

		final rope = theRope();
		if (rope != null)
			rope.onEvent = name -> {
				logEvent(name);
				if (name == "snapped")
					burst(rope);
			};

		if (sparks == null) {
			sparks = new h2d.Graphics();
			addObjectToLayer(sparks, DefaultLayer);
		}
		if (status == null) {
			status = text("", 0xFFCCCCCC);
			status.setPosition(40, 676);
			addObjectToLayer(status, DefaultLayer);
			events = text("", 0xFF8FB8DE);
			events.setPosition(560, 500);
			addObjectToLayer(events, DefaultLayer);
		}
	}

	/** The rope's handle, or null when the point is not installed (a box has none). **/
	function theRope():Null<VineElement> {
		final s = grabScene;
		if (s == null)
			return null;
		final e = s.getExt("rope");
		return e == null ? null : (cast e.handle : VineElement);
	}

	// ---- The panel, drawn from the point's description ----

	function buildPanel():Void {
		final info = ExtCatalog.find("vine");
		if (info == null)
			return;
		final root = new h2d.Object();
		panel = root;
		addObjectToLayer(root, DefaultLayer);
		root.setPosition(PANEL_X, 112);

		var y = 0.;
		heading(root, 'ext \${info.name}', 0, y);
		y += 22;
		final says = text(info.says + '\\n\${info.library}, licence \${info.licence.name}' + (info.licence.personNeedsOne ? ' (each person needs a licence)' : ''), 0xFF999999, root);
		says.maxWidth = 460;
		says.y = y;
		y += 58;

		heading(root, "Inputs: the panel sets the parameters bound to them", 0, y, 0xFF7FDBDA);
		y += 22;
		for (def in info.inputs) {
			if (!values.exists(def.name))
				values.set(def.name, def.defaultValue);
			final label = text("", 0xFFDDDDDD, root);
			label.setPosition(0, y + 3);
			switch def.type {
				case CFFloat | CFInt if (def.min != null && def.max != null):
					final slider = addSlider(stdBuilder, null, 0);
					slider.min = def.min;
					slider.max = def.max;
					slider.step = def.step ?? 0;
					slider.setFloatValue(values.get(def.name));
					addElement(slider, DefaultLayer);
					slider.getObject().setPosition(PANEL_X + 160, 112 + y);
					sliders.push({slider: slider, def: def, label: label});
				case CFWord if (def.choices != null):
					var x = 160.;
					for (choice in def.choices) {
						final c = choice;
						x += chip(root, c, x, y, () -> values.get(def.name) == c, () -> setInput(def, c)) + 6;
					}
				case CFBool:
					chip(root, "yes", 160, y, () -> values.get(def.name) == true, () -> setInput(def, true));
					chip(root, "no", 200, y, () -> values.get(def.name) != true, () -> setInput(def, false));
				case CFColor:
					var x = 160.;
					for (c in [0xFF5DAA3C, 0xFFC9A26B, 0xFFD2691E, 0xFF8FB8DE, 0xFFE06C9F, 0xFFDDDDDD]) {
						swatch(root, c, x, y, () -> values.get(def.name) == c, () -> setInput(def, c));
						x += 26;
					}
				default:
			}
			refreshers.push(() -> label.text = labelOf(def));
			y += 26;
		}

		y += 6;
		heading(root, "Outputs", 0, y, 0xFF7FDBDA);
		y += 20;
		for (o in info.outputs) {
			final t = text('\${o.name}  \${o.settled ? "settled: a .manim may read it" : "live: game code only"}  -  \${o.says}', o.settled ? 0xFFFFD166 : 0xFF8FB8DE, root);
			t.setPosition(0, y);
			y += 15;
		}
		y += 6;
		heading(root, "Events (game code only)", 0, y, 0xFF7FDBDA);
		y += 20;
		for (e in info.events) {
			text('\${e.name}  -  \${e.says}', 0xFF8FB8DE, root).setPosition(0, y);
			y += 15;
		}

		y += 12;
		final toggle = text("", 0xFFFFFFFF, root);
		installButton = toggle;
		toggle.setPosition(0, y);
		final hit = new h2d.Interactive(300, 18, toggle);
		hit.onClick = _ -> toggleInstalled();
		hit.cursor = Button;
		refreshers.push(() -> {
			final on = Extensions.isInstalled("vine");
			toggle.text = on ? "[ Uninstall vine ]  the file then draws a marked box for each" : "[ Install vine ]";
			toggle.textColor = on ? 0xFFFF9F7F : 0xFF9FFF7F;
		});
		refresh();
	}

	function setInput(def:ShaderParamInfo, value:Dynamic):Void {
		values.set(def.name, value);
		final g = garden;
		if (g != null)
			g.setParameter(def.name, value);
		refresh();
	}

	function toggleInstalled():Void {
		if (Extensions.isInstalled("vine"))
			Extensions.unregister("vine");
		else
			VinePoint.install();
		buildScenes();
		refresh();
		logEvent(Extensions.isInstalled("vine") ? "installed: the scenes built again" : "uninstalled: the scenes built again");
	}

	function refresh():Void {
		for (r in refreshers)
			r();
	}

	function labelOf(def:ShaderParamInfo):String {
		final v:Dynamic = values.get(def.name);
		final shown = switch def.type {
			case CFFloat: Std.string(Math.round(v * 100) / 100);
			case CFColor: "#" + StringTools.hex((v : Int) & 0xFFFFFF, 6);
			default: Std.string(v);
		};
		return '\${def.label ?? def.name}  ' + shown + (def.unit != null ? ' \${def.unit}' : '');
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIChangeFloatValue(v):
				for (s in sliders)
					if (s.slider == source) {
						setInput(s.def, s.def.type.match(CFInt) ? Std.int(Math.round(v)) : v);
					}
			default:
		}
	}

	// ---- Game logic: the rope, through its handle ----

	override public function update(dt:Float):Void {
		super.update(dt);
		updateSparks(dt);
		final rope = theRope();
		final st = status;
		if (rope == null) {
			if (st != null)
				st.text = "The rope's point is not installed: getExt(\\"rope\\") has no handle, and the file drew a box";
			return;
		}
		final s2d = Main.instance.s2d;
		final local = rope.object.globalToLocal(new h2d.col.Point(s2d.mouseX, s2d.mouseY));
		final down = hxd.Key.isDown(hxd.Key.MOUSE_LEFT);
		final tip = rope.tipPosition();
		if (down && !wasDown) {
			final dx = local.x - tip.x;
			final dy = local.y - tip.y;
			if (dx * dx + dy * dy < GRAB_RADIUS * GRAB_RADIUS)
				rope.grab(local.x, local.y);
		} else if (down && rope.isHeld()) {
			rope.dragTo(local.x, local.y);
		} else if (!down && rope.isHeld()) {
			rope.release();
		}
		wasDown = down;
		// live outputs: read by game code every frame, never by the .manim
		if (st != null)
			st.text = 'Live, read through the handle: tip \${Math.round(tip.x)}, \${Math.round(tip.y)}, stretch \${Math.round(rope.stretch() * 100)}%'
				+ (rope.isHeld() ? ", held" : ". Drag the end of the rope.");
	}

	function burst(rope:VineElement):Void {
		final g = sparks;
		if (g == null)
			return;
		final tip = rope.tipPosition();
		final at = rope.object.localToGlobal(new h2d.col.Point(tip.x, tip.y));
		final local = g.globalToLocal(at);
		for (i in 0...16) {
			final a = Math.random() * Math.PI * 2;
			final v = 60 + Math.random() * 140;
			sparkList.push({x: local.x, y: local.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.6 + Math.random() * 0.4});
		}
	}

	function updateSparks(dt:Float):Void {
		final g = sparks;
		if (g == null)
			return;
		g.clear();
		var i = sparkList.length;
		while (i-- > 0) {
			final p = sparkList[i];
			p.life -= dt;
			if (p.life <= 0) {
				sparkList.splice(i, 1);
				continue;
			}
			p.vy += 300 * dt;
			p.x += p.vx * dt;
			p.y += p.vy * dt;
			g.beginFill(0xFFD166, Math.min(1, p.life * 1.5));
			g.drawCircle(p.x, p.y, 2);
			g.endFill();
		}
	}

	function logEvent(line:String):Void {
		eventLines.unshift(line);
		if (eventLines.length > 6)
			eventLines.pop();
		final e = events;
		if (e != null)
			e.text = "Events (onEvent):\\n" + eventLines.join("\\n");
	}

	// ---- Small drawing helpers ----

	function text(s:String, color:Int, ?parent:h2d.Object):h2d.Text {
		final t = new h2d.Text(FontManager.getFontByName("m6x11"), parent);
		t.text = s;
		t.textColor = color;
		return t;
	}

	function heading(parent:h2d.Object, s:String, x:Float, y:Float, color:Int = 0xFFFFFFFF):Void {
		final t = new h2d.Text(FontManager.getFontByName("exo2_light_14"), parent);
		t.text = s;
		t.textColor = color;
		t.setPosition(x, y);
	}

	/** A word to click, lit when \`on\` says so. Gives its width. **/
	function chip(parent:h2d.Object, word:String, x:Float, y:Float, on:() -> Bool, click:() -> Void):Float {
		final t = text(word, 0xFFFFFFFF, parent);
		final w = t.textWidth + 12;
		final bg = new h2d.Graphics(parent);
		bg.setPosition(x, y);
		parent.addChild(t);
		t.setPosition(x + 6, y + 3);
		final hit = new h2d.Interactive(w, 20, bg);
		hit.cursor = Button;
		hit.onClick = _ -> click();
		refreshers.push(() -> {
			bg.clear();
			final lit = on();
			bg.beginFill(lit ? 0x2F6F8F : 0x333333, 1);
			bg.drawRect(0, 0, w, 20);
			bg.endFill();
			t.textColor = lit ? 0xFFFFFFFF : 0xFFAAAAAA;
		});
		return w;
	}

	function swatch(parent:h2d.Object, color:Int, x:Float, y:Float, on:() -> Bool, click:() -> Void):Void {
		final bg = new h2d.Graphics(parent);
		bg.setPosition(x, y);
		final hit = new h2d.Interactive(20, 20, bg);
		hit.cursor = Button;
		hit.onClick = _ -> click();
		refreshers.push(() -> {
			bg.clear();
			if (on()) {
				bg.beginFill(0xFFFFFF, 1);
				bg.drawRect(-2, -2, 24, 24);
				bg.endFill();
			}
			bg.beginFill(color & 0xFFFFFF, 1);
			bg.drawRect(0, 0, 20, 20);
			bg.endFill();
		});
	}

	override public function onClear():Void {
		super.onClear();
		demoBuilder = null;
		garden = null;
		grabScene = null;
		panel = null;
		sparks = null;
		status = null;
		events = null;
		installButton = null;
		sliders.resize(0);
		refreshers.resize(0);
		sparkList.resize(0);
		eventLines.resize(0);
	}
}
`,Yu=`version: 1.0

// Button Styles Builder
// #main    - Standard button (ui atlas: button-idle/hover/pressed/disabled)
// #warning - Warning/alert animated button (ui atlas: Altcolor/Button_Warning_3x3_*)
// #small   - Compact pixel button (ui-new atlas: btn_*_32x16)
// #color   - Color swatch button (shows colored rect instead of text)

#main programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Button", width:uint=200, height:uint=30, font="dd", fontColor:int=0xffffffff, textShadow:[true, false]=false) {
    @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", $width, $height):     0,1
    @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", $width, $height):     0,0
    @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", $width, $height): 0,0
    @(status=>*, disabled=>true) ninepatch("ui", "button-disabled", $width, $height):       0,0

    @(textShadow=>false) text($font, $buttonText, $fontColor, center, $width): 0, ($height - $ctx.font($font).lineHeight) / 2
    @(textShadow=>true) text($font, $buttonText, $fontColor, center, $width, dropShadowXY: 1, 1): 0, ($height - $ctx.font($font).lineHeight) / 2
    settings{width:int=>$width, height:int=>$height, font:string=>$font, fontColor:int=>$fontColor}
}

#warning programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Warning", width:uint=200, height:uint=30, font="dd", fontColor:int=0xffffffff, textShadow:[true, false]=false) {
    @(status=>normal, disabled=>false) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", $width, $height):     0,1
    @(status=>hover, disabled=>false) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_hover", $width, $height):     0,0
    @(status=>pressed, disabled=>false) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_pressed", $width, $height): 0,0
    @(status=>*, disabled=>true) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_disabled", $width, $height):       0,0

    @(textShadow=>false) text($font, $buttonText, $fontColor, center, $width): 0, ($height - $ctx.font($font).lineHeight) / 2
    @(textShadow=>true) text($font, $buttonText, $fontColor, center, $width, dropShadowXY: 1, 1): 0, ($height - $ctx.font($font).lineHeight) / 2
    settings{width:int=>$width, height:int=>$height, font:string=>$font, fontColor:int=>$fontColor}
}

#small programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="OK", font="f7x5", fontColor:int=0xffffffff) {
    scale: 2
    @(status=>normal, disabled=>false) bitmap(sheet("ui-new", "btn_normal_32x16")):   0,0
    @(status=>hover, disabled=>false) bitmap(sheet("ui-new", "btn_hover_32x16")):     0,0
    @(status=>pressed, disabled=>false) bitmap(sheet("ui-new", "btn_pressed_32x16")): 0,0
    @(status=>*, disabled=>true) bitmap(sheet("ui-new", "btn_disabled_32x16")):       0,0

    text($font, $buttonText, $fontColor, center, 32): 0,4
    settings{font:string=>$font, fontColor:int=>$fontColor}
}

#color programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="", width:uint=60, height:uint=22, color:int=0xFFff0000) {
    @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", $width, $height):     0,1
    @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", $width, $height):     0,0
    @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", $width, $height): 0,0
    @(status=>*, disabled=>true) ninepatch("ui", "button-disabled", $width, $height):       0,0
    bitmap(generated(color($width - 8, $height - 8, $color))): 4, 4
    settings{width:int=>$width, height:int=>$height, color:int=>$color}
}
`,Xu=`version: 1.0

// Checkbox Styles Builder
// #checkbox - Standard checkbox (ui atlas: CheckBox_off/on_*)
// #tickbox  - Tickbox style (ui atlas: TickBox2_off/on_*)
// #toggle   - Toggle switch (ui atlas: Toggle_off/on_*)
// #radio    - Small radio button (ui atlas: RadioButton_off/on_*)
// #radio2   - Large radio button (ui atlas: RadioButton2_off/on_*)
// #simple   - Simple checkbox (ui-new atlas: checkbox_unchecked/checked/disabled)

#checkbox programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "CheckBox_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "CheckBox_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "CheckBox_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "CheckBox_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "CheckBox_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "CheckBox_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "CheckBox_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "CheckBox_on_disabled"));
}

#tickbox programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "TickBox2_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "TickBox2_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "TickBox2_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "TickBox2_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "TickBox2_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "TickBox2_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "TickBox2_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "TickBox2_on_disabled"));
}

#toggle programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "Toggle_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "Toggle_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "Toggle_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "Toggle_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "Toggle_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "Toggle_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "Toggle_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "Toggle_on_disabled"));
}

#radio programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton_on_disabled"));
}

#radio2 programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton2_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton2_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton2_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton2_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton2_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton2_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton2_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton2_on_disabled"));
}

#simple programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    scale: 2
    @(status=>*, checked=>false, disabled=>false) bitmap(sheet("ui-new", "checkbox_unchecked"));
    @(status=>*, checked=>true, disabled=>false) bitmap(sheet("ui-new", "checkbox_checked"));
    @(disabled=>true) bitmap(sheet("ui-new", "checkbox_disabled"));
}
`,Ku=`version: 1.0

#titleBar programmable(title="Demo") {
    ninepatch("ui", "Window_3x3_idle", 1280, 40): 0,0
    #titleText(updatable) text(exo2_black_20, $title, #ffffff, left, 1200): 50,10
}

#descriptionLabel programmable(text="Description") {
    #descText(updatable) text(exo2_light_14, $text, #aaaaaa, left, 1180): 50,48
}

#backButton programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Back") {
    @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", 80, 30): 5,5
    @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", 80, 30): 5,4
    @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", 80, 30): 5,5
    text(exo2_14, $buttonText, #ffffff, center, 80): 5,11
}

#navCard programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Demo", category="") {
    @(status=>normal) ninepatch("ui", "Window_3x3_idle", 180, 36): 0,0
    @(status=>hover) ninepatch("ui", "button-hover", 180, 36): 0,0
    @(status=>pressed) ninepatch("ui", "button-pressed", 180, 36): 0,0
    text(exo2_14, $buttonText, #ffffff, center, 180): 0,9
}

#categoryHeader programmable(title="Category") {
    text(exo2_black_16, $title, #7fdbda, left, 400): 0,0
    bitmap(generated(color(400, 1, #7fdbda33))): 0,22
}

#sectionLabel programmable(text="Section") {
    text(exo2_16, $text, #cccccc, left, 600): 0,0
}

#valueLabel programmable(text="value") {
    text(m6x11, $text, #ffffff, left, 200): 0,0
}

// ── Smaller nav card for carousel NavScreen ───────────────────
#navCardSmall programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Demo") {
    @(status=>normal) ninepatch("ui", "Window_3x3_idle", 155, 28): 0,0
    @(status=>hover) ninepatch("ui", "button-hover", 155, 28): 0,0
    @(status=>pressed) ninepatch("ui", "button-pressed", 155, 28): 0,0
    text(m6x11, $buttonText, #ffffff, center, 155): 0,8
}

// ── View Demo button for carousel ─────────────────────────────
#viewDemoButton programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="View Demo >") {
    @(status=>normal) ninepatch("ui", "button-idle", 140, 30): 0,0
    @(status=>hover) ninepatch("ui", "button-hover", 140, 30): 0,-1
    @(status=>pressed) ninepatch("ui", "button-pressed", 140, 30): 0,0
    text(exo2_14, $buttonText, #ffffff, center, 140): 0,7
}

// ── Carousel control buttons (prev/next/pause) ───────────────
#carouselCtrlBtn programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="<") {
    @(status=>normal) ninepatch("ui", "button-idle", 26, 22): 0,0
    @(status=>hover) ninepatch("ui", "button-hover", 26, 22): 0,-1
    @(status=>pressed) ninepatch("ui", "button-pressed", 26, 22): 0,0
    text(m6x11, $buttonText, #ffffff, center, 26): 0,5
}
`,Zu=`version: 1.0

// Conditionals Demo
// All conditional types demonstrated

#conditionalsDemo programmable(value:0..100=50) {
    text(exo2_16, "Conditional Types", #7fdbda, left, 400): 0, 0
    text(exo2_light_14, "Drag the slider to see which conditional blocks match the current value.", #aaaaaa, left, 700): 0, 30

    // Section 1: Basic @() match
    text(m6x11, "1. Basic @(value => N):", #cccccc, left, 300): 0, 80
    @(value => 0) text(m6x11, "  MATCH: value is exactly 0", #44ff44, left, 300): 0, 100
    @(value => 50) text(m6x11, "  MATCH: value is exactly 50", #44ff44, left, 300): 0, 100
    @(value => 100) text(m6x11, "  MATCH: value is exactly 100", #44ff44, left, 300): 0, 100

    // Section 2: Range match
    text(m6x11, "2. Range @(value => 20..40):", #cccccc, left, 300): 0, 130
    @(value => 20..40) text(m6x11, "  MATCH: value in range 20-40", #44ff44, left, 300): 0, 150
    @(value => 60..80) text(m6x11, "  MATCH: value in range 60-80", #44ff44, left, 300): 0, 150

    // Section 3: Comparison operators
    text(m6x11, "3. Comparisons:", #cccccc, left, 300): 0, 180
    @(value <= 25) text(m6x11, "  value <= 25", #ff8844, left, 300): 0, 200
    @(value > 75) text(m6x11, "  value > 75", #ff8844, left, 300): 0, 200
    @(value >= 50) text(m6x11, "  value >= 50", #4488ff, left, 300): 200, 200
    @(value < 50) text(m6x11, "  value < 50", #4488ff, left, 300): 200, 200

    // Section 4: @else and @default
    text(m6x11, "4. @if / @else / @default chain:", #cccccc, left, 400): 0, 240
    @if(value <= 30) text(m6x11, "  @if(value <= 30): LOW", #ff4444, left, 300): 0, 260
    @else(value <= 70) text(m6x11, "  @else(value <= 70): MID", #ffaa44, left, 300): 0, 260
    @default text(m6x11, "  @default: HIGH", #44ff44, left, 300): 0, 260

    // Section 5: Visual indicator bar
    text(m6x11, "5. Visual bar (width = $value * 4):", #cccccc, left, 400): 0, 300
    bitmap(generated(color(400, 20, #222233))): 0, 320
    bitmap(generated(color($value * 4, 20, #4488cc))): 0, 320

    // Current value display
    text(exo2_20, 'Current value: \${value}', #ffffff, left, 300): 0, 370

    // Slider label
    text(exo2_14, "Value slider", #888888, left, 200): 0, 420
}
`,Ju=`version: 1.0

// Expressions Demo
// Arithmetic, ternary, string interpolation, and numbers (exponents, floats in whole-number expressions)

#night palette { #0b1026 #3a4a8c #ffe9a8 }

#expressionsDemo programmable(value:0..100=25) {
    pos: 50, 140

    text(exo2_16, "Expressions", #7fdbda, left, 400): 0, 0
    text(exo2_light_14, "Arithmetic, ternary, and string interpolation.", #aaaaaa, left, 600): 0, 25

    // Basic arithmetic
    text(m6x11, "Basic arithmetic:", #cccccc, left, 400): 0, 60

    text(m6x11, "$value = ", #888888, left, 200): 20, 80
    text(m6x11, $value, #ffffff, left, 100): 140, 80

    text(m6x11, "$value + 10 = ", #888888, left, 200): 20, 97
    text(m6x11, '\${value + 10}', #ffffff, left, 100): 140, 97

    text(m6x11, "$value * 2 = ", #888888, left, 200): 20, 114
    text(m6x11, '\${value * 2}', #ffffff, left, 100): 140, 114

    text(m6x11, "$value * 3 + 5 = ", #888888, left, 200): 20, 131
    text(m6x11, '\${value * 3 + 5}', #ffffff, left, 100): 160, 131

    text(m6x11, "$value div 10 = ", #888888, left, 200): 20, 148
    text(m6x11, '\${value div 10}', #ffffff, left, 100): 160, 148

    text(m6x11, "$value % 7 = ", #888888, left, 200): 20, 165
    text(m6x11, '\${value % 7}', #ffffff, left, 100): 140, 165

    // Ternary expressions
    text(m6x11, "Ternary  ?(cond) a : b :", #cccccc, left, 400): 0, 195

    text(m6x11, "?($value >= 50)", #888888, left, 180): 20, 215
    text(m6x11, ?($value >= 50) "HIGH" : "low", ?($value >= 50) #44ff44 : #ff4444, left, 80): 200, 215

    text(m6x11, "?($value > 25)", #888888, left, 180): 20, 232
    text(m6x11, ?($value > 25) "yes" : "no", ?($value > 25) #44ff44 : #ff4444, left, 80): 200, 232

    text(m6x11, "?($value == 50)", #888888, left, 180): 20, 249
    text(m6x11, ?($value == 50) "MATCH!" : "--", ?($value == 50) #ffdd44 : #666666, left, 80): 200, 249

    text(m6x11, "Color:", #888888, left, 80): 20, 272
    bitmap(generated(color(100, 14, ?($value >= 50) #44ff44 : #ff4444))): 100, 272

    text(m6x11, "Width:", #888888, left, 80): 20, 292
    bitmap(generated(color(?($value > 50) 200 : 80, 14, #4488cc))): 100, 292

    // String interpolation
    text(m6x11, "String interpolation:", #cccccc, left, 400): 0, 322

    text(m6x11, "simple:", #888888, left, 80): 20, 342
    text(m6x11, 'Value is \${value}', #ffffff, left, 300): 100, 342

    text(m6x11, "math:", #888888, left, 80): 20, 359
     text(m6x11, 'Double: \${value * 2}', #ffffff, left, 300): 100, 359

    text(m6x11, "multi:", #888888, left, 80): 20, 376
   text(m6x11, '\${$value} and \${$value + 10}', #ffffff, left, 300): 100, 376

    // Numbers: exponents, a float inside a whole-number expression, a width that follows $value
    text(m6x11, "Numbers:", #cccccc, left, 400): 480, 60

    text(m6x11, "(1.5e2 + 2.5e-1) =", #888888, left, 200): 500, 80
    text(m6x11, '\${(1.5e2 + 2.5e-1)}', #ffffff, left, 100): 650, 80

    text(m6x11, "line to $value * 0.8, -$value * 0.5:", #888888, left, 300): 500, 100
    graphics(line(#ffdd44, 1, 0, 0, $value * 0.8, -$value * 0.5)): 500, 170

    text(m6x11, "ellipse $value * 0.6 by $value * 0.3:", #888888, left, 300): 500, 185
    graphics(ellipse(#44ddff, filled, $value * 0.6, $value * 0.3)): 560, 230

    text(m6x11, "right-aligned in width $value * 3:", #888888, left, 300): 500, 270
    bitmap(generated(color($value * 3, 14, #333344))): 500, 288
    text(m6x11, "right edge", #ffffff, right, $value * 3): 500, 290

    // A shader's colour from a palette, as any other colour
    text(m6x11, "stars(color: palette(night, 0)):", #888888, left, 300): 500, 315
    bitmap(generated(shader(stars, 200, 60, density: 0.6, color: palette(night, 0)))): 500, 333

    // Visual expression result
    text(m6x11, "Visual width = $value * 3:", #cccccc, left, 400): 0, 406
    bitmap(generated(color($value * 3, 20, #4488cc))): 0, 424

    // Slider
    placeholder(generated(cross(310, 20, #FF0000)), builderParameter("valueSlider")) {
        pos: 0, 460
        settings{size:int=>300}
    }
}
`,ep=`version: 1.0

// Integration points: \`ext name(...)\` places a thing another library draws, described as a filter is
// (its inputs typed, its outputs, its events). This demo's point, \`vine\`, is written in the playground
// itself (src/screens/advanced/VinePoint.hx) and registered with Extensions.register as the demo starts.

// By itself: every input bound to a parameter. The panel on the right calls setParameter, and each
// change is given to the vines in place (Extensions: \`set\`), so they keep their swing.
#vineGarden programmable(style:[vine, rope, chain]=vine, length:float=160, segments:int=14, stiffness:float=0.6, gravity:float=600, wind:float=60, gust:float=0.5, width:float=5, color:color=#5DAA3C, leaves:bool=true) {
	text(exo2_16, "By itself", #7fdbda, left, 400): 0, 0
	text(exo2_light_14, "Every input is bound to a parameter. The panel calls setParameter; the vines change as they swing.", #aaaaaa, left, 720): 0, 24
	bitmap(generated(color(700, 6, #6B4A2B))): 0, 58

	// one named vine, its settled outputs read below; a filter on it, as on any element
	#main ext vine(style: $style, length: $length, segments: $segments, stiffness: $stiffness, gravity: $gravity, wind: $wind, gust: $gust, width: $width, color: $color, leaves: $leaves) {
		pos: 70, 62
		filter: glow(color: #FFE08A, alpha: 0.5, radius: 3, smoothColor: true)
	}

	// one an iteration, each a little longer
	repeatable($i, step(4, dx: 130)) {
		#vine[$i] ext vine(style: $style, length: $length * (0.55 + 0.15 * $i), segments: $segments, stiffness: $stiffness, gravity: $gravity, wind: $wind, gust: $gust, width: $width, color: $color, leaves: $leaves): 200, 62
	}

	// settled outputs: worked out when it is built and again when an input changes, never every frame
	bitmap(generated(color(24, 2, #FFD166))): $main.point("restTip")
	text(m6x11, "restLength:", #FFD166, left, 100): 0, 300
	text(m6x11, $main.out("restLength"), #FFD166, left, 60): 90, 300
	text(m6x11, "segmentLength:", #FFD166, left, 120): 160, 300
	text(m6x11, $main.out("segmentLength"), #FFD166, left, 80): 270, 300
	text(m6x11, "(the yellow tick: point restTip)", #887744, left, 300): 360, 300
}

// By game logic: the file places the rope and binds nothing that moves. Game code takes the element
// (result.getExt("rope")), and through its handle drags the end, reads where it is now (a live output),
// and hears it snap (an event). None of that goes through the .manim.
#vineGrab programmable() {
	text(exo2_16, "By game logic", #7fdbda, left, 400): 0, 0
	text(exo2_light_14, "Drag the end of the rope. Game code holds it through the handle; pull too far and it snaps free.", #aaaaaa, left, 720): 0, 24
	bitmap(generated(color(14, 14, #6B4A2B))): 293, 55
	#rope ext vine(style: rope, length: 150, segments: 22, width: 4, color: #C9A26B, wind: 0, gust: 0, stiffness: 0.9): 300, 62
}
`,np=`version: 1.0

// Feature Showcase
// Demonstrates layers, tileGroups, apply blocks, bitmap alignment,
// and other features not covered by individual demos.

// Helper: shape reference with conditional rendering
#refShape programmable(width:uint=20, height:uint=20, shape:[rect, triangle], c1:color=white) {
  @(shape=>rect) bitmap(generated(color($width, $height, $c1)));
  @(shape=>triangle) pixels (
    line 0,0, 0, $height, $c1
    line 0,$height, $width, $height, $c1
    line $width,$height, 0, 0, $c1
  );
}

// Helper: apply block demo
#applyExample programmable(state:[alpha, filter, scale]) {
  @(state=>alpha) apply {
    alpha: 0.4
  }
  @(state=>filter) apply {
    filter: glow(color:white, alpha:0.9, radius:15, smoothColor:true)
  }
  @(state=>scale) apply {
    scale: 0.7
  }
  bitmap(generated(color(30, 30, green)));
}

// Helper: conditional rendering
#condExample programmable(param1:[A, B, C]) {
  @(param1=>A) text(m6x11, "A", #44ff44, left): 0, 0
  @(param1=>B) text(m6x11, "B", #ff4444, left): 0, 0
  @(param1=>C) text(m6x11, "C", #4444ff, left): 0, 0
  @(param1=>!C) text(m6x11, "(not C)", #888888, left): 15, 0
}

// Helper: array demo
#arrayExample programmable(arr:array = [one, two, three], index:int=0) {
  text(m6x11, $arr[$index], #ffffff, left): 0, 0
}

#featureShowcase programmable() {

  // === Section 1: Layers (z-ordering) ===
  text(exo2_16, "Layers (z-ordering):", #cccccc): 0, 0

  point {
    pos: 0, 30
    text(m6x11, "3 on top, 1 on bottom", #888888): 0, 0
    layers {
      pos: 0, 15
      @layer(3) bitmap(generated(color(35, 35, #cc4444)));
      @layer(2) bitmap(generated(color(35, 35, #44cc44))): 12, 12;
      @layer(1) bitmap(generated(color(35, 35, #4444cc))): 24, 24
    }
  }

  point {
    pos: 140, 30
    text(m6x11, "1 on top, 3 on bottom", #888888): 0, 0
    layers {
      pos: 0, 15
      @layer(1) bitmap(generated(color(35, 35, #cc4444)));
      @layer(2) bitmap(generated(color(35, 35, #44cc44))): 12, 12;
      @layer(3) bitmap(generated(color(35, 35, #4444cc))): 24, 24
    }
  }

  // === Section 2: TileGroup (batched rendering) ===
  text(exo2_16, "TileGroup (batched):", #cccccc): 340, 0

  point {
    pos: 340, 30
    text(m6x11, "regular points:", #888888): 0, 0
    point {
      pos: 0, 15
      bitmap(generated(color(20, 20, #888888))): 0, 0
      bitmap(generated(color(20, 20, #888888))): 25, 0
      bitmap(generated(color(20, 20, #888888))): 50, 0
    }
  }

  point {
    pos: 470, 30
    text(m6x11, "tileGroup:", #888888): 0, 0
    tileGroup {
      pos: 0, 15
      bitmap(generated(color(20, 20, #ff4444))): 0, 0
      bitmap(generated(color(20, 20, #44ff44))): 25, 0
      bitmap(generated(color(20, 20, #4444ff))): 50, 0
    }
  }

  point {
    pos: 600, 30
    text(m6x11, "tileGroup + repeatable:", #888888): 0, 0
    tileGroup {
      pos: 0, 15
      repeatable($i, step(5, dx:5, dy:1)) {
        @alpha(1.0 - $i/5.0) bitmap(generated(color(20, 20, white))): 0, 0
      }
    }
  }

  // === Section 3: Bitmap Alignment ===
  text(exo2_16, "Bitmap alignment:", #cccccc): 0, 115

  point {
    pos: 0, 145
    bitmap(generated(color(120, 1, white))): 0, 25

    text(m6x11, "left,top", #888888): 0, 0
    bitmap(generated(color(20, 20, #ff4444)), left, top): 0, 25

    text(m6x11, "left,center", #888888): 45, 0
    bitmap(generated(color(20, 20, #44ff44)), left, center): 45, 35

    text(m6x11, "left,bottom", #888888): 100, 0
    bitmap(generated(color(20, 20, #4444ff)), left, bottom): 100, 45
  }

  point {
    pos: 160, 145
    bitmap(generated(color(1, 80, white))): 25, 0

    text(m6x11, "left,top", #888888): 0, 82
    bitmap(generated(color(20, 20, #ff4444)), left, top): 25, 0

    text(m6x11, "center", #888888): 50, 82
    bitmap(generated(color(20, 20, #44ff44)), center, top): 75, 0

    text(m6x11, "right", #888888): 100, 82
    bitmap(generated(color(20, 20, #4444ff)), right, top): 125, 0
  }

  // === Section 4: Apply Blocks ===
  text(exo2_16, "Apply blocks:", #cccccc): 340, 115

  point {
    pos: 340, 145
    text(m6x11, "alpha:0.4", #888888): 0, 0
    staticRef(applyExample, state=>alpha): 0, 15

    text(m6x11, "glow filter", #888888): 80, 0
    staticRef(applyExample, state=>filter): 80, 15

    text(m6x11, "scale:0.7", #888888): 190, 0
    staticRef(applyExample, state=>scale): 190, 15
  }

  // === Section 5: References with Parameters ===
  text(exo2_16, "StaticRef with params:", #cccccc): 560, 115

  point {
    pos: 560, 145
    staticRef(refShape, width=>20, height=>20, shape=>rect, c1=>#ff7f50): 0, 0
    staticRef(refShape, width=>40, height=>30, shape=>triangle, c1=>#44ff44): 30, 0
    staticRef(refShape, width=>50, height=>20, shape=>rect, c1=>#4488cc): 80, 0
    staticRef(refShape, width=>30, height=>30, shape=>triangle, c1=>#ffcc44): 140, 0
  }

  // === Section 6: Div/Mod Grid Layout ===
  text(exo2_16, "Repeatable with div/mod:", #cccccc): 0, 240

  point {
    pos: 0, 270
    repeatable($index, step(20, dx:0)) {
      bitmap(generated(color(12, 12, #ff4444))): ($index % 5) * 16, ($index div 5) * 16
    }
  }

  // === Section 7: Conditionals ===
  text(exo2_16, "Conditionals:", #cccccc): 140, 240

  point {
    pos: 140, 270
    text(m6x11, "param=>A:", #888888): 0, 0
    staticRef(condExample, param1=>A): 80, 0
    text(m6x11, "param=>B:", #888888): 0, 15
    staticRef(condExample, param1=>B): 80, 15
    text(m6x11, "param=>C:", #888888): 0, 30
    staticRef(condExample, param1=>C): 80, 30
  }

  // === Section 8: Array Parameters ===
  text(exo2_16, "Array parameters:", #cccccc): 340, 240

  point {
    pos: 340, 270
    text(m6x11, "index 0:", #888888): 0, 0
    staticRef(arrayExample, arr=>["first","second","third"], index=>0): 80, 0
    text(m6x11, "index 1:", #888888): 0, 15
    staticRef(arrayExample, arr=>["first","second","third"], index=>1): 80, 15
    text(m6x11, "index 2:", #888888): 0, 30
    staticRef(arrayExample, arr=>["first","second","third"], index=>2): 80, 30
  }

  // === Section 9: StateAnim Construct ===
  text(exo2_16, "StateAnim construct:", #cccccc): 560, 240

  point {
    pos: 560, 270
    text(m6x11, "shooting", #888888): 0, 0
    bitmap(generated(color(64, 64, #222233))): 0, 15
    stateAnim construct("state1",
      "state1" => sheet "crew2", marine_r_shooting_u, 10, loop, center
    ): 32, 47

    text(m6x11, "killed", #888888): 80, 0
    bitmap(generated(color(64, 64, #222233))): 80, 15
    stateAnim construct("state1",
      "state1" => sheet "crew2", marine_l_killed, 10, loop, center
    ): 112, 47
  }

  // === Section 10: Ninepatch Sizes ===
  text(exo2_16, "Ninepatch (various sizes):", #cccccc): 0, 365

  point {
    pos: 0, 395
    ninepatch("ui", "Window_3x3_idle", 60, 40): 0, 0
    ninepatch("ui", "Window_3x3_idle", 100, 60): 70, 0
    ninepatch("ui", "Window_3x3_idle", 40, 80): 180, 0
    ninepatch("ui", "Window_3x3_idle", 150, 30): 230, 0
  }

  // === Section 11: Repeatable with Fade ===
  text(exo2_16, "Repeatable with fade:", #cccccc): 420, 365

  point {
    pos: 420, 395
    repeatable($n, step(5, dx:5, dy:1)) {
      @alpha(1.0 - $n/5.0) scale(2) bitmap(sheet("crew2", "marine_r_shooting_d")): 0, 40;
    }
  }

  // === Section 12: Pixels Lines ===
  text(exo2_16, "Pixels lines:", #cccccc): 0, 490

  point {
    pos: 0, 520
    pixels (
      line 0, 0, 40, 0, #ff4444
      line 0, 0, 0, 40, #44ff44
      line 40, 0, 40, 40, #ff4444
      line 0, 40, 40, 40, #44ff44
      line 0, 0, 40, 40, #4444ff
      line 40, 0, 0, 40, #ffff44
    ) {
      scale: 2
    }
  }

  // === Section 13: Text Styles ===
  text(exo2_16, "Text rendering:", #cccccc): 200, 490

  point {
    pos: 200, 520
    text(m6x11, "m6x11 font", #ff4444, left): 0, 0
    text(m5x7, "m5x7 font", #44ff44, left): 0, 14
    text(exo2_14, "exo2 font", #4488cc, left): 0, 26
    text(pixeled6, "pixeled6 font", #ffcc44, left): 0, 44
  }
}
`,tp=`version: 1.0

// Incremental Updates Demo
// Build once, update live via setParameter() without rebuild

#incrementalDemo programmable(value:0..100=50) {
    text(exo2_16, "Incremental Mode", #7fdbda, left, 400): 0, 0
    text(exo2_light_14, "The elements below update live when the slider changes value.", #aaaaaa, left, 600): 0, 30

    // Dynamic width bar that responds to value
    text(m6x11, "Bar width = $value * 5", #cccccc, left, 300): 0, 80
    bitmap(generated(color($value * 5, 30, #4488cc))): 0, 100

    // Text showing computed value
    text(m6x11, 'Value: \${value}', #ffffff, left, 200): 0, 150

    // Conditional visibility based on value ranges
    text(m6x11, "Conditional blocks:", #cccccc, left, 300): 0, 190

    @(value <= 25) text(m6x11, "LOW (value <= 25)", #ff4444, left, 300): 20, 220
    @(value => 26..50) text(m6x11, "MEDIUM-LOW (26-50)", #ffaa44, left, 300): 20, 220
    @(value => 51..75) text(m6x11, "MEDIUM-HIGH (51-75)", #44aaff, left, 300): 20, 220
    @(value > 75) text(m6x11, "HIGH (value > 75)", #44ff44, left, 300): 20, 220

    // Expression result
    text(m6x11, 'Expression: $value * 2 + 10 = \${value * 2 + 10}' , #cccccc, left, 300): 0, 260
    bitmap(generated(color($value * 2 + 10, 20, #7fdbda))): 0, 280

    // Repeatable grid sized by value
    text(m6x11, "Grid ($value div 10 items):", #cccccc, left, 300): 0, 320
    repeatable($i, step($value div 10, dx:25)) {
        bitmap(generated(color(20, 20, #446688))): 0, 350
    }

    // Slider label
    text(exo2_14, "Drag slider to update all elements live", #888888, left, 400): 0, 400
}
`,ap=`version: 1.0

// Interactives Demo — hit regions, cursors, rich highlights, event filters

#interactivesDemo programmable(card1S:[normal,hover,pressed,disabled]=normal, card2S:[normal,hover,pressed,disabled]=normal, card3S:[normal,hover,pressed,disabled]=normal, toggleS:[normal,hover,pressed]=normal, hoverOnlyS:[normal,hover]=normal, allEventsS:[normal,hover,pressed]=normal, auto1S:[normal,hover,pressed]=normal, auto2S:[normal,hover,pressed]=normal, auto3S:[normal,hover,pressed]=normal) {
    text(exo2_16, "Interactive Regions", #7fdbda, left, 600): 0, 0
    text(exo2_light_14, "Hit regions with typed metadata, cursors, highlights, and event filters.", #aaaaaa, left, 700): 0, 30

    // ── Section 1: Basic Interactives ────────────────────────
    text(exo2_16, "Basic", #7fdbda): 0, 65
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 87

    // Simple id
    point {
        pos: 0, 100
        bitmap(generated(color(200, 50, #334466))): 0, 0
        text(m6x11, "Button A - simple id", #ffffff, left, 180): 10, 18
        interactive(200, 50, "buttonA"): 0, 0
    }

    // With action metadata
    point {
        pos: 220, 100
        bitmap(generated(color(200, 50, #443366))): 0, 0
        text(m6x11, "Button B - action=>buy", #ffffff, left, 180): 10, 18
        interactive(200, 50, "buttonB", action => "buy"): 0, 0
    }

    // Typed metadata
    point {
        pos: 440, 100
        bitmap(generated(color(200, 50, #336644))): 0, 0
        text(m6x11, "Button C - typed meta", #ffffff, left, 180): 10, 18
        interactive(200, 50, "buttonC", price:int => 100, label => "Buy Sword"): 0, 0
    }

    // Debug visible
    point {
        pos: 0, 160
        bitmap(generated(color(200, 50, #664433))): 0, 0
        text(m6x11, "Button D - debug mode", #ffffff, left, 180): 10, 18
        interactive(200, 50, "buttonD", debug): 0, 0
    }

    // Multiple metadata
    point {
        pos: 220, 160
        bitmap(generated(color(250, 50, #445533))): 0, 0
        text(m6x11, "Region E - multi-meta", #ffffff, left, 230): 10, 18
        interactive(250, 50, "regionE", action => "craft", weight:float => 2.5, tier => "rare"): 0, 0
    }

    // Category metadata
    point {
        pos: 490, 160
        bitmap(generated(color(200, 50, #553344))): 0, 0
        text(m6x11, "Region F - armor/chest", #ffffff, left, 180): 10, 18
        interactive(200, 50, "regionF", category => "armor", slot => "chest"): 0, 0
    }

    // ── Section 2: Cursor Demos ──────────────────────────────
    text(exo2_16, "Cursors", #ffeb3b): 0, 230
    bitmap(generated(color(700, 1, #ffeb3b33))): 0, 252
    text(exo2_light_14, "Each region sets a different cursor via cursor=> metadata (pointer, move, text, hide).", #aaaaaa, left, 700): 0, 260

    // Pointer cursor
    point {
        pos: 0, 290
        bitmap(generated(color(160, 45, #3a4a3a))): 0, 0
        text(m6x11, "cursor: pointer", #88cc88, left, 140): 10, 16
        interactive(160, 45, "curPointer", cursor => "pointer"): 0, 0
    }

    // Move cursor
    point {
        pos: 180, 290
        bitmap(generated(color(160, 45, #4a3a3a))): 0, 0
        text(m6x11, "cursor: move", #cc8888, left, 140): 10, 16
        interactive(160, 45, "curMove", cursor => "move"): 0, 0
    }

    // Text cursor
    point {
        pos: 360, 290
        bitmap(generated(color(160, 45, #3a3a4a))): 0, 0
        text(m6x11, "cursor: text", #8888cc, left, 140): 10, 16
        interactive(160, 45, "curText", cursor => "text"): 0, 0
    }

    // Hide cursor
    point {
        pos: 540, 290
        bitmap(generated(color(160, 45, #4a4a3a))): 0, 0
        text(m6x11, "cursor: hide", #cccc88, left, 140): 10, 16
        interactive(160, 45, "curHide", cursor => "hide"): 0, 0
    }

    // ── Section 3: Rich Highlights (bind) ────────────────────
    text(exo2_16, "Rich Highlights", #ff88ff): 0, 355
    bitmap(generated(color(700, 1, #ff88ff33))): 0, 377
    text(exo2_light_14, "Interactives with bind=> drive visual state (normal/hover/pressed). Click toggle to disable.", #aaaaaa, left, 700): 0, 385

    // Rich card 1 — color changes on state
    point {
        pos: 0, 410
        @(card1S => normal)  bitmap(generated(color(160, 50, #334466))): 0, 0
        @(card1S => hover)   bitmap(generated(color(160, 50, #445588))): 0, 0
        @(card1S => pressed) bitmap(generated(color(160, 50, #283a54))): 0, 0
        @(card1S => disabled) bitmap(generated(color(160, 50, #222222))): 0, 0
        @(card1S => disabled) text(m6x11, "DISABLED", #555555, center, 160): 0, 18
        @(card1S => !disabled) text(m6x11, "Card 1 - highlight", #ffffff, left, 140): 10, 18
        interactive(160, 50, "card1", bind => "card1S"): 0, 0
    }

    // Rich card 2 — border highlight on hover
    point {
        pos: 180, 410
        ninepatch("ui", "Window_3x3_idle", 160, 50): 0, 0
        @(card2S => hover) graphics(line(#7fdbda, 1, 0, 0, 159, 0); line(#7fdbda, 1, 159, 0, 159, 49); line(#7fdbda, 1, 159, 49, 0, 49); line(#7fdbda, 1, 0, 49, 0, 0);): 0, 0
        @(card2S => pressed) graphics(line(#ff88ff, 1, 0, 0, 159, 0); line(#ff88ff, 1, 159, 0, 159, 49); line(#ff88ff, 1, 159, 49, 0, 49); line(#ff88ff, 1, 0, 49, 0, 0);): 0, 0
        @(card2S => disabled) bitmap(generated(color(160, 50, #22222288))): 0, 0
        @(card2S => !disabled) text(m6x11, "Card 2 - border", #7fdbda, left, 140): 10, 18
        @(card2S => disabled) text(m6x11, "DISABLED", #555555, center, 160): 0, 18
        interactive(160, 50, "card2", bind => "card2S"): 0, 0
    }

    // Rich card 3 — color + text change
    point {
        pos: 360, 410
        @(card3S => normal)  bitmap(generated(color(160, 50, #443355))): 0, 0
        @(card3S => hover)   bitmap(generated(color(160, 50, #665577))): 0, 0
        @(card3S => pressed) bitmap(generated(color(160, 50, #332244))): 0, 0
        @(card3S => disabled) bitmap(generated(color(160, 50, #222222))): 0, 0
        @(card3S => normal)  text(m6x11, "Card 3 - normal", #ccaaff, left, 140): 10, 18
        @(card3S => hover)   text(m6x11, "Card 3 - HOVER", #eeccff, left, 140): 10, 18
        @(card3S => pressed) text(m6x11, "Card 3 - PRESSED", #aa88dd, left, 140): 10, 18
        @(card3S => disabled) text(m6x11, "DISABLED", #555555, center, 160): 0, 18
        interactive(160, 50, "card3", bind => "card3S"): 0, 0
    }

    // Disable toggle
    point {
        pos: 540, 410
        @(toggleS => normal)  bitmap(generated(color(140, 50, #553333))): 0, 0
        @(toggleS => hover)   bitmap(generated(color(140, 50, #774444))): 0, 0
        @(toggleS => pressed) bitmap(generated(color(140, 50, #442222))): 0, 0
        text(m6x11, "Toggle Disable", #ff8888, center, 140): 0, 18
        interactive(140, 50, "toggleDisable", bind => "toggleS"): 0, 0
    }

    // ── Section 4: Event Filters ─────────────────────────────
    text(exo2_16, "Event Filters", #88ccff): 0, 480
    bitmap(generated(color(700, 1, #88ccff33))): 0, 502
    text(exo2_light_14, "Filter which events fire: events:[hover] (hover only), events:[click] (click only).", #aaaaaa, left, 700): 0, 510

    // Hover only (EVENT_HOVER = 1)
    point {
        pos: 0, 540
        @(hoverOnlyS => normal) bitmap(generated(color(200, 45, #2a3a4a))): 0, 0
        @(hoverOnlyS => hover)  bitmap(generated(color(200, 45, #3a5a6a))): 0, 0
        text(m6x11, "Hover only (no click)", #88ccff, left, 180): 10, 16
        interactive(200, 45, "hoverOnly", events: [hover], bind => "hoverOnlyS"): 0, 0
    }

    // Click only (EVENT_CLICK = 2)
    point {
        pos: 220, 540
        bitmap(generated(color(200, 45, #3a2a4a))): 0, 0
        text(m6x11, "Click only (no hover)", #cc88ff, left, 180): 10, 16
        interactive(200, 45, "clickOnly", events: [click]): 0, 0
    }

    // All events (default)
    point {
        pos: 440, 540
        @(allEventsS => normal)  bitmap(generated(color(200, 45, #2a4a3a))): 0, 0
        @(allEventsS => hover)   bitmap(generated(color(200, 45, #3a6a5a))): 0, 0
        @(allEventsS => pressed) bitmap(generated(color(200, 45, #1a3a2a))): 0, 0
        text(m6x11, "All events (default)", #88ffcc, left, 180): 10, 16
        interactive(200, 45, "allEvents", bind => "allEventsS"): 0, 0
    }

    // ── Section 5: Auto-Wired (autoStatus) ───────────────────
    text(exo2_16, "Auto-Wired (autoStatus)", #66ff99): 0, 605
    bitmap(generated(color(700, 1, #66ff9933))): 0, 627
    text(exo2_light_14, "autoStatus=> auto-wires state machine via addInteractives() — no manual UIRichInteractiveHelper needed.", #aaaaaa, left, 700): 0, 635

    // Auto-wired button 1 — color shift
    point {
        pos: 0, 665
        @(auto1S => normal)  bitmap(generated(color(200, 50, #2a4a2a))): 0, 0
        @(auto1S => hover)   bitmap(generated(color(200, 50, #3a6a3a))): 0, 0
        @(auto1S => pressed) bitmap(generated(color(200, 50, #1a3a1a))): 0, 0
        @(auto1S => normal)  text(m6x11, "Auto 1 - normal", #66ff99, left, 180): 10, 18
        @(auto1S => hover)   text(m6x11, "Auto 1 - HOVER", #99ffbb, left, 180): 10, 18
        @(auto1S => pressed) text(m6x11, "Auto 1 - PRESSED", #44cc77, left, 180): 10, 18
        interactive(200, 50, "auto1", autoStatus => "auto1S"): 0, 0
    }

    // Auto-wired button 2 — border glow
    point {
        pos: 220, 665
        ninepatch("ui", "Window_3x3_idle", 200, 50): 0, 0
        @(auto2S => hover) graphics(line(#66ff99, 1, 0, 0, 199, 0); line(#66ff99, 1, 199, 0, 199, 49); line(#66ff99, 1, 199, 49, 0, 49); line(#66ff99, 1, 0, 49, 0, 0);): 0, 0
        @(auto2S => pressed) graphics(line(#44cc77, 1, 0, 0, 199, 0); line(#44cc77, 1, 199, 0, 199, 49); line(#44cc77, 1, 199, 49, 0, 49); line(#44cc77, 1, 0, 49, 0, 0);): 0, 0
        text(m6x11, "Auto 2 - border", #66ff99, left, 180): 10, 18
        interactive(200, 50, "auto2", autoStatus => "auto2S"): 0, 0
    }

    // Auto-wired button 3 — with metadata
    point {
        pos: 440, 665
        @(auto3S => normal)  bitmap(generated(color(200, 50, #3a3a2a))): 0, 0
        @(auto3S => hover)   bitmap(generated(color(200, 50, #5a5a3a))): 0, 0
        @(auto3S => pressed) bitmap(generated(color(200, 50, #2a2a1a))): 0, 0
        text(m6x11, "Auto 3 - with meta", #ccff66, left, 180): 10, 18
        interactive(200, 50, "auto3", autoStatus => "auto3S", action => "autoAction", tier => "epic"): 0, 0
    }

    // ── Status display ───────────────────────────────────────
    bitmap(generated(color(700, 45, #1a1a2e))): 0, 735
    #statusText(updatable) text(m6x11, "Hover or click any interactive region", #888888): 10, 743
    #clickText(updatable) text(m6x11, "No region clicked yet", #7fdbda): 10, 763
}
`,rp=`version: 1.0

// Loadout Lab — DSL feature stress-test and codegen-vs-runtime parity test.
// Focuses on: repeatable, repeatable2d, @switch (nested + outer), @(x=>y)
// conditional, slider-driven parameter counts, button widgets driving param
// writes, expressions in positions, @switch inside nested repeatables.

#loadoutLab programmable(
    theme:[a, b, c] = b,
    layout:[row, grid, nested] = grid,
    countX:uint = 8,
    countY:uint = 5) {

    // Fixed root offset via child point — both runtime and codegen handle
    // child-point positions (root-level pos is codegen-skipped). Y offset
    // clears the master screen's description text above.
    point {
        pos: 50, 80

        // ── Ninepatch frame wrapping everything ─────────────────────────────
        ninepatch("ui", "Window_3x3_idle", 560, 310): -10, -15

        // ── Theme selector: 3 button widgets write \`theme\` param ────────────
        text(m6x11, "Theme:", #ffffff): 0, 5
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnThemeA")) {
            pos: 60, -5
            settings{text=>"A", width:int=>90, height:int=>22, font=>"m6x11"}
        }
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnThemeB")) {
            pos: 160, -5
            settings{text=>"B", width:int=>90, height:int=>22, font=>"m6x11"}
        }
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnThemeC")) {
            pos: 260, -5
            settings{text=>"C", width:int=>90, height:int=>22, font=>"m6x11"}
        }

        // ── Layout selector: 3 button widgets write \`layout\` param ──────────
        text(m6x11, "Layout:", #ffffff): 0, 33
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnLayoutRow")) {
            pos: 60, 25
            settings{text=>"Row", width:int=>90, height:int=>22, font=>"m6x11"}
        }
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnLayoutGrid")) {
            pos: 160, 25
            settings{text=>"Grid", width:int=>90, height:int=>22, font=>"m6x11"}
        }
        placeholder(generated(cross(90, 22, #FF0000)), builderParameter("btnLayoutNested")) {
            pos: 260, 25
            settings{text=>"Nested", width:int=>90, height:int=>22, font=>"m6x11"}
        }

        // ── X / Y count sliders (drive countX / countY) ─────────────────────
        text(m6x11, "X:", #ffffff): 0, 63
        placeholder(generated(cross(200, 16, #FF0000)), builderParameter("sliderX")) {
            pos: 20, 63
            settings{size:int=>200}
        }
        #xValue(updatable) text(m6x11, "8", #ffffff, center, 40): 240, 63

        text(m6x11, "Y:", #ffffff): 0, 85
        placeholder(generated(cross(200, 16, #FF0000)), builderParameter("sliderY")) {
            pos: 20, 85
            settings{size:int=>200}
        }
        #yValue(updatable) text(m6x11, "5", #ffffff, center, 40): 240, 85

        // Reset: hand-rolled bitmap + text + interactive (contrast with widget buttons)
        bitmap(generated(color(80, 24, #4488cc))): 380, 70
        text(m6x11, "Reset", #ffffff, center, 80): 380, 76
        interactive(80, 24, "btnReset", action => "reset"): 380, 70

        // Separator
        bitmap(generated(color(540, 1, #444444))): 0, 112

        // ── Display area: @switch(layout) arms use *different* repeatable
        //    constructs + *different* conditional styles on purpose. ────────
        point {
            pos: 0, 125

            @switch(layout) {
                // ROW: 1D repeatable + @(theme=>x) conditional on siblings.
                //      Indexed updatable #rowCell[$x] holds a tick counter
                //      that the base class pokes every 0.25s.
                row {
                    repeatable($x, step($countX, dx: 28)) {
                        @(theme => a) bitmap(generated(color(24, 120, #4488cc))): 0, 0
                        @(theme => b) bitmap(generated(color(24, 120, #88cc44))): 0, 0
                        @(theme => c) bitmap(generated(color(24, 120, #cc4488))): 0, 0
                        #rowCell[$x] text(m5x7, "0", #ffffff, center, 24): 0, 2
                        interactive(24, 120, $x, type => "rowCell"): 0, 0
                    }
                }

                // GRID: repeatable2d, same @(theme=>x) conditional pattern.
                //       Indexed-2D updatable #gridCell[$x,$y] — one counter
                //       per cell.
                grid {
                    repeatable2d($x, $y, step($countX, dx: 28), step($countY, dy: 16)) {
                        @(theme => a) bitmap(generated(color(26, 14, #4488cc))): 0, 0
                        @(theme => b) bitmap(generated(color(26, 14, #88cc44))): 0, 0
                        @(theme => c) bitmap(generated(color(26, 14, #cc4488))): 0, 0
                        #gridCell[$x, $y] text(m5x7, "0", #ffffff, center, 26): 0, 1
                        interactive(26, 14, ""+$x+","+$y, type => "gridCell"): 0, 0
                    }
                }

                // NESTED: repeatable-in-repeatable + @switch(theme) *inside*
                //         the inner body — a switch nested in two loops nested
                //         in another switch arm. Weird-combo territory.
                //         Indexed-2D updatable uses ($c, $r) loop var names.
                nested {
                    repeatable($r, step($countY, dy: 16)) {
                        repeatable($c, step($countX, dx: 28)) {
                            @switch(theme) {
                                a { bitmap(generated(color(26, 14, #225588))): 0, 0 }
                                b { bitmap(generated(color(26, 14, #228855))): 0, 0 }
                                c { bitmap(generated(color(26, 14, #885522))): 0, 0 }
                            }
                            #nestedCell[$c, $r] text(m5x7, "0", #ffffff, center, 26): 0, 1
                            interactive(26, 14, ""+$c+","+$r, type => "nestedCell"): 0, 0
                        }
                    }
                }
            }
        }

        // Hover readout (updatable)
        #hoverText(updatable) text(exo2_light_14, "Drag X/Y to resize. Theme + Layout pick constructs.", #666666, left, 540): 0, 268
    }
}
`,ip=`version: 1.0

// Macro Performance Benchmark
// Compares builder, builder+incremental, and macro creation & update performance.

// Simple programmable: bitmap + text (2 elements)
#perfSimple programmable(value:uint=0, color:color=#446688) {
    bitmap(generated(color(30, 12, $color))): 0, 0
    text(m6x11, $value, #ffffff): 2, 1
}

// Complex programmable: avatar, name, level, HP bar, MP bar, status icon (~11 elements)
#perfComplex programmable(hp:uint=100, maxHp:uint=100, mp:uint=50, maxMp:uint=50, name:string="Unit", level:uint=1) {
    // Avatar
    bitmap(generated(color(40, 40, #334455))): 0, 0
    // Name + Level
    text(m6x11, $name, #ffffff): 45, 0
    text(m6x11, 'Lv.\${$level}', #aaaaaa): 45, 12
    // HP bar
    bitmap(generated(color(100, 6, #1a1a1a))): 45, 24
    bitmap(generated(color($hp * 100 div $maxHp, 6, #ff4444))): 45, 24
    text(m6x11, '\${$hp}/\${$maxHp}', #ffffff, left, 100): 150, 22
    // MP bar
    bitmap(generated(color(100, 6, #1a1a1a))): 45, 32
    bitmap(generated(color($mp * 100 div $maxMp, 6, #4488cc))): 45, 32
    text(m6x11, '\${$mp}/\${$maxMp}', #ffffff, left, 100): 150, 30
    // Status icon
    bitmap(generated(color(8, 8, #44cc44))): 150, 0
}

// Repeatable programmable: param-dependent repeat count (tests incremental structural rebuild)
#perfRepeatable programmable(value:uint=3) {
    repeatable($i, step($value, dx:6)) {
        bitmap(generated(color(5, 5, #446688))): 0, 0
    }
}

// Small button with pixel font for compact controls
#perfButton programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="Btn") {
    @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", 90, 26): 0,0
    @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", 90, 26): 0,0
    @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", 90, 26): 0,0
    @(status=>*, disabled=>true) ninepatch("ui", "button-disabled", 90, 26): 0,0
    text(m6x11, $buttonText, #ffffff, center, 90): 0,7
}

// Controls panel — vertical layout with descriptions
#perfControls programmable() {
    pos: 40, 80

    text(exo2_16, "Macro Performance Benchmark", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    text(m6x11, "Count:", #cccccc): 0, 33
    placeholder(generated(cross(120, 26, #FF0000)), builderParameter("countDropdown")) {
        pos: 50, 28
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, panelMode=>scalable, height:int=>200}
    }

    // Add buttons — vertical stack with descriptions
    placeholder(generated(cross(90, 26, #FF0000)), builderParameter("addSimpleBtn")) {
        pos: 0, 62
    }
    text(m6x11, "bitmap + text (2 elements)", #888888): 100, 69

    placeholder(generated(cross(90, 26, #FF0000)), builderParameter("addComplexBtn")) {
        pos: 0, 90
    }
    text(m6x11, "avatar, bars, text (~11 elements)", #888888): 100, 97

    placeholder(generated(cross(90, 26, #FF0000)), builderParameter("addRepeatableBtn")) {
        pos: 0, 118
    }
    text(m6x11, "repeatable with 0..5 bitmaps", #888888): 100, 125

    // Object count
    text(m6x11, "Objects:", #888888): 0, 152
    #objectCount(updatable) text(m6x11, "Builder: 0 | Incr: 0 | Macro: 0", #cccccc): 60, 152

    // Update + Clear
    placeholder(generated(cross(90, 26, #FF0000)), builderParameter("updateBtn")) {
        pos: 0, 168
    }
    text(m6x11, "cycles repeat 0..5, randomizes others", #888888): 100, 175

    placeholder(generated(cross(90, 26, #FF0000)), builderParameter("clearBtn")) {
        pos: 0, 196
    }

    // Timing results
    text(m6x11, "Create:", #888888): 0, 230
    #createBuilderTime(updatable) text(m6x11, "Builder: --", #ffaa44): 60, 230
    #createIncrTime(updatable) text(m6x11, "Incr: --", #44aaff): 250, 230
    #createMacroTime(updatable) text(m6x11, "Macro: --", #44ff88): 420, 230

    text(m6x11, "Update:", #888888): 0, 244
    #updateBuilderTime(updatable) text(m6x11, "Builder: --", #ffaa44): 60, 244
    #updateIncrTime(updatable) text(m6x11, "Incr: --", #44aaff): 250, 244
    #updateMacroTime(updatable) text(m6x11, "Macro: --", #44ff88): 420, 244
}
`,op=`version: 1.0

// Settings Demo
// Two use cases: .manim styling configures code | .manim info flows back to code

// === Panel variants — same role, different settings ===
// The Haxe code reads width/height/gap to lay out 3 instances.

#panelCompact programmable() {
    ninepatch("ui", "Window_3x3_idle", 180, 70): 0, 0
    text(exo2_14, "Compact", #7fdbda): 12, 10
    text(m6x11, "180 x 70", #888888): 12, 32
    text(m5x7, "gap: 10", #666666): 12, 50
    settings{width:int => 180, height:int => 70, gap:int => 10, category => "compact"}
}

#panelWide programmable() {
    ninepatch("ui", "Window_3x3_idle", 220, 55): 0, 0
    text(exo2_14, "Wide", #7fdbda): 12, 6
    text(m6x11, "220 x 55", #888888): 12, 28
    text(m5x7, "gap: 15", #666666): 120, 6
    settings{width:int => 220, height:int => 55, gap:int => 15, category => "banner"}
}

#panelTall programmable() {
    ninepatch("ui", "Window_3x3_idle", 110, 130): 0, 0
    text(exo2_14, "Tall", #7fdbda): 12, 10
    text(m6x11, "110 x 130", #888888): 12, 32
    text(m5x7, "gap: 8", #666666): 12, 50
    settings{width:int => 110, height:int => 130, gap:int => 8, category => "sidebar"}
}

// === Main layout ===

#settingsDemo programmable() {
    pos: 50, 80

    // Section 1: Syntax reference
    text(exo2_16, "Settings Syntax", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "settings{key:type => value} — typed metadata readable by Haxe code.", #aaaaaa, left, 700): 0, 30

    point {
        pos: 0, 55
        bitmap(generated(color(165, 36, #222233))): 0, 0
        text(m5x7, "string", #666666): 8, 3
        text(m6x11, "category => \\"ui\\"", #7fdbda): 8, 14

        bitmap(generated(color(165, 36, #222233))): 175, 0
        text(m5x7, "int", #666666): 183, 3
        text(m6x11, "width:int => 180", #7fdbda): 183, 14

        bitmap(generated(color(165, 36, #222233))): 350, 0
        text(m5x7, "float", #666666): 358, 3
        text(m6x11, "speed:float => 2.5", #7fdbda): 358, 14

        bitmap(generated(color(165, 36, #222233))): 525, 0
        text(m5x7, "color", #666666): 533, 3
        text(m6x11, "bg:color => #1a1a2e", #7fdbda): 533, 14
    }

    // Section 2: Settings-driven layout
    text(exo2_16, "Settings-Driven Layout", #7fdbda): 0, 115
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 137
    text(exo2_light_14, "Same code builds 3 panels. It reads width/height/gap from settings to position them.", #aaaaaa, left, 700): 0, 143

    // Variant buttons
    placeholder(generated(cross(90, 30, #FF0000)), builderParameter("btnCompact")) {
        pos: 0, 170
        settings{width:int => 90, height:int => 28}
    }
    placeholder(generated(cross(90, 30, #FF0000)), builderParameter("btnWide")) {
        pos: 100, 170
        settings{width:int => 90, height:int => 28}
    }
    placeholder(generated(cross(90, 30, #FF0000)), builderParameter("btnTall")) {
        pos: 200, 170
        settings{width:int => 90, height:int => 28}
    }

    // Container — Haxe code adds panel instances here
    #panelContainer point: 0, 210

    // Inspector — shows what settings the code read
    ninepatch("ui", "Window_3x3_idle", 300, 120): 0, 365
    text(exo2_14, "Settings Read by Code", #7fdbda): 15, 375
    #inspWidth(updatable) text(m6x11, "width: 180", #cccccc, left, 270): 15, 398
    #inspHeight(updatable) text(m6x11, "height: 70", #cccccc, left, 270): 15, 415
    #inspGap(updatable) text(m6x11, "gap: 10", #cccccc, left, 270): 15, 432
    #inspCategory(updatable) text(m6x11, "category: \\"compact\\"", #cccccc, left, 270): 15, 449
    text(m5x7, "rootSettings.getIntOrDefault() / getStringOrDefault()", #888, left, 280): 15, 472

    // Layout result info
    #logText(updatable) text(exo2_light_14, "Click a variant to see settings drive layout.", #666666): 0, 500
}
`,lp=`version: 1.0

// Layers in .anim
// marineLayers.anim declares \`layers: body, hat, glow\`: each animation is written in layer
// blocks, and the state machine draws one clip per layer, every one on the same frame of the
// animation's timeline (the body). One clock, so a hat cannot drift from the body it sits on.
// The selectors below name parameters: changing one changes that state on the running machine
// (AnimationSM.setState), keeping the frame and the time, so a hat appears mid-walk.
// The marine's own frames stand in for a body, a hat and a glow.

#animLayersDemo programmable(hat:string="none", glow:string="off", dir:string="l", anim:string="walk") {
    pos: 50, 80

    text(exo2_16, "Layers in .anim", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 500): 200, 4
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(90, 20, white)), builderParameter("hatBtn")) {
        pos: 0, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("glowBtn")) {
        pos: 110, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("dirBtn")) {
        pos: 220, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("animBtn")) {
        pos: 330, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // The one the buttons drive, large
    bitmap(generated(color(300, 260, #1a1a2e))): 0, 80
    text(exo2_14, "hat => $hat   glow => $glow   direction => $dir", #7fdbda): 10, 90
    @scale(3) stateanim("marineLayers.anim", $anim, "direction"=>$dir, "hat"=>$hat, "glow"=>$glow): 150, 300

    // Every combination, still
    text(exo2_14, "Every combination of the states", #7fdbda): 330, 80
    bitmap(generated(color(380, 260, #1a1a2e))): 330, 100
    @scale(2) stateanim("marineLayers.anim", "pose", "direction"=>"l", "hat"=>"none", "glow"=>"off"): 400, 290
    @scale(2) stateanim("marineLayers.anim", "pose", "direction"=>"l", "hat"=>"cap", "glow"=>"off"): 520, 290
    @scale(2) stateanim("marineLayers.anim", "pose", "direction"=>"r", "hat"=>"cap", "glow"=>"on"): 640, 290
    text(exo2_light_14, "no hat", #aaaaaa): 375, 330
    text(exo2_light_14, "hat", #aaaaaa): 505, 330
    text(exo2_light_14, "hat, glow (blend: add)", #aaaaaa): 590, 330

    text(exo2_14, "In the .anim", #7fdbda): 0, 360
    text(exo2_light_14, "layers: body, hat, glow — then in each animation: layer body { sheet: ... }, layer hat @(hat != none) { sheet: ... }, layer glow @(glow => on) { sheet: ... blend: add }. The timeline is the first layer with a block; the others must have as many frames.", #aaaaaa, left, 700): 0, 380
}
`,sp=`version: 1.0

// Anim Path Demo
// Circles follow paths with curves for alpha, scale, progress, color & direction

curves {
    #linear curve {
        easing: linear
    }
    #easeInQuad curve {
        easing: easeinquad
    }
    #easeOutQuad curve {
        easing: easeoutquad
    }
    #easeInOutQuad curve {
        easing: easeinoutquad
    }
    #easeInCubic curve {
        easing: easeincubic
    }
    #easeOutCubic curve {
        easing: easeoutcubic
    }
    #easeInOutCubic curve {
        easing: easeinoutcubic
    }
    #easeInBack curve {
        easing: easeinback
    }
    #easeOutBack curve {
        easing: easeoutback
    }
    #easeInOutBack curve {
        easing: easeinoutback
    }
    #easeOutBounce curve {
        easing: easeoutbounce
    }
    #easeOutElastic curve {
        easing: easeoutelastic
    }
    #accelDecel curve {
        [0..0.5] easeincubic
        [0.5..1.0] easeoutcubic
    }
    #snapBack curve {
        [0..0.7] easeoutquad (0, 1.15)
        [0.7..1.0] easeinoutquad (1.15, 1.0)
    }
    #cubicBezier curve {
        easing: cubicbezier(0.68, -0.55, 0.27, 1.55)
    }
    #custom curve {
        points: [(0, 0), (0.2, 0.8), (0.4, 0.2), (0.6, 0.9), (0.8, 0.4), (1.0, 1.0)]
    }
    #fadeIn curve {
        points: [(0, 0), (0.3, 1.0), (1.0, 1.0)]
    }
    #pulse curve {
        points: [(0, 0.3), (0.5, 1.0), (1.0, 0.3)]
    }
}

paths {
    #circuit path {
        forward(80)
        arc(50, 90)
        forward(60)
        arc(50, 90)
        forward(80)
        arc(50, 90)
        forward(60)
        arc(50, 90)
    }
    #star path {
        forward(60)
        turn(144)
        forward(60)
        turn(144)
        forward(60)
        turn(144)
        forward(60)
        turn(144)
        forward(60)
    }
    #spiral path {
        spiral(10, 70, 720)
    }
    #waves path {
        wave(30, 60, 4)
    }
    #bezierLoop path {
        bezier(relative, 100, 0, 30, -80)
        bezier(relative, 100, 0, 30, 80)
        arc(40, 180)
        bezier(relative, -100, 0, -30, 80)
        bezier(relative, -100, 0, -30, -80)
        close
    }
    #circle path {
        arc(50, 360)
    }
}

#animPathDemo programmable() {
    text(exo2_16, "Animated Paths", #7fdbda, left, 400): 50, 80
    text(exo2_light_14, "Left-click: set start. Right-click: set end. Circles follow paths with curves.", #aaaaaa, left, 700): 50, 105

    // Display area (680x400)
    bitmap(generated(color(680, 400, #111122))): 50, 130

    // Right column labels
    text(m6x11, "Path:", #aaaaaa, left, 70): 750, 110
    #selectedPath(updatable) text(m6x11, "circuit", #7fdbda, left, 100): 800, 110

    text(m6x11, "Curve:", #aaaaaa, left, 70): 750, 330
    #selectedCurve(updatable) text(m6x11, "linear", #7fdbda, left, 100): 810, 330

    // Count dropdown
    text(m6x11, "Count:", #aaaaaa, left, 50): 50, 545
    placeholder(generated(cross(60, 24, #FF0000)), builderParameter("countDropdown")) {
        pos: 100, 543
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, panelMode=>scalable, height:int=>120}
    }

    // Mode dropdown
    text(m6x11, "Mode:", #aaaaaa, left, 50): 200, 545
    placeholder(generated(cross(110, 24, #FF0000)), builderParameter("modeDropdown")) {
        pos: 240, 543
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, panelMode=>scalable, height:int=>120}
    }

    // Apply-to checkboxes
    text(m6x11, "Apply:", #aaaaaa, left, 50): 50, 580
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkAlpha")) { pos: 100, 578 }
    text(m6x11, "Alpha", #cccccc, left, 40): 122, 580
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkScale")) { pos: 175, 578 }
    text(m6x11, "Scale", #cccccc, left, 40): 197, 580
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkProgress")) { pos: 250, 578 }
    text(m6x11, "Progress", #cccccc, left, 55): 272, 580
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkColor")) { pos: 345, 578 }
    text(m6x11, "Color", #cccccc, left, 40): 367, 580
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkDirection")) { pos: 420, 578 }
    text(m6x11, "Direction", #cccccc, left, 60): 442, 580

    // Color start/end swatches (created in code)
    text(m6x11, "Start:", #aaaaaa, left, 40): 515, 580
    text(m6x11, "End:", #aaaaaa, left, 40): 515, 615

    // Speed slider + Randomize
    text(m6x11, "Speed:", #aaaaaa, left, 50): 50, 615
    placeholder(generated(cross(180, 20, #FF0000)), builderParameter("speedSlider")) {
        pos: 100, 613
        settings{min:int=>10, max:int=>500, step:int=>10}
    }
    #speedValue(updatable) text(m6x11, "100%", #7fdbda, left, 50): 290, 615

    placeholder(generated(cross(90, 24, #FF0000)), builderParameter("btnRandomize")) { pos: 370, 612 }

    // Status
    #statusText(updatable) text(m6x11, "L-click start, R-click end | Path: circuit | Curve: linear | Count: 5", #7fdbda, left, 900): 50, 650
}
`,dp=`version: 1.0

// Color Picker Dialog
// Modal dialog with R/G/B sliders, live color preview, hex display, and preset colors.

#colorPickerDialog programmable(dialogTitle = "Pick a Color") {
    pos: 300, 120

    ninepatch("ui", "Droppanel_3x3_idle", 400, 340): 0, 0
    text(exo2_black_20, $dialogTitle, #ffffff, center, 360): 20, 15
    bitmap(generated(color(360, 1, #ffffff33))): 20, 45

    // R slider
    text(m6x11, "R", #ff4444, left, 20): 25, 65
    placeholder(generated(cross(200, 14, #FF0000)), builderParameter("sliderR")) {
        pos: 45, 65
        settings{size:int=>200, min:float=>0, max:float=>255, step:float=>1}
    }
    #rValue(updatable) text(m6x11, "0", #cccccc, left, 40): 255, 65

    // G slider
    text(m6x11, "G", #44ff44, left, 20): 25, 90
    placeholder(generated(cross(200, 14, #FF0000)), builderParameter("sliderG")) {
        pos: 45, 90
        settings{size:int=>200, min:float=>0, max:float=>255, step:float=>1}
    }
    #gValue(updatable) text(m6x11, "0", #cccccc, left, 40): 255, 90

    // B slider
    text(m6x11, "B", #4444ff, left, 20): 25, 115
    placeholder(generated(cross(200, 14, #FF0000)), builderParameter("sliderB")) {
        pos: 45, 115
        settings{size:int=>200, min:float=>0, max:float=>255, step:float=>1}
    }
    #bValue(updatable) text(m6x11, "0", #cccccc, left, 40): 255, 115

    // Color preview swatch
    text(m6x11, "Preview:", #888888, left, 60): 25, 150
    #colorPreview(updatable) bitmap(generated(color(100, 60, #000000))): 25, 168

    // Hex value display
    text(m6x11, "Hex:", #888888, left, 40): 145, 175
    #hexValue(updatable) text(exo2_16, "#000000", #ffffff, left, 150): 185, 172

    // Preset colors
    text(m6x11, "Presets:", #888888, left, 60): 25, 238
    point {
        pos: 25, 255
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preRed")) {
            pos: 0, 0
            settings{buildName=>"colorButton", color:int=>0xFFff0000, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preOrange")) {
            pos: 39, 0
            settings{buildName=>"colorButton", color:int=>0xFFff8800, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preYellow")) {
            pos: 78, 0
            settings{buildName=>"colorButton", color:int=>0xFFffff00, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preGreen")) {
            pos: 117, 0
            settings{buildName=>"colorButton", color:int=>0xFF00ff00, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preCyan")) {
            pos: 156, 0
            settings{buildName=>"colorButton", color:int=>0xFF00ffff, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preBlue")) {
            pos: 195, 0
            settings{buildName=>"colorButton", color:int=>0xFF0000ff, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("prePurple")) {
            pos: 234, 0
            settings{buildName=>"colorButton", color:int=>0xFFff00ff, width:int=>34, height:int=>20}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("preWhite")) {
            pos: 273, 0
            settings{buildName=>"colorButton", color:int=>0xFFffffff, width:int=>34, height:int=>20}
        }
    }

    // OK / Cancel buttons
    point {
        pos: 25, 290
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")) {
            pos: 0, 0
            settings{width:int=>120, height:int=>26}
        }
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")) {
            pos: 230, 0
            settings{width:int=>120, height:int=>26}
        }
    }
}
`,cp=`version: 1.0

// Curves Demo
// 1D curve visualization with animated easing demos

curves {
    #linear curve {
        easing: linear
    }
    #easeInQuad curve {
        easing: easeinquad
    }
    #easeOutQuad curve {
        easing: easeoutquad
    }
    #easeInOutQuad curve {
        easing: easeinoutquad
    }
    #easeInCubic curve {
        easing: easeincubic
    }
    #easeOutCubic curve {
        easing: easeoutcubic
    }
    #easeInOutCubic curve {
        easing: easeinoutcubic
    }
    #easeInBack curve {
        easing: easeinback
    }
    #easeOutBack curve {
        easing: easeoutback
    }
    #easeInOutBack curve {
        easing: easeinoutback
    }
    #easeOutBounce curve {
        easing: easeoutbounce
    }
    #easeOutElastic curve {
        easing: easeoutelastic
    }
    #accelDecel curve {
        [0..0.5] easeincubic
        [0.5..1.0] easeoutcubic
    }
    #snapBack curve {
        [0..0.7] easeoutquad (0, 1.15)
        [0.7..1.0] easeinoutquad (1.15, 1.0)
    }
    #cubicBezier curve {
        easing: cubicbezier(0.68, -0.55, 0.27, 1.55)
    }
    #custom curve {
        points: [(0, 0), (0.2, 0.8), (0.4, 0.2), (0.6, 0.9), (0.8, 0.4), (1.0, 1.0)]
    }

    // Curve operations: combine/transform other named curves
    #multiplied curve {
        multiply: [easeOutQuad, custom]
    }
    #composed curve {
        apply: easeInQuad, easeOutCubic
    }
    #inverted curve {
        invert: easeOutCubic
    }
    #scaled curve {
        scale: easeOutBack, 0.6
    }
}

#curvesDemo programmable() {
    text(exo2_16, "Curve Visualization", #7fdbda, left, 400): 50, 80
    text(exo2_light_14, "Select a curve to see its shape and animated effects.", #aaaaaa, left, 700): 50, 110

    // Curve graph
    #curveLabel(updatable) text(m6x11, "linear", #7fdbda, left, 250): 50, 160
    bitmap(generated(color(250, 180, #222233))): 50, 180

    // Animation demos
    text(m6x11, "Y Position", #7fdbda, left, 100): 350, 160
    bitmap(generated(color(100, 180, #222233))): 350, 180

    text(m6x11, "Alpha", #7fdbda, left, 100): 480, 160
    bitmap(generated(color(100, 180, #222233))): 480, 180

    text(m6x11, "Scale", #7fdbda, left, 100): 610, 160
    bitmap(generated(color(100, 180, #222233))): 610, 180

    // Right column - lists
    text(m6x11, "Curves:", #aaaaaa, left, 70): 750, 80
    #selectedCurve(updatable) text(m6x11, "linear", #7fdbda, left, 100): 810, 80

    text(m6x11, "Bitmap:", #aaaaaa, left, 70): 750, 300
    #selectedBitmap(updatable) text(m6x11, "Star", #7fdbda, left, 100): 810, 300

    // Controls
    text(m6x11, "Inverse:", #aaaaaa, left, 80): 50, 400
    placeholder(generated(cross(24, 24, #FF0000)), builderParameter("inverseChk")) { pos: 120, 396 }

    text(m6x11, "Speed:", #aaaaaa, left, 80): 250, 400
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("speedSlider")) {
        pos: 310, 398
        settings{min:int=>10}
        settings{max:int=>500}
        settings{step:int=>10}
    }
    #speedValue(updatable) text(m6x11, "100%", #7fdbda, left, 60): 530, 400
}
`,up=`version: 1.0

// Filters Demo — 9 filters shown simultaneously with interactive controls
// Each filter defined as a programmable with filter: syntax and $param expressions

// ── Shared bitmap preview (renders selected bitmap with scaling) ──────────
#bitmapPreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack) {
    @(bitmapType=>marine) apply { scale: 2 }
    @(bitmapType=>skull) apply { scale: 5 }
    @(bitmapType=>dice) apply { scale: 5 }
    @(bitmapType=>rectBlack) bitmap(generated(color(60, 60, #000000)));
    @(bitmapType=>rectWhite) bitmap(generated(color(60, 60, #ffffff)));
    @(bitmapType=>rectGreen) bitmap(generated(color(60, 60, #00cc00)));
    @(bitmapType=>circleWhite) bitmap(file("circle_soft.png"));
    @(bitmapType=>circleBlack) @tint(#000000) bitmap(file("circle_soft.png"));
    @(bitmapType=>circleRed) @tint(#ff0000) bitmap(file("circle_soft.png"));
    @(bitmapType=>star) bitmap(file("star.png"));
    @(bitmapType=>skull) bitmap(sheet("crew2", "icon-skull"));
    @(bitmapType=>marine) bitmap(sheet("crew2", "marine_r_standing"));
    @(bitmapType=>dice) bitmap(sheet("crew2", "dice"));
}

// ── Per-filter preview programmables ──────────────────────────────────────
// Each wraps bitmapPreview in a filtered point container

#outlinePreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    outlineSize:float=1.0, outlineColor:int=0xFFff0000) {
    point {
        filter: outline($outlineSize, $outlineColor)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#glowPreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    glowAlpha:float=0.8, glowRadius:float=8, glowSmooth:uint=1, glowKnockout:uint=0, glowColor:int=0xFFffaa00) {
    // 4 combinations of smooth x knockout (nested conditionals for AND logic)
    @(glowSmooth > 0) point {
        @(glowKnockout > 0) point {
            filter: glow(color: $glowColor, alpha: $glowAlpha, radius: $glowRadius, smoothColor: true, knockout: true)
            dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
        }
        @(glowKnockout <= 0) point {
            filter: glow(color: $glowColor, alpha: $glowAlpha, radius: $glowRadius, smoothColor: true)
            dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
        }
    }
    @(glowSmooth <= 0) point {
        @(glowKnockout > 0) point {
            filter: glow(color: $glowColor, alpha: $glowAlpha, radius: $glowRadius, knockout: true)
            dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
        }
        @(glowKnockout <= 0) point {
            filter: glow(color: $glowColor, alpha: $glowAlpha, radius: $glowRadius)
            dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
        }
    }
}

#blurPreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    blurRadius:float=4, blurGain:float=1.0) {
    point {
        filter: blur($blurRadius, $blurGain)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#saturatePreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    satValue:float=1.0) {
    point {
        filter: saturate($satValue)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#brightnessPreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    brightValue:float=1.5) {
    point {
        filter: brightness($brightValue)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#dropShadowPreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    dsDist:float=3, dsAngle:float=30, dsAlpha:float=0.5, dsRadius:float=6, dsSmooth:uint=0, dsColor:int=0xFF000000) {
    @(dsSmooth > 0) point {
        filter: dropShadow(distance: $dsDist, angle: $dsAngle, color: $dsColor, alpha: $dsAlpha, radius: $dsRadius, smoothColor: true)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
    @(dsSmooth <= 0) point {
        filter: dropShadow(distance: $dsDist, angle: $dsAngle, color: $dsColor, alpha: $dsAlpha, radius: $dsRadius)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#grayscalePreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    gsValue:float=1.0) {
    point {
        filter: grayscale($gsValue)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#huePreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    hueValue:float=0.0) {
    point {
        filter: hue($hueValue)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

#pixelOutlinePreview programmable(
    bitmapType:[rectBlack, rectWhite, rectGreen, circleBlack, circleWhite, circleRed, star, skull, marine, dice]=rectBlack,
    poStrength:float=0.5, poColor:int=0xFF0000ff) {
    point {
        filter: pixelOutline(knockout, $poColor, $poStrength)
        dynamicRef(bitmapPreview, bitmapType=>$bitmapType): 0, 0
    }
}

// ── Per-filter cell programmables (layout + controls) ─────────────────────
// Bitmap preview is added as child by Haxe at (10, 14)

#outlineCell programmable() {
    text(m6x11, "outline", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Color", #888888, left, 38): 0, 98
    placeholder(generated(cross(60, 22, #FF0000)), builderParameter("bColor")) {
        pos: 40, 94
        settings{buildName=>"colorButton", color:int=>0xFFff0000, width:int=>60, height:int=>22}
    }

    text(m6x11, "Size", #888888, left, 38): 0, 120
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sSize")) {
        pos: 40, 120
        settings{size:int=>100, min:float=>0, max:float=>5, step:float=>0.1}
    }
    #sizeValue(updatable) text(m6x11, "1.0", #cccccc, left, 45): 145, 120
}

#glowCell programmable() {
    text(m6x11, "glow", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Color", #888888, left, 38): 0, 98
    placeholder(generated(cross(60, 22, #FF0000)), builderParameter("bColor")) {
        pos: 40, 94
        settings{buildName=>"colorButton", color:int=>0xFFffaa00, width:int=>60, height:int=>22}
    }

    text(m6x11, "Alpha", #888888, left, 38): 0, 120
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sAlpha")) {
        pos: 40, 120
        settings{size:int=>100, min:float=>0, max:float=>1, step:float=>0.05}
    }
    #alphaValue(updatable) text(m6x11, "0.8", #cccccc, left, 45): 145, 120

    text(m6x11, "Radius", #888888, left, 38): 0, 136
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sRadius")) {
        pos: 40, 136
        settings{size:int=>100, min:float=>0, max:float=>50, step:float=>1}
    }
    #radiusValue(updatable) text(m6x11, "8", #cccccc, left, 45): 145, 136

    text(m6x11, "Smooth", #888888, left, 50): 0, 160
    placeholder(generated(cross(14, 14, #FF0000)), builderParameter("cSmooth")) {
        pos: 53, 160
        settings{buildName=>checkbox, initialValue:int=>1}
    }
    text(m6x11, "Knockout", #888888, left, 50): 80, 160
    placeholder(generated(cross(14, 14, #FF0000)), builderParameter("cKnockout")) {
        pos: 133, 160
        settings{buildName=>checkbox}
    }
}

#blurCell programmable() {
    text(m6x11, "blur", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Radius", #888888, left, 38): 0, 94
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sRadius")) {
        pos: 40, 94
        settings{size:int=>100, min:float=>0, max:float=>20, step:float=>0.5}
    }
    #radiusValue(updatable) text(m6x11, "4", #cccccc, left, 45): 145, 94

    text(m6x11, "Gain", #888888, left, 38): 0, 110
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sGain")) {
        pos: 40, 110
        settings{size:int=>100, min:float=>0, max:float=>5, step:float=>0.1}
    }
    #gainValue(updatable) text(m6x11, "1.0", #cccccc, left, 45): 145, 110
}

#saturateCell programmable() {
    text(m6x11, "saturate", #aaaaaa, left, 180): 0, 0

    // 0 = grayscale, 1 = normal, 2 = oversaturated
    text(m6x11, "Value", #888888, left, 38): 0, 94
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sValue")) {
        pos: 40, 94
        settings{size:int=>100, min:float=>0, max:float=>2, step:float=>0.05}
    }
    #valueText(updatable) text(m6x11, "1.0", #cccccc, left, 45): 145, 94
}

#brightnessCell programmable() {
    text(m6x11, "brightness", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Value", #888888, left, 38): 0, 94
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sValue")) {
        pos: 40, 94
        settings{size:int=>100, min:float=>0, max:float=>3, step:float=>0.05}
    }
    #valueText(updatable) text(m6x11, "1.5", #cccccc, left, 45): 145, 94
}

#dropShadowCell programmable() {
    text(m6x11, "dropShadow", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Color", #888888, left, 38): 0, 98
    placeholder(generated(cross(60, 22, #FF0000)), builderParameter("bColor")) {
        pos: 40, 94
        settings{buildName=>"colorButton", color:int=>0xFF000000, width:int=>60, height:int=>22}
    }

    text(m6x11, "Dist", #888888, left, 38): 0, 120
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sDist")) {
        pos: 40, 120
        settings{size:int=>100, min:float=>0, max:float=>20, step:float=>0.5}
    }
    #distValue(updatable) text(m6x11, "3", #cccccc, left, 45): 145, 120

    text(m6x11, "Angle", #888888, left, 38): 0, 136
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sAngle")) {
        pos: 40, 136
        settings{size:int=>100, min:float=>0, max:float=>360, step:float=>5}
    }
    #angleValue(updatable) text(m6x11, "30", #cccccc, left, 45): 145, 136

    text(m6x11, "Alpha", #888888, left, 38): 0, 152
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sAlpha")) {
        pos: 40, 152
        settings{size:int=>100, min:float=>0, max:float=>1, step:float=>0.05}
    }
    #alphaValue(updatable) text(m6x11, "0.5", #cccccc, left, 45): 145, 152

    text(m6x11, "Radius", #888888, left, 38): 0, 168
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sRadius")) {
        pos: 40, 168
        settings{size:int=>100, min:float=>0, max:float=>20, step:float=>0.5}
    }
    #radiusValue(updatable) text(m6x11, "6", #cccccc, left, 45): 145, 168

    text(m6x11, "Smooth", #888888, left, 50): 0, 188
    placeholder(generated(cross(14, 14, #FF0000)), builderParameter("cSmooth")) {
        pos: 53, 188
        settings{buildName=>checkbox}
    }
}

#grayscaleCell programmable() {
    text(m6x11, "grayscale", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Value", #888888, left, 38): 0, 94
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sValue")) {
        pos: 40, 94
        settings{size:int=>100, min:float=>0, max:float=>1, step:float=>0.05}
    }
    #valueText(updatable) text(m6x11, "1.0", #cccccc, left, 45): 145, 94
}

#hueCell programmable() {
    text(m6x11, "hue", #aaaaaa, left, 180): 0, 0

    // Hue rotation in degrees (0..360)
    text(m6x11, "Value", #888888, left, 38): 0, 94
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sValue")) {
        pos: 40, 94
        settings{size:int=>100, min:float=>0, max:float=>360, step:float=>5}
    }
    #valueText(updatable) text(m6x11, "0.0", #cccccc, left, 45): 145, 94
}

#pixelOutlineCell programmable() {
    text(m6x11, "pixelOutline", #aaaaaa, left, 180): 0, 0

    text(m6x11, "Color", #888888, left, 38): 0, 98
    placeholder(generated(cross(60, 22, #FF0000)), builderParameter("bColor")) {
        pos: 40, 94
        settings{buildName=>"colorButton", color:int=>0xFF0000ff, width:int=>60, height:int=>22}
    }

    text(m6x11, "Strength", #888888, left, 38): 0, 120
    placeholder(generated(cross(100, 14, #FF0000)), builderParameter("sStrength")) {
        pos: 40, 120
        settings{size:int=>100, min:float=>0, max:float=>1, step:float=>0.05}
    }
    #strengthValue(updatable) text(m6x11, "0.5", #cccccc, left, 45): 145, 120
}

// ── Main layout with grid-positioned filter cells ─────────────────────────
#filtersLayout programmable() {
    text(exo2_16, "Visual Filters", #7fdbda, left, 400): 50, 80
    text(exo2_light_14, "Double-click a bitmap type to change preview", #aaaaaa, left, 600): 50, 130

    placeholder(generated(cross(160, 200, #FF0000)), builderParameter("bitmapList")) {
        pos: 50, 160
    }

    #selectedText(updatable) text(exo2_light_14, "Active: Black Rect", #7fdbda, left, 200): 50, 380

    // 3x3 grid of filter cells
    point {
        pos: 230, 160
        grid: 293, 205

        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell0")) { pos: $grid.pos(0, 0) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell1")) { pos: $grid.pos(1, 0) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell2")) { pos: $grid.pos(2, 0) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell3")) { pos: $grid.pos(0, 1) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell4")) { pos: $grid.pos(1, 1) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell5")) { pos: $grid.pos(2, 1) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell6")) { pos: $grid.pos(0, 2) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell7")) { pos: $grid.pos(1, 2) }
        placeholder(generated(cross(190, 200, #FF0000)), builderParameter("cell8")) { pos: $grid.pos(2, 2) }
    }
}
`,pp=`version: 1.0

// Floating Text Demo
// AnimatedPath-driven floating text for damage numbers, heal text, status effects, etc.
// Uses FloatingTextHelper to bind h2d.Objects to AnimatedPaths with auto-removal.

// ─── Paths ─────────────────────────────────────────────

paths {
    #floatUp path { lineTo(0, -60) }
    #floatUpRight path { lineTo(30, -70) }
    #arcUp path { bezier(0, -80, -20, -40) }
    #bounceUp path { bezier(0, -90, 10, -50) }
    #windDrift path { bezier(80, -40, 40, -70) }
    #splatter path { bezier(80, 20, 40, -130) }
}

// ─── Curves ────────────────────────────────────────────

curves {
    #fadeOut curve { points: [(0, 1.0), (0.6, 0.9), (1.0, 0.0)] }
    #fadeOutSlow curve { points: [(0, 1.0), (0.8, 0.8), (1.0, 0.0)] }
    #growShrink curve { points: [(0, 0.5), (0.15, 1.2), (0.3, 1.0), (1.0, 0.8)] }
    #critScale curve { points: [(0, 0.3), (0.1, 1.5), (0.2, 1.0), (0.8, 1.0), (1.0, 0.6)] }
    #windFade curve { points: [(0, 1.0), (0.3, 1.0), (0.7, 0.6), (1.0, 0.0)] }
    #windScale curve { points: [(0, 1.0), (0.3, 0.9), (1.0, 0.6)] }
    #splatterScale curve { points: [(0, 0.4), (0.05, 1.4), (0.15, 1.0), (0.5, 0.9), (1.0, 0.5)] }
    #splatterFade curve { points: [(0, 1.0), (0.4, 1.0), (0.7, 0.5), (1.0, 0.0)] }
    #wobbleOsc curve { points: [(0, 0), (0.1, -0.524), (0.3, 0.524), (0.5, -0.524), (0.7, 0.524), (0.9, -0.524), (1.0, 0)] }
    #wobbleEnv curve { easing: easeinoutcubic  points: [(0, 0), (1.0, 1.0)] }
    #wobbleRot curve { multiply: [wobbleOsc, wobbleEnv] }
}

// ─── Animated Paths ────────────────────────────────────

#dmgAnim animatedPath {
    path: floatUp
    type: time
    duration: 1.0
    0.0: alphaCurve: fadeOut, scaleCurve: growShrink
}

#healAnim animatedPath {
    path: floatUp
    type: time
    duration: 1.2
    0.0: alphaCurve: fadeOutSlow, scaleCurve: growShrink
}

#critAnim animatedPath {
    path: bounceUp
    type: time
    duration: 1.5
    0.0: alphaCurve: fadeOut, scaleCurve: critScale
}

#xpAnim animatedPath {
    path: floatUpRight
    type: time
    duration: 1.5
    0.0: alphaCurve: fadeOutSlow
}

#windAnim animatedPath {
    path: windDrift
    type: time
    duration: 1.8
    0.0: alphaCurve: windFade, scaleCurve: windScale
}

#splatterAnim animatedPath {
    path: splatter
    type: time
    duration: 1.0
    easing: easeOutCubic
    0.0: alphaCurve: splatterFade, scaleCurve: splatterScale
}

#wobbleAnim animatedPath {
    path: floatUp
    type: time
    duration: 1.5
    0.0: alphaCurve: fadeOut, scaleCurve: growShrink, rotationCurve: wobbleRot
}

// ─── Demo Layout ───────────────────────────────────────

#floatingTextDemo programmable() {
    pos: 40, 70

    text(exo2_16, "Floating Text Helper", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "AnimatedPath-driven floating text. Click anywhere in the area below to spawn text.", #aaaaaa, left, 700): 0, 30

    // Spawn area background
    bitmap(generated(color(700, 400, #222240))): 0, 70
    graphics(line(#333355, 1, 0, 0, 699, 0); line(#333355, 1, 699, 0, 699, 399); line(#333355, 1, 699, 399, 0, 399); line(#333355, 1, 0, 399, 0, 0);): 0, 70

    // Style selector
    text(m6x11, "Style:", #888888): 0, 482
    placeholder(generated(cross(140, 24, #FF0000)), builderParameter("styleDropdown")): 40, 478

    // Auto-spawn + Clear
    text(m6x11, "Auto-spawn:", #888888): 220, 482
    placeholder(generated(cross(24, 24, #FF0000)), builderParameter("chkAutoSpawn")): 300, 478
    placeholder(generated(cross(80, 24, #FF0000)), builderParameter("btnClear")): 340, 478

    #statusText(updatable) text(m6x11, "Active: 0  |  Total spawned: 0", #666666): 0, 520
}
`,fp=`version: 1.0

// Particles Demo — Basics
// Emission modes, lifetime, speed, size, fading
// Uses new angle units, direction constants, aliases, and named emit params

layouts {
    #positions list {
        point: 160, 280
        point: 400, 80
        point: 680, 280
        point: 940, 280
    }
}

#fire particles {
    count: 80
    emit: cone(dist: 10, distRand: 5, angle: up, angleSpread: 25deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 1.8
    speed: 60
    speedRand: 0.3
    gravity: 40
    gravityAngle: up
    size: 0.6
    sizeRand: 0.3
    fadeOut: 0.7
    fadeIn: 0.1
    colorStops: 0.0 #FF4400, 0.4 #FFAA00, 1.0 #FFFF88
    blendMode: add
}

#rain particles {
    count: 150
    emit: box(w: 150, h: 5, angle: down + 5deg, angleSpread: 5deg)
    tiles: file("spark.png")
    loop: true
    maxLife: 1.2
    lifeRand: 0.3
    speed: 300
    speedRand: 0.15
    size: 0.3
    sizeRand: 0.1
    fadeIn: 0.05
    fadeOut: 0.9
    colorStops: 0.0 #AACCFF, 1.0 #6688CC
    autoRotate: true
}

#sparkles particles {
    count: 50
    emit: circle(r: 60, rRand: 30, angle: 0deg, angleSpread: 0deg)
    tiles: file("star.png")
    loop: true
    maxLife: 2.0
    speed: 15
    speedRand: 0.5
    size: 0.4
    sizeRand: 0.3
    fadeIn: 0.2
    fadeOut: 0.6
    colorStops: 0.0 #FFFFFF, 0.5 #88DDFF, 1.0 #4488FF
    blendMode: add
    rotSpeed: 45deg
    rotSpeedRand: 0.5
}

#explosion particles {
    count: 60
    emit: point(dist: 0, distRand: 15)
    tiles: file("circle_hard.png") file("flare.png")
    loop: true
    maxLife: 0.8
    lifeRand: 0.3
    speed: 200
    speedRand: 0.5
    gravity: 150
    gravityAngle: down
    size: 0.5
    sizeRand: 0.4
    fadeIn: 0.0
    fadeOut: 0.4
    colorStops: 0.0 #FFFF88, 0.5 #FF4400, 1.0 #882200
    blendMode: add
    emitSync: 0.9
}

#basicsUI programmable() {
    text(m6x11, "Fire", #FF6622, center, 120): 120, 20
    text(m3x6, "named emit + colorStops", #888888, center, 180): 120, 36
    text(m6x11, "Rain", #88BBFF, center, 120): 380, 20
    text(m3x6, "box + direction expr", #888888, center, 180): 380, 36
    text(m6x11, "Sparkles", #88DDFF, center, 120): 640, 20
    text(m3x6, "circle + aliases", #888888, center, 180): 640, 36
    text(m6x11, "Explosion", #FF8844, center, 120): 900, 20
    text(m3x6, "direction constants", #888888, center, 180): 900, 36
}
`,mp=`version: 1.0

// Particles Demo — Bounds & Collision
// New bounds: combined syntax with box() and line()

layouts {
    #positions list {
        point: 160, 380
        point: 420, 380
        point: 680, 380
        point: 940, 380
    }
}

// Kill at boundaries — particles disappear at edges
#killBounds particles {
    count: 60
    emit: point(dist: 0, distRand: 30)
    tiles: file("dot.png")
    loop: true
    maxLife: 3.0
    speed: 80
    speedRand: 0.4
    size: 0.7
    sizeRand: 0.2
    fadeIn: 0.1
    fadeOut: 0.95
    colorStops: 0.0 #FF4444, 1.0 #FF8888
    blendMode: add
    bounds: kill, box(x: -80, y: -80, w: 160, h: 160)
}

// Bounce off walls with damping
#bounceBounds particles {
    count: 40
    emit: point(dist: 0, distRand: 20)
    tiles: file("circle_hard.png")
    loop: true
    maxLife: 4.0
    speed: 100
    speedRand: 0.3
    gravity: 80
    gravityAngle: down
    size: 0.5
    sizeRand: 0.2
    fadeIn: 0.05
    fadeOut: 0.9
    colorStops: 0.0 #44FF44, 1.0 #88FF88
    blendMode: add
    bounds: bounce(0.7), box(x: -80, y: -80, w: 160, h: 160)
}

// Wrap around — seamless teleportation
#wrapBounds particles {
    count: 50
    emit: cone(dist: 0, distRand: 10, angle: 45deg, angleSpread: 30deg)
    tiles: file("star.png")
    loop: true
    maxLife: 5.0
    speed: 50
    speedRand: 0.3
    size: 0.4
    sizeRand: 0.2
    fadeIn: 0.1
    fadeOut: 0.95
    colorStops: 0.0 #FFFF44, 1.0 #FFAA22
    blendMode: add
    bounds: wrap, box(x: -80, y: -80, w: 160, h: 160)
    rotSpeed: 60deg
}

// Line bounds — bounce off diagonal walls
#lineBounds particles {
    count: 40
    emit: point(dist: 0, distRand: 15)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 4.0
    speed: 70
    speedRand: 0.3
    gravity: 60
    gravityAngle: down
    size: 0.4
    sizeRand: 0.2
    fadeIn: 0.05
    fadeOut: 0.9
    colorStops: 0.0 #8844FF, 1.0 #CC88FF
    blendMode: add
    bounds: bounce(0.8), line(-80, 80, 80, 80), line(-80, -80, -80, 80), line(80, -80, -80, -80), line(80, 80, 80, -80)
}

#boundsUI programmable() {
    text(m6x11, "Kill", #FF4444, center, 120): 120, 20
    text(m3x6, "bounds: kill, box()", #888888, center, 160): 120, 36
    text(m6x11, "Bounce", #44FF44, center, 120): 380, 20
    text(m3x6, "bounds: bounce(), box()", #888888, center, 180): 380, 36
    text(m6x11, "Wrap", #FFFF44, center, 120): 640, 20
    text(m3x6, "bounds: wrap, box()", #888888, center, 160): 640, 36
    text(m6x11, "Line Bounds", #8844FF, center, 120): 900, 20
    text(m3x6, "bounds: bounce(), line()", #888888, center, 180): 900, 36
}
`,hp=`version: 1.0

// Particles Demo — Colors & Curves
// colorStops (new syntax), sizeCurve, velocityCurve with inline easings

layouts {
    #positions list {
        point: 160, 380
        point: 420, 380
        point: 680, 380
        point: 940, 380
    }
}

curves {
    #growShrink curve {
        points: [(0, 0.2), (0.3, 1.0), (1.0, 0.1)]
    }
    #pulse curve {
        points: [(0, 0.5), (0.25, 1.2), (0.5, 0.6), (0.75, 1.1), (1.0, 0.3)]
    }
    #slowdown curve {
        points: [(0, 1.0), (0.3, 0.5), (1.0, 0.05)]
    }
}

// Multi-segment color gradient: red -> yellow -> cyan -> blue
#rainbow particles {
    count: 80
    emit: cone(dist: 5, distRand: 3, angle: up, angleSpread: 20deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 2.5
    speed: 50
    speedRand: 0.2
    gravity: 20
    gravityAngle: up
    size: 0.5
    sizeRand: 0.2
    fadeIn: 0.1
    fadeOut: 0.8
    colorStops: 0.0 #FF2200, 0.33 #FFCC00, 0.66 #00FFCC, 1.0 #4444FF
    blendMode: add
}

// Size curve: grow then shrink using named curve
#sizeCurveDemo particles {
    count: 50
    emit: point(dist: 0, distRand: 10)
    tiles: file("ring.png")
    loop: true
    maxLife: 2.0
    speed: 40
    speedRand: 0.3
    size: 0.3
    sizeRand: 0.1
    fadeIn: 0.1
    fadeOut: 0.7
    colorStops: 0.0 #FFFFFF, 1.0 #FF88FF
    sizeCurve: growShrink
    blendMode: add
}

// Velocity curve: particles slow down over time
#velocityCurveDemo particles {
    count: 60
    emit: point(dist: 0, distRand: 20)
    tiles: file("dot.png")
    loop: true
    maxLife: 1.5
    speed: 120
    speedRand: 0.3
    size: 0.8
    sizeRand: 0.2
    fadeIn: 0.05
    fadeOut: 0.6
    colorStops: 0.0 #88FF88, 1.0 #228822
    velocityCurve: slowdown
}

// Pulsing size with easing color
#pulseDemo particles {
    count: 40
    emit: circle(r: 30, rRand: 10, angle: 0deg, angleSpread: 0deg)
    tiles: file("glow.png")
    loop: true
    maxLife: 2.0
    speed: 10
    speedRand: 0.5
    size: 0.4
    sizeRand: 0.2
    fadeIn: 0.15
    fadeOut: 0.7
    colorStops: 0.0 #FF00FF easeInQuad, 0.5 #00FFFF easeOutQuad, 1.0 #FFFF00
    sizeCurve: pulse
    blendMode: add
}

#colorsUI programmable() {
    text(m6x11, "Rainbow", #FFCC00, center, 120): 120, 20
    text(m3x6, "colorStops gradient", #888888, center, 120): 120, 36
    text(m6x11, "Size Curve", #FF88FF, center, 120): 380, 20
    text(m3x6, "grow + shrink", #888888, center, 120): 380, 36
    text(m6x11, "Velocity", #88FF88, center, 120): 640, 20
    text(m3x6, "slowdown curve", #888888, center, 120): 640, 36
    text(m6x11, "Pulse", #FF00FF, center, 120): 900, 20
    text(m3x6, "easing in colorStops", #888888, center, 120): 900, 36
}
`,gp=`version: 1.0

// Particles Demo — Full-screen tabs for particle feature exploration

#particlesDemo programmable() {
    pos: 0, 20

    placeholder(generated(cross(800, 40, #FF0000)), builderParameter("particleTabs")) {
        pos: 0, 70
        settings{tabButtonBuildName=>tab, tabPanel.width=>1280, tabPanel.height=>640, tabPanel.contentRoot=>contentArea}
    }

    #description(updatable) text(exo2_light_14, "", #aaaaaa, left, 1200): 20, 40
}
`,xp=`version: 1.0

// Particles Demo — Motion & Force Fields
// Direction constants, angle units, force fields

layouts {
    #positions list {
        point: 160, 380
        point: 420, 380
        point: 680, 380
        point: 940, 380
    }
}

// Central vortex swirl
#vortex particles {
    count: 100
    emit: circle(r: 80, rRand: 20, angle: 0deg, angleSpread: 0deg)
    tiles: file("dot.png")
    loop: true
    maxLife: 3.0
    speed: 5
    speedRand: 0.5
    size: 0.6
    sizeRand: 0.3
    fadeIn: 0.15
    fadeOut: 0.7
    colorStops: 0.0 #4488FF, 0.5 #FF44FF, 1.0 #44FFFF
    blendMode: add
    forceFields: [vortex(0, 0, 150, 200), attractor(0, 0, 30, 180)]
}

// Turbulence — chaotic swirling motion
#turbulence particles {
    count: 100
    emit: box(w: 160, h: 160, center: true, angle: 0deg, angleSpread: 0.5turn)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 2.5
    speed: 10
    speedRand: 0.5
    size: 0.4
    sizeRand: 0.3
    fadeIn: 0.1
    fadeOut: 0.6
    colorStops: 0.0 #FF8844, 0.5 #FFCC44, 1.0 #FF4488
    blendMode: add
    forceFields: [turbulence(120, 0.01, 2.0)]
}

// Attractor + repulsor battle
#pushPull particles {
    count: 80
    emit: box(w: 200, h: 200, center: true, angle: 0deg, angleSpread: 0.5turn)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 2.5
    speed: 30
    speedRand: 0.4
    size: 0.3
    sizeRand: 0.2
    fadeIn: 0.1
    fadeOut: 0.6
    colorStops: 0.0 #FF8844, 1.0 #44FF88
    blendMode: add
    forceFields: [attractor(-50, 0, 120, 200), repulsor(50, 0, 120, 200)]
}

// Heavy gravity fountain
#fountain particles {
    count: 60
    emit: cone(dist: 0, distRand: 5, angle: up, angleSpread: 15deg)
    tiles: file("circle_hard.png")
    loop: true
    maxLife: 2.0
    lifeRand: 0.2
    speed: 150
    speedRand: 0.2
    gravity: 200
    gravityAngle: down
    size: 0.4
    sizeRand: 0.2
    fadeIn: 0.05
    fadeOut: 0.8
    colorStops: 0.0 #4488FF, 0.5 #88CCFF, 1.0 #224488
    blendMode: add
}

#motionUI programmable() {
    text(m6x11, "Vortex", #8888FF, center, 120): 120, 20
    text(m3x6, "vortex + attractor", #888888, center, 120): 120, 36
    text(m6x11, "Turbulence", #999999, center, 120): 380, 20
    text(m3x6, "box(center: true)", #888888, center, 120): 380, 36
    text(m6x11, "Push/Pull", #FF8844, center, 120): 640, 20
    text(m3x6, "attractor + repulsor", #888888, center, 120): 640, 36
    text(m6x11, "Fountain", #4488FF, center, 120): 900, 20
    text(m3x6, "angle: up/down", #888888, center, 120): 900, 36
}
`,bp=`version: 1.0

// Particles Demo — Path Emission & PathGuide
// emit: path(), pathguide force field

layouts {
    #positions list {
        point: 160, 380
        point: 420, 380
        point: 680, 380
        point: 940, 380
    }
}

paths {
    #orbit path {
        arc(80, 360)
        close
    }
    #figure8 path {
        bezier(relative, 80, -60, 20, -80, 80, -20)
        bezier(relative, -80, 60, -20, 80, -80, 20)
        close
    }
    #wave path {
        wave(40, 80, 3)
    }
}

// Emit along circular path
#pathEmit particles {
    count: 60
    emit: path(orbit)
    tiles: file("dot.png")
    loop: true
    maxLife: 1.5
    speed: 15
    speedRand: 0.5
    size: 0.6
    sizeRand: 0.3
    fadeIn: 0.1
    fadeOut: 0.6
    colorStops: 0.0 #44FFFF, 1.0 #4444FF
    blendMode: add
}

// Emit along circle with tangent velocity — particles fly away fast
#pathTangent particles {
    count: 60
    emit: path(orbit, tangent)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 0.6
    speed: 180
    speedRand: 0.3
    size: 0.5
    sizeRand: 0.2
    fadeIn: 0.05
    fadeOut: 0.4
    colorStops: 0.0 #FF88FF, 1.0 #FF44AA
    blendMode: add
    autoRotate: true
}

// PathGuide force field — particles attracted to and flowing along circle
#pathGuideDemo particles {
    count: 100
    emit: cone(dist: 100, distRand: 5, angle: up, angleSpread: 25deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 3.0
    speed: 1
    speedRand: 0.5
    size: 0.35
    sizeRand: 0.2
    fadeIn: 0.15
    fadeOut: 0.7
    colorStops: 0.0 #88FF44, 0.5 #FFFF44, 1.0 #FF8844
    blendMode: add
    forceFields: [pathguide(orbit, 1000, 200, 650)]
}

// Emit along wave + flow along it
#waveStream particles {
    count: 70
    emit: path(wave, tangent)
    tiles: file("flare.png")
    loop: true
    maxLife: 2.0
    speed: 40
    speedRand: 0.3
    size: 0.2
    sizeRand: 0.15
    fadeIn: 0.1
    fadeOut: 0.6
    colorStops: 0.0 #FFFFFF, 0.5 #88AAFF, 1.0 #4466CC
    blendMode: add
    autoRotate: true
    forceFields: [pathguide(wave, 40, 30, 80)]
}

#pathsUI programmable() {
    text(m6x11, "Path Emit", #44FFFF, center, 120): 120, 20
    text(m3x6, "circle path", #888888, center, 120): 120, 36
    text(m6x11, "Tangent", #FF88FF, center, 120): 380, 20
    text(m3x6, "circle + tangent", #888888, center, 120): 380, 36
    text(m6x11, "PathGuide", #88FF44, center, 120): 640, 20
    text(m3x6, "attract to circle", #888888, center, 120): 640, 36
    text(m6x11, "Wave Stream", #88AAFF, center, 120): 900, 20
    text(m3x6, "emit + guide", #888888, center, 120): 900, 36
}
`,vp=`version: 1.0

// Particles Demo — Sub-Emitters
// onBirth, onDeath, onCollision triggers with spawning

layouts {
    #positions list {
        point: 320, 380
        point: 700, 380
    }
}

// Main firework — launches upward, spawns sparks on death
#fireworkMain particles {
    count: 8
    emit: cone(dist: 0, distRand: 5, angle: up, angleSpread: 10deg)
    tiles: file("circle_hard.png")
    loop: true
    maxLife: 1.0
    lifeRand: 0.2
    speed: 120
    speedRand: 0.2
    gravity: 100
    gravityAngle: down
    size: 0.4
    fadeIn: 0.0
    fadeOut: 0.8
    colorStops: 0.0 #FFFFFF, 1.0 #FFFF88
    blendMode: add
    emitSync: 0.1
    subEmitters: [{
        groupId: "fireworkBurst"
        trigger: ondeath
        probability: 1.0
        burstCount: 20
    }]
}

// Burst of sparks on firework death
#fireworkBurst particles {
    count: 0
    emit: point(dist: 0, distRand: 25)
    tiles: file("star.png") file("dot.png")
    loop: false
    maxLife: 1.2
    lifeRand: 0.3
    speed: 80
    speedRand: 0.5
    gravity: 60
    gravityAngle: down
    size: 0.3
    sizeRand: 0.3
    fadeIn: 0.0
    fadeOut: 0.5
    colorStops: 0.0 #FFFF44, 0.5 #FF4400, 1.0 #880000
    blendMode: add
}

// Bouncing ball that spawns sparks on collision
#bounceBall particles {
    count: 5
    emit: point(dist: 0, distRand: 10)
    tiles: file("circle_hard.png")
    loop: true
    maxLife: 5.0
    speed: 80
    speedRand: 0.3
    gravity: 120
    gravityAngle: down
    size: 0.6
    fadeIn: 0.0
    fadeOut: 0.95
    colorStops: 0.0 #44CCFF, 1.0 #44CCFF
    blendMode: add
    bounds: bounce(0.85), box(x: -120, y: -100, w: 240, h: 200)
    subEmitters: [{
        groupId: "bounceSparks"
        trigger: oncollision
        probability: 1.0
        burstCount: 5
    }]
}

// Sparks on bounce
#bounceSparks particles {
    count: 0
    emit: point(dist: 0, distRand: 8)
    tiles: file("dot.png")
    loop: false
    maxLife: 0.5
    speed: 40
    speedRand: 0.5
    gravity: 30
    gravityAngle: down
    size: 0.5
    sizeRand: 0.3
    fadeIn: 0.0
    fadeOut: 0.3
    colorStops: 0.0 #FFFFFF, 1.0 #44CCFF
    blendMode: add
}

#subEmittersUI programmable() {
    text(m6x11, "Fireworks", #FFFF44, center, 140): 280, 20
    text(m3x6, "onDeath spawns burst", #888888, center, 140): 280, 36
    text(m6x11, "Bounce Sparks", #44CCFF, center, 140): 660, 20
    text(m3x6, "onCollision spawns sparks", #888888, center, 160): 660, 36
}
`,wp=`version: 1.0

// Particles Demo
// Multiple particle effect presets: fire, sparkles, smoke

#fire particles {
    count: 80
    emit: cone(dist: 10, distRand: 5, angle: up, angleSpread: 25deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 1.8
    speed: 60
    speedRand: 0.3
    gravity: 40
    gravityAngle: up
    size: 0.6
    sizeRand: 0.3
    fadeOut: 0.7
    fadeIn: 0.1
    colorStops: 0.0 #FF4400, 0.4 #FFAA00, 1.0 #FF220044
    blendMode: add
}

#sparkles particles {
    count: 40
    emit: circle(r: 50, rRand: 30, angle: 0deg, angleSpread: 0.5turn)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 2.5
    speed: 20
    speedRand: 0.5
    gravity: 10
    gravityAngle: up
    size: 0.3
    sizeRand: 0.2
    fadeIn: 0.2
    fadeOut: 0.6
    colorStops: 0.0 #FFFFFF, 0.5 #88DDFF, 1.0 #4488FF00
    blendMode: add
}

#smoke particles {
    count: 60
    emit: cone(dist: 5, distRand: 3, angle: up, angleSpread: 15deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 3.0
    speed: 30
    speedRand: 0.4
    gravity: 15
    gravityAngle: up
    size: 0.8
    sizeRand: 0.4
    fadeIn: 0.3
    fadeOut: 0.5
    colorStops: 0.0 #888888, 0.5 #666666, 1.0 #44444400
    blendMode: alpha
}

#particlesDemo programmable() {
    text(exo2_16, "Particle Effects", #7fdbda, left, 400): 50, 80
    text(exo2_light_14, "Three particle presets: fire, sparkles, and smoke", #aaaaaa, left, 600): 50, 110

    // Labels under each particle display
    text(m6x11, "Fire", #FF4400, center, 100): 150, 500
    text(m6x11, "Sparkles", #88DDFF, center, 100): 500, 500
    text(m6x11, "Smoke", #888888, center, 100): 850, 500

    // Preset selector buttons
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnFire")) {
        pos: 50, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnSparkles")) {
        pos: 170, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnSmoke")) {
        pos: 290, 660
    }
}
`,yp=`version: 1.0

// Paths Demo
// Object follows defined paths using paths{} definitions

paths {
    #circuit path {
        forward(100)
        arc(80, 90)
        forward(150)
        arc(80, 90)
        forward(100)
        arc(80, 90)
        forward(150)
        arc(80, 90)
    }
    #star path {
        turn(0)
        forward(80)
        turn(144)
        forward(80)
        turn(144)
        forward(80)
        turn(144)
        forward(80)
        turn(144)
        forward(80)
    }
    #zigzag path {
        lineTo(60, -40)
        lineTo(60, 40)
        lineTo(60, -40)
        lineTo(60, 40)
        lineTo(60, -40)
        lineTo(60, 40)
    }
    #spiral path {
        spiral(20, 120, 720)
    }
    #waves path {
        wave(40, 80, 4)
    }
    #bezierLoop path {
        bezier(relative, 150, 0, 50, -120)
        bezier(relative, 150, 0, 50, 120)
        arc(60, 180)
        bezier(relative, -150, 0, -50, 120)
        bezier(relative, -150, 0, -50, -120)
        close
    }
}

#pathMarker bitmap(generated(color(12, 12, #7fdbda)), center);

#pathsDemo programmable() {
    text(exo2_16, "Path Animation", #7fdbda, left, 400): 50, 80
    text(exo2_light_14, "Objects follow defined paths. Select a path type below.", #aaaaaa, left, 600): 50, 110

    // Path display area
    bitmap(generated(color(800, 450, #1a1a2e))): 240, 140

    // Path name labels
    text(m6x11, "Circuit: forward + arc", #aaaaaa, left, 300): 50, 150
    text(m6x11, "Star: forward + turn", #aaaaaa, left, 300): 50, 170
    text(m6x11, "Zigzag: lineTo", #aaaaaa, left, 300): 50, 190
    text(m6x11, "Spiral: spiral", #aaaaaa, left, 300): 50, 210
    text(m6x11, "Waves: wave", #aaaaaa, left, 300): 50, 230
    text(m6x11, "Bezier: bezier + arc + close", #aaaaaa, left, 300): 50, 250

    // Speed label
    text(exo2_14, "Speed", #cccccc, left, 100): 50, 600

    // Speed slider
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("speedSlider")) {
        pos: 50, 620
    }

    // Path selector buttons
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnCircuit")) {
        pos: 50, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnStar")) {
        pos: 170, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnZigzag")) {
        pos: 290, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnSpiral")) {
        pos: 410, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnWaves")) {
        pos: 530, 660
    }
    placeholder(generated(cross(100, 24, #FF0000)), builderParameter("btnBezier")) {
        pos: 650, 660
    }
}

#panim animatedPath {
    path: circuit
    type: distance
    speed: 80
    0.0: event("start")
    1.0: event("end")
}
`,_p=`version: 1.0

// Screen Shake Demo
// Additive impact shake (bh.ui.ScreenShakeHelper). The #shakeStage point is the
// h2d target the helper shakes; buttons trigger different shake patterns.

#screenShakeDemo programmable() {
    pos: 40, 80

    text(exo2_16, "Screen Shake Helper", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "Additive impact shake — click a button to shake the stage below.", #aaaaaa, left, 700): 0, 30

    // The stage: this whole #point is shaken by ScreenShakeHelper
    #shakeStage point {
        pos: 80, 80
        ninepatch("ui", "Window_3x3_idle", 320, 200): 0, 0
        bitmap(generated(colorWithText(140, 56, #4a90a4, "IMPACT", white, exo2_16))): 90, 36
        bitmap(generated(color(48, 48, #cc4444))): 50, 130
        bitmap(generated(color(48, 48, #44cc44))): 136, 130
        bitmap(generated(color(48, 48, #4488ff))): 222, 130
    }

    // Triggers
    placeholder(generated(cross(150, 28, #FF0000)), builderParameter("btnLight")): 0, 320
    placeholder(generated(cross(150, 28, #FF0000)), builderParameter("btnHeavy")): 160, 320
    placeholder(generated(cross(180, 28, #FF0000)), builderParameter("btnRecoil")): 320, 320
    placeholder(generated(cross(180, 28, #FF0000)), builderParameter("btnLanding")): 510, 320
    placeholder(generated(cross(150, 28, #FF0000)), builderParameter("btnCurve")): 0, 358

    #shakeStatus(updatable) text(exo2_light_14, "Idle", #888888, left, 400): 170, 364
}
`,Sp=`version: 1.0

// Tab 4: Filters — Showcasing all .anim filter types applied to state animations

#filtersUI programmable() {

    // Reference (no filter)
    text(exo2_14, ".anim Filter Types", #7fdbda): 0, 0
    bitmap(generated(color(720, 1, #7fdbda33))): 0, 18

    text(m6x11, "No Filter", #888888): 10, 28
    bitmap(generated(color(64, 64, #222233))): 10, 42
    #filterNone stateanim("marine.anim", "idle", direction=>"r"): 42, 90

    // Row 1: tint, brightness, saturate, grayscale
    text(m6x11, "tint: #FF4444", #888888): 120, 28
    bitmap(generated(color(64, 64, #222233))): 120, 42
    #filterTint stateanim("marine.anim", "idle", direction=>"r"): 152, 90

    text(m6x11, "brightness: 1.5", #888888): 230, 28
    bitmap(generated(color(64, 64, #222233))): 230, 42
    #filterBrightness stateanim("marine.anim", "idle", direction=>"r"): 262, 90

    text(m6x11, "saturate: 0.0", #888888): 340, 28
    bitmap(generated(color(64, 64, #222233))): 340, 42
    #filterSaturate stateanim("marine.anim", "idle", direction=>"r"): 372, 90

    text(m6x11, "grayscale: 1.0", #888888): 450, 28
    bitmap(generated(color(64, 64, #222233))): 450, 42
    #filterGrayscale stateanim("marine.anim", "idle", direction=>"r"): 482, 90

    // Row 2: hue, outline, pixelOutline, replaceColor
    text(m6x11, "hue: 120 deg", #888888): 10, 115
    bitmap(generated(color(64, 64, #222233))): 10, 129
    #filterHue stateanim("marine.anim", "idle", direction=>"r"): 42, 177

    text(m6x11, "outline: 2, #FFFF00", #888888): 120, 115
    bitmap(generated(color(64, 64, #222233))): 120, 129
    #filterOutline stateanim("marine.anim", "idle", direction=>"r"): 152, 177

    text(m6x11, "pixelOutline: #00FF00", #888888): 230, 115
    bitmap(generated(color(64, 64, #222233))): 230, 129
    #filterPixelOutline stateanim("marine.anim", "idle", direction=>"r"): 262, 177

    text(m6x11, "replaceColor", #888888): 340, 115
    bitmap(generated(color(64, 64, #222233))): 340, 129
    #filterReplaceColor stateanim("marine.anim", "idle", direction=>"r"): 372, 177

    // Row 3: combined examples
    text(exo2_14, "Combined Filters", #7fdbda): 0, 205
    bitmap(generated(color(720, 1, #7fdbda33))): 0, 223

    text(m6x11, "tint + outline", #888888): 10, 233
    bitmap(generated(color(64, 64, #222233))): 10, 247
    #filterCombo1 stateanim("marine.anim", "idle", direction=>"r"): 42, 295

    text(m6x11, "grayscale + pixelOutline", #888888): 150, 233
    bitmap(generated(color(64, 64, #222233))): 150, 247
    #filterCombo2 stateanim("marine.anim", "idle", direction=>"r"): 182, 295

    text(m6x11, "hue + brightness", #888888): 310, 233
    bitmap(generated(color(64, 64, #222233))): 310, 247
    #filterCombo3 stateanim("marine.anim", "idle", direction=>"r"): 342, 295

    // Row 4: per-frame filter blinking
    text(exo2_14, "Per-frame Filters (Blinking)", #7fdbda): 0, 320
    bitmap(generated(color(720, 1, #7fdbda33))): 0, 338

    text(m6x11, "outline blink", #888888): 10, 348
    bitmap(generated(color(64, 64, #222233))): 10, 362
    stateanim("marine-blink.anim", "outline-blink"): 42, 410

    text(m6x11, "tint blink", #888888): 150, 348
    bitmap(generated(color(64, 64, #222233))): 150, 362
    stateanim("marine-blink.anim", "tint-blink"): 182, 410

    text(m6x11, "brightness blink", #888888): 310, 348
    bitmap(generated(color(64, 64, #222233))): 310, 362
    stateanim("marine-blink.anim", "brightness-blink"): 342, 410

    // .anim syntax reference
    text(exo2_14, ".anim Syntax", #7fdbda): 0, 440
    bitmap(generated(color(720, 1, #7fdbda33))): 0, 458

    text(m6x11, "animation idle {", #aaaaaa): 10, 473
    text(m6x11, "    filters {", #aaaaaa): 10, 485
    text(m6x11, "        tint: #FF4444", #7fdbda): 10, 497
    text(m6x11, "        brightness: 1.5", #7fdbda): 10, 509
    text(m6x11, "        @(state >= 3) outline: 2, #FFFF00", #7fdbda): 10, 521
    text(m6x11, "        @else pixelOutline: #00FF00", #7fdbda): 10, 533
    text(m6x11, "    }", #aaaaaa): 10, 545
    text(m6x11, "    playlist {", #aaaaaa): 10, 557
    text(m6x11, "        filter tint: #FF0000", #ff7f50): 10, 569
    text(m6x11, "        sheet: \\"marine_r_idle\\"", #aaaaaa): 10, 581
    text(m6x11, "        filter none", #ff7f50): 10, 593
    text(m6x11, "        sheet: \\"marine_r_stand\\"", #aaaaaa): 10, 605
    text(m6x11, "    }", #aaaaaa): 10, 617
    text(m6x11, "}", #aaaaaa): 10, 629
}
`,Fp=`version: 1.0

// Tab 1: State Animation Gallery
// Shows all animations organized by .anim file, highlighting the state selector concept

#galleryUI programmable() {

    // === Marine — direction: right ===
    text(exo2_14, "Marine  states: direction(l, r)  |  direction => r", #7fdbda): 0, 0
    bitmap(generated(color(560, 1, #7fdbda33))): 0, 18

    text(m6x11, "idle", #888888): 10, 28
    bitmap(generated(color(64, 64, #222233))): 10, 42
    stateanim("marine.anim", "idle", direction=>"r"): 42, 90

    text(m6x11, "stand", #888888): 90, 28
    bitmap(generated(color(64, 64, #222233))): 90, 42
    stateanim("marine.anim", "stand", direction=>"r"): 122, 90

    text(m6x11, "hit", #888888): 170, 28
    bitmap(generated(color(64, 64, #222233))): 170, 42
    stateanim("marine.anim", "hit", direction=>"r"): 202, 90

    text(m6x11, "killed", #888888): 250, 28
    bitmap(generated(color(64, 64, #222233))): 250, 42
    stateanim("marine.anim", "killed", direction=>"r"): 282, 90

    text(m6x11, "dead", #888888): 330, 28
    bitmap(generated(color(64, 64, #222233))): 330, 42
    stateanim("marine.anim", "dead", direction=>"r"): 362, 90

    text(m6x11, "dodge", #888888): 410, 28
    bitmap(generated(color(64, 64, #222233))): 410, 42
    stateanim("marine.anim", "dodge", direction=>"r"): 442, 90

    // Fire animations (row 2)
    text(m6x11, "fire-up", #888888): 490, 28
    bitmap(generated(color(64, 64, #222233))): 490, 42
    stateanim("marine.anim", "fire-up", direction=>"r"): 522, 90

    text(m6x11, "fire-down", #888888): 570, 28
    bitmap(generated(color(64, 64, #222233))): 570, 42
    stateanim("marine.anim", "fire-down", direction=>"r"): 602, 90

    text(m6x11, "fire-left", #888888): 650, 28
    bitmap(generated(color(64, 64, #222233))): 650, 42
    stateanim("marine.anim", "fire-left", direction=>"r"): 682, 90

    text(m6x11, "fire-right", #888888): 730, 28
    bitmap(generated(color(64, 64, #222233))): 730, 42
    stateanim("marine.anim", "fire-right", direction=>"r"): 762, 90

    // === Marine — direction: left ===
    text(exo2_14, "Marine  |  direction => l", #7fdbda): 0, 115
    bitmap(generated(color(560, 1, #7fdbda33))): 0, 133

    text(m6x11, "idle", #888888): 10, 143
    bitmap(generated(color(64, 64, #222233))): 10, 157
    stateanim("marine.anim", "idle", direction=>"l"): 42, 205

    text(m6x11, "stand", #888888): 90, 143
    bitmap(generated(color(64, 64, #222233))): 90, 157
    stateanim("marine.anim", "stand", direction=>"l"): 122, 205

    text(m6x11, "hit", #888888): 170, 143
    bitmap(generated(color(64, 64, #222233))): 170, 157
    stateanim("marine.anim", "hit", direction=>"l"): 202, 205

    text(m6x11, "killed", #888888): 250, 143
    bitmap(generated(color(64, 64, #222233))): 250, 157
    stateanim("marine.anim", "killed", direction=>"l"): 282, 205

    text(m6x11, "dead", #888888): 330, 143
    bitmap(generated(color(64, 64, #222233))): 330, 157
    stateanim("marine.anim", "dead", direction=>"l"): 362, 205

    text(m6x11, "dodge", #888888): 410, 143
    bitmap(generated(color(64, 64, #222233))): 410, 157
    stateanim("marine.anim", "dodge", direction=>"l"): 442, 205

    // === Turret (no direction state) ===
    text(exo2_14, "Turret  (no state selectors)", #7fdbda): 0, 230
    bitmap(generated(color(560, 1, #7fdbda33))): 0, 248

    text(m6x11, "idle", #888888): 10, 258
    bitmap(generated(color(64, 64, #222233))): 10, 272
    stateanim("turret.anim", "idle"): 42, 320

    text(m6x11, "shoot", #888888): 90, 258
    bitmap(generated(color(64, 64, #222233))): 90, 272
    stateanim("turret.anim", "shoot"): 122, 320

    text(m6x11, "hit", #888888): 170, 258
    bitmap(generated(color(64, 64, #222233))): 170, 272
    stateanim("turret.anim", "hit"): 202, 320

    text(m6x11, "explode", #888888): 250, 258
    bitmap(generated(color(64, 64, #222233))): 250, 272
    stateAnim construct("explode",
        "explode" => sheet "crew2", Turret_Explode_SW, 16, loop
    ): 282, 320

    text(m6x11, "destroyed", #888888): 330, 258
    bitmap(generated(color(64, 64, #222233))): 330, 272
    stateAnim construct("destroyed",
        "destroyed" => sheet "crew2", Turret_Destroyed_SW, 1, loop
    ): 362, 320

    // === Shield (direction state) ===
    text(exo2_14, "Shield  states: direction(l, r)", #7fdbda): 0, 345
    bitmap(generated(color(560, 1, #7fdbda33))): 0, 363

    text(m6x11, "idle_0 (R)", #888888): 10, 373
    bitmap(generated(color(64, 64, #222233))): 10, 387
    stateanim("shield.anim", "idle_0", direction=>"r"): 42, 435

    text(m6x11, "idle_0 (L)", #888888): 90, 373
    bitmap(generated(color(64, 64, #222233))): 90, 387
    stateanim("shield.anim", "idle_0", direction=>"l"): 122, 435

    text(m6x11, "idle_1 (R)", #888888): 170, 373
    bitmap(generated(color(64, 64, #222233))): 170, 387
    stateanim("shield.anim", "idle_1", direction=>"r"): 202, 435

    text(m6x11, "impact (R)", #888888): 250, 373
    bitmap(generated(color(64, 64, #222233))): 250, 387
    stateanim("shield.anim", "impact", direction=>"r"): 282, 435

    // === Arrows (no direction state) ===
    text(exo2_14, "Arrows  (no state selectors)", #7fdbda): 0, 460
    bitmap(generated(color(560, 1, #7fdbda33))): 0, 478

    text(m6x11, "dir0", #888888): 10, 488
    stateanim("arrows.anim", "dir0"): 42, 548

    text(m6x11, "dir1", #888888): 90, 488
    stateanim("arrows.anim", "dir1"): 122, 548

    text(m6x11, "dir2", #888888): 170, 488
    stateanim("arrows.anim", "dir2"): 202, 548

    text(m6x11, "dir3", #888888): 250, 488
    stateanim("arrows.anim", "dir3"): 282, 548

    text(m6x11, "dir4", #888888): 330, 488
    stateanim("arrows.anim", "dir4"): 362, 548

    text(m6x11, "dir5", #888888): 410, 488
    stateanim("arrows.anim", "dir5"): 442, 548
}
`,kp=`version: 1.0

// Tab 2: Interactive — Externally driven animation control

#interactiveUI programmable() {

    // Left: animation preview area
    text(exo2_14, "Animation Preview", #7fdbda): 20, 0
    bitmap(generated(color(240, 1, #7fdbda33))): 20, 18
    bitmap(generated(color(200, 200, #1a1a2e))): 20, 30

    // Named state anims — extracted in Haxe via getSingleItemByName().asStateAnim()
    #previewR stateanim("marine.anim", "idle", direction=>"r"): 120, 180
    #previewL stateanim("marine.anim", "idle", direction=>"l"): 120, 180

    // Right: controls
    text(exo2_14, "Controls", #7fdbda): 260, 0
    bitmap(generated(color(400, 1, #7fdbda33))): 260, 18

    // Speed
    text(m6x11, "Speed:", #aaaaaa): 260, 248
    placeholder(generated(cross(200, 16, #FF0000)), builderParameter("speedSlider")) {
        pos: 320, 244
        settings{size:int=>200}
    }
    #speedValue(updatable) text(m6x11, "100%", #7fdbda, left, 60): 540, 248

    // Externally driven toggle
    text(m6x11, "Ext. Driven:", #aaaaaa): 260, 278
    placeholder(generated(cross(16, 16, #FF0000)), builderParameter("extDrivenChk")) {
        pos: 360, 274
    }

    // Pause toggle
    text(m6x11, "Paused:", #aaaaaa): 450, 278
    placeholder(generated(cross(16, 16, #FF0000)), builderParameter("pauseChk")) {
        pos: 520, 274
    }

    // Progress scrubber (for externally driven mode)
    text(m6x11, "Progress:", #aaaaaa): 260, 308
    placeholder(generated(cross(200, 16, #FF0000)), builderParameter("progressSlider")) {
        pos: 340, 304
        settings{size:int=>200}
    }
    #progressValue(updatable) text(m6x11, "0%", #7fdbda, left, 60): 560, 308

    // State selector attribute
    text(m6x11, "direction =>", #aaaaaa): 260, 338
    placeholder(generated(cross(16, 16, #FF0000)), builderParameter("leftChk")) {
        pos: 360, 334
    }
    #dirValue(updatable) text(m6x11, "r", #7fdbda, left, 40): 390, 338

    // Metadata panel
    text(exo2_14, "Metadata", #7fdbda): 260, 380
    bitmap(generated(color(400, 1, #7fdbda33))): 260, 398
    ninepatch("ui", "Window_3x3_idle", 380, 160): 260, 410

    text(m6x11, "Animation:", #aaaaaa): 275, 425
    #infoName(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 425

    text(m6x11, "FPS:", #aaaaaa): 275, 445
    #infoFps(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 445

    text(m6x11, "Frame Count:", #aaaaaa): 275, 465
    #infoFrames(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 465

    text(m6x11, "Loop Type:", #aaaaaa): 275, 485
    #infoLoop(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 485

    text(m6x11, "Current Frame:", #aaaaaa): 275, 505
    #infoCurrentFrame(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 505

    text(m6x11, "Finished:", #aaaaaa): 275, 525
    #infoFinished(updatable) text(m6x11, "-", #7fdbda, left, 240): 380, 525
}
`,Cp=`version: 1.0

// Tab 3: Points & Events — Extra point visualization and animation event log

#pointsUI programmable() {

    // Left: animation preview with point overlay
    text(exo2_14, "Extra Points Visualization", #7fdbda): 20, 0
    bitmap(generated(color(240, 1, #7fdbda33))): 20, 18
    bitmap(generated(color(200, 200, #1a1a2e))): 20, 30

    // Named state anims — marine and shield have direction(l,r), turret and arrows have no state selectors
    #marineR stateanim("marine.anim", "idle", direction=>"r"): 120, 180
    #marineL stateanim("marine.anim", "idle", direction=>"l"): 120, 180
    #shieldR stateanim("shield.anim", "idle_0", direction=>"r"): 120, 180
    #shieldL stateanim("shield.anim", "idle_0", direction=>"l"): 120, 180
    #turret stateanim("turret.anim", "idle"): 120, 180
    #arrows stateanim("arrows.anim", "dir0"): 120, 180

    // Right: controls
    text(exo2_14, "Controls", #7fdbda): 260, 0
    bitmap(generated(color(400, 1, #7fdbda33))): 260, 18

    // State selector attribute
    text(m6x11, "direction =>", #aaaaaa): 260, 35
    placeholder(generated(cross(16, 16, #FF0000)), builderParameter("ptsLeftChk")) {
        pos: 360, 31
    }
    #ptsDirValue(updatable) text(m6x11, "r", #7fdbda, left, 40): 390, 35

    // Point Coordinates panel
    text(exo2_14, "Point Coordinates", #7fdbda): 260, 190
    bitmap(generated(color(400, 1, #7fdbda33))): 260, 208
    ninepatch("ui", "Window_3x3_idle", 380, 130): 260, 220

    #pointInfo0(updatable) text(m6x11, "", #ff7f50, left, 340): 275, 235
    #pointInfo1(updatable) text(m6x11, "", #ff7f50, left, 340): 275, 255
    #pointInfo2(updatable) text(m6x11, "", #ff7f50, left, 340): 275, 275
    #pointInfo3(updatable) text(m6x11, "", #ff7f50, left, 340): 275, 295
    #pointInfo4(updatable) text(m6x11, "", #ff7f50, left, 340): 275, 315

    // Event Log panel
    text(exo2_14, "Event Log", #7fdbda): 260, 365
    bitmap(generated(color(400, 1, #7fdbda33))): 260, 383
    ninepatch("ui", "Window_3x3_idle", 380, 170): 260, 395

    #eventLog0(updatable) text(m6x11, "", #4caf50, left, 340): 275, 410
    #eventLog1(updatable) text(m6x11, "", #4caf50, left, 340): 275, 430
    #eventLog2(updatable) text(m6x11, "", #4caf50, left, 340): 275, 450
    #eventLog3(updatable) text(m6x11, "", #4caf50, left, 340): 275, 470
    #eventLog4(updatable) text(m6x11, "", #4caf50, left, 340): 275, 490
    #eventLog5(updatable) text(m6x11, "", #4caf50, left, 340): 275, 510
    #eventLog6(updatable) text(m6x11, "", #4caf50, left, 340): 275, 530
    #eventLog7(updatable) text(m6x11, "", #4caf50, left, 340): 275, 550
}
`,$p=`version: 1.0

// State Animation Demo — Interactive tab-based exploration of .anim state machines

#stateAnimDemo programmable() {
    pos: 0, 20

    placeholder(generated(cross(800, 40, #FF0000)), builderParameter("animTabs")) {
        pos: 0, 60
        settings{tabButtonBuildName=>tab, tabPanel.width=>1280, tabPanel.height=>640, tabPanel.contentRoot=>contentArea}
    }

    #description(updatable) text(exo2_light_14, "", #aaaaaa, left, 1200): 20, 40
}
`,Pp=`version: 1.0

// Transition Declarations Demo
// Animate parameter changes with transition {} blocks in programmables.
// When a parameter with a declared transition changes, visibility animates
// via TweenManager instead of snapping instantly.

// ─── Layout shell ───────────────────────────────────────

#transitionsDemo programmable() {
    pos: 40, 70

    text(exo2_16, "Crossfade vs Instant", #7fdbda): 0, 0
    text(exo2_light_14, "Both boxes switch between 3 color states. Left uses crossfade, right snaps instantly.", #aaaaaa, left, 700): 0, 22

    placeholder(generated(cross(140, 100, white)), builderParameter("crossfadeBox")): 0, 55
    text(m6x11, "crossfade(0.2)", #888888): 0, 160

    placeholder(generated(cross(140, 100, white)), builderParameter("instantBox")): 160, 55
    text(m6x11, "instant (no transition)", #888888): 160, 160

    placeholder(generated(cross(100, 30, white)), builderParameter("btnNormal")): 320, 55
    placeholder(generated(cross(100, 30, white)), builderParameter("btnHover")): 320, 90
    placeholder(generated(cross(100, 30, white)), builderParameter("btnPressed")): 320, 125

    // ─── FlipX ──────────────────────────────────────────

    text(exo2_16, "FlipX", #7fdbda): 0, 190
    text(exo2_light_14, "Flip animation on bool toggle.", #aaaaaa, left, 300): 0, 210

    placeholder(generated(cross(80, 80, white)), builderParameter("flipBox")): 0, 235
    text(m6x11, "flipX(0.15)", #888888): 0, 320
    placeholder(generated(cross(100, 30, white)), builderParameter("btnFlip")): 0, 340

    // ─── Fade ───────────────────────────────────────────

    text(exo2_16, "Fade", #7fdbda): 0, 385
    text(exo2_light_14, "Alpha fade in/out on toggle.", #aaaaaa, left, 300): 0, 405

    placeholder(generated(cross(120, 60, white)), builderParameter("fadeBox")): 0, 430
    text(m6x11, "fade(0.3)", #888888): 0, 495
    placeholder(generated(cross(100, 30, white)), builderParameter("btnFade")): 0, 515

    // ─── Slide ──────────────────────────────────────────

    text(exo2_16, "Slide", #7fdbda): 350, 190
    text(exo2_light_14, "Slide with different directions and distances.", #aaaaaa, left, 400): 350, 210

    placeholder(generated(cross(60, 40, white)), builderParameter("slideLeft")): 350, 240
    text(m6x11, "left 20px", #888888): 350, 285
    placeholder(generated(cross(60, 40, white)), builderParameter("slideRight")): 430, 240
    text(m6x11, "right 50px", #888888): 430, 285
    placeholder(generated(cross(60, 40, white)), builderParameter("slideUp")): 510, 240
    text(m6x11, "up 80px", #888888): 510, 285
    placeholder(generated(cross(60, 40, white)), builderParameter("slideDown")): 590, 240
    text(m6x11, "down 120px", #888888): 590, 285

    placeholder(generated(cross(100, 30, white)), builderParameter("btnSlide")): 350, 310

    // ─── FlipY ──────────────────────────────────────────

    text(exo2_16, "FlipY", #7fdbda): 350, 350
    text(exo2_light_14, "Vertical flip on bool toggle.", #aaaaaa, left, 400): 350, 370

    placeholder(generated(cross(80, 80, white)), builderParameter("flipYBox")): 350, 395
    text(m6x11, "flipY(0.2)", #888888): 350, 480
    placeholder(generated(cross(100, 30, white)), builderParameter("btnFlipY")): 350, 500

    // ─── Status ─────────────────────────────────────────

    #statusText text(exo2_light_14, "Click buttons to trigger transitions", #666666, left, 700): 0, 560
}

// ─── Crossfade demo ─────────────────────────────────────

#crossfadeBox programmable(status:[normal,hover,pressed]=normal) {
    transition {
        status: crossfade(0.2, easeOutQuad)
    }
    @(status => normal) bitmap(generated(color(140, 100, #4466aa))): 0, 0
    @(status => normal) text(m6x11, "Normal", #ffffff): 50, 42
    @(status => hover) bitmap(generated(color(140, 100, #66aa44))): 0, 0
    @(status => hover) text(m6x11, "Hover", #ffffff): 52, 42
    @(status => pressed) bitmap(generated(color(140, 100, #aa4444))): 0, 0
    @(status => pressed) text(m6x11, "Pressed", #ffffff): 46, 42
}

#instantBox programmable(status:[normal,hover,pressed]=normal) {
    @(status => normal) bitmap(generated(color(140, 100, #4466aa))): 0, 0
    @(status => normal) text(m6x11, "Normal", #ffffff): 50, 42
    @(status => hover) bitmap(generated(color(140, 100, #66aa44))): 0, 0
    @(status => hover) text(m6x11, "Hover", #ffffff): 52, 42
    @(status => pressed) bitmap(generated(color(140, 100, #aa4444))): 0, 0
    @(status => pressed) text(m6x11, "Pressed", #ffffff): 46, 42
}

// ─── FlipX demo ─────────────────────────────────────────

#flipBox programmable(checked:bool=false) {
    transition {
        checked: flipX(0.15, easeOutQuad)
    }
    @(checked => false) bitmap(generated(color(80, 80, #666666))): 0, 0
    @(checked => false) text(m6x11, "OFF", #cccccc): 28, 34
    @(checked => true) bitmap(generated(color(80, 80, #44cc44))): 0, 0
    @(checked => true) text(m6x11, "ON", #ffffff): 30, 34
}

// ─── Fade demo ──────────────────────────────────────────

#fadeBox programmable(show:bool=true) {
    transition {
        show: fade(0.3, easeOutCubic)
    }
    @(show => true) bitmap(generated(color(120, 60, #cc8844))): 0, 0
    @(show => true) text(m6x11, "Visible", #ffffff): 38, 22
}

// ─── Slide demos ────────────────────────────────────────

#slideLeftBox programmable(show:bool=true) {
    transition { show: slide(left, 0.25, 20, easeOutCubic) }
    @(show => true) bitmap(generated(color(60, 40, #8844aa))): 0, 0
}

#slideRightBox programmable(show:bool=true) {
    transition { show: slide(right, 0.25, easeOutCubic) }
    @(show => true) bitmap(generated(color(60, 40, #4488aa))): 0, 0
}

#slideUpBox programmable(show:bool=true) {
    transition { show: slide(up, 0.3, 80, easeOutCubic) }
    @(show => true) bitmap(generated(color(60, 40, #44aa88))): 0, 0
}

#slideDownBox programmable(show:bool=true) {
    transition { show: slide(down, 0.4, 120, easeOutBack) }
    @(show => true) bitmap(generated(color(60, 40, #aa8844))): 0, 0
}

// ─── FlipY demo ─────────────────────────────────────────

#flipYBox programmable(checked:bool=false) {
    transition {
        checked: flipY(0.2, easeOutQuad)
    }
    @(checked => false) bitmap(generated(color(80, 80, #555577))): 0, 0
    @(checked => false) text(m6x11, "A", #cccccc): 34, 34
    @(checked => true) bitmap(generated(color(80, 80, #7755aa))): 0, 0
    @(checked => true) text(m6x11, "B", #ffffff): 34, 34
}
`,Tp=`version: 1.0

// Autotile Terrain Demo
// Paint dirt onto grass. The same grid is rendered with either autotile format:
//   corner - 16-tile corner set on a dual grid (one tile per grid corner). This tileset's
//            dirt patch IS a corner set, so every shape renders cleanly.
//   blob47 - one tile per cell from its 8 neighbours, using the tileset's larger dirt
//            collection (caps, 1-wide strips, junctions) - 35 of the 47 tiles exist.
//   cross  - one tile per cell from its 8 neighbours, 13 pieces: the same dirt patch.
//   connect16 - one tile per cell from its 4 sides: a road (Kenney's Sci-Fi roads).
// The screen writes each tile's index over it and says how the one under the mouse is picked,
// with the engine's own functions (bh.base.Autotile).
// Tileset: Minifantasy - Forgotten Plains by Krishna Palacio; roads: Kenney (CC0)

// Grass under the terrain: a few plain-grass variants of the same tileset
#fp atlas2("Tileset/Minifantasy_ForgottenPlainsTiles.png") {
    grass: 32, 24, 8, 8, index: 0
    grass: 32, 24, 8, 8, index: 1
    grass: 32, 40, 8, 8, index: 2
    grass: 32, 24, 8, 8, index: 3
    grass: 32, 48, 8, 8, index: 4
    grass: 32, 32, 8, 8, index: 5
}

// Dirt patch region [56, 24, 24, 40] = 3x5 tiles:
//   [0] NW outer [1] N edge [2] NE outer / [3] W edge [4] center [5] E edge /
//   [6] SW outer [7] S edge [8] SE outer / [9] inner NW [10] inner NE [11] diagonal NW+SE /
//   [12] inner SW [13] inner SE [14] diagonal NE+SW

// Corner index = dirt cells around a grid corner: NW 1 + NE 2 + SW 4 + SE 8
#dirtCorner autotile {
    format: corner
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [56, 24, 24, 40]
    mapping: [
        1:8,    // NW            -> SE outer (dirt top-left)
        2:6,    // NE            -> SW outer (dirt top-right)
        3:7,    // NW+NE         -> S edge
        4:2,    // SW            -> NE outer (dirt bottom-left)
        5:5,    // NW+SW         -> E edge
        6:11,   // NE+SW         -> diagonal
        7:13,   // all but SE    -> inner SE
        8:0,    // SE            -> NW outer (dirt bottom-right)
        9:14,   // NW+SE         -> diagonal
        10:3,   // NE+SE         -> W edge
        11:12,  // all but SW    -> inner SW
        12:1,   // SW+SE         -> N edge
        13:10,  // all but NE    -> inner NE
        14:9,   // all but NW    -> inner NW
        15:4    // all four      -> center
    ]
}

// blob47 uses the tileset's full dirt collection: region [8, 8, 80, 96] (10 columns, index =
// row * 10 + column) holds the patch above plus an isolated blob, strip caps, 1-wide strips and
// 1-wide corners / T-junctions / cross. 35 of the 47 blob47 indices have an exact tile; the other
// 12 (an edge plus an inner notch, or three notches) use the closest mapped tile.
#dirtBlob47 autotile {
    format: blob47
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [8, 8, 80, 96]
    allowPartialMapping: true
    // blob47 index (which neighbours are dirt) -> region tile
    mapping: [
        0:4,     // isolated               -> single blob
        1:115,   // N only                 -> vertical strip, bottom cap
        2:86,    // E only                 -> horizontal strip, left cap
        3:116,   // N+E                    -> 1-wide corner
        4:46,    // N+NE+E                 -> patch SW outer
        5:95,    // S only                 -> vertical strip, top cap
        6:105,   // N+S                    -> vertical strip
        7:96,    // E+S                    -> 1-wide corner
        8:106,   // N+E+S                  -> 1-wide T
        10:26,   // E+SE+S                 -> patch NW outer
        12:36,   // N+NE+E+SE+S            -> patch W edge
        13:88,   // W only                 -> horizontal strip, right cap
        14:118,  // N+W                    -> 1-wide corner
        15:87,   // E+W                    -> horizontal strip
        16:117,  // N+E+W                  -> 1-wide T
        18:98,   // S+W                    -> 1-wide corner
        19:108,  // N+S+W                  -> 1-wide T
        20:97,   // E+S+W                  -> 1-wide T
        21:107,  // N+E+S+W, no diagonals  -> 1-wide cross
        25:101,  // all but NW, SW         -> junction, notches W
        26:28,   // S+SW+W                 -> patch NE outer
        30:58,   // all but NW, SE         -> diagonal notches
        31:27,   // E+SE+S+SW+W            -> patch N edge
        32:92,   // all but NE, NW         -> junction, notches N
        33:56,   // all but NW             -> inner NW
        34:48,   // N+W+NW                 -> patch SE outer
        36:47,   // N+NE+E+W+NW            -> patch S edge
        39:112,  // all but SE, SW         -> junction, notches S
        40:68,   // all but NE, SW         -> diagonal notches
        41:66,   // all but SW             -> inner SW
        42:38,   // N+S+SW+W+NW            -> patch E edge
        43:103,  // all but NE, SE         -> junction, notches E
        44:67,   // all but SE             -> inner SE
        45:57,   // all but NE             -> inner NE
        46:37    // all neighbours         -> patch center
    ]
}

// cross reads a cell's 8 neighbours into 13 pieces (4 edges, the centre, 4 outer and 4 inner
// corners): the same dirt patch, each cross index -> its patch tile. A 1-wide strip or a lone cell
// has no piece of its own and takes the closest.
#dirtCross autotile {
    format: cross
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [56, 24, 24, 40]
    mapping: [0: 1, 1: 3, 2: 4, 3: 5, 4: 7, 5: 0, 6: 2, 7: 6, 8: 8, 9: 10, 10: 9, 11: 13, 12: 12]
}

// connect16 reads a cell's 4 sides (N 1, E 2, S 4, W 8): a road joining its neighbours.
// Kenney's Sci-Fi roads (CC0), 64px tiles drawn at the demo's cell size.
#road autotile {
    format: connect16
    tileSize: 64
    file: "kenney/scifi-roads.png"
    allowPartialMapping: true
    mapping: [1: 13, 2: 12, 3: 10, 4: 14, 5: 0, 6: 5, 7: 9, 8: 7, 9: 11, 10: 1, 11: 4, 12: 6, 13: 8, 14: 3, 15: 2]
}

#autotileDemo programmable() {
    pos: 50, 80

    // Title
    text(exo2_16, "Autotile Lab", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 400): 240, 4
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Buttons
    placeholder(generated(cross(80, 20, white)), builderParameter("randomizeBtn")) {
        pos: 0, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("clearBtn")) {
        pos: 90, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // Brush
    text(exo2_14, "Brush:", #aaaaaa): 190, 38
    placeholder(generated(cross(30, 26, white)), builderParameter("dirtBtn")) {
        pos: 245, 32
        settings{color=>#8B5A2B, width:int=>30, height:int=>26}
    }
    placeholder(generated(cross(30, 26, white)), builderParameter("grassBtn")) {
        pos: 285, 32
        settings{color=>#6FA430, width:int=>30, height:int=>26}
    }

    // Format
    text(exo2_14, "Format:", #aaaaaa): 335, 38
    placeholder(generated(cross(70, 20, white)), builderParameter("cornerBtn")) {
        pos: 395, 30
        settings{width:int=>70, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(70, 20, white)), builderParameter("blob47Btn")) {
        pos: 470, 30
        settings{width:int=>70, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(70, 20, white)), builderParameter("crossBtn")) {
        pos: 545, 30
        settings{width:int=>70, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(70, 20, white)), builderParameter("roadBtn")) {
        pos: 620, 30
        settings{width:int=>70, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    // Each tile's index written over it
    placeholder(generated(cross(80, 20, white)), builderParameter("labelsBtn")) {
        pos: 710, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // Map: grass background (26x18 cells, 8px tiles at 3x) baked into one TileGroup
    point {
        pos: 0, 70
        @scale(3) tileGroup {
            repeatable2d($gx, $gy, step(26, dx: 8), step(18, dy: 8)) {
                bitmap(sheet("fp", "grass", ($gx * 7 + $gy * 13) % 6)): 0, 0
            }
        }
    }

    // Map container - autotile TileGroup goes here
    #mapContainer(updatable) point: 0, 70

    // Instructions
    text(exo2_light_14, "Click or drag to paint | Pick a brush and a format above | Move over the map to see how a tile is picked", #666666): 0, 525

    // The format shown, and how the tile under the mouse is picked
    #formatTitle(updatable) text(exo2_14, "", #7fdbda): 660, 70
    #formatNotes(updatable) text(exo2_light_14, "", #aaaaaa, left, 220): 660, 90
    text(exo2_14, "Under the mouse", #7fdbda): 660, 290
    #readoutText(updatable) text(exo2_light_14, "", #aaaaaa, left, 220): 660, 310
}
`,Rp=`version: 1.0

// Battle HUD — 3 visual styles, same parameter interface
// Demonstrates that UI can change considerably without changing the driving code

// ════════════════════════════════════════════════════
// STANDARD VARIANT — vector graphics bars
// ════════════════════════════════════════════════════

// ── HP bar: green/yellow/red based on HP%, white trail for recent damage ──
#hpBar programmable(hp:uint=100, maxHp:uint=100, trail:float=100) {
    graphics(rect(#1a1a1a, filled, 310, 20): 0, 0): 0, 0
    @(trail > 0) graphics(rect(#dddddd, filled, $trail * 310 / $maxHp, 20): 0, 0): 0, 0
    @(hp => 1..25) graphics(rect(#cc3322, filled, $hp * 310 / $maxHp, 20): 0, 0): 0, 0
    @(hp => 26..60) graphics(rect(#eecc00, filled, $hp * 310 / $maxHp, 20): 0, 0): 0, 0
    @(hp => 61..100) graphics(rect(#44cc44, filled, $hp * 310 / $maxHp, 20): 0, 0): 0, 0
    text(exo2_14, '\${$hp} / \${$maxHp}', #ffffff, center, 310): 0, 2
}

// ── MP bar: blue normally, reddish when low ──
#mpBar programmable(mp:uint=50, maxMp:uint=50, trail:float=50) {
    graphics(rect(#1a1a1a, filled, 310, 20): 0, 0): 0, 0
    @(trail > 0) graphics(rect(#88bbdd, filled, $trail * 310 / $maxMp, 20): 0, 0): 0, 0
    @(mp => 1..12) graphics(rect(#993388, filled, $mp * 310 / $maxMp, 20): 0, 0): 0, 0
    @(mp => 13..50) graphics(rect(#2196f3, filled, $mp * 310 / $maxMp, 20): 0, 0): 0, 0
    text(exo2_14, '\${$mp} / \${$maxMp}', #ffffff, center, 310): 0, 2
}

// ── Standard HUD layout ──
#battleHudDemo programmable(
    hp:uint=100, maxHp:uint=100, hpTrail:float=100,
    mp:uint=50, maxMp:uint=50, mpTrail:float=50,
    dead:uint=1
) {
    pos: 50, 60

    text(exo2_16, 'Standard HUD', #7fdbda): 0, 0
    graphics(rect(#7fdbda33, filled, 400, 1): 0, 0): 0, 22

    @(dead => 1) apply {
        filter: grayscale(1.0)
    }

    ninepatch("ui", "Window_3x3_idle", 400, 160): 0, 40

    text(exo2_16, "HERO", #4caf50): 20, 55
    text(exo2_20, "Aethon", #ffffff, left, 350): 20, 76

    text(exo2_14, "HP", #ff4444): 20, 108
    dynamicRef(hpBar, hp=>$hp, maxHp=>$maxHp, trail=>$hpTrail): 55, 106

    text(exo2_14, "MP", #4488cc): 20, 140
    dynamicRef(mpBar, mp=>$mp, maxMp=>$maxMp, trail=>$mpTrail): 55, 138

    @(dead > 0) text(exo2_20, "DEAD", #ff4444, center, 360): 20, 170

    text(exo2_light_14, "Vector graphics bars (graphics rect).", #666666): 0, 215
}

// ════════════════════════════════════════════════════
// PIXEL ART VARIANT — pixels() primitives at 4× scale
// ════════════════════════════════════════════════════

// ── Pixel HP bar (34×7 px at 4× = 136×28 display) ──
#pixelHpBar programmable(hp:uint=100, maxHp:uint=100, trail:float=100) {
    pixels (
        filledRect 1, 1, 32, 5, #111111
        rect 0, 0, 34, 7, #555555
    ) {
        scale: 4
    }
    @(trail > 0) pixels (
        filledRect 1, 1, $trail * 32 / $maxHp, 5, #dddddd
    ) {
        scale: 4
    }
    @(hp => 1..25) pixels (
        filledRect 1, 1, ($hp * 32) / $maxHp, 5, #cc3322
    ) {
        scale: 4
    }
    @(hp => 26..60) pixels (
        filledRect 1, 1, ($hp * 32) / $maxHp, 5, #eecc00
    ) {
        scale: 4
    }
    @(hp => 61..100) pixels (
        filledRect 1, 1, ($hp * 32) / $maxHp, 5, #44cc44
    ) {
        scale: 4
    }
}

// ── Pixel MP bar ──
#pixelMpBar programmable(mp:uint=50, maxMp:uint=50, trail:float=50) {
    pixels (
        filledRect 1, 1, 32, 5, #111111
        rect 0, 0, 34, 7, #444466
    ) {
        scale: 4
    }
    @(trail > 0) pixels (
        filledRect 1, 1, $trail * 32 / $maxMp, 5, #88bbdd
    ) {
        scale: 4
    }
    @(mp => 1..12) pixels (
        filledRect 1, 1, $mp * 32 / $maxMp, 5, #993388
    ) {
        scale: 4
    }
    @(mp => 13..50) pixels (
        filledRect 1, 1, $mp * 32 / $maxMp, 5, #2196f3
    ) {
        scale: 4
    }
}

// ── Pixel HUD layout ──
#pixelBattleHud programmable(
    hp:uint=100, maxHp:uint=100, hpTrail:float=100,
    mp:uint=50, maxMp:uint=50, mpTrail:float=50,
    dead:uint=1
) {
    pos: 500, 60

    text(exo2_16, 'Pixel HUD', #7fdbda): 0, 0
    graphics(rect(#7fdbda33, filled, 200, 1): 0, 0): 0, 22

    @(dead => 1) apply {
        filter: grayscale(1.0)
    }

    // Pixel art panel frame
    pixels (
        filledRect 0, 0, 50, 38, #1a1a2e
        rect 0, 0, 50, 38, #4a5568
    ) {
        scale: 4
        pos: 0, 30
    }

    text(exo2_14, "HERO", #4caf50): 10, 44
    text(exo2_16, "Aethon", #ffffff): 10, 62

    text(exo2_14, "HP", #ff4444): 10, 90
    dynamicRef(pixelHpBar, hp=>$hp, maxHp=>$maxHp, trail=>$hpTrail): 40, 88

    text(exo2_14, "MP", #4488cc): 10, 122
    dynamicRef(pixelMpBar, mp=>$mp, maxMp=>$maxMp, trail=>$mpTrail): 40, 120

    @(dead > 0) text(exo2_20, "DEAD", #ff4444, center, 180): 10, 150

    text(exo2_light_14, "Pixel art bars using pixels() at 4x scale.", #666666): 0, 188
}

// ════════════════════════════════════════════════════
// VERTICAL VARIANT — bars fill bottom-up
// ════════════════════════════════════════════════════

// ── Vertical HP bar (30×100, fills from bottom) ──
#verticalHpBar programmable(hp:uint=100, maxHp:uint=100, trail:float=100) {
    graphics(rect(#1a1a1a, filled, 30, 100): 0, 0): 0, 0
    @(trail > 0) graphics(rect(#dddddd, filled, 30, $trail * 100 / $maxHp): 0, 100 - $trail * 100 / $maxHp): 0, 0
    @(hp => 1..25) graphics(rect(#cc3322, filled, 30, $hp * 100 / $maxHp): 0, 100 - $hp * 100 / $maxHp): 0, 0
    @(hp => 26..60) graphics(rect(#eecc00, filled, 30, $hp * 100 / $maxHp): 0, 100 - $hp * 100 / $maxHp): 0, 0
    @(hp => 61..100) graphics(rect(#44cc44, filled, 30, $hp * 100 / $maxHp): 0, 100 - $hp * 100 / $maxHp): 0, 0
}

// ── Vertical MP bar (30×100, fills from bottom) ──
#verticalMpBar programmable(mp:uint=50, maxMp:uint=50, trail:float=50) {
    graphics(rect(#1a1a1a, filled, 30, 100): 0, 0): 0, 0
    @(trail > 0) graphics(rect(#88bbdd, filled, 30, $trail * 100 / $maxMp): 0, 100 - $trail * 100 / $maxMp): 0, 0
    @(mp => 1..12) graphics(rect(#993388, filled, 30, $mp * 100 / $maxMp): 0, 100 - $mp * 100 / $maxMp): 0, 0
    @(mp => 13..50) graphics(rect(#2196f3, filled, 30, $mp * 100 / $maxMp): 0, 100 - $mp * 100 / $maxMp): 0, 0
}

// ── Vertical HUD layout ──
#verticalBattleHud programmable(
    hp:uint=100, maxHp:uint=100, hpTrail:float=100,
    mp:uint=50, maxMp:uint=50, mpTrail:float=50,
    dead:uint=1
) {
    pos: 50, 320

    text(exo2_16, 'Vertical HUD', #7fdbda): 0, 0
    graphics(rect(#7fdbda33, filled, 180, 1): 0, 0): 0, 22

    @(dead => 1) apply {
        filter: grayscale(1.0)
    }

    ninepatch("ui", "Window_3x3_idle", 180, 200): 0, 30

    text(exo2_16, "HERO", #4caf50): 15, 44
    text(exo2_20, "Aethon", #ffffff): 15, 64

    // Vertical bars side by side
    text(exo2_14, "HP", #ff4444, center, 30): 30, 88
    dynamicRef(verticalHpBar, hp=>$hp, maxHp=>$maxHp, trail=>$hpTrail): 30, 104

    text(exo2_14, "MP", #4488cc, center, 30): 110, 88
    dynamicRef(verticalMpBar, mp=>$mp, maxMp=>$maxMp, trail=>$mpTrail): 110, 104

    // Values below bars
    text(exo2_14, '\${$hp}', #ffffff, center, 30): 30, 206
    text(exo2_14, '\${$mp}', #ffffff, center, 30): 110, 206

    @(dead > 0) text(exo2_20, "DEAD", #ff4444, center, 140): 20, 148

    text(exo2_light_14, "Vertical bars filling bottom-up.", #666666): 0, 240
}

// ════════════════════════════════════════════════════
// CONTROLS
// ════════════════════════════════════════════════════

#battleHudControls programmable() {
    pos: 500, 280

    placeholder(generated(cross(100, 30, #FF0000)), builderParameter("pauseButton")) {
        pos: 0, 0
        settings { }
    }
}
`,Ep=`version: 1.0

// ===== Curves =====

curves {
    // Fade out: alpha 1→0 (for discard animations)
    #fadeOut curve { points: [(0, 1.0), (1, 0)] }

    // Shrink out: scale 1→0.3 (for discard animations)
    #shrinkOut curve { points: [(0, 1.0), (1, 0.3)] }

    // Grow in: scale 0→1 with slight overshoot (for draw animations)
    #growIn curve { points: [(0, 0), (0.7, 1.1), (1, 1.0)] }

    // Fade in: alpha 0→1 (for draw animations)
    #fadeIn curve { points: [(0, 0), (1, 1.0)] }

    // Quick fade in: alpha reaches 1 by 15% of animation (for improved draw)
    #quickFadeIn curve { points: [(0, 0), (0.15, 1.0), (1, 1.0)] }

    // Linear grow: scale from draw-pile ratio (0.4) to full size (for improved draw)
    #linearGrowIn curve { points: [(0, 0.4), (1, 1.0)] }

    // Quick fade out: alpha stays at 1 until 85% then drops fast (for improved discard)
    #quickFadeOut curve { points: [(0, 1.0), (0.85, 1.0), (1, 0)] }

    // Linear shrink: scale from full to draw-pile ratio (for improved discard)
    #linearShrinkOut curve { points: [(0, 1.0), (1, 0.4)] }

    // Scale pulse: overshoot then settle (for creative draw)
    #scalePulse curve { points: [(0, 0.4), (0.4, 1.3), (0.7, 0.85), (1, 1.0)] }

    // Full spin: one 360° rotation (for creative spin variants)
    #spinOnce curve { points: [(0, 0), (1, 6.283)] }

    // Half spin: 180° rotation
    #spinHalf curve { points: [(0, 0), (1, 3.14)] }

    // Alpha flicker: rapid blink during middle of animation
    #flickerAlpha curve { points: [(0, 0), (0.15, 1.0), (0.3, 0.3), (0.45, 1.0), (0.6, 0.5), (0.75, 1.0), (1, 1.0)] }

    // Scale bounce: overshoot with secondary bounce
    #scaleBounce curve { points: [(0, 0.4), (0.5, 1.2), (0.7, 0.9), (0.85, 1.05), (1, 1.0)] }
}

// ===== Paths =====

paths {
    // Animation arc for draw/discard/return/rearrange
    #cardArc path {
        bezier(100, 0, 50, -40)
    }

    // Hand layout paths (used with PathLayout mode)
    #handCurve path { bezier(880, 0, 440, -80) }
    #handFlat path { lineTo(880, 0) }
    #handDeep path { bezier(880, 0, 440, -160) }
    #handWave path {
        bezier(440, -40, 220, -80)
        bezier(880, 0, 660, 40)
    }
    #handTight path { bezier(600, 0, 300, -100) }

    // Targeting arrow curve (Stretch-normalized from card to cursor)
    #arrowCurve path { bezier(100, 0, 50, -30) }

    // Straight line path (for return/rearrange)
    #cardStraight path { lineTo(100, 0) }

    // Creative paths
    #spiralPath path { spiral(5, 35, 540) }
    #wavePath path { wave(25, 40, 3) }
    #highArcPath path { bezier(100, 0, 50, -100) }
    #zigzagPath path {
        lineTo(33, -25)
        lineTo(34, 50)
        lineTo(33, -25)
    }
    #loopPath path {
        bezier(50, 0, 25, -50)
        bezier(50, 0, 25, 50)
    }
    #sCurvePath path {
        bezier(50, 0, 10, -40, 40, -40)
        bezier(50, 0, 10, 40, 40, 40)
    }
    #tightSpiralPath path { spiral(3, 20, 720) }
}

// ===== Default Animated Paths =====

#drawPath animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#discardPath animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#returnPath animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#rearrangePath animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

// ===== Draw Path Easing Variants =====

#draw_linear animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeOutQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutQuad, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeOutBack animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutBack, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeOutElastic animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutElastic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInOutCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeOutCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeOutBounce animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutBounce, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInOutBack animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInOutBack, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInOutQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInOutQuad, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInBack animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInBack, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_easeInQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeInQuad, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

// ===== Discard Path Easing Variants =====

#discard_linear animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInQuad, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeOutQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeOutQuad, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInOutCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInOutCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInBack animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInBack, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInOutQuad animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInOutQuad, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeInOutBack animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInOutBack, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeOutCubic animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeOutCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeOutBack animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeOutBack, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeOutBounce animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeOutBounce, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_easeOutElastic animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeOutElastic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

// ===== Return Path Easing Variants =====

#return_linear animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
}

#return_easeOutCubic animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutCubic
}

#return_easeOutQuad animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutQuad
}

#return_easeOutBack animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutBack
}

#return_easeOutElastic animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutElastic
}

#return_easeInOutCubic animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_easeOutBounce animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutBounce
}

#return_easeInOutBack animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutBack
}

// ===== Rearrange Path Easing Variants =====

#rearrange_linear animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
}

#rearrange_easeInOutCubic animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_easeOutQuad animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutQuad
}

#rearrange_easeOutBack animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutBack
}

#rearrange_easeInOutQuad animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutQuad
}

#rearrange_easeOutCubic animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutCubic
}

#rearrange_easeOutBounce animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutBounce
}

#rearrange_easeOutElastic animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutElastic
}

// ===== Creative Draw Variants =====

#draw_spiral animatedPath {
    path: spiralPath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_wave animatedPath {
    path: wavePath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_highArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutQuad, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_zigzag animatedPath {
    path: zigzagPath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_spinFlip animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn, rotationCurve: spinOnce
}

#draw_loop animatedPath {
    path: loopPath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: linearGrowIn, alphaCurve: quickFadeIn
}

#draw_bouncyArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutBounce, scaleCurve: scaleBounce, alphaCurve: quickFadeIn
}

#draw_flicker animatedPath {
    path: cardArc
    type: time
    duration: 0.35
    0.0: progressCurve: easeOutCubic, scaleCurve: scalePulse, alphaCurve: flickerAlpha
}

// ===== Creative Discard Variants =====

#discard_spiral animatedPath {
    path: spiralPath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_wave animatedPath {
    path: wavePath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_highArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInQuad, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_zigzag animatedPath {
    path: zigzagPath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_spinFlip animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut, rotationCurve: spinOnce
}

#discard_loop animatedPath {
    path: loopPath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_bouncyArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.25
    0.0: progressCurve: easeInBack, scaleCurve: linearShrinkOut, alphaCurve: quickFadeOut
}

#discard_flicker animatedPath {
    path: cardArc
    type: time
    duration: 0.25
    0.0: progressCurve: easeInCubic, scaleCurve: linearShrinkOut, alphaCurve: flickerAlpha
}

// ===== Creative Return Variants =====

#return_spiral animatedPath {
    path: spiralPath
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_wave animatedPath {
    path: wavePath
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_highArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_zigzag animatedPath {
    path: zigzagPath
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_spinFlip animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic, rotationCurve: spinHalf
}

#return_loop animatedPath {
    path: loopPath
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic
}

#return_bouncyArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.2
    0.0: progressCurve: easeOutBounce
}

#return_flicker animatedPath {
    path: cardStraight
    type: time
    duration: 0.2
    0.0: progressCurve: easeInOutCubic, alphaCurve: flickerAlpha
}

// ===== Creative Rearrange Variants =====

#rearrange_spiral animatedPath {
    path: spiralPath
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_wave animatedPath {
    path: wavePath
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_highArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_zigzag animatedPath {
    path: zigzagPath
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_spinFlip animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic, rotationCurve: spinHalf
}

#rearrange_loop animatedPath {
    path: loopPath
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic
}

#rearrange_bouncyArc animatedPath {
    path: highArcPath
    type: time
    duration: 0.15
    0.0: progressCurve: easeOutBounce
}

#rearrange_flicker animatedPath {
    path: cardStraight
    type: time
    duration: 0.15
    0.0: progressCurve: easeInOutCubic, alphaCurve: flickerAlpha
}

// ===== Targeting Arrow =====

// Arrow body segment — chevron placed along the arrow path
#arrowSegment programmable(valid:bool=false) {
    @(valid => false) graphics(
        line(#FF4444, 2.0, -4, -4, 4, 0);
        line(#FF4444, 2.0, -4, 4, 4, 0);
    ): 0, 0
    @(valid => true) graphics(
        line(#44FF88, 2.0, -4, -4, 4, 0);
        line(#44FF88, 2.0, -4, 4, 4, 0);
    ): 0, 0
}

// Arrow head — larger chevron at the end
#arrowHead programmable(valid:bool=false) {
    @(valid => false) graphics(
        polygon(#FF4444, filled, 10, 0, -6, -6, -6, 6);
    ): 0, 0
    @(valid => true) graphics(
        polygon(#44FF88, filled, 10, 0, -6, -6, -6, 6);
    ): 0, 0
}

// ===== Card Programmable (140x200) =====

#card programmable(
    status:[normal,hover,pressed,disabled]=normal,
    cardName:string="Card",
    description:string="",
    cost:uint=1,
    cardColor:color=#3366AA,
    artColor:color=#224488,
    cardImage:[none,potion_r,potion_b,sword_l,sword_s,shield_i,ring_i,scroll_i,helmet_i,armor_i]=none
) {
    // Hit area
    interactive(140, 200, "card", bind => "status", events: [hover, click, push]): 0, 0

    // Dark card base
    bitmap(generated(color(140, 200, #16162a))): 0, 0

    // Color accent bar at top
    bitmap(generated(color(136, 4, $cardColor))): 2, 2

    // Art area background
    bitmap(generated(color(120, 60, $artColor))): 10, 16

    // Art area center highlight
    bitmap(generated(color(80, 36, #FFFFFF11))): 30, 28

    // Card art sprites (3x scale = 48x48, centered in 120x60 art area)
    @(cardImage => potion_r) scale(3) bitmap(sheet("roguelikeitems", "potion", 0)): 36, 22
    @(cardImage => potion_b) scale(3) bitmap(sheet("roguelikeitems", "potion", 2)): 36, 22
    @(cardImage => sword_l)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 9)): 36, 22
    @(cardImage => sword_s)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 11)): 36, 22
    @(cardImage => shield_i) scale(3) bitmap(sheet("roguelikeitems", "shield", 6)): 36, 22
    @(cardImage => ring_i)   scale(3) bitmap(sheet("roguelikeitems", "ring", 0)): 36, 22
    @(cardImage => scroll_i) scale(3) bitmap(sheet("roguelikeitems", "scroll", 0)): 36, 22
    @(cardImage => helmet_i) scale(3) bitmap(sheet("roguelikeitems", "helmet", 0)): 36, 22
    @(cardImage => armor_i)  scale(3) bitmap(sheet("roguelikeitems", "armor", 0)): 36, 22

    // Separator line
    graphics(line(#334466, 1.0, 10, 0, 130, 0)): 0, 82

    // Card name
    text(m5x7, $cardName, #FFFFFF, center, 120): 10, 88

    // Description
    text(m5x7, $description, #777777, center, 120): 10, 104

    // Bottom flavor area
    bitmap(generated(color(120, 50, #FFFFFF08))): 10, 142

    // Cost circle - dark bg
    graphics(circle(#0D0D1A, filled, 16)): 18, 18
    // Cost circle - colored ring
    graphics(circle(#667799, 1.5, 12)): 18, 18
    // Cost number
    text(m5x7, $cost, #FFD700, center, 24): 6, 10

    // Border: normal
    @(status => normal) graphics(rect(#334466, 1.0, 140, 200)): 0, 0

    // Border: hover - golden glow
    @(status => hover) graphics(rect(#FFDD44, 2.0, 138, 198)): 1, 1

    // Border: pressed - white
    @(status => pressed) graphics(rect(#FFFFFF, 2.0, 138, 198)): 1, 1

    // Disabled: grayscale + slight dim + dim border
    @(status => disabled) apply {
        filter: group(grayscale(0.9), brightness(0.5))
    }
    @(status => disabled) graphics(rect(#444444, 1.0, 140, 200)): 0, 0
}

// ===== Target Zone (180x180) =====

#targetZone programmable(highlighted:bool=false) {
    interactive(180, 180, "target", events: [hover]): 0, 0
    @(highlighted => false) graphics(
        rect(#446688, 1.0, 180, 180);
    ): 0, 0
    @(highlighted => true) graphics(
        rect(#44FF88, 2.0, 180, 180);
    ): 0, 0
    text(m5x7, "TARGET", #668899, center, 160): 10, 80
}

// ===== Help Tooltip =====

#helpTip programmable(desc:string="") {
    ninepatch("ui", "Window_3x3_idle", 280, 44): 0, 0
    text(m5x7, $desc, #bbbbbb, left, 260): 10, 10
}

// ===== Main Demo Layout =====

#cardHandDemo programmable() {
    // Title & instructions (left side)
    text(m5x7, "Card Hand Demo", #7fdbda): 20, 10
    text(m5x7, "Hover cards, drag to play. Drag above line to target.", #999999): 20, 28

    // Target zones area label
    text(m5x7, "Target Zones", #778899): 20, 50

    // Draw pile
    text(m5x7, "DRAW", #888888, center, 60): 15, 555
    graphics(rect(#334455, 1.0, 60, 80)): 15, 575

    // Discard pile
    text(m5x7, "DISCARD", #888888, center, 80): 1170, 555
    graphics(rect(#553344, 1.0, 60, 80)): 1180, 575

    // Targeting threshold rect drawn dynamically from Haxe

    // ===== Right Panel =====
    // Panel background (588 x 450, starts at X=677)
    bitmap(generated(color(588, 450, #0D0D1A99))): 677, 0

    // --- Row 1: Status --- Y=48
    text(m5x7, "Status:", #667799): 690, 50
    #statusText text(m5x7, "Ready", #AAAAAA): 738, 50
    #handCount text(m5x7, "Hand: 0", #888888): 1100, 50

    // --- Row 2: Action buttons --- Y=68
    placeholder(generated(cross(70, 22, white)), builderParameter("drawBtn")) {
        pos: 690, 68
        settings{width=>70, height=>22}
    }
    placeholder(generated(cross(70, 22, white)), builderParameter("discardBtn")) {
        pos: 768, 68
        settings{width=>70, height=>22}
    }
    placeholder(generated(cross(70, 22, white)), builderParameter("resetBtn")) {
        pos: 846, 68
        settings{width=>70, height=>22}
    }
    placeholder(generated(cross(70, 22, white)), builderParameter("disableBtn")) {
        pos: 924, 68
        settings{width=>70, height=>22}
    }

    // --- Row 3: Layout dropdown + toggles --- Y=96
    text(m5x7, "Layout:", #667799): 690, 106
    placeholder(generated(cross(120, 30, white)), builderParameter("layoutDropdown")) {
        pos: 750, 96
    }
    text(m5x7, "Arrow:", #667799): 890, 106
    placeholder(generated(cross(20, 20, white)), builderParameter("arrowToggle")) {
        pos: 938, 101
        settings{buildName=>toggle}
    }
    text(m5x7, "C2C:", #667799): 970, 106
    placeholder(generated(cross(20, 20, white)), builderParameter("c2cToggle")) {
        pos: 1002, 101
        settings{buildName=>toggle}
    }

    // --- Row 4: Hand path dropdown --- Y=130
    text(m5x7, "Hand path:", #667799): 690, 140
    placeholder(generated(cross(120, 30, white)), builderParameter("handPathDropdown")) {
        pos: 782, 130
    }

    // --- Row 5: Draw easing + duration --- Y=164
    text(m5x7, "Draw:", #778899): 690, 174
    placeholder(generated(cross(120, 30, white)), builderParameter("drawDropdown")) {
        pos: 750, 164
    }
    text(m5x7, "dur:", #555555): 882, 174
    placeholder(generated(cross(110, 8, white)), builderParameter("drawSlider")) {
        pos: 910, 175
        settings{size=>100}
    }
    #drawDurLabel text(m5x7, "1.0", #888888): 1026, 174

    // --- Row 6: Discard easing + duration --- Y=198
    text(m5x7, "Discard:", #778899): 690, 208
    placeholder(generated(cross(120, 30, white)), builderParameter("discardDropdown")) {
        pos: 750, 198
    }
    text(m5x7, "dur:", #555555): 882, 208
    placeholder(generated(cross(110, 8, white)), builderParameter("discardSlider")) {
        pos: 910, 209
        settings{size=>100}
    }
    #discardDurLabel text(m5x7, "1.0", #888888): 1026, 208

    // --- Row 7: Return easing + duration --- Y=232
    text(m5x7, "Return:", #778899): 690, 242
    placeholder(generated(cross(120, 30, white)), builderParameter("returnDropdown")) {
        pos: 750, 232
    }
    text(m5x7, "dur:", #555555): 882, 242
    placeholder(generated(cross(110, 8, white)), builderParameter("returnSlider")) {
        pos: 910, 243
        settings{size=>100}
    }
    #returnDurLabel text(m5x7, "0.2", #888888): 1026, 242

    // --- Row 8: Rearrange easing + duration --- Y=266
    text(m5x7, "Rearr:", #778899): 690, 276
    placeholder(generated(cross(120, 30, white)), builderParameter("rearrangeDropdown")) {
        pos: 750, 266
    }
    text(m5x7, "dur:", #555555): 882, 276
    placeholder(generated(cross(110, 8, white)), builderParameter("rearrangeSlider")) {
        pos: 910, 277
        settings{size=>100}
    }
    #rearrangeDurLabel text(m5x7, "0.15", #888888): 1026, 276

    // --- Config sliders (2 columns, 20px spacing) ---
    // Row 9: Y=302
    text(m5x7, "Hover scale:", #667799): 690, 302
    placeholder(generated(cross(110, 8, white)), builderParameter("hoverScaleSlider")) {
        pos: 790, 302
        settings{size=>100}
    }
    #hoverScaleLabel text(m5x7, "1.2", #888888): 906, 302
    text(m5x7, "Fan angle:", #667799): 940, 302
    placeholder(generated(cross(110, 8, white)), builderParameter("fanAngleSlider")) {
        pos: 1030, 302
        settings{size=>100}
    }
    #fanAngleLabel text(m5x7, "45", #888888): 1146, 302

    // Row 10: Y=322
    text(m5x7, "Threshold:", #667799): 690, 322
    placeholder(generated(cross(110, 8, white)), builderParameter("thresholdSlider")) {
        pos: 790, 322
        settings{size=>100}
    }
    #thresholdLabel text(m5x7, "240", #888888): 906, 322
    text(m5x7, "Hover pop:", #667799): 940, 322
    placeholder(generated(cross(110, 8, white)), builderParameter("hoverPopSlider")) {
        pos: 1030, 322
        settings{size=>100}
    }
    #hoverPopLabel text(m5x7, "40", #888888): 1146, 322

    // Row 11: Y=342
    text(m5x7, "Spread:", #667799): 690, 342
    placeholder(generated(cross(110, 8, white)), builderParameter("spreadSlider")) {
        pos: 790, 342
        settings{size=>100}
    }
    #spreadLabel text(m5x7, "20", #888888): 906, 342
    text(m5x7, "Fan radius:", #667799): 940, 342
    placeholder(generated(cross(110, 8, white)), builderParameter("fanRadiusSlider")) {
        pos: 1030, 342
        settings{size=>100}
    }
    #fanRadiusLabel text(m5x7, "600", #888888): 1146, 342

    // --- Row 12: Path dist + Orient --- Y=366
    text(m5x7, "Path dist:", #667799): 690, 376
    placeholder(generated(cross(120, 30, white)), builderParameter("pathDistDropdown")) {
        pos: 782, 366
    }
    text(m5x7, "Orient:", #667799): 940, 376
    placeholder(generated(cross(120, 30, white)), builderParameter("pathOrientDropdown")) {
        pos: 990, 366
    }

    // --- Row 13: Card-to-card toggles --- Y=400
    text(m5x7, "Hover pop:", #667799): 690, 400
    placeholder(generated(cross(20, 20, white)), builderParameter("c2cHoverPopToggle")) {
        pos: 768, 395
        settings{buildName=>toggle}
    }
    text(m5x7, "Hover scale:", #667799): 800, 400
    placeholder(generated(cross(20, 20, white)), builderParameter("c2cHoverScaleToggle")) {
        pos: 890, 395
        settings{buildName=>toggle}
    }
    text(m5x7, "Spread:", #667799): 920, 400
    placeholder(generated(cross(20, 20, white)), builderParameter("c2cSpreadToggle")) {
        pos: 976, 395
        settings{buildName=>toggle}
    }

    // --- Row 14: Event log --- Y=424
    text(m5x7, "Event:", #555555): 690, 424
    #eventText text(m5x7, "", #667799): 738, 424

    // --- Help tooltips (hover any label for description) ---
    interactive(50, 14, "hlpLayout", events: [hover]): 690, 102
    interactive(44, 14, "hlpArrow", events: [hover]): 890, 102
    interactive(30, 14, "hlpC2C", events: [hover]): 970, 102
    interactive(68, 14, "hlpHandPath", events: [hover]): 690, 136
    interactive(38, 14, "hlpDraw", events: [hover]): 690, 170
    interactive(56, 14, "hlpDiscard", events: [hover]): 690, 204
    interactive(50, 14, "hlpReturn", events: [hover]): 690, 238
    interactive(44, 14, "hlpRearr", events: [hover]): 690, 272
    interactive(80, 14, "hlpHoverScale", events: [hover]): 690, 298
    interactive(68, 14, "hlpFanAngle", events: [hover]): 940, 298
    interactive(68, 14, "hlpThreshold", events: [hover]): 690, 318
    interactive(68, 14, "hlpHoverPop", events: [hover]): 940, 318
    interactive(50, 14, "hlpSpread", events: [hover]): 690, 338
    interactive(74, 14, "hlpFanRadius", events: [hover]): 940, 338
    interactive(68, 14, "hlpPathDist", events: [hover]): 690, 372
    interactive(50, 14, "hlpOrient", events: [hover]): 940, 372
    interactive(68, 14, "hlpC2CPop", events: [hover]): 690, 396
    interactive(80, 14, "hlpC2CScale", events: [hover]): 800, 396
    interactive(50, 14, "hlpC2CSpread", events: [hover]): 920, 396
}
`,Ap=`version: 1.0

// ===== Tooltip for state descriptions =====

#stateTooltip programmable(title:string="State", desc:string="", detail:string="") {
    ninepatch("ui", "Window_3x3_idle", 310, 82): 0, 0
    bitmap(generated(color(300, 2, #7fdbda))): 5, 2
    text(exo2_14, $title, #7fdbda, left, 290): 10, 8
    text(m5x7, $desc, #bbbbbb, left, 290): 10, 30
    text(m5x7, $detail, #666666, left, 290): 10, 56
}

// ===== Main Demo Layout =====

#cardStatesDemo programmable() {
    // Header
    text(exo2_16, "Card Visual States", #7fdbda): 20, 10
    text(m5x7, "All visual states in the Card Hand system. Hover any card for details.", #888888): 20, 34

    // --- Section 1: Interactive Status ---
    text(exo2_14, "Interactive Status", #778899): 30, 62
    text(m5x7, "Driven by the 'status' parameter via UIRichInteractiveHelper", #555555): 180, 66

    // Row 1 labels (cards placed at y=92 in code, height=200)
    text(m5x7, "NORMAL", #888888, center, 140): 90, 298
    text(m5x7, "HOVER", #FFDD44, center, 140): 280, 298
    text(m5x7, "PRESSED", #FFFFFF, center, 140): 470, 298
    text(m5x7, "DISABLED", #555555, center, 140): 660, 298

    // --- Section 2: Hand Behavior States ---
    text(exo2_14, "Hand Behavior", #778899): 30, 330
    text(m5x7, "Runtime transforms by UICardHandHelper: position, scale, rotation", #555555): 170, 334

    // Row 2 labels (cards placed at varying positions in code)
    text(m5x7, "HOVER POP", #FFDD44, center, 170): 55, 598
    text(m5x7, "DRAGGING", #FF8844, center, 160): 240, 598
    text(m5x7, "TARGETING", #44FF88, center, 200): 407, 598
    text(m5x7, "ANIMATING", #4488FF, center, 160): 785, 598

    // Status
    #statusText text(m5x7, "Hover a card to see state description", #888888): 20, 660
}
`,Bp=`version: 1.0

// Cards Demo — tabbed view: Card States + Card Hand

#cardsDemo programmable() {
    pos: 0, 40

    #description(updatable) text(exo2_light_14, "", #aaaaaa, left, 1200): 50, 24

    placeholder(generated(cross(800, 40, #FF0000)), builderParameter("cardTabs")) {
        pos: 0, 48
        settings{tabButtonBuildName=>tab, tabPanel.width=>1280, tabPanel.height=>720, tabPanel.contentRoot=>contentArea}
    }
}
`,Dp=`version: 1.0

// Character Sheet Demo - Dynamic References
// Reusable child programmables embedded via dynamicRef for automatic parameter-driven updates.

// ── Resource bar (HP/MP) ──────────────────────────────────────────────
#resourceBar programmable(value:uint=50, maxValue:uint=100, barColor:color=#ff4444, label:string="HP") {
  text(m6x11, $label, #aaaaaa): 0, 4
  bitmap(generated(color(300, 16, #1a1a1a))): 30, 0
  bitmap(generated(color($value * 300 / $maxValue, 16, $barColor))): 30, 0
  text(m6x11, '\${$value} / \${$maxValue}', #ffffff, center, 300): 30, 2
}

// ── Attribute stat bar ────────────────────────────────────────────────
#statBar programmable(statName:string="STR", statValue:uint=10, barColor:color=#ff7f50, maxStat:uint=30) {
  text(m6x11, $statName, $barColor): 0, 1
  text(m6x11, $statValue, #ffffff): 40, 1
  bitmap(generated(color(120, 10, #1a1a1a))): 70, 1
  bitmap(generated(color($statValue * 120 / $maxStat, 10, $barColor))): 70, 1
}

// ── XP progress bar ──────────────────────────────────────────────────
#xpBar programmable(xp:uint=0, xpMax:uint=100) {
  bitmap(generated(color(340, 16, #1a1a1a))): 0, 0
  @(xp > 0) bitmap(generated(color($xp * 340 / $xpMax, 16, #ffeb3b))): 0, 0
  text(m6x11, '\${$xp} / \${$xpMax} XP', #ffffff, center, 340): 0, 2
}

// ── Main character sheet ─────────────────────────────────────────────
#characterSheetDemo programmable(
    hp:uint=100, maxHp:uint=100,
    mp:uint=50,  maxMp:uint=50,
    strStat:uint=10, dexStat:uint=8, intStat:uint=6,
    xp:uint=0, xpMax:uint=100,
    level:uint=1
) {
    pos: 50, 80

    // Title
    text(exo2_16, "Character Sheet", #7fdbda): 0, 0
    bitmap(generated(color(500, 1, #7fdbda33))): 0, 22

    // Main panel
    ninepatch("ui", "Window_3x3_idle", 400, 440): 0, 35

    // Character identity
    text(exo2_14, "Name:", #aaaaaa): 20, 55
    text(exo2_20, "Aethon", #ffffff, left, 300): 80, 50

    text(exo2_14, "Class:", #aaaaaa): 20, 85
    text(exo2_16, "Warrior", #ff7f50, left, 200): 80, 83

    text(exo2_14, "Level:", #aaaaaa): 250, 85
    text(exo2_20, $level, #ffeb3b, left, 60): 310, 80

    // Separator
    bitmap(generated(color(360, 1, #7fdbda33))): 20, 110

    // HP bar via dynamicRef
    dynamicRef(resourceBar, value=>$hp, maxValue=>$maxHp, barColor=>#ff4444, label=>"HP"): 20, 125

    // MP bar via dynamicRef
    dynamicRef(resourceBar, value=>$mp, maxValue=>$maxMp, barColor=>#4a90a4, label=>"MP"): 20, 150

    // Separator
    bitmap(generated(color(360, 1, #7fdbda33))): 20, 178

    // Attributes
    text(exo2_16, "Attributes", #7fdbda): 20, 190

    dynamicRef(statBar, statName=>"STR", statValue=>$strStat, barColor=>#ff7f50, maxStat=>30): 30, 215
    dynamicRef(statBar, statName=>"DEX", statValue=>$dexStat, barColor=>#4caf50, maxStat=>30): 30, 235
    dynamicRef(statBar, statName=>"INT", statValue=>$intStat, barColor=>#4a90a4, maxStat=>30): 30, 255

    // Separator
    bitmap(generated(color(360, 1, #7fdbda33))): 20, 278

    // Experience
    text(exo2_14, "Experience", #7fdbda): 20, 292

    dynamicRef(xpBar, xp=>$xp, xpMax=>$xpMax): 30, 312

    // Level Up button
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("levelUpButton")) {
        pos: 100, 345
    }

    // Stats summary
    text(exo2_14, "Total Power:", #aaaaaa): 20, 395
    text(exo2_16, '\${$strStat + $dexStat + $intStat}', #ffeb3b, left, 100): 130, 393

    // Instructions
    text(exo2_light_14, "Click Level Up to gain XP and increase stats.", #666666): 0, 490
}
`,Lp=`version: 1.0

// Dialogue Demo
// Dialogue panel with speaker name, typewriter text, and branching choices.

// ── Character portrait (speaker-driven, crossfades between speakers) ──
#dialoguePortrait programmable(speaker:[oldman, bartender, narrator]=oldman) {
    transition { speaker: crossfade(0.25, easeoutquad) }
    @(speaker=>oldman)   bitmap(generated(color(80, 80, #4a90a4))): 0, 0
    @(speaker=>bartender) bitmap(generated(color(80, 80, #ff7f50))): 0, 0
    @(speaker=>narrator) bitmap(generated(color(80, 80, #7fdbda))): 0, 0
}

#dialogueDemo programmable(speaker:[oldman, bartender, narrator]=oldman) {
    pos: 50, 80

    // Title
    text(exo2_16, "Dialogue System", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Scene description area
    ninepatch("ui", "Window_3x3_idle", 700, 120): 0, 35
    text(exo2_14, "Scene", #7fdbda): 15, 45
    #sceneText(updatable) text(exo2_light_14, "You enter a dimly lit tavern. An old man sits in the corner.", #aaaaaa, left, 660): 15, 70

    // Character portrait area (color driven by dynamicRef parameter)
    ninepatch("ui", "Window_3x3_idle", 100, 100): 0, 170
    dynamicRef(dialoguePortrait, speaker=>$speaker): 10, 180

    // Dialogue panel
    ninepatch("ui", "Window_3x3_idle", 580, 120): 120, 170

    // Speaker name
    #speakerText(updatable) text(exo2_16, "Old Man", #ffeb3b, left, 300): 135, 180

    // Dialogue text (typewriter effect handled in code)
    #dialogueText(updatable) text(exo2_14, "", #ffffff, left, 540): 135, 205

    // Continue indicator
    #continueText(updatable) text(exo2_light_14, "", #7fdbda, right, 560): 135, 265

    // Choice buttons are built standalone in code (positioned at 170,385 / 460,385)
    // so their setText() re-renders — placeholder buttons inside this incremental
    // programmable would not repaint on their own setParameter.

    // Dialogue state info
    ninepatch("ui", "Window_3x3_idle", 700, 40): 0, 350
    #stateText(updatable) text(exo2_light_14, "Node: intro", #666666, left, 660): 15, 360

    // Instructions
    text(exo2_light_14, "Text appears character by character. Choose responses to branch the story.", #666666): 0, 405
}
`,zp=`version: 1.0\r
\r
// Grid Component Demo — Rect drag-drop, Hex + cards, Grid-to-grid transfers\r
\r
curves {\r
    #elasticBounce curve { easing: easeoutelastic }\r
    #easeOut curve { easing: easeoutcubic }\r
}\r
\r
paths {\r
    #straightLine path { lineTo(100, 0) }\r
    #cardArc path { bezier(100, 0, 50, -40) }\r
    #arrowCurve path { bezier(100, 0, 50, -30) }\r
}\r
\r
// Drag-drop animated paths\r
#returnAnim animatedPath {\r
    path: straightLine\r
    type: time\r
    duration: 0.4\r
    0.0: progressCurve: elasticBounce\r
}\r
\r
#snapAnim animatedPath {\r
    path: straightLine\r
    type: time\r
    duration: 0.12\r
    0.0: progressCurve: easeOut\r
}\r
\r
#swapAnim animatedPath {\r
    path: cardArc\r
    type: time\r
    duration: 0.3\r
    0.0: progressCurve: easeOut\r
}\r
\r
#expensiveSnap animatedPath {\r
    path: straightLine\r
    type: time\r
    duration: 0.5\r
    0.0: progressCurve: elasticBounce\r
    0.0: scaleCurve: elasticBounce\r
}\r
\r
// Card hand animated paths\r
#drawAnim animatedPath {\r
    path: cardArc\r
    type: time\r
    duration: 0.3\r
    easing: easeOutBack\r
}\r
\r
#discardAnim animatedPath {\r
    path: cardArc\r
    type: time\r
    duration: 0.25\r
    easing: easeInQuad\r
}\r
\r
#returnCardAnim animatedPath {\r
    path: cardArc\r
    type: time\r
    duration: 0.2\r
    easing: easeOutCubic\r
}\r
\r
#rearrangeAnim animatedPath {\r
    path: cardArc\r
    type: time\r
    duration: 0.15\r
    easing: easeInOutCubic\r
}\r
\r
// ===== Cell programmables =====\r
\r
#rectCell programmable(col:int=0, row:int=0, status:[normal,hover]=normal,\r
                       highlight:[none,accept,reject,expensive,locked,swap]=none,\r
                       itemType:[none,weapon,potion]=none) {\r
    bitmap(generated(color(52, 52, #1a1a2e))): 0, 0\r
    @(highlight=>accept)     bitmap(generated(color(52, 52, #2a3a2a))): 0, 0\r
    @(highlight=>reject)     bitmap(generated(color(52, 52, #3a2020))): 0, 0\r
    @(highlight=>expensive)  bitmap(generated(color(52, 52, #3a3a1a))): 0, 0\r
    @(highlight=>locked)     bitmap(generated(color(52, 52, #1a1a1a))): 0, 0\r
    @(highlight=>accept)     apply { filter: glow(#44FF44, 0.4, 6) }\r
    @(highlight=>reject)     apply { filter: glow(#FF4444, 0.4, 6) }\r
    @(highlight=>expensive)  apply { filter: glow(#CCAA22, 0.3, 5) }\r
    @(highlight=>locked)     apply { filter: group(grayscale(0.6), brightness(0.6)) }\r
    @(highlight=>swap)       bitmap(generated(color(52, 52, #1a2a3e))): 0, 0\r
    @(highlight=>swap)       apply { filter: glow(#44AAFF, 0.4, 6) }\r
    // Highlight icons\r
    @(highlight=>expensive)  graphics(polygon(#CCAA22, filled, 26, 16, 32, 26, 26, 36, 20, 26)): 0, 0\r
    @(highlight=>expensive)  text(m3x6, "$", #CCAA22, center, 52): 0, 36\r
    @(highlight=>locked)     graphics(rect(#666666, 1.0, 12, 10); rect(#666666, filled, 16, 12)): 20, 14\r
    @(highlight=>locked)     text(m3x6, "X", #666666, center, 52): 0, 36\r
    @(highlight=>swap)       text(m3x6, "<swap>", #44AAFF, center, 52): 0, 36\r
    @(status=>hover)         apply { filter: glow(#FFFF00, 0.3, 4) }\r
    // Item type icons\r
    @(itemType=>weapon)  graphics(polygon(#AAAACC, filled, 26, 4, 30, 18, 26, 48, 22, 18)): 0, 0\r
    @(itemType=>potion)  graphics(polygon(#77AAFF, filled, 26, 8, 38, 26, 26, 44, 14, 26)): 0, 0\r
    graphics(rect(#333355, 1.0, 52, 52)): 0, 0\r
}\r
\r
#hexCell programmable(col:int=0, row:int=0, status:[normal,hover]=normal,\r
                      highlight:[none,accept,reject,expensive,locked]=none,\r
                      occupied:bool=false, cellColor:color=#222244) {\r
    @(highlight=>accept)    graphics(polygon(#2a3a2a, filled, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
    @(highlight=>none)      graphics(polygon(#1a1a2e, filled, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
    @(highlight=>reject)    graphics(polygon(#3a2020, filled, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
    @(highlight=>expensive) graphics(polygon(#3a3a1a, filled, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
    @(highlight=>locked)    graphics(polygon(#1a1a1a, filled, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
    @(highlight=>accept)    apply { filter: glow(#44FF44, 0.3, 4) }\r
    @(highlight=>reject)    apply { filter: glow(#FF4444, 0.3, 4) }\r
    @(highlight=>expensive) apply { filter: glow(#CCAA22, 0.3, 4) }\r
    @(highlight=>locked)    apply { filter: group(grayscale(0.6), brightness(0.6)) }\r
    @(occupied=>true)   graphics(polygon($cellColor, filled, 24, 6, 39, 15, 39, 33, 24, 42, 9, 33, 9, 15)): -24, -24\r
    @(status=>hover) apply { filter: glow(#44FFFF, 0.3, 4) }\r
    graphics(polygon(#334466, 1.0, 24, 0, 45, 12, 45, 36, 24, 48, 3, 36, 3, 12)): -24, -24\r
}\r
\r
// Grid layer: damage preview overlay (positioned at cell center)\r
#dmgOverlay programmable(dmg:string="0") {\r
    text(m6x11, $dmg, #FF4444, center, 48): -24, -12\r
    apply { filter: outline(1, #000000) }\r
}\r
\r
// Grid layer: splash area indicator (hex-shaped translucent overlay)\r
#splashOverlay programmable() {\r
    graphics(polygon(#6666CC, filled, 24, 6, 39, 15, 39, 33, 24, 42, 9, 33, 9, 15)): -24, -24\r
    apply { filter: glow(#8888FF, 0.4, 6) }\r
}\r
\r
// Grid layer: primary target indicator (brighter, distinct from splash)\r
#targetOverlay programmable() {\r
    graphics(polygon(#CC6644, filled, 24, 6, 39, 15, 39, 33, 24, 42, 9, 33, 9, 15)): -24, -24\r
    apply { filter: glow(#FF8844, 0.5, 8) }\r
}\r
\r
// Tooltip for hex cell info\r
#hexTooltip programmable(infoText:string="") {\r
    bitmap(generated(color(120, 24, #222244))): 0, 0\r
    graphics(rect(#445577, 1.0, 120, 24)): 0, 0\r
    text(m5x7, $infoText, #CCCCDD, center, 120): 0, 8\r
}\r
\r
// ===== Card programmables =====\r
\r
#gridCard programmable(status:[normal,hover,pressed,disabled]=normal, cardName:string="Spell", cardColor:color=#3366AA, targetInfo:string="") {\r
    interactive(100, 140, "card", bind => "status", events: [hover, click, push]): 0, 0\r
    bitmap(generated(color(100, 140, #16162a))): 0, 0\r
    bitmap(generated(color(96, 4, $cardColor))): 2, 2\r
    text(m5x7, $cardName, #ffffff, center, 100): 0, 106\r
    text(m3x6, $targetInfo, #aaaacc, center, 100): 0, 120\r
    @(status=>hover)    graphics(rect(#FFDD44, 2.0, 98, 138)): 1, 1\r
    @(status=>pressed)  graphics(rect(#FFFFFF, 2.0, 98, 138)): 1, 1\r
    @(status=>disabled) apply { filter: group(grayscale(0.9), brightness(0.5)) }\r
    @(status=>normal)   graphics(rect(#334466, 1.0, 100, 140)): 0, 0\r
}\r
\r
#arrowSegment programmable(valid:bool=false) {\r
    @(valid=>false) graphics(line(#FF4444, 2.0, -4, -4, 4, 0); line(#FF4444, 2.0, -4, 4, 4, 0)): 0, 0\r
    @(valid=>true)  graphics(line(#44FF88, 2.0, -4, -4, 4, 0); line(#44FF88, 2.0, -4, 4, 4, 0)): 0, 0\r
}\r
\r
#arrowHead programmable(valid:bool=false) {\r
    @(valid=>false) graphics(polygon(#FF4444, filled, 10, 0, -6, -6, -6, 6)): 0, 0\r
    @(valid=>true)  graphics(polygon(#44FF88, filled, 10, 0, -6, -6, -6, 6)): 0, 0\r
}\r
\r
// ===== Small button =====\r
\r
#smallBtn programmable(status:[normal,hover,pressed]=normal, disabled:bool=false, buttonText:string="Btn") {\r
    interactive(50, 18, "btn", bind => "status", events: [hover, click, push]): 0, 0\r
    @(status=>normal)  bitmap(generated(color(50, 18, #333355))): 0, 0\r
    @(status=>hover)   bitmap(generated(color(50, 18, #444477))): 0, 0\r
    @(status=>pressed) bitmap(generated(color(50, 18, #555599))): 0, 0\r
    @(disabled=>true)  apply { filter: group(grayscale(0.8), brightness(0.5)) }\r
    text(m5x7, $buttonText, #aaaacc, center, 50): 0, 4\r
    graphics(rect(#555577, 1.0, 50, 18)): 0, 0\r
}\r
\r
// ===== Main layout =====\r
\r
#gridDemo programmable() {\r
    pos: 10, 70\r
\r
    // === LEFT: Rect Grid Drag-Drop ===\r
    text(m5x7, "Rect Grid + Swap", #7fdbda): 0, -4\r
    text(m5x7, "R1:weapons R2:potions R3:premium", #555555): 0, 8\r
    #rectLog(updatable) text(m5x7, "Drag items between rows", #888888): 0, 22\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("resetBtn")): 0, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("addRowBtn")): 56, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("remRowBtn")): 112, 36\r
\r
    // === CENTER: Hex Grid + Cards ===\r
    text(m5x7, "Hex Grid + Cards", #cc9966): 370, -4\r
    text(m5x7, "Layers: dmg preview + splash", #555555): 370, 8\r
    #hexLog(updatable) text(m5x7, "Play cards, click to clear", #888888): 370, 22\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("drawBtn")): 370, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("addRingBtn")): 426, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("remRingBtn")): 482, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("snapChk")): 544, 38\r
    text(m5x7, "Snap", #aaaacc): 562, 40\r
\r
    // === RIGHT: Grid-to-Grid ===\r
    text(m5x7, "Grid to Grid + Swap", #66cc99): 770, -4\r
    text(m5x7, "Source tracking + swap + typed items", #555555): 770, 8\r
    #g2gLog(updatable) text(m5x7, "Move items between grids", #888888): 770, 22\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("addStorBtn")): 770, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("remStorBtn")): 826, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("addLoadBtn")): 882, 36\r
    placeholder(generated(cross(10, 10, #FF0000)), builderParameter("remLoadBtn")): 938, 36\r
    #storageCount(updatable) text(m5x7, "Storage: 5", #7799aa): 770, 56\r
    #loadoutCount(updatable) text(m5x7, "Loadout: 0", #7799aa): 870, 56\r
    text(m5x7, "Weapons", #8888aa): 770, 68\r
    text(m5x7, "Potions", #7799bb): 870, 68\r
}\r
`,Ip=`version: 1.0

// Inventory Demo — Shop, Player Inventory (3x4), Equipment (head, 2 arms, armor, legs)

curves {
    #elasticBounce curve {
        easing: easeoutelastic
    }
    #easeOut curve {
        easing: easeoutcubic
    }
}

paths {
    #straightLine path {
        lineTo(100, 0)
    }
}

#returnAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.4
    0.0: progressCurve: elasticBounce
}

#snapAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.12
    0.0: progressCurve: easeOut
}

// Item visual — colored block with icon and item name
#invItem programmable(itemType:[empty, hpot, mpot, lsword, ssword, shield, ring, boots, scroll, helm, armor] = empty) {
    // Colored background per item type
    @(itemType => empty)   bitmap(generated(color(48, 48, #1a1a2e))): 0, 0
    @(itemType => hpot)    bitmap(generated(color(48, 48, #cc3333))): 0, 0
    @(itemType => mpot)    bitmap(generated(color(48, 48, #3366bb))): 0, 0
    @(itemType => lsword)  bitmap(generated(color(48, 48, #88aa44))): 0, 0
    @(itemType => ssword)  bitmap(generated(color(48, 48, #669944))): 0, 0
    @(itemType => shield)  bitmap(generated(color(48, 48, #4488cc))): 0, 0
    @(itemType => ring)    bitmap(generated(color(48, 48, #ccaa33))): 0, 0
    @(itemType => boots)   bitmap(generated(color(48, 48, #44aa88))): 0, 0
    @(itemType => scroll)  bitmap(generated(color(48, 48, #aa66cc))): 0, 0
    @(itemType => helm)    bitmap(generated(color(48, 48, #999999))): 0, 0
    @(itemType => armor)   bitmap(generated(color(48, 48, #445588))): 0, 0

    // Item sprites from roguelike atlas (3x scale = 48x48)
    @(itemType => hpot)    scale(3) bitmap(sheet("roguelikeitems", "potion", 0)): 0, 0
    @(itemType => mpot)    scale(3) bitmap(sheet("roguelikeitems", "potion", 2)): 0, 0
    @(itemType => lsword)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 9)): 0, 0
    @(itemType => ssword)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 11)): 0, 0
    @(itemType => shield)  scale(3) bitmap(sheet("roguelikeitems", "shield", 6)): 0, 0
    @(itemType => ring)    scale(3) bitmap(sheet("roguelikeitems", "ring", 0)): 0, 0
    @(itemType => boots)   scale(3) bitmap(sheet("roguelikeitems", "boots", 0)): 0, 0
    @(itemType => scroll)  scale(3) bitmap(sheet("roguelikeitems", "scroll", 0)): 0, 0
    @(itemType => helm)    scale(3) bitmap(sheet("roguelikeitems", "helmet", 0)): 0, 0
    @(itemType => armor)   scale(3) bitmap(sheet("roguelikeitems", "armor", 0)): 0, 0

    // Item name label (bottom of item)
    @(itemType => empty)   text(m5x7, "---", #555555, center, 48): 0, 32
    @(itemType => hpot)    text(m5x7, "H.Pot", #ff8888, center, 48): 0, 32
    @(itemType => mpot)    text(m5x7, "M.Pot", #88aaff, center, 48): 0, 32
    @(itemType => lsword)  text(m5x7, "L.Sword", #bbcc88, center, 48): 0, 32
    @(itemType => ssword)  text(m5x7, "S.Sword", #99cc77, center, 48): 0, 32
    @(itemType => shield)  text(m5x7, "Shield", #88bbdd, center, 48): 0, 32
    @(itemType => ring)    text(m5x7, "Ring", #ddbb66, center, 48): 0, 32
    @(itemType => boots)   text(m5x7, "Boots", #88ddbb, center, 48): 0, 32
    @(itemType => scroll)  text(m5x7, "Scroll", #bb99dd, center, 48): 0, 32
    @(itemType => helm)    text(m5x7, "Helm", #bbbbbb, center, 48): 0, 32
    @(itemType => armor)   text(m5x7, "Armor", #7799bb, center, 48): 0, 32
}

layouts {
    // Inventory grid: 4 cols x 3 rows, 58px step, offset 155px down
    offset: 0, 155 {
        #invGrid cells(cols: 4, rows: 3, cellWidth: 58, cellHeight: 58)
    }
    // Equipment slot positions (relative to the equipment point block at 310, 155)
    #equipSlots list {
        point: 58, 0              // head
        point: 0, 66              // larm
        point: 58, 66             // armor
        point: 116, 66            // rarm
        point: 58, 132            // legs
    }
}

// Main demo layout
#inventoryDemo programmable() {
    pos: 30, 70

    // ===== SHOP BAR =====
    text(exo2_16, "Shop", #7fdbda): 0, 0
    bitmap(generated(color(720, 1, #7fdbda33))): 0, 20

    // Shop slots (10 items)
    point {
        pos: 0, 30
        repeatable($s, step(10, dx: 56)) {
            bitmap(generated(color(52, 52, #222244))): 0, 0
            #shop[$s] slot(state:[normal, unavailable] = normal) {
                @(state => normal)      bitmap(generated(color(1, 1, #22224400))): 0, 0
                @(state => unavailable) bitmap(generated(color(52, 52, #00000099))): 0, 0
                @(state => unavailable) graphics(
                    line(#cc4444, 2, 6, 6, 46, 46);
                    line(#cc4444, 2, 46, 6, 6, 46);
                ): 0, 0
            }
        }
    }

    // ===== GOLD / WEIGHT / RESET =====
    text(m6x11, "Gold:", #ffcc33): 0, 95
    #goldText(updatable) text(exo2_16, "600", #ffcc33): 35, 92
    text(m6x11, "Weight:", #aaaaaa): 130, 95
    #weightText(updatable) text(exo2_16, "0 / 60 kg", #aaaaaa): 178, 92
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("resetBtn")) { pos: 350, 92 }
    text(exo2_light_14, "Reset", #aaaaaa): 374, 92

    // ===== PLAYER INVENTORY (left) =====
    text(exo2_16, "Inventory", #66cc99): 0, 120
    bitmap(generated(color(232, 1, #66cc9933))): 0, 140

    // Inventory grid (4x3 = 12 slots)
    repeatable($i, layout("invGrid")) {
        bitmap(generated(color(52, 52, #1a1a2e88))): 0, 0
        #inv[$i] slot(state:[normal, disabled, highlight] = normal) {
            @(state => normal)    bitmap(generated(color(52, 52, #2a2a4400))): 0, 0
            @(state => disabled)  bitmap(generated(color(52, 52, #55555599))): 0, 0
            @(state => highlight) graphics(
                line(#ffffff, 1, 0, 0, 51, 0);
                line(#ffffff, 1, 0, 51, 51, 51);
                line(#ffffff, 1, 0, 0, 0, 51);
                line(#ffffff, 1, 51, 0, 51, 51);
            ): 0, 0
        }
    }

    #playerWeightText(updatable) text(exo2_light_14, "Weight: 0 / 60 kg", #66cc99): 0, 332
    #playerCountText(updatable) text(exo2_light_14, "Items: 0 / 12  Equipped: 0 / 5", #66cc99): 0, 350

    // ===== EQUIPMENT (right) =====
    text(exo2_16, "Equipment", #cc9966): 310, 120
    bitmap(generated(color(200, 1, #cc996633))): 310, 140

    point {
        pos: 310, 155

        // Stick figure body silhouette (visible in gaps between slots)
        bitmap(generated(color(20, 20, #2a2a4e))): 74, -24
        bitmap(generated(color(4, 208, #2a2a4e))): 82, -24
        bitmap(generated(color(120, 4, #2a2a4e))): 24, 56
        bitmap(generated(color(20, 4, #2a2a4e))): 74, 122
        bitmap(generated(color(4, 10, #2a2a4e))): 76, 124
        bitmap(generated(color(4, 10, #2a2a4e))): 88, 124

        // Equipment slots (positioned via equipSlots layout)
        repeatable($e, layout("equipSlots")) {
            bitmap(generated(color(52, 52, #1a1a2e88))): 0, 0
            @($e => 0) text(m5x7, "HEAD",  #333355, center, 52): 0, 20
            @($e => 1) text(m5x7, "L.ARM", #333355, center, 52): 0, 20
            @($e => 2) text(m5x7, "ARMOR", #333355, center, 52): 0, 20
            @($e => 3) text(m5x7, "R.ARM", #333355, center, 52): 0, 20
            @($e => 4) text(m5x7, "LEGS",  #333355, center, 52): 0, 20
            #equip[$e] slot(state:[normal, disabled, highlight, unavailable] = normal) {
                @(state => normal)      bitmap(generated(color(52, 52, #2a2a4400))): 0, 0
                @(state => disabled)    bitmap(generated(color(52, 52, #55555599))): 0, 0
                @(state => highlight)   graphics(
                    line(#ffffff, 1, 0, 0, 51, 0);
                    line(#ffffff, 1, 0, 51, 51, 51);
                    line(#ffffff, 1, 0, 0, 0, 51);
                    line(#ffffff, 1, 51, 0, 51, 51);
                ): 0, 0
                @(state => unavailable) graphics(
                    line(#cc4444, 2, 6, 6, 46, 46);
                    line(#cc4444, 2, 46, 6, 6, 46);
                ): 0, 0
            }
        }
    }

    // ===== LOG =====
    #logText(updatable) text(exo2_light_14, "Drag items from shop to inventory or equip them.", #666666): 0, 375
}
`,Np=`version: 1.0

// Project List Demo
// Demonstrates scrollable list with custom multi-field items, multiple base states,
// per-item params, dynamic updates via setItems(), and scrollToIndex().

// Custom item template: 60px tall with title, description, cost, duration, effect
#project-list-item programmable(status:[normal, hover, pressed, active, completed, disabled]=normal, selected:[true, false]=false, disabled:[true, false]=false, baseState:[normal, active, completed, disabled]=normal, showEffect:[true, false]=false, showDone:[true, false]=false, images:[none, tile]=none, tile:tile, itemWidth:uint=280, index:uint=0, title="Project", description="No description", cost="0g", duration="1 yr", effect="") {

    // Backgrounds: use baseState (not status) so hover/pressed don't change the background
    @(baseState=>disabled) ninepatch("ui", "droppanel-mid-disabled", $itemWidth+4, 60): -2, 0
    @else(baseState=>active) bitmap(generated(color($itemWidth+4, 60, #1a2a4e))): -2, 0
    @else(baseState=>completed) bitmap(generated(color($itemWidth+4, 60, #1a3e1a))): -2, 0
    @else ninepatch("ui", "droppanel-mid-idle", $itemWidth+4, 60): -2, 0

    // Hover: non-filled box outline (1px border)
    @(status=>hover) bitmap(generated(color($itemWidth, 1, #FFFFFF))): 0, 0
    @(status=>hover) bitmap(generated(color($itemWidth, 1, #FFFFFF))): 0, 59
    @(status=>hover) bitmap(generated(color(1, 60, #FFFFFF))): 0, 0
    @(status=>hover) bitmap(generated(color(1, 60, #FFFFFF))): $itemWidth - 1, 0

    // Pressed: non-filled box outline (1px border, dimmer)
    @(status=>pressed) bitmap(generated(color($itemWidth, 1, #888888))): 0, 0
    @(status=>pressed) bitmap(generated(color($itemWidth, 1, #888888))): 0, 59
    @(status=>pressed) bitmap(generated(color(1, 60, #888888))): 0, 0
    @(status=>pressed) bitmap(generated(color(1, 60, #888888))): $itemWidth - 1, 0

    // Status indicator bar (left edge): use baseState
    @(baseState=>active) bitmap(generated(color(3, 56, #4488FF))): 0, 2
    @else(baseState=>completed) bitmap(generated(color(3, 56, #44CC44))): 0, 2
    @else(baseState=>disabled) bitmap(generated(color(3, 56, #444444))): 0, 2
    @else bitmap(generated(color(3, 56, #666666))): 0, 2

    // Selected: white 25% alpha overlay in front of everything + ">" indicator
    @(selected=>true) bitmap(generated(color($itemWidth, 60, #FFFFFF))) { pos: 0, 0; alpha: 0.25 }
    @(selected=>true) text(m6x11, ">", #FFFFFF): 5, 24

    // Icon
    @(images=>tile) bitmap($tile): 6, 6

    // Title (top-left)
    text(m6x11, $title, #FFFFFF, left, $itemWidth - 80): 24, 5

    // Cost + Duration (top-right)
    text(m5x7, $cost, #FFD700, right, 50): $itemWidth - 55, 5
    text(m5x7, $duration, #AAAAAA, right, 50): $itemWidth - 55, 16

    // Description (middle)
    text(m5x7, $description, #888888, left, $itemWidth - 30): 24, 22

    // Effect (bottom, shown for active/completed - decoupled from status so hover doesn't hide it)
    @(showEffect=>true) text(m5x7, $effect, #4488FF, left, $itemWidth - 30): 24, 40

    // Completed indicator
    @(showDone=>true) text(m5x7, "[DONE]", #44CC44, right, 50): $itemWidth - 55, 46

    interactive($itemWidth, 60, $index);
    settings{height:float=>60}
}

// Demo layout
#projectListDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Project List Demo", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "Custom items with base states, params, and dynamic updates", #aaaaaa): 0, 28

    // Scrollable list
    placeholder(generated(cross(280, 360, #FF0000)), builderParameter("scrollableList")) {
        pos: 0, 55
        settings{panelBuildName=>list-panel, height:int=>360, width:int=>280, clickMode=>double}
    }

    // Detail panel
    text(exo2_16, "Project Details", #7fdbda): 310, 55
    bitmap(generated(color(380, 1, #7fdbda33))): 310, 77
    ninepatch("ui", "Window_3x3_idle", 380, 200): 310, 85

    #detailTitle(updatable) text(exo2_20, "Select a project", #ffffff, left, 360): 325, 100
    #detailStatus(updatable) text(exo2_light_14, "Status: --", #aaaaaa, left, 360): 325, 125
    #detailCost(updatable) text(exo2_light_14, "Cost: --", #FFD700, left, 170): 325, 145
    #detailDuration(updatable) text(exo2_light_14, "Duration: --", #aaaaaa, left, 170): 505, 145
    #detailDesc(updatable) text(exo2_light_14, "...", #cccccc, left, 350): 325, 170
    #detailEffect(updatable) text(exo2_light_14, "", #4488FF, left, 350): 325, 195

    // Action buttons
    text(exo2_16, "Actions", #7fdbda): 310, 300
    bitmap(generated(color(380, 1, #7fdbda33))): 310, 322

    placeholder(generated(cross(150, 30, #FF0000)), builderParameter("startBtn")) {
        pos: 310, 340
        settings{width:int=>150, height:int=>30}
    }

    placeholder(generated(cross(150, 30, #FF0000)), builderParameter("completeBtn")) {
        pos: 490, 340
        settings{width:int=>150, height:int=>30}
    }

    placeholder(generated(cross(150, 30, #FF0000)), builderParameter("resetBtn")) {
        pos: 310, 370
        settings{width:int=>150, height:int=>30}
    }

    placeholder(generated(cross(150, 30, #FF0000)), builderParameter("scrollToBtn")) {
        pos: 490, 370
        settings{width:int=>150, height:int=>30}
    }

    // Log
    #logText(updatable) text(exo2_light_14, "Click a project to view details.", #666666): 0, 430

    // Legend
    text(m5x7, "Legend:", #888888): 0, 450
    bitmap(generated(color(3, 10, #666666))): 50, 451
    text(m5x7, "Normal", #888888): 58, 450
    bitmap(generated(color(3, 10, #4488FF))): 105, 451
    text(m5x7, "Active", #4488FF): 113, 450
    bitmap(generated(color(3, 10, #44CC44))): 155, 451
    text(m5x7, "Complete", #44CC44): 163, 450
    bitmap(generated(color(3, 10, #444444))): 215, 451
    text(m5x7, "Disabled", #888888): 223, 450
}
`,Op=`version: 1.0

// Equipment Tree Demo
// 4 tiers x 3 paths using roguelike item icons.
// Nodes are slots with slotContent for the icon.
// Slot states: upgraded, upgradable, hidden, notEnoughPoints
// Hover is a separate bool-like parameter on each slot.

// ── Equipment icon (just the sprite, optionally grayscale) ──────────────
#eqIcon programmable(
    icon:[helm, armor, axe, tshield, boots, gloves, bow, ring, staff, book, scroll, gem]=helm,
    style:[full, gray]=full
) {
    @(style => full) point {
        @(icon => helm)     scale(2) bitmap(sheet("roguelikeitems", "helmet", 0)): 0, 0
        @(icon => armor)    scale(2) bitmap(sheet("roguelikeitems", "armor", 0)): 0, 0
        @(icon => axe)      scale(2) bitmap(sheet("roguelikeitems", "weapon", 9)): 0, 0
        @(icon => tshield)  scale(2) bitmap(sheet("roguelikeitems", "shield", 6)): 0, 0
        @(icon => boots)    scale(2) bitmap(sheet("roguelikeitems", "boots", 0)): 0, 0
        @(icon => gloves)   scale(2) bitmap(sheet("roguelikeitems", "gloves", 0)): 0, 0
        @(icon => bow)      scale(2) bitmap(sheet("roguelikeitems", "bow", 0)): 0, 0
        @(icon => ring)     scale(2) bitmap(sheet("roguelikeitems", "ring", 0)): 0, 0
        @(icon => staff)    scale(2) bitmap(sheet("roguelikeitems", "scepter", 0)): 0, 0
        @(icon => book)     scale(2) bitmap(sheet("roguelikeitems", "book", 0)): 0, 0
        @(icon => scroll)   scale(2) bitmap(sheet("roguelikeitems", "scroll", 0)): 0, 0
        @(icon => gem)      scale(2) bitmap(sheet("roguelikeitems", "gem", 0)): 0, 0
    }
    @(style => gray) point {
        filter: grayscale(1.0)
        @(icon => helm)     scale(2) bitmap(sheet("roguelikeitems", "helmet", 0)): 0, 0
        @(icon => armor)    scale(2) bitmap(sheet("roguelikeitems", "armor", 0)): 0, 0
        @(icon => axe)      scale(2) bitmap(sheet("roguelikeitems", "weapon", 9)): 0, 0
        @(icon => tshield)  scale(2) bitmap(sheet("roguelikeitems", "shield", 6)): 0, 0
        @(icon => boots)    scale(2) bitmap(sheet("roguelikeitems", "boots", 0)): 0, 0
        @(icon => gloves)   scale(2) bitmap(sheet("roguelikeitems", "gloves", 0)): 0, 0
        @(icon => bow)      scale(2) bitmap(sheet("roguelikeitems", "bow", 0)): 0, 0
        @(icon => ring)     scale(2) bitmap(sheet("roguelikeitems", "ring", 0)): 0, 0
        @(icon => staff)    scale(2) bitmap(sheet("roguelikeitems", "scepter", 0)): 0, 0
        @(icon => book)     scale(2) bitmap(sheet("roguelikeitems", "book", 0)): 0, 0
        @(icon => scroll)   scale(2) bitmap(sheet("roguelikeitems", "scroll", 0)): 0, 0
        @(icon => gem)      scale(2) bitmap(sheet("roguelikeitems", "gem", 0)): 0, 0
    }
}

// ── Node grid layouts (one per path for path-specific border colors) ────
layouts {
    #warNodes list {
        point: 60, 65
        point: 160, 65
        point: 260, 65
        point: 360, 65
    }
    #rogNodes list {
        point: 60, 140
        point: 160, 140
        point: 260, 140
        point: 360, 140
    }
    #magNodes list {
        point: 60, 215
        point: 160, 215
        point: 260, 215
        point: 360, 215
    }
}

// ── Main equipment tree ─────────────────────────────────────────────────
#eqTreeDemo programmable() {
    pos: 50, 60

    // Title
    text(exo2_16, "Equipment Tree", #7fdbda): 0, 0
    bitmap(generated(color(500, 1, #7fdbda33))): 0, 22

    // Everything below title shifted 10px down via point wrapper
    point {
        pos: 0, 10

    // Tree panel
    ninepatch("ui", "Window_3x3_idle", 500, 250): 0, 35

    // Tier headers
    text(exo2_light_14, "Tier 1", #666666, center, 50): 53, 46
    text(exo2_light_14, "Tier 2", #666666, center, 50): 153, 46
    text(exo2_light_14, "Tier 3", #666666, center, 50): 253, 46
    text(exo2_light_14, "Tier 4", #666666, center, 50): 353, 46

    // Cost labels under tier headers
    text(m5x7, "1 SP", #555555, center, 50): 53, 60
    text(m5x7, "2 SP", #555555, center, 50): 153, 60
    text(m5x7, "3 SP", #555555, center, 50): 253, 60
    text(m5x7, "5 SP", #555555, center, 50): 353, 60

    // Row labels
    text(exo2_14, "WAR", #ff7f50): 14, 78
    text(exo2_14, "ROG", #4caf50): 14, 153
    text(exo2_14, "MAG", #4a90a4): 14, 228

    // ── Connectors (horizontal lines between nodes) ──────────────
    point {
        pos: 96, 82
        repeatable($c, step(3, dx: 100)) {
            bitmap(generated(color(64, 2, #3a3a3a))): 0, 0
        }
    }
    point {
        pos: 96, 157
        repeatable($c, step(3, dx: 100)) {
            bitmap(generated(color(64, 2, #3a3a3a))): 0, 0
        }
    }
    point {
        pos: 96, 232
        repeatable($c, step(3, dx: 100)) {
            bitmap(generated(color(64, 2, #3a3a3a))): 0, 0
        }
    }

    // ── WAR path slots (orange-red upgraded border) ─────────────
    repeatable($n, layout("warNodes")) {
        #warNode[$n] slot(state:[upgraded, upgradable, hidden, notEnoughPoints] = hidden, hover:[off, on] = off) {
            @(state => upgraded)        bitmap(generated(color(36, 36, #ff7f50))): 0, 0
            @(state => upgradable)      bitmap(generated(color(36, 36, #2a4a2a))): 0, 0
            @(state => notEnoughPoints) bitmap(generated(color(36, 36, #333333))): 0, 0
            @(state => hidden)          bitmap(generated(color(36, 36, #222222))): 0, 0
            bitmap(generated(color(32, 32, #1a1a1a))): 2, 2
            slotContent: 2, 2
            @(state => hidden) text(m6x11, "?", #444444, center, 36): 0, 12
            @(state => upgradable) @alpha(0.5) bitmap(generated(color(16, 16, #22aa22))): 10, 10
            @(state => upgradable) @alpha(0.5) text(m6x11, "+", #ffffff, center, 16): 10, 12
            @(state => notEnoughPoints) graphics(
                line(#cc4444, 2, 6, 6, 30, 30);
                line(#cc4444, 2, 30, 6, 6, 30);
            ): 0, 0
            @(hover => on) graphics(
                line(#ffffff, 1, 0, 0, 35, 0);
                line(#ffffff, 1, 35, 0, 35, 35);
                line(#ffffff, 1, 35, 35, 0, 35);
                line(#ffffff, 1, 0, 35, 0, 0);
            ): 0, 0
        }
    }

    // ── ROG path slots (green upgraded border) ──────────────────
    repeatable($n, layout("rogNodes")) {
        #rogNode[$n] slot(state:[upgraded, upgradable, hidden, notEnoughPoints] = hidden, hover:[off, on] = off) {
            @(state => upgraded)        bitmap(generated(color(36, 36, #4caf50))): 0, 0
            @(state => upgradable)      bitmap(generated(color(36, 36, #2a4a2a))): 0, 0
            @(state => notEnoughPoints) bitmap(generated(color(36, 36, #333333))): 0, 0
            @(state => hidden)          bitmap(generated(color(36, 36, #222222))): 0, 0
            bitmap(generated(color(32, 32, #1a1a1a))): 2, 2
            slotContent: 2, 2
            @(state => hidden) text(m6x11, "?", #444444, center, 36): 0, 12
            @(state => upgradable) @alpha(0.5) bitmap(generated(color(16, 16, #22aa22))): 10, 10
            @(state => upgradable) @alpha(0.5) text(m6x11, "+", #ffffff, center, 16): 10, 12
            @(state => notEnoughPoints) graphics(
                line(#cc4444, 2, 6, 6, 30, 30);
                line(#cc4444, 2, 30, 6, 6, 30);
            ): 0, 0
            @(hover => on) graphics(
                line(#ffffff, 1, 0, 0, 35, 0);
                line(#ffffff, 1, 35, 0, 35, 35);
                line(#ffffff, 1, 35, 35, 0, 35);
                line(#ffffff, 1, 0, 35, 0, 0);
            ): 0, 0
        }
    }

    // ── MAG path slots (blue upgraded border) ───────────────────
    repeatable($n, layout("magNodes")) {
        #magNode[$n] slot(state:[upgraded, upgradable, hidden, notEnoughPoints] = hidden, hover:[off, on] = off) {
            @(state => upgraded)        bitmap(generated(color(36, 36, #4a90a4))): 0, 0
            @(state => upgradable)      bitmap(generated(color(36, 36, #2a4a2a))): 0, 0
            @(state => notEnoughPoints) bitmap(generated(color(36, 36, #333333))): 0, 0
            @(state => hidden)          bitmap(generated(color(36, 36, #222222))): 0, 0
            bitmap(generated(color(32, 32, #1a1a1a))): 2, 2
            slotContent: 2, 2
            @(state => hidden) text(m6x11, "?", #444444, center, 36): 0, 12
            @(state => upgradable) @alpha(0.5) bitmap(generated(color(16, 16, #22aa22))): 10, 10
            @(state => upgradable) @alpha(0.5) text(m6x11, "+", #ffffff, center, 16): 10, 12
            @(state => notEnoughPoints) graphics(
                line(#cc4444, 2, 6, 6, 30, 30);
                line(#cc4444, 2, 30, 6, 6, 30);
            ): 0, 0
            @(hover => on) graphics(
                line(#ffffff, 1, 0, 0, 35, 0);
                line(#ffffff, 1, 35, 0, 35, 35);
                line(#ffffff, 1, 35, 35, 0, 35);
                line(#ffffff, 1, 0, 35, 0, 0);
            ): 0, 0
        }
    }

    // ── Interactives (click & hover hit regions per node) ────────
    interactive(36, 36, "0"):   60, 65
    interactive(36, 36, "1"):  160, 65
    interactive(36, 36, "2"):  260, 65
    interactive(36, 36, "3"):  360, 65
    interactive(36, 36, "4"):   60, 140
    interactive(36, 36, "5"):  160, 140
    interactive(36, 36, "6"):  260, 140
    interactive(36, 36, "7"):  360, 140
    interactive(36, 36, "8"):   60, 215
    interactive(36, 36, "9"):  160, 215
    interactive(36, 36, "10"): 260, 215
    interactive(36, 36, "11"): 360, 215

    // ── Info panel ──────────────────────────────────────────────
    ninepatch("ui", "Window_3x3_idle", 500, 55): 0, 295
    #skillPointsText(updatable) text(m6x11, "Skill Points: 5", #ffeb3b, left, 150): 18, 310

    placeholder(generated(cross(50, 20, #FF0000)), builderParameter("addPointButton")) {
        pos: 170, 310
        settings{width:int=>50, height:int=>20, font=>"m5x7"}
    }

    #skillInfoText(updatable) text(exo2_14, "Hover over equipment to see details", #aaaaaa, left, 280): 18, 332

    placeholder(generated(cross(50, 20, #FF0000)), builderParameter("resetButton")) {
        pos: 230, 310
        settings{width:int=>50, height:int=>20, font=>"m5x7"}
    }

    // Legend (single row, pixel font)
    bitmap(generated(color(6, 6, #22aa22))): 310, 312
    text(m5x7, "Buy", #888888): 319, 310
    bitmap(generated(color(6, 6, #cc4444))): 345, 312
    text(m5x7, "No SP", #888888): 354, 310
    bitmap(generated(color(6, 6, #444444))): 390, 312
    text(m5x7, "???", #888888): 399, 310

    // Instructions
    text(exo2_light_14, "Click to unlock equipment. Previous tier required. +SP to add points.", #555555): 0, 365

    } // end point (10px down offset)
}
`,Wp=`version: 1.0

// Sound — six CC0 sounds (Brackeys' platformer pack, assets/sound/CREDITS.txt):
// the widgets sound with no code (the \`ui\` bank), the buttons fire sounds by name,
// the slider is a VCA, pause and slow motion are the clock.

// ── The widgets' bank: hover, click, open, close, change play by themselves ──
#ui sounds {
    bus: ui
    hover  { file: "assets/sound/tap.wav", volume: -8db }
    click  { file: "assets/sound/coin.wav", volume: -4db }
    open   { file: "assets/sound/power_up.wav", volume: -6db }
    close  { file: "assets/sound/power_up.wav", volume: -10db, pitch: -20% }
    change { file: "assets/sound/tap.wav", cooldown: 60ms }
}

// ── The game's sounds, fired from code by name ──
#fx sounds {
    bus: sfx
    coin { file: "assets/sound/coin.wav", pitch: -5%..5% }
    jump { file: "assets/sound/jump.wav" }
    hit  { file: "assets/sound/hurt.wav", volume: -6db..0db, pitch: -10%..10%, voices: 3, steal: oldest, cooldown: 40ms }
    explosion {
        voices: 2, steal: oldest, fade: out 200ms
        layer boom   { file: "assets/sound/explosion.wav" }
        layer debris { file: "assets/sound/hurt.wav", delay: 80..160ms, chance: 70%, volume: -10db, pitch: -30% }
    }
    // A held sound: its start once, its hum round and round until stopped, its stop as it is stopped.
    // The game keeps the play and calls stop() on it; setPitch/setVolume drive the hum meanwhile.
    engine {
        voices: 1, fade: out 150ms
        layer start { file: "assets/sound/engine_start.wav" }
        layer hum   { file: "assets/sound/engine_hum.wav", loop: yes, delay: 350ms, volume: -3db }
        layer stop  { file: "assets/sound/engine_off.wav", on: stop }
    }
}

// ── The mix: two buses, one VCA for the slider, two snapshots the clock drives ──
#main mix {
    bus sfx { voices: 16 }
    bus ui
    vca Effects: sfx, ui
    snapshot paused { sfx: pause, ui: -6db, fade: 150ms }
    snapshot slow   { sfx: pitch clock }
}

// ── The page ──
#soundDemo programmable() {
    pos: 30, 110
    text(m6x11, "Hover and click the widgets: their sounds come from the ui bank, with no code.", #aaaaaa): 0, 0

    text(m6x11, "Fired from code by name (fx.coin, fx.jump, fx.hit, fx.explosion):", #dddddd): 0, 28
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("coinButton")) { pos: 0, 48 }
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("jumpButton")) { pos: 220, 48 }
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("hitButton")) { pos: 440, 48 }
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("boomButton")) { pos: 660, 48 }
    text(m6x11, "hit: three voices, the oldest stolen, 40 ms cooldown, so mash it. explosion: a boom and, 70% of the time, debris after a delay.", #888888): 0, 86

    text(m6x11, "A dropdown opens, picks and closes:", #dddddd): 0, 116
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("dropdown")) { pos: 0, 136 }

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("engineBox")) { pos: 0, 176 }
    text(m6x11, "Engine: a held sound (fx.engine)", #dddddd): 26, 178
    text(m6x11, "Throttle: the hum's pitch and volume", #dddddd): 0, 202
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("throttleSlider")) { pos: 0, 222 }

    text(m6x11, "Effects volume (a VCA over both buses):", #dddddd): 300, 116
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("volumeSlider")) { pos: 300, 140 }

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("pauseBox")) { pos: 300, 176 }
    text(m6x11, "Pause: the clock pauses, the paused snapshot freezes sfx and ducks ui", #dddddd): 326, 178
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("slowBox")) { pos: 300, 204 }
    text(m6x11, "Slow motion: the clock at half speed, the slow snapshot pitches sfx with it", #dddddd): 326, 206

    text(m6x11, "What the audio did (audio.history, as the DevBridge's audio_log sees it):", #dddddd): 0, 250
}

// The history lines, built incrementally so the screen changes them in place every frame
#soundLog programmable(log1:string="", log2:string="", log3:string="", log4:string="", log5:string="", log6:string="") {
    pos: 30, 382
    text(m6x11, $log1, #88ff88): 0, 0
    text(m6x11, $log2, #88ff88): 0, 18
    text(m6x11, $log3, #88ff88): 0, 36
    text(m6x11, $log4, #88ff88): 0, 54
    text(m6x11, $log5, #88ff88): 0, 72
    text(m6x11, $log6, #88ff88): 0, 90
}
`,Hp=`version: 1.0

// Status Bar Demo
// Horizontal flow layout with dynamic buff/debuff cards, progress bars, particles,
// and hover popup tooltips with live TTL.

// ── Effect Icon ──
// Colored background + roguelike sprite per effect type
#effectIcon programmable(effectType:[regen, strength, shield, haste, poison, slow, weakness, curse] = regen) {
    // Colored backgrounds
    @(effectType => regen)    bitmap(generated(color(48, 48, #4CAF50))): 0, 0
    @(effectType => strength) bitmap(generated(color(48, 48, #FF7F50))): 0, 0
    @(effectType => shield)   bitmap(generated(color(48, 48, #4A90A4))): 0, 0
    @(effectType => haste)    bitmap(generated(color(48, 48, #CCBB33))): 0, 0
    @(effectType => poison)   bitmap(generated(color(48, 48, #8B00FF))): 0, 0
    @(effectType => slow)     bitmap(generated(color(48, 48, #666666))): 0, 0
    @(effectType => weakness) bitmap(generated(color(48, 48, #FF4444))): 0, 0
    @(effectType => curse)    bitmap(generated(color(48, 48, #440044))): 0, 0

    // Roguelike sprites (3x scale = 48x48)
    @(effectType => regen)    scale(3) bitmap(sheet("roguelikeitems", "potion", 0)): 0, 0
    @(effectType => strength) scale(3) bitmap(sheet("roguelikeitems", "weapon", 9)): 0, 0
    @(effectType => shield)   scale(3) bitmap(sheet("roguelikeitems", "shield", 6)): 0, 0
    @(effectType => haste)    scale(3) bitmap(sheet("roguelikeitems", "boots", 0)): 0, 0
    @(effectType => poison)   scale(3) bitmap(sheet("roguelikeitems", "potion", 2)): 0, 0
    @(effectType => slow)     scale(3) bitmap(sheet("roguelikeitems", "scroll", 0)): 0, 0
    @(effectType => weakness) scale(3) bitmap(sheet("roguelikeitems", "weapon", 11)): 0, 0
    @(effectType => curse)    scale(3) bitmap(sheet("roguelikeitems", "ring", 0)): 0, 0
}

// ── Status Effect Card ──
// Progress bar width driven by pct parameter (incremental update).
// accentColor provides per-effect color for accent bar, name text, and progress bar.
#statusCard programmable(pct:0..100=100, kind:[buff, debuff]=buff, accentColor:color=#44cc44) {
    // Card background
    @(kind => buff)   bitmap(generated(color(64, 88, #12261a))): 0, 0
    @(kind => debuff) bitmap(generated(color(64, 88, #261216))): 0, 0

    // Top accent bar — effect's own color
    bitmap(generated(color(64, 2, $accentColor))): 0, 0

    // Icon slot (Haxe builds effectIcon and inserts here)
    #cardIcon slot {
        bitmap(generated(color(1, 1, #00000000))): 0, 0
    }

    // Effect name — colored per effect
    #cardName(updatable) text(m5x7, "", $accentColor, center, 64): 0, 58

    // Countdown timer
    #cardTimer(updatable) text(m6x11, "", #ffeb3b, center, 64): 0, 68

    // Progress bar background
    bitmap(generated(color(60, 6, #111111))): 2, 79

    // Progress bar fill — effect's own color
    bitmap(generated(color($pct * 58 / 100, 4, $accentColor))): 3, 80
}

// ── Effect Tooltip (hover popup) ──
// Rich tooltip shown above hovered card with live TTL updates.
#effectTooltip programmable(accentColor:color=#44cc44, pct:0..100=100) {
    ninepatch("ui", "Window_3x3_idle", 190, 90): 0, 0
    // Accent bar at top
    bitmap(generated(color(170, 2, $accentColor))): 10, 8
    // Effect name in accent color
    #ttName(updatable) text(exo2_14, "", $accentColor, left, 120): 10, 14
    // Type badge (right-aligned)
    #ttType(updatable) text(m5x7, "", #888888, right, 60): 120, 18
    // Description
    #ttDesc(updatable) text(m6x11, "", #cccccc, left, 170): 10, 38
    // Timer countdown
    #ttTimer(updatable) text(m6x11, "", #ffeb3b, left, 170): 10, 58
    // Progress bar background
    bitmap(generated(color(170, 5, #222222))): 10, 74
    // Progress bar fill
    bitmap(generated(color($pct * 166 / 100, 3, $accentColor))): 12, 75
}

// ── Particle Effects ──

// Buff: sparkles drifting outward from card edges
#buffSparkle particles {
    count: 10
    emit: circle(r: 36, rRand: 6, angle: 0, angleSpread: 360deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 1.8
    speed: 8
    speedRandom: 0.5
    size: 0.2
    sizeRandom: 0.1
    fadeIn: 0.2
    fadeOut: 0.7
    colorStops: 0.0 #FFEE88, 0.5 #88FFAA, 1.0 #44CC4400
    blendMode: add
}

// Debuff: wisps rising from card top
#debuffSmoke particles {
    count: 8
    emit: box(w: 60, h: 2, angle: 270deg, angleSpread: 20deg)
    tiles: file("circle_soft.png")
    loop: true
    maxLife: 1.6
    speed: 18
    speedRandom: 0.3
    size: 0.3
    sizeRandom: 0.15
    fadeIn: 0.2
    fadeOut: 0.6
    colorStops: 0.0 #8844AA, 0.5 #664488, 1.0 #44004400
    blendMode: alpha
}

// One-shot burst for buff refresh
#buffRefreshBurst particles {
    count: 40
    loop: false
    emit: circle(r: 24, rRand: 10, angle: 0, angleSpread: 360deg)
    tiles: file("circle_soft.png")
    maxLife: 0.6
    speed: 100
    speedRandom: 0.4
    size: 0.35
    sizeRandom: 0.2
    fadeIn: 0.05
    fadeOut: 0.6
    colorStops: 0.0 #FFFFFF, 0.3 #FFEE44, 1.0 #FF880000
    blendMode: add
}

// One-shot burst for debuff refresh
#debuffRefreshBurst particles {
    count: 40
    loop: false
    emit: circle(r: 24, rRand: 10, angle: 0, angleSpread: 360deg)
    tiles: file("circle_soft.png")
    maxLife: 0.6
    speed: 100
    speedRandom: 0.4
    size: 0.35
    sizeRandom: 0.2
    fadeIn: 0.05
    fadeOut: 0.6
    colorStops: 0.0 #BB66DD, 0.3 #8844AA, 1.0 #44004400
    blendMode: add
}

// ── Main Demo Layout ──

#statusBarDemo programmable() {
    pos: 50, 80

    // Title
    text(exo2_16, "Status Bar", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Effect slots panel
    ninepatch("ui", "Window_3x3_idle", 640, 130): 0, 35

    text(exo2_14, "Active Effects", #7fdbda): 15, 45

    // Flow container with 8 card slots
    point {
        pos: 15, 65
        flow(layout: horizontal, horizontalSpacing: 8) {
            repeatable($i, range(0, 8)) {
                point {
                    bitmap(generated(color(64, 88, #111122))): 0, 0
                    #effectSlot[$i] slot {
                        bitmap(generated(color(1, 1, #00000000))): 0, 0
                    }
                }
            }
        }
    }

    // Particle layer (above cards)
    #particleContainer(updatable) point: 15, 65

    // Action buttons
    ninepatch("ui", "Window_3x3_idle", 640, 55): 0, 175
    placeholder(generated(cross(130, 35, #FF0000)), builderParameter("addBuffButton")) {
        pos: 15, 185
        settings{width:int=>130, height:int=>35}
    }
    placeholder(generated(cross(130, 35, #FF0000)), builderParameter("addDebuffButton")) {
        pos: 160, 185
        settings{width:int=>130, height:int=>35}
    }
    placeholder(generated(cross(130, 35, #FF0000)), builderParameter("clearAllButton")) {
        pos: 305, 185
        settings{width:int=>130, height:int=>35}
    }

    // Effect count
    #effectCountText(updatable) text(exo2_14, "Effects: 0 / 8", #aaaaaa, left, 200): 460, 190

    // Effect log
    ninepatch("ui", "Window_3x3_idle", 640, 40): 0, 240
    #logText(updatable) text(exo2_light_14, "Add buffs or debuffs to see them tick down.", #666666, left, 610): 15, 252

    // Instructions
    text(exo2_light_14, "Hover over an effect card to see details. Effects expire when their timer runs out.", #666666): 0, 295
    text(exo2_light_14, "Features: flow layout, slots, incremental updates, particles, hover tooltips, glow", #555555): 0, 315
}
`,Mp=`version: 1.0

// Tile Heights Demo
// Height on the square grid is drawn, not lifted: a map's levels give each cell a height, the
// tileset's edge outlines every higher level and its rise draws the side below it. Four maps, one
// thing each: a side's corners, stairs up a cliff (ramp), corners cut on a slant (cut), bridges
// between two cells of one level (bridge). Raise and lower cells and watch the pieces follow.
// Art: CC0 pieces drawn for hx-multianim's tests (res/corners, res/cuts, res/bridges) and
// Minifantasy - Forgotten Plains by Krishna Palacio (the stairs).

// ---- 1. A side's corners: its ends, the wedge past an end, the corner against higher ground

#pieces atlas2("corners/corners.png") {
    face: 0, 0, 8, 8, index: 0
    face: 0, 8, 8, 8, index: 1
    left: 8, 0, 8, 8, index: 0
    left: 8, 8, 8, 8, index: 1
    right: 16, 0, 8, 8, index: 0
    right: 16, 8, 8, 8, index: 1
    outerLeft: 24, 0, 8, 8, index: 0
    outerLeft: 24, 8, 8, 8, index: 1
    outerRight: 32, 0, 8, 8, index: 0
    outerRight: 32, 8, 8, 8, index: 1
    innerLeft: 40, 0, 8, 8, index: 0
    innerLeft: 40, 8, 8, 8, index: 1
    innerRight: 48, 0, 8, 8, index: 0
    innerRight: 48, 8, 8, 8, index: 1
    ground: 56, 0, 8, 8
}

#rim autotile { format: corner tileSize: 8 demo: #3A2A1A, #00000000 }

#hill tileset {
    tileSize: 8
    atlas: "pieces"
    edge: rim
    terrain ground { cells: "ground" }
    rise any {
        side: "face" left: "left" right: "right" span: 2
        outerLeft: "outerLeft" outerRight: "outerRight"
        innerLeft: "innerLeft" innerRight: "innerRight"
    }
}

#corners tilemap {
    tileset: hill
    size: 20, 12
    legend { ".": ground }
    terrain: [
        "....................", "....................", "....................", "....................",
        "....................", "....................", "....................", "....................",
        "....................", "....................", "....................", "...................."
    ]
    levels: [
        "00000000000000000000",
        "00001110000000000000",
        "00001110000011111000",
        "00111111100011111000",
        "00111111100012221000",
        "00001110000011111000",
        "00000000000000000000",
        "00000000000000000000",
        "00000111111111000000",
        "00000111111111000000",
        "00000000000000000000",
        "00000000000000000000"
    ]
}

// ---- 2. Stairs: a ramp marked "/" in the levels, on the first cell below the edge

#fp atlas2("Tileset/Minifantasy_ForgottenPlainsTiles.png") {
    grass: 32, 24, 8, 8, index: 0
    grass: 32, 40, 8, 8, index: 1
    grass: 32, 48, 8, 8, index: 2
    grass: 32, 32, 8, 8, index: 3
    faceL: 192, 152, 8, 8, index: 0
    faceL: 192, 160, 8, 8, index: 1
    face: 200, 152, 8, 8, index: 0
    face: 200, 160, 8, 8, index: 1
    faceR: 208, 152, 8, 8, index: 0
    faceR: 208, 160, 8, 8, index: 1
    stairsL: 80, 160, 8, 8, index: 0
    stairsL: 80, 168, 8, 8, index: 1
    stairs: 88, 160, 8, 8, index: 0
    stairs: 88, 168, 8, 8, index: 1
    stairsR: 96, 160, 8, 8, index: 0
    stairsR: 96, 168, 8, 8, index: 1
    stairs1: 32, 152, 8, 8, index: 0
    stairs1: 32, 160, 8, 8, index: 1
    stairsTopL: 80, 152, 8, 8
    stairsTop: 88, 152, 8, 8
    stairsTopR: 96, 152, 8, 8
    stairs1Top: 32, 144, 8, 8
}

// the stone platform's top: a 3x3 island read as blob47, the pieces it lacks borrowed
#stoneTop autotile {
    format: blob47
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [192, 128, 24, 24]
    allowPartialMapping: true
    mapping: [10:0, 31:1, 26:2, 12:3, 46:4, 42:5, 4:6, 36:7, 34:8]
}

#stone tileset {
    tileSize: 8
    atlas: "fp"
    edge: stoneTop
    terrain grass { cells: "grass" }
    rise 1 { side: "face" left: "faceL" right: "faceR" span: 2 metadata { wall:bool => true } }
    ramp stairs {
        piece: "stairs" left: "stairsL" right: "stairsR" single: "stairs1"
        top: "stairsTop" topLeft: "stairsTopL" topRight: "stairsTopR" topSingle: "stairs1Top"
        metadata { climb:bool => true }
    }
}

#stairs tilemap {
    tileset: stone
    size: 20, 12
    legend { ".": grass }
    terrain: [
        "....................", "....................", "....................", "....................",
        "....................", "....................", "....................", "....................",
        "....................", "....................", "....................", "...................."
    ]
    levels {
        legend { "/": ramp stairs }
        rows: [
            "00000000000000000000",
            "00111111110001111100",
            "00111111110001111100",
            "00111111110001111100",
            "000/00///0000/000000",
            "00000000000000000000",
            "00000000000000000000",
            "00000011111111000000",
            "00000011111111000000",
            "00000000///000000000",
            "00000000000000000000",
            "00000000000000000000"
        ]
    }
}

// ---- 3. Corners cut on a slant: "/" at 45 degrees, "L" at 2:1, on the corner cells

#ct atlas2("cuts/cuts.png") {
    grass: 0, 16, 16, 16, index: 0
    grass: 16, 16, 16, 16, index: 1
    faceL: 32, 16, 16, 16
    face: 48, 16, 16, 16
    faceR: 64, 16, 16, 16
    nw: 80, 16, 16, 16
    ne: 96, 16, 16, 16
    sw: 112, 16, 16, 16
    se: 128, 16, 16, 16
    faceSW: 144, 16, 16, 16
    faceSE: 160, 16, 16, 16
    nw2a: 0, 32, 16, 16
    nw2b: 16, 32, 16, 16
    ne2a: 32, 32, 16, 16
    ne2b: 48, 32, 16, 16
    sw2a: 64, 32, 16, 16
    sw2b: 80, 32, 16, 16
    se2a: 96, 32, 16, 16
    se2b: 112, 32, 16, 16
    faceSW2a: 128, 32, 16, 16
    faceSW2b: 144, 32, 16, 16
    faceSE2a: 160, 32, 16, 16
    faceSE2b: 176, 32, 16, 16
}

// a plateau's top drawn on its own cells: a cross set (its outline, sides and inner corners)
#cutTop autotile {
    format: cross
    tileSize: 16
    file: "cuts/cuts.png"
    region: [0, 0, 208, 16]
}

#hills tileset {
    tileSize: 16
    atlas: "ct"
    edge: cutTop
    terrain grass { cells: "grass" }
    rise 1 { side: "face" left: "faceL" right: "faceR" span: 1 }
    cut slope { nw: "nw" ne: "ne" sw: "sw" se: "se" faceSW: "faceSW" faceSE: "faceSE" }
    cut gentle {
        nw: "nw2a", "nw2b"
        ne: "ne2a", "ne2b"
        sw: "sw2a", "sw2b"
        se: "se2a", "se2b"
        faceSW: "faceSW2a", "faceSW2b"
        faceSE: "faceSE2a", "faceSE2b"
    }
}

#cuts tilemap {
    tileset: hills
    size: 26, 15
    legend { ".": grass }
    terrain: [
        "..........................", "..........................", "..........................",
        "..........................", "..........................", "..........................",
        "..........................", "..........................", "..........................",
        "..........................", "..........................", "..........................",
        "..........................", "..........................", ".........................."
    ]
    levels {
        legend { "/": cut slope, "L": cut gentle }
        rows: [
            "00000000000000000000000000",
            "0/111111/00000//0000000000",
            "0111111110000/11/000000000",
            "011111111000/1111/00000000",
            "0/111111/000/1111/00000000",
            "0000000000000/11/000000000",
            "00000000000000//0000000000",
            "00000000000000000000000000",
            "00000000000000000000000000",
            "00000L11L000000000000/1100",
            "000L111111L000000000/11100",
            "0L1111111111L000000/111100",
            "0L1111111111L00000/1111100",
            "000000000000000000/1111100",
            "00000000000000000000000000"
        ]
    }
}

// ---- 4. Bridges: "=" planks and "#" stone, on the lower cells between two plateaus

#br atlas2("bridges/bridges.png") {
    water: 0, 0, 16, 16, index: 0
    water: 16, 0, 16, 16, index: 1
    plank: 32, 0, 16, 16
    plankL: 48, 0, 16, 16
    plankR: 64, 0, 16, 16
    legs: 80, 0, 16, 16
    plankV: 96, 0, 16, 16
    plankT: 112, 0, 16, 16
    plankB: 128, 0, 16, 16
    stone: 0, 16, 16, 16, index: 0
    stone: 0, 32, 16, 16, index: 1
    stoneL: 16, 16, 16, 16, index: 0
    stoneL: 16, 32, 16, 16, index: 1
    stoneR: 32, 16, 16, 16, index: 0
    stoneR: 32, 32, 16, 16, index: 1
    arch: 48, 16, 16, 16
    archL: 64, 16, 16, 16
    archR: 80, 16, 16, 16
    grass: 0, 48, 16, 16, index: 0
    grass: 16, 48, 16, 16, index: 1
    faceL: 32, 48, 16, 16
    face: 48, 48, 16, 16
    faceR: 64, 48, 16, 16
}

#river tileset {
    tileSize: 16
    atlas: "br"
    edge: cutTop
    terrain water { cells: "water" metadata { swim:bool => true } }
    terrain grass { cells: "grass" }
    rise 1 { side: "face" left: "faceL" right: "faceR" span: 1 }
    bridge planks {
        ew: "plank" left: "plankL" right: "plankR" under: "legs"
        ns: "plankV" top: "plankT" bottom: "plankB"
        metadata { walk:bool => true }
    }
    bridge stone {
        ew: "stone" left: "stoneL" right: "stoneR"
        under: "arch" underLeft: "archL" underRight: "archR" span: 1
        metadata { walk:bool => true }
    }
}

#bridges tilemap {
    tileset: river
    size: 26, 15
    legend { ".": grass, "~": water }
    terrain: [
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~......~~",
        "~~~~~~~~~~~~~~~~~~......~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~"
    ]
    levels {
        legend { "=": bridge planks, "#": bridge stone }
        rows: [
            "00000000000000000000000000",
            "01111111110000011111111110",
            "01111111110000011111111110",
            "0111111111=====11111111110",
            "01111111110000011111111110",
            "01111111110000011111111110",
            "0111111111#####11111111110",
            "0111111111#####11111111110",
            "01111111110000011111111110",
            "00000000000000000000=00000",
            "00000000000000000000=00000",
            "00000000000000000000=00000",
            "00000000000000000011111100",
            "00000000000000000011111100",
            "00000000000000000000000000"
        ]
    }
}

#tileHeightsDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Tile Heights", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 640): 150, 4
    bitmap(generated(color(840, 1, #7fdbda33))): 0, 22

    // Which map
    placeholder(generated(cross(90, 20, white)), builderParameter("cornersBtn")) {
        pos: 0, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("stairsBtn")) {
        pos: 96, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("cutsBtn")) {
        pos: 192, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("bridgesBtn")) {
        pos: 288, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // Brushes
    text(exo2_14, "Paint:", #aaaaaa): 400, 38
    placeholder(generated(cross(80, 20, white)), builderParameter("raiseBtn")) {
        pos: 450, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("lowerBtn")) {
        pos: 536, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("resetBtn")) {
        pos: 640, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // The map goes here, built in Haxe so it can be painted
    #mapContainer(updatable) point: 0, 70

    #cellText(updatable) text(exo2_light_14, "Move over the map to read a cell", #aaaaaa, left, 840): 0, 560
    #notesText(updatable) text(exo2_light_14, "", #888888, left, 840): 0, 584
}
`,Vp=`version: 1.0

// Tile Layers Demo
// What is not ground: cells of the tileset placed by a map's layers. Four maps, one thing each:
// cells placed by rules off the terrain, cells flipped and turned in a layer's legend, a fence on
// the corners between cells, and layers moved and scrolled at their own speed (parallax).
// Art: CC0 pieces drawn for hx-multianim's tests (res/bridges, res/cuts, res/decor, res/fence).

#br atlas2("bridges/bridges.png") {
    water: 0, 0, 16, 16, index: 0
    water: 16, 0, 16, 16, index: 1
    grass: 0, 48, 16, 16, index: 0
    grass: 16, 48, 16, 16, index: 1
    faceL: 32, 48, 16, 16
    face: 48, 48, 16, 16
    faceR: 64, 48, 16, 16
}

#dc atlas2("decor/decor.png") {
    flowerRed: 0, 0, 16, 16
    flowerYellow: 16, 0, 16, 16
    flowerBlue: 32, 0, 16, 16
    tuft: 48, 0, 16, 16
    rock: 64, 0, 16, 16
    reeds: 80, 0, 16, 16
    lily: 96, 0, 16, 16
    sign: 112, 0, 16, 16
    tree: 0, 16, 32, 32
    track: 32, 16, 16, 16
    trackBend: 48, 16, 16, 16
    arrow: 64, 16, 16, 16
    log: 80, 16, 16, 16
    cloud: 96, 16, 32, 16
    cloudShadow: 96, 32, 32, 16
}

#top autotile {
    format: cross
    tileSize: 16
    file: "cuts/cuts.png"
    region: [0, 0, 208, 16]
}

#lake tileset {
    tileSize: 16
    atlas: "br"
    edge: top
    terrain water { cells: "water" }
    terrain grass { cells: "grass" }
    rise 1 { side: "face" left: "faceL" right: "faceR" span: 1 }
    cell tree { size: 2, 2 draw: sorted }
    cell cloud { size: 2, 1 draw: top }
    cell cloudShadow { size: 2, 1 draw: under }
}

// ---- 1. Rules: reeds at the shore, lilies on open water, rocks, trees and flowers on the grass.
// The rows place what the design says (the sign); the rules fill what they leave, and follow the
// terrain when it changes.
#rules tilemap {
    tileset: lake
    size: 24, 14
    legend { ".": grass, "~": water }
    terrain: [
        "~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~..........~~~~~~~~~~~",
        "~~............~~~~....~~",
        "~~....................~~",
        "~~.....................~",
        "~~.....................~",
        "~~~~...................~",
        "~~~~.....~~~~..........~",
        "~~~~.....~~~~.........~~",
        "~~~~..........~~......~~",
        "~~~~..........~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~"
    ]
    layer plants {
        sheet: "dc"
        legend { "s": sign }
        rows: [
            "                        ", "                        ", "                        ",
            "                        ", "                        ", "      s                 ",
            "                        ", "                        ", "                        ",
            "                        ", "                        ", "                        ",
            "                        ", "                        "
        ]
        seed: 3
        rule { on: water  beside: grass  chance: 45%  cell: reeds }
        rule { on: water  not beside: grass  chance: 6%  cell: lily }
        rule { on: grass  beside: water  chance: 10%  cell: rock }
        rule { on: grass  not beside: water  chance: 12%  cell: tree }
        rule { on: grass  chance: 30%  cell: flowerRed 2 | flowerYellow 2 | flowerBlue 1 | tuft 4 }
    }
}

// ---- 2. Turns: one frame each for a track bend, a sign, a log, drawn every way by the legend
#turns tilemap {
    tileset: lake
    size: 16, 10
    legend { ".": grass }
    terrain: [
        "................", "................", "................", "................", "................",
        "................", "................", "................", "................", "................"
    ]
    layer things {
        sheet: "dc"
        legend {
            "b": trackBend,
            "r": trackBend rot270,
            "h": trackBend rot180,
            "q": trackBend rot90,
            "-": track,
            "|": track rot90,
            ">": arrow,
            "<": arrow flipX,
            "l": log,
            "L": log rot90,
            "f": flowerRed,
            "F": flowerRed flipX,
            "t": tree,
            "T": tree flipX
        }
        rows: [
            "                ",
            " r----b  > <    ",
            " |    |         ",
            " | fF |  l L    ",
            " |    |         ",
            " h----q         ",
            "                ",
            "          t  T  ",
            "                ",
            "                "
        ]
    }
}

// ---- 3. A fence on the corners between cells: a row and a column more than the map
#fence16 autotile {
    format: connect16
    tileSize: 16
    file: "fence/fence.png"
    region: [0, 0, 256, 16]
}

#farmArt atlas2("fence/fence.png") {
    grass: 0, 16, 16, 16
}

#farm tileset {
    tileSize: 16
    atlas: "farmArt"
    terrain grass { cells: "grass" }
    cell fence { autotile: fence16 }
}

#fences tilemap {
    tileset: farm
    size: 16, 10
    legend { ".": grass }
    terrain: [
        "................", "................", "................", "................", "................",
        "................", "................", "................", "................", "................"
    ]
    layer fences {
        on: corners
        legend { "+": fence }
        rows: [
            "                 ",
            " +++++     +++++ ",
            " +   +     +   + ",
            " +   +++++++   + ",
            " ++ ++     ++ ++ ",
            "                 ",
            "    ++++++++++   ",
            "    +        +   ",
            "    ++++  ++++   ",
            "                 ",
            "                 "
        ]
    }
}

// ---- 4. Parallax: cloud shadows moved off their cells and scrolled at half speed, clouds over all
#parallax tilemap {
    tileset: lake
    size: 60, 15
    legend { ".": grass }
    terrain: [
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................",
        "............................................................"
    ]
    layer ground {
        sheet: "dc"
        legend { "-": track, ">": arrow, "t": tree }
        rows: [
            "                                                            ",
            "                                                            ",
            "  t       t       t       t       t       t       t       t ",
            "                                                            ",
            "    >         >         >         >         >         >     ",
            "------------------------------------------------------------",
            "                                                            ",
            "                                                            ",
            "      t       t       t       t       t       t       t     ",
            "                                                            ",
            "    >         >         >         >         >         >     ",
            "------------------------------------------------------------",
            "                                                            ",
            "  t       t       t       t       t       t       t       t ",
            "                                                            "
        ]
    }
    layer shadows {
        sheet: "dc"
        draw: under
        offset: 6, 14
        parallax: 0.5, 1
        legend { "c": cloudShadow }
        rows: [
            "                                                            ",
            "  c          c            c        c          c        c    ",
            "                                                            ",
            "        c           c          c          c          c      ",
            "                                                            ",
            "                                                            ",
            "   c          c           c         c          c          c ",
            "                                                            ",
            "                                                            ",
            "        c          c           c           c         c      ",
            "                                                            ",
            "                                                            ",
            "  c           c          c          c          c        c   ",
            "                                                            ",
            "                                                            "
        ]
    }
    layer clouds {
        sheet: "dc"
        draw: top
        parallax: 0.5, 1
        legend { "c": cloud }
        rows: [
            "                                                            ",
            "  c          c            c        c          c        c    ",
            "                                                            ",
            "        c           c          c          c          c      ",
            "                                                            ",
            "                                                            ",
            "   c          c           c         c          c          c ",
            "                                                            ",
            "                                                            ",
            "        c          c           c           c         c      ",
            "                                                            ",
            "                                                            ",
            "  c           c          c          c          c        c   ",
            "                                                            ",
            "                                                            "
        ]
    }
}

#tileLayersDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Tile Layers", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 640): 150, 4
    bitmap(generated(color(840, 1, #7fdbda33))): 0, 22

    // Which map
    placeholder(generated(cross(90, 20, white)), builderParameter("rulesBtn")) {
        pos: 0, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("turnsBtn")) {
        pos: 96, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("fencesBtn")) {
        pos: 192, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(90, 20, white)), builderParameter("parallaxBtn")) {
        pos: 288, 30
        settings{width:int=>90, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // Two brushes, named for the map shown
    text(exo2_14, "Paint:", #aaaaaa): 400, 38
    placeholder(generated(cross(100, 20, white)), builderParameter("brushABtn")) {
        pos: 450, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(100, 20, white)), builderParameter("brushBBtn")) {
        pos: 556, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("resetBtn")) {
        pos: 670, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // The map goes here, built in Haxe so it can be changed
    #mapContainer(updatable) point: 0, 70

    #cellText(updatable) text(exo2_light_14, "Move over the map to read a cell", #aaaaaa, left, 840): 0, 560
    #notesText(updatable) text(exo2_light_14, "", #888888, left, 840): 0, 584
}
`,jp=`version: 1.0

// Tile Walk Demo
// A map a game walks on. The tileset says what stops a walker (collide:) and what the game reads
// (metadata); the game asks the map: solidAt for a step, levelAt and bridgeAt for which level it
// is on, metadataAt for what is under it. The hero is an actor, sorted with the bridges by its
// feet; on a bridge it is drawn on the deck (setActorLevel), the boat passes under. marks say where
// the hero starts and where the boat's route turns. Fences stand on the corners between cells
// (a layer on: corners); each of their pieces says its own shape, the post and the rails it draws.
// Art: CC0 pieces drawn for hx-multianim's tests (res/bridges, res/cuts, res/fence).

#br atlas2("bridges/bridges.png") {
    water: 0, 0, 16, 16, index: 0
    water: 16, 0, 16, 16, index: 1
    plank: 32, 0, 16, 16
    plankL: 48, 0, 16, 16
    plankR: 64, 0, 16, 16
    legs: 80, 0, 16, 16
    plankV: 96, 0, 16, 16
    plankT: 112, 0, 16, 16
    plankB: 128, 0, 16, 16
    stone: 0, 16, 16, 16, index: 0
    stone: 0, 32, 16, 16, index: 1
    stoneL: 16, 16, 16, 16, index: 0
    stoneL: 16, 32, 16, 16, index: 1
    stoneR: 32, 16, 16, 16, index: 0
    stoneR: 32, 32, 16, 16, index: 1
    arch: 48, 16, 16, 16
    archL: 64, 16, 16, 16
    archR: 80, 16, 16, 16
    grass: 0, 48, 16, 16, index: 0
    grass: 16, 48, 16, 16, index: 1
    faceL: 32, 48, 16, 16
    face: 48, 48, 16, 16
    faceR: 64, 48, 16, 16
}

#top autotile {
    format: cross
    tileSize: 16
    file: "cuts/cuts.png"
    region: [0, 0, 208, 16]
}

// A fence: one piece for each set of neighbours it joins (N 1 + E 2 + S 4 + W 8). Each piece stops
// a walker where it is drawn: its post, and a rail toward each fence it joins. The shapes are in a
// cell-sized square centred on the corner, as the piece is drawn across it.
#fence16 autotile {
    format: connect16
    tileSize: 16
    file: "fence/fence.png"
    region: [0, 0, 256, 16]
    collide {
        0: poly(5, 5, 11, 5, 11, 11, 5, 11)
        1: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 11, 5, 11)
        2: poly(5, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 5, 11)
        3: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 5, 11)
        4: poly(5, 5, 11, 5, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11)
        5: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11)
        6: poly(5, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11)
        7: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11)
        8: poly(5, 5, 11, 5, 11, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        9: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        10: poly(5, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        11: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        12: poly(5, 5, 11, 5, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        13: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        14: poly(5, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
        15: poly(5, 5, 6, 5, 6, 0, 10, 0, 10, 5, 11, 5, 11, 6, 16, 6, 16, 10, 11, 10, 11, 11, 10, 11, 10, 16, 6, 16, 6, 11, 5, 11, 5, 10, 0, 10, 0, 6, 5, 6)
    }
}

#river tileset {
    tileSize: 16
    atlas: "br"
    edge: top
    // water stops a walker; a bridge's deck over it does not (for a walker on the deck's level)
    terrain water { cells: "water" collide: full metadata { swim:bool => true } }
    terrain grass { cells: "grass" metadata { walk:bool => true } }
    rise 1 { side: "face" left: "faceL" right: "faceR" span: 1 collide: full metadata { cliff:bool => true } }
    bridge planks {
        ew: "plank" left: "plankL" right: "plankR" under: "legs"
        ns: "plankV" top: "plankT" bottom: "plankB"
        collide: none
        metadata { walk:bool => true, bridge => "planks" }
    }
    bridge stone {
        ew: "stone" left: "stoneL" right: "stoneR"
        under: "arch" underLeft: "archL" underRight: "archR" span: 1
        collide: none
        metadata { walk:bool => true, bridge => "stone" }
    }
    cell fence { autotile: fence16 }
}

#land tilemap {
    tileset: river
    size: 26, 15
    legend { ".": grass, "~": water }
    terrain: [
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~.........~~~~~..........~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~......~~",
        "~~~~~~~~~~~~~~~~~~......~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~"
    ]
    levels {
        legend { "=": bridge planks, "#": bridge stone }
        rows: [
            "00000000000000000000000000",
            "01111111110000011111111110",
            "01111111110000011111111110",
            "0111111111=====11111111110",
            "01111111110000011111111110",
            "01111111110000011111111110",
            "0111111111#####11111111110",
            "0111111111#####11111111110",
            "01111111110000011111111110",
            "00000000000000000000=00000",
            "00000000000000000000=00000",
            "00000000000000000000=00000",
            "00000000000000000011111100",
            "00000000000000000011111100",
            "00000000000000000000000000"
        ]
    }
    // a pen with a gate on the left plateau, a fence with a gap across the right one: a row and a
    // column more than the map, a post on each corner
    layer fences {
        on: corners
        legend { "+": fence }
        rows: [
            "                           ",
            "                           ",
            "  +++++++                  ",
            "  +     +                  ",
            "  +     +                  ",
            "  +     +       +++++ +++  ",
            "  +     +                  ",
            "  +++ +++                  ",
            "                           ",
            "                           ",
            "                           ",
            "                           ",
            "                           ",
            "                           ",
            "                           ",
            "                           "
        ]
    }
    marks { spawn: 4, 4  boatTop: 12, 0  boatBottom: 12, 10 }
}

#tileWalkDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Tile Walk", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 640): 150, 4
    bitmap(generated(color(840, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(110, 20, white)), builderParameter("collisionBtn")) {
        pos: 0, 30
        settings{width:int=>110, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("resetBtn")) {
        pos: 120, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    text(exo2_light_14, "Arrow keys or WASD walk the hero. Water, cliff faces and fences stop it; bridges carry it over the river at the plateaus' level.", #aaaaaa, left, 620): 220, 36

    #mapContainer(updatable) point: 0, 70

    #cellText(updatable) text(exo2_light_14, "", #aaaaaa, left, 840): 0, 560
    #notesText(updatable) text(exo2_light_14, "", #888888, left, 840): 0, 584
}
`,Gp=`version: 1.0

// Hex, flat, a rise for each face (sw, s, se): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/flat-faces.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    ssw: 160, 128, 32, 24, index: 0
    ssw: 192, 128, 32, 24, index: 1
    ssw: 224, 128, 32, 24, index: 2
    sswL: 256, 128, 32, 24, index: 0
    sswL: 288, 128, 32, 24, index: 1
    sswL: 320, 128, 32, 24, index: 2
    sswR: 352, 128, 32, 24, index: 0
    sswR: 384, 128, 32, 24, index: 1
    sswR: 416, 128, 32, 24, index: 2
    ssw1: 448, 128, 32, 24, index: 0
    ssw1: 480, 128, 32, 24, index: 1
    ssw1: 0, 160, 32, 24, index: 2
    ss: 32, 160, 32, 24, index: 0
    ss: 64, 160, 32, 24, index: 1
    ss: 96, 160, 32, 24, index: 2
    ssL: 128, 160, 32, 24, index: 0
    ssL: 160, 160, 32, 24, index: 1
    ssL: 192, 160, 32, 24, index: 2
    ssR: 224, 160, 32, 24, index: 0
    ssR: 256, 160, 32, 24, index: 1
    ssR: 288, 160, 32, 24, index: 2
    ss1: 320, 160, 32, 24, index: 0
    ss1: 352, 160, 32, 24, index: 1
    ss1: 384, 160, 32, 24, index: 2
    sse: 416, 160, 32, 24, index: 0
    sse: 448, 160, 32, 24, index: 1
    sse: 480, 160, 32, 24, index: 2
    sseL: 0, 192, 32, 24, index: 0
    sseL: 32, 192, 32, 24, index: 1
    sseL: 64, 192, 32, 24, index: 2
    sseR: 96, 192, 32, 24, index: 0
    sseR: 128, 192, 32, 24, index: 1
    sseR: 160, 192, 32, 24, index: 2
    sse1: 192, 192, 32, 24, index: 0
    sse1: 224, 192, 32, 24, index: 1
    sse1: 256, 192, 32, 24, index: 2
    door: 288, 192, 32, 24, index: 0
    door: 320, 192, 32, 24, index: 1
    duney: 352, 192, 32, 32, index: 0
    c: 384, 192, 32, 24, index: 0
    c: 416, 192, 32, 24, index: 1
    cL: 448, 192, 32, 24, index: 0
    cL: 480, 192, 32, 24, index: 1
    cR: 0, 224, 32, 24, index: 0
    cR: 32, 224, 32, 24, index: 1
    c1: 64, 224, 32, 24, index: 0
    c1: 96, 224, 32, 24, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 256, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 384, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 512, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 640, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 768, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 896, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 1024, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 1152, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 1280, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/flat-faces.png" region: [0, 1408, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, flat, odd, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { toward: sw foot: yes side: "ssw" left: "sswL" right: "sswR" single: "ssw1" collide: full }
    rise any { toward: s foot: yes side: "ss" left: "ssL" right: "ssR" single: "ss1" collide: full }
    rise any { toward: se foot: yes side: "sse" left: "sseL" right: "sseR" single: "sse1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
}
`,Up=`version: 1.0

// Hex, flat, lifted 12 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/flat-lift12.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 28, index: 0
    s: 192, 128, 32, 28, index: 1
    sL: 224, 128, 32, 28, index: 0
    sL: 256, 128, 32, 28, index: 1
    sR: 288, 128, 32, 28, index: 0
    sR: 320, 128, 32, 28, index: 1
    s1: 352, 128, 32, 28, index: 0
    s1: 384, 128, 32, 28, index: 1
    door: 416, 128, 32, 28, index: 0
    door: 448, 128, 32, 28, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 28, index: 0
    c: 32, 160, 32, 28, index: 1
    cL: 64, 160, 32, 28, index: 0
    cL: 96, 160, 32, 28, index: 1
    cR: 128, 160, 32, 28, index: 0
    cR: 160, 160, 32, 28, index: 1
    c1: 192, 160, 32, 28, index: 0
    c1: 224, 160, 32, 28, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/flat-lift12.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, flat, odd, 16
    lift: 12
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,qp=`version: 1.0

// Hex, flat: every frame moved (tileOffset: 3, -2), dirt and sand drawn 3 px up (offset: 0, -3): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/flat-offset.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 24, index: 0
    s: 192, 128, 32, 24, index: 1
    sL: 224, 128, 32, 24, index: 0
    sL: 256, 128, 32, 24, index: 1
    sR: 288, 128, 32, 24, index: 0
    sR: 320, 128, 32, 24, index: 1
    s1: 352, 128, 32, 24, index: 0
    s1: 384, 128, 32, 24, index: 1
    door: 416, 128, 32, 24, index: 0
    door: 448, 128, 32, 24, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 24, index: 0
    c: 32, 160, 32, 24, index: 1
    cL: 64, 160, 32, 24, index: 0
    cL: 96, 160, 32, 24, index: 1
    cR: 128, 160, 32, 24, index: 0
    cR: 160, 160, 32, 24, index: 1
    c1: 192, 160, 32, 24, index: 0
    c1: 224, 160, 32, 24, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/flat-offset.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, flat, odd, 16
    lift: 8
    tileOffset: 3, -2
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand offset: 0, -3 }
    terrain dirt { autotile: genDirt offset: 0, -3 }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,Qp=`version: 1.0

// Hex, flat: 32 x 32, sides 16, lifted 8 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/flat.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 24, index: 0
    s: 192, 128, 32, 24, index: 1
    sL: 224, 128, 32, 24, index: 0
    sL: 256, 128, 32, 24, index: 1
    sR: 288, 128, 32, 24, index: 0
    sR: 320, 128, 32, 24, index: 1
    s1: 352, 128, 32, 24, index: 0
    s1: 384, 128, 32, 24, index: 1
    door: 416, 128, 32, 24, index: 0
    door: 448, 128, 32, 24, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 24, index: 0
    c: 32, 160, 32, 24, index: 1
    cL: 64, 160, 32, 24, index: 0
    cL: 96, 160, 32, 24, index: 1
    cR: 128, 160, 32, 24, index: 0
    cR: 160, 160, 32, 24, index: 1
    c1: 192, 160, 32, 24, index: 0
    c1: 224, 160, 32, 24, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/flat.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, flat, odd, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,Yp=`version: 1.0

// Isometric, a rise for each face (sw, se): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/iso-faces.png") {
    grass: 0, 96, 32, 16
    water: 32, 96, 32, 16, index: 0
    heath: 64, 96, 32, 16, index: 0
    rock: 96, 96, 32, 16, index: 0
    snow: 128, 96, 32, 16, index: 0
    ssw: 160, 96, 32, 16, index: 0
    ssw: 192, 96, 32, 16, index: 1
    ssw: 224, 96, 32, 16, index: 2
    sswL: 256, 96, 32, 16, index: 0
    sswL: 288, 96, 32, 16, index: 1
    sswL: 320, 96, 32, 16, index: 2
    sswR: 352, 96, 32, 16, index: 0
    sswR: 384, 96, 32, 16, index: 1
    sswR: 416, 96, 32, 16, index: 2
    ssw1: 448, 96, 32, 16, index: 0
    ssw1: 480, 96, 32, 16, index: 1
    ssw1: 0, 128, 32, 16, index: 2
    sse: 32, 128, 32, 16, index: 0
    sse: 64, 128, 32, 16, index: 1
    sse: 96, 128, 32, 16, index: 2
    sseL: 128, 128, 32, 16, index: 0
    sseL: 160, 128, 32, 16, index: 1
    sseL: 192, 128, 32, 16, index: 2
    sseR: 224, 128, 32, 16, index: 0
    sseR: 256, 128, 32, 16, index: 1
    sseR: 288, 128, 32, 16, index: 2
    sse1: 320, 128, 32, 16, index: 0
    sse1: 352, 128, 32, 16, index: 1
    sse1: 384, 128, 32, 16, index: 2
    door: 416, 128, 32, 16, index: 0
    door: 448, 128, 32, 16, index: 1
    duney: 480, 128, 32, 16, index: 0
    c: 0, 160, 32, 16, index: 0
    c: 32, 160, 32, 16, index: 1
    cL: 64, 160, 32, 16, index: 0
    cL: 96, 160, 32, 16, index: 1
    cR: 128, 160, 32, 16, index: 0
    cR: 160, 160, 32, 16, index: 1
    c1: 192, 160, 32, 16, index: 0
    c1: 224, 160, 32, 16, index: 1
}
#genEdge autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 0, 512, 96] }
#genCanopy autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 192, 512, 96] }
#genEdgeHeath autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 288, 512, 96] }
#genEdgeRock autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 384, 512, 96] }
#genEdgeSnow autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 480, 512, 96] }
#genSand autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 576, 512, 96] }
#genDirt autotile { format: corner tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 672, 512, 32] }
#genPath autotile { format: corner tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 704, 512, 32] }
#genShore autotile { format: blob47 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 736, 512, 96] }
#genDune autotile { format: corner tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 832, 512, 32] }
#genFence autotile { format: connect16 tileSize: 32 file: "tile3d/iso-faces.png" region: [0, 864, 512, 32] }
#gen tileset {
    grid: isometric, 32, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    transition grass, sand { autotile: genShore }
    rise any { toward: sw foot: yes side: "ssw" left: "sswL" right: "sswR" single: "ssw1" collide: full }
    rise any { toward: se foot: yes side: "sse" left: "sseL" right: "sseR" single: "sse1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    cell fence { autotile: genFence }
}
`,Xp=`version: 1.0

// Isometric, lifted 16 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/iso-lift16.png") {
    grass: 0, 96, 32, 16
    water: 32, 96, 32, 16, index: 0
    heath: 64, 96, 32, 16, index: 0
    rock: 96, 96, 32, 16, index: 0
    snow: 128, 96, 32, 16, index: 0
    s: 160, 96, 32, 24, index: 0
    s: 192, 96, 32, 24, index: 1
    sL: 224, 96, 32, 24, index: 0
    sL: 256, 96, 32, 24, index: 1
    sR: 288, 96, 32, 24, index: 0
    sR: 320, 96, 32, 24, index: 1
    s1: 352, 96, 32, 24, index: 0
    s1: 384, 96, 32, 24, index: 1
    door: 416, 96, 32, 24, index: 0
    door: 448, 96, 32, 24, index: 1
    duney: 480, 96, 32, 16, index: 0
    c: 0, 128, 32, 24, index: 0
    c: 32, 128, 32, 24, index: 1
    cL: 64, 128, 32, 24, index: 0
    cL: 96, 128, 32, 24, index: 1
    cR: 128, 128, 32, 24, index: 0
    cR: 160, 128, 32, 24, index: 1
    c1: 192, 128, 32, 24, index: 0
    c1: 224, 128, 32, 24, index: 1
}
#genEdge autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 0, 512, 96] }
#genCanopy autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 160, 512, 96] }
#genEdgeHeath autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 256, 512, 96] }
#genEdgeRock autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 352, 512, 96] }
#genEdgeSnow autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 448, 512, 96] }
#genSand autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 544, 512, 96] }
#genDirt autotile { format: corner tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 640, 512, 32] }
#genPath autotile { format: corner tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 672, 512, 32] }
#genShore autotile { format: blob47 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 704, 512, 96] }
#genDune autotile { format: corner tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 800, 512, 32] }
#genFence autotile { format: connect16 tileSize: 32 file: "tile3d/iso-lift16.png" region: [0, 832, 512, 32] }
#gen tileset {
    grid: isometric, 32, 16
    lift: 16
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    cell fence { autotile: genFence }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,Kp=`version: 1.0

// Isometric: every frame moved (tileOffset: 3, -2), dirt and sand drawn 3 px up (offset: 0, -3): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/iso-offset.png") {
    grass: 0, 96, 32, 16
    water: 32, 96, 32, 16, index: 0
    heath: 64, 96, 32, 16, index: 0
    rock: 96, 96, 32, 16, index: 0
    snow: 128, 96, 32, 16, index: 0
    s: 160, 96, 32, 16, index: 0
    s: 192, 96, 32, 16, index: 1
    sL: 224, 96, 32, 16, index: 0
    sL: 256, 96, 32, 16, index: 1
    sR: 288, 96, 32, 16, index: 0
    sR: 320, 96, 32, 16, index: 1
    s1: 352, 96, 32, 16, index: 0
    s1: 384, 96, 32, 16, index: 1
    door: 416, 96, 32, 16, index: 0
    door: 448, 96, 32, 16, index: 1
    duney: 480, 96, 32, 16, index: 0
    c: 0, 128, 32, 16, index: 0
    c: 32, 128, 32, 16, index: 1
    cL: 64, 128, 32, 16, index: 0
    cL: 96, 128, 32, 16, index: 1
    cR: 128, 128, 32, 16, index: 0
    cR: 160, 128, 32, 16, index: 1
    c1: 192, 128, 32, 16, index: 0
    c1: 224, 128, 32, 16, index: 1
}
#genEdge autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 0, 512, 96] }
#genCanopy autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 160, 512, 96] }
#genEdgeHeath autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 256, 512, 96] }
#genEdgeRock autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 352, 512, 96] }
#genEdgeSnow autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 448, 512, 96] }
#genSand autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 544, 512, 96] }
#genDirt autotile { format: corner tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 640, 512, 32] }
#genPath autotile { format: corner tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 672, 512, 32] }
#genShore autotile { format: blob47 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 704, 512, 96] }
#genDune autotile { format: corner tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 800, 512, 32] }
#genFence autotile { format: connect16 tileSize: 32 file: "tile3d/iso-offset.png" region: [0, 832, 512, 32] }
#gen tileset {
    grid: isometric, 32, 16
    lift: 8
    tileOffset: 3, -2
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand offset: 0, -3 }
    terrain dirt { autotile: genDirt offset: 0, -3 }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    cell fence { autotile: genFence }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,Zp=`version: 1.0

// Isometric: diamonds 32 x 16, lifted 8 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/iso.png") {
    grass: 0, 96, 32, 16
    water: 32, 96, 32, 16, index: 0
    heath: 64, 96, 32, 16, index: 0
    rock: 96, 96, 32, 16, index: 0
    snow: 128, 96, 32, 16, index: 0
    s: 160, 96, 32, 16, index: 0
    s: 192, 96, 32, 16, index: 1
    sL: 224, 96, 32, 16, index: 0
    sL: 256, 96, 32, 16, index: 1
    sR: 288, 96, 32, 16, index: 0
    sR: 320, 96, 32, 16, index: 1
    s1: 352, 96, 32, 16, index: 0
    s1: 384, 96, 32, 16, index: 1
    door: 416, 96, 32, 16, index: 0
    door: 448, 96, 32, 16, index: 1
    duney: 480, 96, 32, 16, index: 0
    c: 0, 128, 32, 16, index: 0
    c: 32, 128, 32, 16, index: 1
    cL: 64, 128, 32, 16, index: 0
    cL: 96, 128, 32, 16, index: 1
    cR: 128, 128, 32, 16, index: 0
    cR: 160, 128, 32, 16, index: 1
    c1: 192, 128, 32, 16, index: 0
    c1: 224, 128, 32, 16, index: 1
}
#genEdge autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 0, 512, 96] }
#genCanopy autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 160, 512, 96] }
#genEdgeHeath autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 256, 512, 96] }
#genEdgeRock autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 352, 512, 96] }
#genEdgeSnow autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 448, 512, 96] }
#genSand autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 544, 512, 96] }
#genDirt autotile { format: corner tileSize: 32 file: "tile3d/iso.png" region: [0, 640, 512, 32] }
#genPath autotile { format: corner tileSize: 32 file: "tile3d/iso.png" region: [0, 672, 512, 32] }
#genShore autotile { format: blob47 tileSize: 32 file: "tile3d/iso.png" region: [0, 704, 512, 96] }
#genDune autotile { format: corner tileSize: 32 file: "tile3d/iso.png" region: [0, 800, 512, 32] }
#genFence autotile { format: connect16 tileSize: 32 file: "tile3d/iso.png" region: [0, 832, 512, 32] }
#gen tileset {
    grid: isometric, 32, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    cell fence { autotile: genFence }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,Jp=`version: 1.0

// Hex, pointy, a rise for each face (sw, se): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/pointy-faces.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    ssw: 160, 128, 32, 16, index: 0
    ssw: 192, 128, 32, 16, index: 1
    ssw: 224, 128, 32, 16, index: 2
    sswL: 256, 128, 32, 16, index: 0
    sswL: 288, 128, 32, 16, index: 1
    sswL: 320, 128, 32, 16, index: 2
    sswR: 352, 128, 32, 16, index: 0
    sswR: 384, 128, 32, 16, index: 1
    sswR: 416, 128, 32, 16, index: 2
    ssw1: 448, 128, 32, 16, index: 0
    ssw1: 480, 128, 32, 16, index: 1
    ssw1: 0, 160, 32, 16, index: 2
    sse: 32, 160, 32, 16, index: 0
    sse: 64, 160, 32, 16, index: 1
    sse: 96, 160, 32, 16, index: 2
    sseL: 128, 160, 32, 16, index: 0
    sseL: 160, 160, 32, 16, index: 1
    sseL: 192, 160, 32, 16, index: 2
    sseR: 224, 160, 32, 16, index: 0
    sseR: 256, 160, 32, 16, index: 1
    sseR: 288, 160, 32, 16, index: 2
    sse1: 320, 160, 32, 16, index: 0
    sse1: 352, 160, 32, 16, index: 1
    sse1: 384, 160, 32, 16, index: 2
    door: 416, 160, 32, 16, index: 0
    door: 448, 160, 32, 16, index: 1
    duney: 480, 160, 32, 32, index: 0
    c: 0, 192, 32, 16, index: 0
    c: 32, 192, 32, 16, index: 1
    cL: 64, 192, 32, 16, index: 0
    cL: 96, 192, 32, 16, index: 1
    cR: 128, 192, 32, 16, index: 0
    cR: 160, 192, 32, 16, index: 1
    c1: 192, 192, 32, 16, index: 0
    c1: 224, 192, 32, 16, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 224, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 352, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 480, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 608, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 736, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 864, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 992, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 1120, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 1248, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-faces.png" region: [0, 1376, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, pointy, odd, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { toward: sw foot: yes side: "ssw" left: "sswL" right: "sswR" single: "ssw1" collide: full }
    rise any { toward: se foot: yes side: "sse" left: "sseL" right: "sseR" single: "sse1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
}
`,e1=`version: 1.0

// Hex, pointy, lifted 4 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/pointy-lift4.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 12, index: 0
    s: 192, 128, 32, 12, index: 1
    sL: 224, 128, 32, 12, index: 0
    sL: 256, 128, 32, 12, index: 1
    sR: 288, 128, 32, 12, index: 0
    sR: 320, 128, 32, 12, index: 1
    s1: 352, 128, 32, 12, index: 0
    s1: 384, 128, 32, 12, index: 1
    door: 416, 128, 32, 12, index: 0
    door: 448, 128, 32, 12, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 12, index: 0
    c: 32, 160, 32, 12, index: 1
    cL: 64, 160, 32, 12, index: 0
    cL: 96, 160, 32, 12, index: 1
    cR: 128, 160, 32, 12, index: 0
    cR: 160, 160, 32, 12, index: 1
    c1: 192, 160, 32, 12, index: 0
    c1: 224, 160, 32, 12, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-lift4.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, pointy, odd, 16
    lift: 4
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,n1=`version: 1.0

// Hex, pointy: every frame moved (tileOffset: 3, -2), dirt and sand drawn 3 px up (offset: 0, -3): tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/pointy-offset.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 16, index: 0
    s: 192, 128, 32, 16, index: 1
    sL: 224, 128, 32, 16, index: 0
    sL: 256, 128, 32, 16, index: 1
    sR: 288, 128, 32, 16, index: 0
    sR: 320, 128, 32, 16, index: 1
    s1: 352, 128, 32, 16, index: 0
    s1: 384, 128, 32, 16, index: 1
    door: 416, 128, 32, 16, index: 0
    door: 448, 128, 32, 16, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 16, index: 0
    c: 32, 160, 32, 16, index: 1
    cL: 64, 160, 32, 16, index: 0
    cL: 96, 160, 32, 16, index: 1
    cR: 128, 160, 32, 16, index: 0
    cR: 160, 160, 32, 16, index: 1
    c1: 192, 160, 32, 16, index: 0
    c1: 224, 160, 32, 16, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/pointy-offset.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, pointy, odd, 16
    lift: 8
    tileOffset: 3, -2
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain sand { autotile: genSand offset: 0, -3 }
    terrain dirt { autotile: genDirt offset: 0, -3 }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,t1=`version: 1.0

// Hex, pointy: 32 x 32, sides 16, lifted 8 px a level: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/pointy.png") {
    grass: 0, 128, 32, 32
    water: 32, 128, 32, 32, index: 0
    heath: 64, 128, 32, 32, index: 0
    rock: 96, 128, 32, 32, index: 0
    snow: 128, 128, 32, 32, index: 0
    s: 160, 128, 32, 16, index: 0
    s: 192, 128, 32, 16, index: 1
    sL: 224, 128, 32, 16, index: 0
    sL: 256, 128, 32, 16, index: 1
    sR: 288, 128, 32, 16, index: 0
    sR: 320, 128, 32, 16, index: 1
    s1: 352, 128, 32, 16, index: 0
    s1: 384, 128, 32, 16, index: 1
    door: 416, 128, 32, 16, index: 0
    door: 448, 128, 32, 16, index: 1
    duney: 480, 128, 32, 32, index: 0
    c: 0, 160, 32, 16, index: 0
    c: 32, 160, 32, 16, index: 1
    cL: 64, 160, 32, 16, index: 0
    cL: 96, 160, 32, 16, index: 1
    cR: 128, 160, 32, 16, index: 0
    cR: 160, 160, 32, 16, index: 1
    c1: 192, 160, 32, 16, index: 0
    c1: 224, 160, 32, 16, index: 1
}
#genEdge autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 0, 512, 128] }
#genCanopy autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 192, 512, 128] }
#genEdgeHeath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 320, 512, 128] }
#genEdgeRock autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 448, 512, 128] }
#genEdgeSnow autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 576, 512, 128] }
#genSand autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 704, 512, 128] }
#genDirt autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 832, 512, 128] }
#genPath autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 960, 512, 128] }
#genShore autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 1088, 512, 128] }
#genRiver autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 1216, 512, 128] }
#genDune autotile { format: hex64 tileSize: 32 file: "tile3d/pointy.png" region: [0, 1344, 512, 128] }
#gen tileset {
    grid: hex, 32, 32, pointy, odd, 16
    lift: 8
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    edge snow: genEdgeSnow
    terrain grass { cells: "grass" }
    terrain sand { autotile: genSand }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain snow { cells: "snow" }
    terrain water { cells: "water" }
    terrain dune { autotile: genDune }
    terrain path { autotile: genPath over: true }
    terrain river { autotile: genRiver over: true mouth: water }
    transition grass, sand { autotile: genShore }
    rise any { side: "s" left: "sL" right: "sR" single: "s1" collide: full }
    cell door { draw: side }
    cell duney { countsAs: dune }
    platform canopy { edge: genCanopy rise any { side: "c" left: "cL" right: "cR" single: "c1" } }
}
`,a1=`version: 1.0

// The square grid: tiles captured from 3D renders of the same solids (hx-multianim test/tile3d).
// Written by \`test.bat 3d export\`; every case of the check is in cases.json.

#genA atlas2("tile3d/square.png") {
    grass: 0, 64, 16, 16
    water: 16, 64, 16, 16
    r1side: 32, 64, 16, 16
    r1left: 48, 64, 16, 16
    r1right: 64, 64, 16, 16
    r1single: 80, 64, 16, 16
    r1inL: 96, 64, 16, 16
    r1inR: 112, 64, 16, 16
    r2side: 128, 64, 16, 16, index: 0
    r2side: 144, 64, 16, 16, index: 1
    r2left: 160, 64, 16, 16, index: 0
    r2left: 176, 64, 16, 16, index: 1
    r2right: 192, 64, 16, 16, index: 0
    r2right: 208, 64, 16, 16, index: 1
    r2single: 224, 64, 16, 16, index: 0
    r2single: 240, 64, 16, 16, index: 1
    r2inL: 0, 80, 16, 16, index: 0
    r2inL: 16, 80, 16, 16, index: 1
    r2inR: 32, 80, 16, 16, index: 0
    r2inR: 48, 80, 16, 16, index: 1
    r1sInL: 64, 80, 16, 16
    r1sInR: 80, 80, 16, 16
    r1sIn: 96, 80, 16, 16
    r2sInL: 112, 80, 16, 16, index: 0
    r2sInL: 128, 80, 16, 16, index: 1
    r2sInR: 144, 80, 16, 16, index: 0
    r2sInR: 160, 80, 16, 16, index: 1
    r2sIn: 176, 80, 16, 16, index: 0
    r2sIn: 192, 80, 16, 16, index: 1
    st: 208, 80, 16, 16
    stL: 224, 80, 16, 16
    stR: 240, 80, 16, 16
    st1: 0, 96, 16, 16
    stTop: 16, 96, 16, 16
    stTopL: 32, 96, 16, 16
    stTopR: 48, 96, 16, 16
    st1Top: 64, 96, 16, 16
    ovOutL: 80, 96, 16, 16
    ovOutR: 96, 96, 16, 16
    ovTopOutL: 112, 96, 16, 16
    ovTopOutR: 128, 96, 16, 16
    ovBesL: 144, 96, 16, 16
    ovBesR: 160, 96, 16, 16
    ovTopBesL: 176, 96, 16, 16
    ovTopBesR: 192, 96, 16, 16
    nw: 208, 96, 16, 16
    ne: 224, 96, 16, 16
    sw: 240, 96, 16, 16
    se: 0, 112, 16, 16
    faceSW: 16, 112, 16, 16
    faceSE: 32, 112, 16, 16
    swJ: 48, 112, 16, 16
    seJ: 64, 112, 16, 16
    nw2a: 80, 112, 16, 16
    nw2b: 96, 112, 16, 16
    ne2a: 112, 112, 16, 16
    ne2b: 128, 112, 16, 16
    sw2a: 144, 112, 16, 16
    sw2b: 160, 112, 16, 16
    se2a: 176, 112, 16, 16
    se2b: 192, 112, 16, 16
    faceSW2a: 208, 112, 16, 16
    faceSW2b: 224, 112, 16, 16
    faceSE2a: 240, 112, 16, 16
    faceSE2b: 0, 128, 16, 16
    sw2aJ: 16, 128, 16, 16
    sw2bJ: 32, 128, 16, 16
    se2aJ: 48, 128, 16, 16
    se2bJ: 64, 128, 16, 16
    pk: 80, 128, 16, 16
    pkL: 96, 128, 16, 16
    pkR: 112, 128, 16, 16
    pkU: 128, 128, 16, 16
    pkUL: 144, 128, 16, 16
    pkUR: 160, 128, 16, 16
    pkV: 176, 128, 16, 16
    pkT: 192, 128, 16, 16
    pkB: 208, 128, 16, 16
    sn: 224, 128, 16, 16, index: 0
    sn: 240, 128, 16, 16, index: 1
    snL: 0, 144, 16, 16, index: 0
    snL: 16, 144, 16, 16, index: 1
    snR: 32, 144, 16, 16, index: 0
    snR: 48, 144, 16, 16, index: 1
    snU: 64, 144, 16, 16
    snUL: 80, 144, 16, 16
    snUR: 96, 144, 16, 16
    snV: 112, 144, 16, 16
    snT: 128, 144, 16, 16
    snB: 144, 144, 16, 16
    c1side: 160, 144, 16, 16
    c1left: 176, 144, 16, 16
    c1right: 192, 144, 16, 16
    c1single: 208, 144, 16, 16
    c1inL: 224, 144, 16, 16
    c1inR: 240, 144, 16, 16
    c1sInL: 0, 160, 16, 16
    c1sInR: 16, 160, 16, 16
    c1sIn: 32, 160, 16, 16
    c2side: 48, 160, 16, 16, index: 0
    c2side: 64, 160, 16, 16, index: 1
    c2left: 80, 160, 16, 16, index: 0
    c2left: 96, 160, 16, 16, index: 1
    c2right: 112, 160, 16, 16, index: 0
    c2right: 128, 160, 16, 16, index: 1
    c2single: 144, 160, 16, 16, index: 0
    c2single: 160, 160, 16, 16, index: 1
    c2inL: 176, 160, 16, 16, index: 0
    c2inL: 192, 160, 16, 16, index: 1
    c2inR: 208, 160, 16, 16, index: 0
    c2inR: 224, 160, 16, 16, index: 1
    c2sInL: 240, 160, 16, 16, index: 0
    c2sInL: 0, 176, 16, 16, index: 1
    c2sInR: 16, 176, 16, 16, index: 0
    c2sInR: 32, 176, 16, 16, index: 1
    c2sIn: 48, 176, 16, 16, index: 0
    c2sIn: 64, 176, 16, 16, index: 1
    doorA: 80, 176, 16, 16
    doorB: 96, 176, 16, 16
    doorC: 112, 176, 16, 16
    duney: 128, 176, 16, 16
    muddy: 144, 176, 16, 16
    heath: 160, 176, 16, 16
    rock: 176, 176, 16, 16
}
#genEdge autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 0, 256, 48] }
#genRoad autotile { format: connect16 tileSize: 16 file: "tile3d/square.png" region: [0, 48, 256, 16] }
#genSand autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 192, 256, 48] }
#genSnow autotile { format: cross tileSize: 16 file: "tile3d/square.png" region: [0, 240, 256, 16] }
#genDirt autotile { format: corner tileSize: 16 file: "tile3d/square.png" region: [0, 256, 256, 16] }
#genPath autotile { format: corner tileSize: 16 file: "tile3d/square.png" region: [0, 272, 256, 16] }
#genDune autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 288, 256, 48] }
#genMud autotile { format: corner tileSize: 16 file: "tile3d/square.png" region: [0, 336, 256, 16] }
#genShore autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 352, 256, 48] }
#genRim autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 400, 256, 48] }
#genMoss autotile { format: corner tileSize: 16 file: "tile3d/square.png" region: [0, 448, 256, 16] }
#genCanopy autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 464, 256, 48] }
#genEdgeHeath autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 512, 256, 48] }
#genEdgeRock autotile { format: blob47 tileSize: 16 file: "tile3d/square.png" region: [0, 560, 256, 48] }
#genFence autotile { format: connect16 tileSize: 16 file: "tile3d/square.png" region: [0, 608, 256, 16]
    collide { 0: poly(6.5, 6.5, 9.5, 6.5, 9.5, 9.5, 6.5, 9.5)  1: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 9.5, 6.5, 9.5)  2: poly(6.5, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 6.5, 9.5)  3: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 6.5, 9.5)  4: poly(6.5, 6.5, 9.5, 6.5, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5)  5: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5)  6: poly(6.5, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5)  7: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5)  8: poly(6.5, 6.5, 9.5, 6.5, 9.5, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  9: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  10: poly(6.5, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  11: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  12: poly(6.5, 6.5, 9.5, 6.5, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  13: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  14: poly(6.5, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7)  15: poly(6.5, 6.5, 7, 6.5, 7, 0, 9, 0, 9, 6.5, 9.5, 6.5, 9.5, 7, 16, 7, 16, 9, 9.5, 9, 9.5, 9.5, 9, 9.5, 9, 16, 7, 16, 7, 9.5, 6.5, 9.5, 6.5, 9, 0, 9, 0, 7, 6.5, 7) }
}
#genO atlas2("tile3d/square.png") {
    hut: 0, 624, 32, 48
    hutB: 32, 624, 32, 48
    log: 64, 624, 32, 22
    pole: 96, 624, 16, 60
}
#genB atlas2("tile3d/square.png") {
    stump: 112, 624, 16, 16
}

#gen tileset {
    tileSize: 16
    atlas: "genA"
    edge: genEdge
    edge heath: genEdgeHeath
    edge rock: genEdgeRock
    terrain grass { cells: "grass" }
    terrain snow { autotile: genSnow }
    terrain dirt { autotile: genDirt }
    terrain heath { cells: "heath" }
    terrain rock { cells: "rock" }
    terrain water { cells: "water" collide: full }
    terrain sand { autotile: genSand }
    terrain dune { autotile: genDune }
    terrain mud { autotile: genMud }
    terrain path { autotile: genPath over: true }
    transition grass, sand { autotile: genShore }
    transition water, sand { autotile: genRim ignore: grass }
    rise 1 { side: "r1side" left: "r1left" right: "r1right" single: "r1single" innerLeft: "r1inL" innerRight: "r1inR"
        singleInnerLeft: "r1sInL" singleInnerRight: "r1sInR" singleInner: "r1sIn" span: 1 collide: full }
    rise 2 { side: "r2side" left: "r2left" right: "r2right" single: "r2single" innerLeft: "r2inL" innerRight: "r2inR"
        singleInnerLeft: "r2sInL" singleInnerRight: "r2sInR" singleInner: "r2sIn" span: 2 collide: full }
    ramp stairs {
        piece: "st" left: "stL" right: "stR" single: "st1"
        top: "stTop" topLeft: "stTopL" topRight: "stTopR" topSingle: "st1Top"
        outerLeft: "ovOutL" outerRight: "ovOutR" topOuterLeft: "ovTopOutL" topOuterRight: "ovTopOutR"
        besideLeft: "ovBesL" besideRight: "ovBesR" topBesideLeft: "ovTopBesL" topBesideRight: "ovTopBesR"
    }
    cut slope { nw: "nw" ne: "ne" sw: "sw" se: "se" faceSW: "faceSW" faceSE: "faceSE" swJoin: "swJ" seJoin: "seJ" }
    cut gentle {
        nw: "nw2a", "nw2b"
        ne: "ne2a", "ne2b"
        sw: "sw2a", "sw2b"
        se: "se2a", "se2b"
        faceSW: "faceSW2a", "faceSW2b"
        faceSE: "faceSE2a", "faceSE2b"
        swJoin: "sw2aJ", "sw2bJ"
        seJoin: "se2aJ", "se2bJ"
    }
    bridge planks {
        ew: "pk" left: "pkL" right: "pkR" under: "pkU" underLeft: "pkUL" underRight: "pkUR"
        ns: "pkV" top: "pkT" bottom: "pkB" collide: none
    }
    bridge stone {
        ew: "sn" left: "snL" right: "snR" under: "snU" underLeft: "snUL" underRight: "snUR"
        ns: "snV" top: "snT" bottom: "snB" span: 1 collide: none
    }
    cell road { autotile: genRoad }
    platform canopy {
        edge: genCanopy
        rise 1 { side: "c1side" left: "c1left" right: "c1right" single: "c1single" innerLeft: "c1inL" innerRight: "c1inR"
            singleInnerLeft: "c1sInL" singleInnerRight: "c1sInR" singleInner: "c1sIn" span: 1 collide: full }
        rise 2 { side: "c2side" left: "c2left" right: "c2right" single: "c2single" innerLeft: "c2inL" innerRight: "c2inR"
            singleInnerLeft: "c2sInL" singleInnerRight: "c2sInR" singleInner: "c2sIn" span: 2 collide: full }
    }
    cell doorA { draw: side }
    cell doorB { draw: side }
    cell doorC { draw: side }
    cell duney { countsAs: dune }
    cell muddy { countsAs: mud }
    cell fence { autotile: genFence }
}

#gen2 tileset {
    tileSize: 16
    atlas: "genB"
    terrain moss { autotile: genMoss }
    cell stump { draw: under collide: poly(4, 6, 12, 6, 12, 14, 4, 14) }
}
#genObjects tileset {
    tileSize: 16
    atlas: "genO"
    cell hut { size: 2, 2 draw: sorted offset: 0, -16 collide: full }
    cell hutB { size: 2, 2 anchor: 1, 0 draw: sorted offset: 0, -16 collide: full }
    cell log { size: 2, 1 draw: sorted offset: 0, -6 collide: full }
    cell pole { size: 1, 2 draw: sorted offset: 0, -28 collide: full }
}
`,r1=`version: 1.0

// Tile Fill Demo
// tilemap(fill(tileset, terrain: $t, cols: $c, rows: $r)) places a tile map with no rows written:
// cols by rows cells of one terrain, in a ring of none one cell wide, so its edges are drawn as they
// are in a written map. Its terrain and size are parameters of the programmable: drag a slider or
// pick a terrain and the map is made again in place. An expression over the parameters works too:
// the meadow around the patch is $cols + 4 by $rows + 4.
// Tileset: Minifantasy - Forgotten Plains by Krishna Palacio

#fp atlas2("Tileset/Minifantasy_ForgottenPlainsTiles.png") {
    grass: 32, 24, 8, 8, index: 0
    grass: 32, 40, 8, 8, index: 1
    grass: 32, 48, 8, 8, index: 2
    grass: 32, 32, 8, 8, index: 3
}

// The dirt patch of the sheet is a corner set: one tile per grid corner
#dirtCorner autotile {
    format: corner
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [56, 24, 24, 40]
    mapping: [1:8, 2:6, 3:7, 4:2, 5:5, 6:11, 7:13, 8:0, 9:14, 10:3, 11:12, 12:1, 13:10, 14:9, 15:4]
}

// The sheet has no water: demo autotiles, two frames of it
#water autotile { format: corner tileSize: 8 demo: #2A4A9A, #4A78D0 }
#waterB autotile { format: corner tileSize: 8 demo: #2A4A9A, #5A88E0 }

#meadowTiles tileset {
    tileSize: 8
    atlas: "fp"
    terrain grass { cells: "grass" }
    terrain dirt { autotile: dirtCorner }
    terrain water { autotile: water, waterB duration: 600 }
}

#tilemapFillDemo programmable(terrain:[water, dirt, grass]=water, cols:uint=8, rows:uint=4) {
    pos: 50, 80

    text(exo2_16, "Tile Fill", #7fdbda): 0, 0
    text(exo2_14, 'a fill of \${terrain}, \${cols} by \${rows} cells, in a meadow \${cols + 4} by \${rows + 4}', #aaaaaa, left, 560): 150, 4
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // The terrain: a parameter of the programmable
    text(exo2_14, "Terrain:", #aaaaaa): 0, 38
    placeholder(generated(cross(70, 22, #FF0000)), builderParameter("waterBtn")) {
        pos: 70, 33
        settings{text=>"Water", width:int=>70, height:int=>22, font=>"m6x11"}
    }
    placeholder(generated(cross(70, 22, #FF0000)), builderParameter("dirtBtn")) {
        pos: 150, 33
        settings{text=>"Dirt", width:int=>70, height:int=>22, font=>"m6x11"}
    }
    placeholder(generated(cross(70, 22, #FF0000)), builderParameter("grassBtn")) {
        pos: 230, 33
        settings{text=>"Grass", width:int=>70, height:int=>22, font=>"m6x11"}
    }

    // Its size: two more parameters
    text(exo2_14, "Cols:", #aaaaaa): 330, 38
    placeholder(generated(cross(100, 16, #FF0000)), builderParameter("colsSlider")) {
        pos: 375, 40
        settings{size:int=>100}
    }
    text(exo2_14, "Rows:", #aaaaaa): 500, 38
    placeholder(generated(cross(100, 16, #FF0000)), builderParameter("rowsSlider")) {
        pos: 548, 40
        settings{size:int=>100}
    }

    // Two fills, three times the size: the meadow, and the patch two cells in from its edge
    point {
        pos: 0, 80
        scale: 3
        tilemap(fill(meadowTiles, terrain: grass, cols: $cols + 4, rows: $rows + 4)): 0, 0
        tilemap(fill(meadowTiles, terrain: $terrain, cols: $cols, rows: $rows)): 16, 16
    }

    text(exo2_14, "What is in the file", #7fdbda): 660, 90
    text(exo2_light_14, "No #name tilemap and no rows: tilemap(fill(meadowTiles, terrain: $terrain, cols: $cols, rows: $rows)) makes the map where it is placed, cols by rows cells of the terrain in a ring of none, so its edges are drawn as in a written map.", #aaaaaa, left, 220): 660, 110
    text(exo2_14, "Following its parameters", #7fdbda): 660, 250
    text(exo2_light_14, "The sliders and buttons only call setParameter. Each map is made again in place, the same TileMap; the meadow's size is an expression over them ($cols + 4 by $rows + 4) and follows too.", #aaaaaa, left, 220): 660, 270
}
`,i1=`version: 1.0

// Iso & Hex Maps Demo
// The same tile maps on two other grids: the tileset says its grid, the map is rows of characters
// as on the square one. Left, an isometric city: Kenney's blocks 132 wide whose top is a 132x66
// diamond with 33 pixels of side under it (tileOffset: 0, 33 puts the top on the cell), every block
// a terrain so each covers the sides of the ones behind it, houses sorted among the actors. Right,
// an island on pointy hexes 32x28 whose upright sides are 12 (rows 20 apart), the Hexset's 32x48
// frames with their face 14 rows above the bottom. A raised cell is drawn lifted, half a cell a
// level, its side a rise's piece a level. Raise and lower cells live: setLevel draws the cell's
// chunk again, and toCell finds the cell whose top or side is under the pointer.
// Tiles: Kenney (www.kenney.nl), CC0; Hexset v0.1.1 by mbartelsm, CC0. See attribution.md.

#cityTiles tileset {
    grid: isometric, 132, 66
    tileOffset: 0, 33
    atlas: "isohex/isoCity"
    terrain plaza { cells: "plaza" }
    terrain asphalt { cells: "asphalt" }
    terrain roadA { cells: "roadA" }
    terrain roadB { cells: "roadB" }
    terrain cross { cells: "cross" }
    terrain park { cells: "treeBlock" metadata { park:bool => true } }
    cell house { draw: actors metadata { building:bool => true } }
    rise any { side: "cliff" }
}

#city tilemap {
    tileset: cityTiles
    size: 6, 6
    legend { ".": plaza, "a": asphalt, "-": roadA, "|": roadB, "+": cross, "t": park }
    terrain: [
        "..|...",
        "t.|.t.",
        "--+---",
        "..|aa.",
        ".t|aa.",
        "..|...",
    ]
    layer buildings { legend { "h": house } rows: [
        "h     ",
        "   h  ",
        "      ",
        "h     ",
        "     h",
        "   h  ",
    ] }
    levels: [
        "000000",
        "000000",
        "000000",
        "000110",
        "000112",
        "000000",
    ]
}

#hexsetTiles tileset {
    grid: hex, 32, 28, pointy, odd, 12
    tileOffset: 0, 14
    atlas: "isohex/hexset"
    terrain deep_water { cells: "deep_water" metadata { swim:bool => true } }
    terrain desert { cells: "desert" }
    terrain temperate { cells: "temperate" }
    terrain temperate_hill { cells: "temperate_hill" }
    terrain stone_mountain { cells: "stone_mountain" metadata { climb:bool => true } }
    // every level under a raised hex is the plain stone frame: its side is grey rock with no band
    rise any { side: "stone" }
}

#island tilemap {
    tileset: hexsetTiles
    size: 7, 6
    legend { "~": deep_water, "d": desert, ".": temperate, "h": temperate_hill, "^": stone_mountain }
    terrain: [
        "~~~~~~~",
        "~~..h~~",
        "~d.^^.~",
        "~~dh..~",
        "~~~.d~~",
        "~~~~~~~",
    ]
    levels: [
        "0000000",
        "0000100",
        "0000000",
        "0001000",
        "0000000",
        "0000000",
    ]
}

#tilemapGridsDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Iso & Hex Maps", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 700): 170, 4
    bitmap(generated(color(900, 1, #7fdbda33))): 0, 22

    // A click raises (left button) or lowers (right button) the cell under the pointer by a level
    text(exo2_14, "Left click raises a cell, right click lowers it", #aaaaaa): 0, 38
    placeholder(generated(cross(80, 20, white)), builderParameter("resetBtn")) {
        pos: 340, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // The maps go here, built in Haxe so their cells can be read and raised
    text(exo2_14, "grid: isometric, 132, 66 (at half size)", #7fdbda): 0, 76
    #cityContainer(updatable) point: 0, 100
    text(exo2_14, "grid: hex, 32, 28, pointy, odd, 12 (at twice its size)", #7fdbda): 440, 76
    #islandContainer(updatable) point: 440, 100

    #cellText(updatable) text(exo2_light_14, "Move over a map to read a cell", #aaaaaa, left, 900): 0, 440

    text(exo2_14, "What is in the file", #7fdbda): 0, 475
    text(exo2_light_14, "A tileset says its grid: grid: isometric or grid: hex with the hex's orientation, which rows or columns are pushed and the length of its sides; tileOffset: moves every frame onto its cell. The maps are written as square ones are: terrain, levels and layers of cells.", #aaaaaa, left, 420): 0, 495
    text(exo2_14, "Drawn back to front", #7fdbda): 440, 475
    text(exo2_light_14, "Off the square grid the ground is drawn back to front, so a block's side or a hex's face is covered by what is in front of it. A raised cell is lifted with its sides under it and sorts with the houses among the actors.", #aaaaaa, left, 420): 440, 495
}
`,o1=`version: 1.0

// Tile Map Demo
// A map of character rows drawn from a tileset: three terrains (grass variants, a dirt corner
// autotile, animated water with a sandy shore where it meets grass), a plateau one level up with
// its rim and its side, stairs up it (a ramp), flowers as a layer of cells, metadata the game reads
// (swim, wall, climb), and marks. Paint it live: the chunk a cell is in is drawn again, not the map.
// In a .manim, \`tilemap(meadow): x, y\` places it; here Haxe builds it with buildTilemap("meadow")
// to paint it, and puts it under #mapContainer.
// Tileset: Minifantasy - Forgotten Plains by Krishna Palacio

#fp atlas2("Tileset/Minifantasy_ForgottenPlainsTiles.png") {
    grass: 32, 24, 8, 8, index: 0
    grass: 32, 40, 8, 8, index: 1
    grass: 32, 48, 8, 8, index: 2
    grass: 32, 32, 8, 8, index: 3
    flower: 16, 8, 8, 8
    // the cliff face under the sheet's grass plateau (the plus-shaped sample at 268, 64, on a grid
    // 4 px off the sheet's): its row below the plateau's lip, with both ends
    cliffL: 268, 104, 8, 8
    cliff: 276, 104, 8, 8
    cliffR: 324, 104, 8, 8
    // where the face stops against higher ground: in the sample, the face running into the lower
    // arm's border, from its left (276) and its right (316)
    cliffInR: 276, 104, 8, 8
    cliffInL: 316, 104, 8, 8
    // the sheet's stairs (of its stone cliff: the brown cliff has none), three wide with dark sides:
    // the top step on the plateau's edge, then the bottom step row, as this face is one row tall
    stairsTopL: 80, 152, 8, 8
    stairsTop: 88, 152, 8, 8
    stairsTopR: 96, 152, 8, 8
    stairsL: 80, 168, 8, 8
    stairs: 88, 168, 8, 8
    stairsR: 96, 168, 8, 8
    stairs1Top: 32, 144, 8, 8
    stairs1: 32, 160, 8, 8
}

// The dirt patch of the sheet is a corner set: one tile per grid corner
#dirtCorner autotile {
    format: corner
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [56, 24, 24, 40]
    mapping: [1:8, 2:6, 3:7, 4:2, 5:5, 6:11, 7:13, 8:0, 9:14, 10:3, 11:12, 12:1, 13:10, 14:9, 15:4]
}

// The sheet has no water: demo autotiles, two frames of it, and a sandy shore for where it meets grass
#water autotile { format: corner tileSize: 8 demo: #2A4A9A, #4A78D0 }
#waterB autotile { format: corner tileSize: 8 demo: #2A4A9A, #5A88E0 }
#shore autotile { format: corner tileSize: 8 demo: #D8C47A, #4A78D0 }
#shoreB autotile { format: corner tileSize: 8 demo: #D8C47A, #5A88E0 }
// The plateau's top: the sheet's plus-shaped grass plateau read as a cross set (its bordered back
// and sides, the lip along the front, outer and inner corners). Drawn on the rim of a higher level
// only, so the terrains inside it show. Region [268, 64, 64, 40] (the sample is on a grid 4 px off
// the sheet's): 8 tiles a row, the plus's wide bar in rows 2 to 4.
#cliffTop autotile {
    format: cross
    tileSize: 8
    file: "Tileset/Minifantasy_ForgottenPlainsTiles.png"
    region: [268, 64, 64, 40]
    mapping: [
        0: 17,   // N edge: the back
        1: 24,   // W edge
        2: 27,   // centre
        3: 31,   // E edge
        4: 33,   // S edge: the lip over the face
        5: 16,   // NW outer
        6: 23,   // NE outer
        7: 32,   // SW outer
        8: 39,   // SE outer
        9: 21,   // inner NE
        10: 18,  // inner NW
        11: 37,  // inner SE
        12: 34   // inner SW
    ]
}

#plains tileset {
    tileSize: 8
    atlas: "fp"
    edge: cliffTop
    // the cliff's 13 pieces draw no ledge or step narrower than this, its sides being thick slopes:
    // levels go in blocks of 3 x 2 cells, and setLevel raises or lowers the block a cell is in
    levelBlock: 3, 2
    terrain grass { cells: "grass" metadata { cost:int => 1 } }
    // the cliff's top is grass: dirt and water on a plateau's rim are drawn as grass
    terrain dirt { autotile: dirtCorner rim: grass metadata { cost:int => 2 } }
    terrain water { autotile: water, waterB duration: 600 rim: grass metadata { swim:bool => true, cost:int => 4 } }
    transition grass, water { autotile: shore, shoreB }
    rise 1 {
        side: "cliff" left: "cliffL" right: "cliffR" innerLeft: "cliffInL" innerRight: "cliffInR" span: 1
        metadata { wall:bool => true }
    }
    // stairs in the side's place where the levels rows mark them "/", the top step over them
    ramp stairs {
        piece: "stairs" left: "stairsL" right: "stairsR" single: "stairs1"
        top: "stairsTop" topLeft: "stairsTopL" topRight: "stairsTopR" topSingle: "stairs1Top"
        metadata { climb:bool => true }
    }
}

#meadow tilemap {
    tileset: plains
    size: 40, 24
    legend { ".": grass, "d": dirt, "~": water }
    terrain: [
        "........................................",
        "........................................",
        "...dddddddddd...........................",
        "...dddddddddd..............~~~~.........",
        "...dddddddddd...........~~~~~~~~~~......",
        "...dddddddddd...........~~~~~~~~~~......",
        "...dddddddddd...........~~~~~~~~~~......",
        "........................~~~~~~~~~~......",
        "........................~~~~~~~~~~......",
        "........................~~~~~~~~~~......",
        "........................................",
        "........................................",
        "........................................",
        "............dddddd......................",
        "............dddddd......................",
        "........................................",
        "..............................~~~~~~....",
        "..............................~~~~~~....",
        "..............................~~~~~~....",
        "..............................~~~~~~....",
        "........................................",
        "........................................",
        "........................................",
        "........................................",
    ]
    levels {
        legend { "/": ramp stairs }
        rows: [
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000001111111111110000000000000000000",
        "0000000001111111111110000000000000000000",
        "0000000001111111111110000000000000000000",
        "0000000001111111111110000000000000000000",
        "0000000000000///000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        "0000000000000000000000000000000000000000",
        ]
    }
    layer props {
        legend { "f": flower }
        rows: [
            "                                        ",
            "                                        ",
            "                                    f   ",
            "                f                       ",
            "                                        ",
            "                                        ",
            "                                        ",
            "                                        ",
            "                    f                   ",
            "          f                             ",
            "  f                                     ",
            "                                        ",
            "                                      f ",
            "                                        ",
            "                          f             ",
            " f                                      ",
            "                                        ",
            "                                        ",
            "                                        ",
            "                                        ",
            "     f                                  ",
            "                      f                 ",
            "                                        ",
            "                                        ",
        ]
    }
    marks { spawn: 2, 22  exit: 37, 1, 2, 2 }
}

#tilemapDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Tile Map", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 560): 150, 4
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Brushes: a terrain, or the ground raised and lowered
    text(exo2_14, "Paint:", #aaaaaa): 0, 38
    placeholder(generated(cross(30, 26, white)), builderParameter("grassBtn")) {
        pos: 50, 32
        settings{color=>#6FA430, width:int=>30, height:int=>26}
    }
    placeholder(generated(cross(30, 26, white)), builderParameter("dirtBtn")) {
        pos: 90, 32
        settings{color=>#8B5A2B, width:int=>30, height:int=>26}
    }
    placeholder(generated(cross(30, 26, white)), builderParameter("waterBtn")) {
        pos: 130, 32
        settings{color=>#4A78D0, width:int=>30, height:int=>26}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("raiseBtn")) {
        pos: 180, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("lowerBtn")) {
        pos: 270, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("resetBtn")) {
        pos: 380, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(80, 20, white)), builderParameter("gapsBtn")) {
        pos: 470, 30
        settings{width:int=>80, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // The map goes here, built in Haxe so it can be painted
    #mapContainer(updatable) point: 0, 70

    #cellText(updatable) text(exo2_light_14, "Move over the map to read a cell", #aaaaaa, left, 640): 0, 465

    text(exo2_14, "What is in the file", #7fdbda): 660, 70
    text(exo2_light_14, "A tileset says what to draw with: terrains bottom first, a transition for the shore, the rim of a higher level and the side below it, and metadata the game reads. A map is rows of characters: terrain, levels, layers of cells, marks.", #aaaaaa, left, 220): 660, 90
    text(exo2_14, "Painting", #7fdbda): 660, 240
    text(exo2_light_14, "setTerrain and setLevel change the map's own rows. The map is drawn in chunks of 8 cells here: only the chunk a cell is in is drawn again. Raise next to the plateau and watch its side follow. The tileset says levelBlock: 3, 2, as this cliff's 13 pieces draw no narrower ledge or step: the ground is raised and lowered in blocks of 3 x 2. Its top is grass, and dirt and water say rim: grass. Gaps marks any cell the art cannot draw.", #aaaaaa, left, 220): 660, 260
}
`,l1=`version: 1.0

// Tiles from 3D
// Every case hx-multianim's tile map check (test/tile3d) draws, with the tiles it captured from 3D
// renders of the same solids: a raised cell with every set of neighbours, stairs, cut corners,
// bridges, roads, terrains meeting, overlays, transitions, fences, doors, objects of several cells,
// on the square grid and on the isometric and hex grids. Each pixel of a captured piece is the
// colour the 3D shows there most often, so the art is plain: every piece reads at a glance.
//
// The tilesets are in demos/gamelike/tile3d/<grid>.manim, the cases in tile3d/cases.json (both
// written by \`test.bat 3d export\`). Haxe builds each case's map from its rows and draws the 3D of
// the map as it stands (the check's own model), then the pixels where the two differ.
//
// Browse goes case by case; Gallery shows a page of a category; Tour visits every category in a
// random order, a few of its cases each, one after another. With Morph on, the map is changed into
// the next case by its setters (setLevel, setTerrain, setCell, setCornerCell) a cell at a time,
// drawing only the chunks each change touches; the 3D follows. Click a cell to raise it, right
// click to lower it.

#tiles3dDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Tiles from 3D", #7fdbda): 0, 0
    #statusText(updatable) text(exo2_14, "", #aaaaaa, left, 1000): 150, 4
    bitmap(generated(color(1180, 1, #7fdbda33))): 0, 22

    // Which grid, category and case
    placeholder(generated(cross(84, 20, white)), builderParameter("gridPrevBtn")) {
        pos: 0, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("gridNextBtn")) {
        pos: 88, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(100, 20, white)), builderParameter("catPrevBtn")) {
        pos: 188, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(100, 20, white)), builderParameter("catNextBtn")) {
        pos: 292, 30
        settings{width:int=>100, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("casePrevBtn")) {
        pos: 408, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("caseNextBtn")) {
        pos: 496, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    // What is shown, and how
    placeholder(generated(cross(84, 20, white)), builderParameter("browseBtn")) {
        pos: 640, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("galleryBtn")) {
        pos: 728, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("tourBtn")) {
        pos: 816, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("morphBtn")) {
        pos: 940, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }
    placeholder(generated(cross(84, 20, white)), builderParameter("threeDBtn")) {
        pos: 1028, 30
        settings{width:int=>84, height:int=>30, font=>"m6x11", fontColor=>#ffffff}
    }

    #titleText(updatable) text(exo2_14, "", #7fdbda, left, 1180): 0, 72

    // The maps, the 3D and the differences go here, built in Haxe
    #mapContainer(updatable) point: 0, 96

    #cellText(updatable) text(exo2_light_14, "", #aaaaaa, left, 1180): 0, 560
    #notesText(updatable) text(exo2_light_14, "", #888888, left, 1180): 0, 582
    #sourceText(updatable) text(exo2_light_12, "", #666666, left, 1180): 0, 626
}
`,s1=`version: 1.0

// Inline atlas2: define named tile regions carved from the already-loaded "ui" sheet texture.
#uiInline atlas2(sheet("ui")) {
  chk-on: 1074, 0, 20, 20
  chk-off: 1042, 40, 20, 20
  drop: 1261, 20, 10, 10
}

#bitmapsAtlasShowcase programmable() {
  // Section 1: Generated color bitmaps
  text(exo2_16, "generated(color(w, h, color)):", #cccccc): 0, 0

  // Row of generated colored bitmaps
  bitmap(generated(color(60, 60, #ff4444))): 0, 30
  bitmap(generated(color(60, 60, #ff8844))): 70, 30
  bitmap(generated(color(60, 60, #ffff44))): 140, 30
  bitmap(generated(color(60, 60, #44ff44))): 210, 30
  bitmap(generated(color(60, 60, #44ffff))): 280, 30
  bitmap(generated(color(60, 60, #4444ff))): 350, 30
  bitmap(generated(color(60, 60, #ff44ff))): 420, 30
  bitmap(generated(color(60, 60, #ffffff))): 490, 30

  // Labels
  text(m6x11, "red", #888888, center, 60): 0, 96
  text(m6x11, "orange", #888888, center, 60): 70, 96
  text(m6x11, "yellow", #888888, center, 60): 140, 96
  text(m6x11, "green", #888888, center, 60): 210, 96
  text(m6x11, "cyan", #888888, center, 60): 280, 96
  text(m6x11, "blue", #888888, center, 60): 350, 96
  text(m6x11, "magenta", #888888, center, 60): 420, 96
  text(m6x11, "white", #888888, center, 60): 490, 96

  // Section 2: Generated cross bitmaps (placeholder markers)
  text(exo2_16, "generated(cross(w, h, #FF0000)):", #cccccc): 0, 130

  bitmap(generated(cross(30, 30, white))): 0, 160
  bitmap(generated(cross(50, 50, black))): 40, 160
  bitmap(generated(cross(80, 40, #FFFFFFFF))): 100, 160
  bitmap(generated(cross(40, 80, #FF0000))): 190, 160
  bitmap(generated(cross(100, 60, #FF0000))): 240, 160

  text(m6x11, "30x30", #888888): 0, 248
  text(m6x11, "50x50", #888888): 40, 248
  text(m6x11, "80x40", #888888): 100, 248
  text(m6x11, "40x80", #888888): 190, 248
  text(m6x11, "100x60", #888888): 240, 248

  // Section 3: Generated colorWithText
  text(exo2_16, "generated(colorWithText(w, h, color, text, textColor, font)):", #cccccc): 0, 280

  bitmap(generated(colorWithText(80, 40, #ff4444, "A", white, m6x11))): 0, 310
  bitmap(generated(colorWithText(80, 40, #ff8844, "B", white, m6x11))): 90, 310
  bitmap(generated(colorWithText(80, 40, #44aa44, "C", white, m6x11))): 180, 310
  bitmap(generated(colorWithText(80, 40, #4488cc, "D", white, m6x11))): 270, 310
  bitmap(generated(colorWithText(80, 40, #9c27b0, "E", white, m6x11))): 360, 310
  bitmap(generated(colorWithText(80, 40, #ff7f50, "F", black, m6x11))): 450, 310

  // Larger with numbers
  bitmap(generated(colorWithText(50, 50, #2c5f7c, "1", white, m6x11))): 0, 360
  bitmap(generated(colorWithText(50, 50, #4a90a4, "2", white, m6x11))): 60, 360
  bitmap(generated(colorWithText(50, 50, #7fdbda, "3", black, m6x11))): 120, 360
  bitmap(generated(colorWithText(50, 50, #ffeb3b, "4", black, m6x11))): 180, 360
  bitmap(generated(colorWithText(50, 50, #4caf50, "5", white, m6x11))): 240, 360

  // Section 4: Real bitmap files
  text(exo2_16, 'bitmap(file("filename.png")):', #cccccc): 0, 430

  bitmap(file("star.png")): 0, 460
  bitmap(file("spark.png")): 60, 460
  bitmap(file("dot.png")): 120, 460
  bitmap(file("flare.png")): 180, 460
  bitmap(file("ring.png")): 280, 460

  text(m6x11, "star", #888888): 0, 510
  text(m6x11, "spark", #888888): 60, 510
  text(m6x11, "dot", #888888): 120, 510
  text(m6x11, "flare", #888888): 180, 510
  text(m6x11, "ring", #888888): 280, 510

  // Section 5: Atlas sprites - UI sheet
  text(exo2_16, 'bitmap(sheet("ui", "name")):', #cccccc): 0, 540

  bitmap(sheet("ui", "CheckBox_on_idle")): 0, 570
  bitmap(sheet("ui", "CheckBox_off_idle")): 40, 570
  bitmap(sheet("ui", "RadioButton_on_idle")): 80, 570
  bitmap(sheet("ui", "RadioButton_off_idle")): 120, 570
  bitmap(sheet("ui", "Slider_button_idle")): 160, 570
  bitmap(sheet("ui", "Toggle_on_idle")): 200, 570
  bitmap(sheet("ui", "Toggle_off_idle")): 250, 570
  bitmap(sheet("ui", "icon_drop")): 300, 570

  text(m6x11, "ChkOn", #888888): 0, 600
  text(m6x11, "ChkOff", #888888): 40, 600
  text(m6x11, "RadOn", #888888): 80, 600
  text(m6x11, "RadOff", #888888): 120, 600
  text(m6x11, "Slider", #888888): 160, 600
  text(m6x11, "TglOn", #888888): 200, 600
  text(m6x11, "TglOff", #888888): 250, 600
  text(m6x11, "Drop", #888888): 300, 600

  // Section 6: Atlas sprites - Crew sheet
  text(exo2_16, 'bitmap(sheet("crew2", "name")):', #cccccc): 0, 630

  @scale(2) bitmap(sheet("crew2", "marine_r_standing")): 0, 660
  @scale(2) bitmap(sheet("crew2", "marine_l_standing")): 70, 660
  @scale(2) bitmap(sheet("crew2", "icon-circle")): 140, 660
  @scale(2) bitmap(sheet("crew2", "icon-cross")): 180, 660
  @scale(2) bitmap(sheet("crew2", "icon-skull")): 220, 660
  @scale(2) bitmap(sheet("crew2", "icon-shield")): 260, 660

  text(m6x11, "marine_r", #888888): 0, 710
  text(m6x11, "marine_l", #888888): 70, 710
  text(m6x11, "circle", #888888): 140, 710
  text(m6x11, "cross", #888888): 180, 710
  text(m6x11, "skull", #888888): 220, 710
  text(m6x11, "shield", #888888): 260, 710

  // Section 7: Alpha variations
  text(exo2_16, "Alpha variations:", #cccccc): 0, 740

  @alpha(1.0) bitmap(generated(color(60, 40, #ff7f50))): 0, 770
  @alpha(0.8) bitmap(generated(color(60, 40, #ff7f50))): 70, 770
  @alpha(0.6) bitmap(generated(color(60, 40, #ff7f50))): 140, 770
  @alpha(0.4) bitmap(generated(color(60, 40, #ff7f50))): 210, 770
  @alpha(0.2) bitmap(generated(color(60, 40, #ff7f50))): 280, 770

  text(m6x11, "1.0", #888888, center, 60): 0, 816
  text(m6x11, "0.8", #888888, center, 60): 70, 816
  text(m6x11, "0.6", #888888, center, 60): 140, 816
  text(m6x11, "0.4", #888888, center, 60): 210, 816
  text(m6x11, "0.2", #888888, center, 60): 280, 816

  // Section 8: Scale
  text(exo2_16, "Scale:", #cccccc): 0, 850

  @scale(1) bitmap(generated(color(20, 20, #4caf50))): 0, 880
  @scale(2) bitmap(generated(color(20, 20, #4caf50))): 30, 880
  @scale(3) bitmap(generated(color(20, 20, #4caf50))): 80, 880
  @scale(4) bitmap(generated(color(20, 20, #4caf50))): 150, 880

  text(m6x11, "1x", #888888): 0, 960
  text(m6x11, "2x", #888888): 30, 960
  text(m6x11, "3x", #888888): 80, 960
  text(m6x11, "4x", #888888): 150, 960

  // Section 9: Inline atlas2 — named tiles defined in .manim (carved from the ui sheet)
  text(exo2_16, 'Inline atlas2 — bitmap(sheet("uiInline", "name")):', #cccccc): 0, 1000

  @scale(2) bitmap(sheet("uiInline", "chk-on")): 0, 1030
  @scale(2) bitmap(sheet("uiInline", "chk-off")): 60, 1030
  @scale(2) bitmap(sheet("uiInline", "drop")): 120, 1030

  text(m6x11, "chk-on", #888888): 0, 1080
  text(m6x11, "chk-off", #888888): 60, 1080
  text(m6x11, "drop", #888888): 120, 1080

  // Section 10: tileGroup — GPU-batched bitmaps merged into a single draw call
  text(exo2_16, "tileGroup — GPU-batched bitmaps:", #cccccc): 0, 1110

  tileGroup {
    bitmap(generated(color(40, 40, #cc4444))): 0, 1140
    bitmap(generated(color(40, 40, #44cc44))): 44, 1140
    bitmap(generated(color(40, 40, #4444cc))): 88, 1140
    bitmap(generated(color(40, 40, #cccc44))): 132, 1140
  }
  text(m6x11, "4 bitmaps batched into one TileGroup draw call", #888888): 0, 1190
}
`,d1=`version: 1.0

paths {
    #straightLine path {
        lineTo(100, 0)
    }
}

#returnAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.5
    easing: easeoutelastic
}

#snapAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.7
    easing: easeoutcubic
}

#ninepatchShowcase programmable() {
  // Section 1: Same ninepatch at different sizes
  text(exo2_16, "Window_3x3_idle at 5 different sizes:", #cccccc): 0, 0

  ninepatch("ui", "Window_3x3_idle", 100, 60): 0, 30
  text(m6x11, "100 x 60", #888888, center, 100): 0, 96

  ninepatch("ui", "Window_3x3_idle", 200, 80): 120, 30
  text(m6x11, "200 x 80", #888888, center, 200): 120, 116

  ninepatch("ui", "Window_3x3_idle", 300, 120): 340, 30
  text(m6x11, "300 x 120", #888888, center, 300): 340, 156

  ninepatch("ui", "Window_3x3_idle", 150, 200): 660, 30
  text(m6x11, "150 x 200", #888888, center, 150): 660, 236

  ninepatch("ui", "Window_3x3_idle", 400, 40): 0, 180
  text(m6x11, "400 x 40", #888888, center, 400): 0, 226

  // Section 2: Button ninepatches
  text(exo2_16, "Button ninepatches at different sizes:", #cccccc): 0, 270

  ninepatch("ui", "button-idle", 100, 30): 0, 300
  text(m6x11, "idle 100x30", #888888): 0, 336

  ninepatch("ui", "button-hover", 150, 30): 120, 300
  text(m6x11, "hover 150x30", #888888): 120, 336

  ninepatch("ui", "button-pressed", 200, 30): 290, 300
  text(m6x11, "pressed 200x30", #888888): 290, 336

  ninepatch("ui", "button-idle", 300, 50): 0, 370
  text(m6x11, "idle 300x50", #888888): 0, 426

  ninepatch("ui", "button-hover", 80, 80): 320, 370
  text(m6x11, "hover 80x80", #888888): 320, 456

  // Section 3: Scaled ninepatches
  text(exo2_16, "Scaled ninepatches:", #cccccc): 0, 490

  @scale(2) ninepatch("ui", "Window_3x3_idle", 80, 40): 0, 520
  text(m6x11, "scale 2", #888888): 0, 610

  @scale(3) ninepatch("ui", "Window_3x3_idle", 60, 30): 200, 520
  text(m6x11, "scale 3", #888888): 200, 620

  // Section 4: tiled beside stretched — the same cell, its middle and edges repeated or stretched
  text(exo2_16, "Tiled (the default) beside stretched:", #cccccc): 0, 660
  @scale(3) ninepatch("ui", "button-hover", 90, 40): 0, 690
  text(m6x11, "button-hover, tile", #888888): 0, 816
  @scale(3) ninepatch("ui", "button-hover", 90, 40, stretch): 300, 690
  text(m6x11, "button-hover, stretch", #888888): 300, 816
  @scale(3) ninepatch("ui", "Droppanel_3x3_idle", 90, 40, tile): 600, 690
  text(m6x11, "Droppanel, tile", #888888): 600, 816

  // Section 5: the sheet and the cell as parameters — one programmable, four styles
  text(exo2_16, "Sheet and cell from a parameter (\\"button-\\" + $style):", #cccccc): 0, 850
  staticRef(styledButton, style => "idle"): 0, 880
  staticRef(styledButton, style => "hover"): 140, 880
  staticRef(styledButton, style => "pressed"): 280, 880
  staticRef(styledButton, style => "disabled"): 420, 880

  // Section 6: the frames of an indexed name — one each, and all of them played in a loop
  text(exo2_16, "Frames of an indexed name (index: 0..3) and the loop (fps: 6):", #cccccc): 0, 940
  @scale(2) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", 50, 30, index: 0): 0, 970
  @scale(2) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", 50, 30, index: 1): 120, 970
  @scale(2) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", 50, 30, index: 2): 240, 970
  @scale(2) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", 50, 30, index: 3): 360, 970
  @scale(2) ninepatch("ui", "Animated button test - Altcolor/Button_Warning_3x3_idle", 80, 30, fps: 6): 520, 970
  text(m6x11, "fps: 6", #888888): 520, 1036
}

#styledButton programmable(style:string="idle") {
  ninepatch("ui", "button-" + $style, 120, 40): 0, 0
  text(m6x11, $style, #ffffff, center, 120): 0, 14
}

#resizablePanel programmable(width:60..510=210, height:60..210=150) {
    ninepatch("ui", "Window_3x3_idle", $width, $height): 0, 0
    #sizeText(updatable) text(m6x11, "210 x 150", #ffffff, left, 200): 10, 10
}
`,c1=`version: 1.0

#pixelsGraphicsShowcase programmable() {
  // Section 1: Pixels primitives
  text(exo2_16, "Pixels primitives:", #cccccc): 0, 0

  // Colored squares
  point {
    pos: 0, 30
    pixels (
      filledrect 0, 0, 20, 20, #ff4444
      filledrect 20, 0, 20, 20, #44ff44
      filledrect 0, 20, 20, 20, #4444ff
      filledrect 20, 20, 20, 20, #ffff44
    ) {
      scale: 3
    }
    text(m6x11, "Colored squares", #888888): 0, 130
  }

  // Diagonal lines
  point {
    pos: 180, 30
    pixels (
      line 0, 0, 30, 30, #ff4444
      line 30, 0, 0, 30, #44ff44
      line 0, 15, 30, 15, #4444ff
      line 15, 0, 15, 30, #ffff44
    ) {
      scale: 4
    }
    text(m6x11, "Lines crossing", #888888): 0, 130
  }

  // Single pixels
  point {
    pos: 360, 30
    pixels (
      pixel 0, 0, #ff0000
      pixel 2, 0, #00ff00
      pixel 4, 0, #0000ff
      pixel 0, 2, #ffff00
      pixel 2, 2, #ff00ff
      pixel 4, 2, #00ffff
      pixel 1, 1, #ffffff
      pixel 3, 1, #ffffff
    ) {
      scale: 16
    }
    text(m6x11, "Individual pixels", #888888): 0, 130
  }

  // Border rectangle
  point {
    pos: 500, 30
    pixels (
      rect 0, 0, 1, 30, #ff7f50
      rect 0, 0, 30, 1, #ff7f50
      rect 29, 0, 1, 30, #ff7f50
      rect 0, 29, 30, 1, #ff7f50
    ) {
      scale: 4
    }
    text(m6x11, "1px border rect", #888888): 0, 130
  }

  // Section 2: Graphics primitives
  text(exo2_16, "Graphics primitives:", #cccccc): 0, 190

  // Filled rectangle
  point {
    pos: 0, 220
    graphics (
      rect(#cc4444, filled, 80, 60): 0, 0
    );
    text(m6x11, "Filled rect", #888888): 0, 70
  }

  // Filled circle
  point {
    pos: 120, 250
    graphics (
      circle(#44cc44, filled, 30): 0, 0
    );
    text(m6x11, "Filled circle", #888888): -30, 40
  }

  // Circle outline
  point {
    pos: 240, 250
    graphics (
      circle(#4488cc, 3, 30): 0, 0
    );
    text(m6x11, "Circle outline", #888888): -30, 40
  }

  // Rounded rectangle
  point {
    pos: 340, 220
    graphics (
      roundRect(#cc8844, filled, 100, 60, 12): 0, 0
    );
    text(m6x11, "Rounded rect", #888888): 0, 70
  }

  // Line
  point {
    pos: 480, 220
    graphics (
      line(#44cccc, 3, 0, 0, 80, 60);
      line(#cc44cc, 3, 80, 0, 0, 60);
    );
    text(m6x11, "Lines (X)", #888888): 0, 70
  }

  // Polygon (triangle)
  point {
    pos: 620, 250
    graphics (
      polygon(#cc44cc, filled,
        0, -30,
        26, 30,
        -26, 30
      );
    );
    text(m6x11, "Triangle", #888888): -26, 40
  }

  // Ellipse (filled + outline)
  point {
    pos: 720, 250
    graphics (
      ellipse(#44cc88, filled, 70, 40): 0, 0
      ellipse(#cc8844, 2, 40, 22): 0, 0
    );
    text(m6x11, "Ellipse", #888888): -35, 40
  }

  // Section 3: Combined shapes
  text(exo2_16, "Combined shapes:", #cccccc): 0, 330

  // Simple face
  point {
    pos: 60, 400
    graphics (
      circle(#ffcc88, filled, 40): 0, 0
      circle(#333333, filled, 6): -14, -10
      circle(#333333, filled, 6): 14, -10
      arc(#333333, 3, 16, 10, 170): 0, 5
    );
    text(m6x11, "Face", #888888, center, 80): -40, 50
  }

  // House
  point {
    pos: 200, 420
    graphics (
      rect(#884422, filled, 60, 40): -30, 0
      polygon(#cc6644, filled,
        -35, 0,
        0, -30,
        35, 0
      );
      rect(#4488cc, filled, 15, 20): -25, 10
      rect(#4488cc, filled, 15, 20): 10, 10
      rect(#663311, filled, 12, 20): -6, 20
    );
    text(m6x11, "House", #888888, center, 80): -40, 50
  }

  // Star shape
  point {
    pos: 360, 400
    graphics (
      polygon(#ffcc00, filled,
        0, -35,
        8, -10,
        35, -10,
        14, 5,
        22, 30,
        0, 15,
        -22, 30,
        -14, 5,
        -35, -10,
        -8, -10
      );
    );
    text(m6x11, "Star", #888888, center, 80): -40, 50
  }

  // Arrow
  point {
    pos: 500, 410
    graphics (
      rect(#44cc88, filled, 50, 16): -25, -8
      polygon(#44cc88, filled,
        25, -20,
        50, 0,
        25, 20
      );
    );
    text(m6x11, "Arrow", #888888, center, 80): -40, 40
  }
}
`,u1=`version: 1.0

// Rich Text AutoFit Demo
// Interactive autoFit mode explorer: choose bounds, fill mode, fonts, and text.

#richTextAutofitDemo programmable() {
    pos: 40, 70

    text(exo2_16, "Rich Text AutoFit", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "Explore autoFit modes interactively. Change bounds, mode, fonts, and text to see how autoFit selects the best font.", #aaaaaa, left, 700): 0, 30

    // ─── Controls Row 1: Mode (radio) ───────────────────
    text(m6x11, "Mode:", #888888): 0, 65
    placeholder(generated(cross(480, 24, #FF0000)), builderParameter("modeRadio")) {
        pos: 45, 61
        settings{radioButtonBuildName=>radio}
    }

    // ─── Controls Row 2: Bounds (Width / Height) ────────
    text(m6x11, "Width:", #888888): 0, 95
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("widthSlider")) {
        pos: 50, 92
        settings{size:int=>200, min:int=>30, max:int=>600, step:int=>10}
    }
    #widthValue(updatable) text(m6x11, "200", #cccccc): 262, 95

    text(m6x11, "Height:", #888888): 300, 95
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("heightSlider")) {
        pos: 350, 92
        settings{size:int=>200, min:int=>8, max:int=>200, step:int=>2}
    }
    #heightValue(updatable) text(m6x11, "40", #cccccc): 562, 95

    // ─── Controls Row 3: Fonts ──────────────────────────
    text(m6x11, "Fonts:", #888888): 0, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkPixellari")): 45, 122
    text(m6x11, "pixellari", #aaaaaa): 67, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkDd")): 140, 122
    text(m6x11, "dd", #aaaaaa): 162, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkM6x11")): 195, 122
    text(m6x11, "m6x11", #aaaaaa): 217, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkM5x7")): 270, 122
    text(m6x11, "m5x7", #aaaaaa): 292, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkM3x6")): 335, 122
    text(m6x11, "m3x6", #aaaaaa): 357, 125

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkF7x5")): 400, 122
    text(m6x11, "f7x5", #aaaaaa): 422, 125

    // Rich text toggle
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("chkRichText")): 480, 122
    text(m6x11, "Rich", #888888): 502, 125

    // ─── Controls Row 4: Text Input (multiline) ─────────
    text(m6x11, "Text:", #888888): 0, 154
    placeholder(generated(cross(500, 60, #FF0000)), builderParameter("textInput")) {
        pos: 35, 150
        settings{buildName=>textInput, font=>dd, placeholder=>"Type text here...", multiline=>true, inputWidth=>450, width=>500}
    }

    // ─── Display Area ───────────────────────────────────
    #statusText(updatable) text(m6x11, "Mode: Width | Bounds: 200 | Fonts: pixellari, dd, m6x11, m5x7, m3x6, f7x5 | Selected: dd", #666666): 0, 225
}
`,p1=`version: 1.0

#richTextShowcase programmable(dmg:1..5=3, dmgColor:color=#FF4444, quest:[accepted,progress,complete]=accepted, equip:[sword,shield,empty]=sword) {

  // Section 1: Named styles
  text(exo2_16, "Named Styles", #7fdbda): 0, 0
  bitmap(generated(color(600, 30, #282838))): 0, 28
  richText(dd, "Deal [damage]50 damage[/] for [gold]100g[/] [em]now[/]", white, left, 600,
      styles: {damage: color(#FF4444), gold: color(#FFD700) font("dd_thin"), em: font("dd_thin")}): 8, 34
  text(m6x11, 'styles: {damage: color(#FF4444), gold: color(#FFD700) font("dd_thin")}', #666666): 0, 62

  // Section 2: Named color styles
  text(exo2_16, "Named Color Styles", #7fdbda): 0, 90
  bitmap(generated(color(600, 30, #282838))): 0, 118
  richText(dd, "[r]red[/] [b]blue[/] [g]gold[/] [l]lime[/] [cy]cyan[/] [o]orange[/]", white, left, 600,
      styles: {r: color(#FF4444), b: color(blue), g: color(gold), l: color(lime), cy: color(cyan), o: color(orange)}): 8, 124
  text(m6x11, "styles: {r: color(#FF4444), b: color(blue), g: color(gold)}", #666666): 0, 152

  // Section 3: Font-only styles
  text(exo2_16, "Font Switching via Styles", #7fdbda): 0, 180
  bitmap(generated(color(600, 30, #282838))): 0, 208
  richText(dd, "regular [thin]thin[/] regular [px]pixel[/] regular", white, left, 600,
      styles: {thin: font("dd_thin"), px: font("pixellari")}): 8, 214
  text(m6x11, 'styles: {thin: font("dd_thin"), px: font("pixellari")}', #666666): 0, 242

  // Section 4: Mixed color + font styles
  text(exo2_16, "Mixed Color + Font Styles", #7fdbda): 0, 270
  bitmap(generated(color(600, 30, #282838))): 0, 298
  richText(dd, "[warn]Warning:[/] costs [price]100g[/] and [hp]50 HP[/]", white, left, 600,
      styles: {warn: color(#FF4444) font("dd_thin"), price: color(gold), hp: color(#FF4444)}): 8, 304
  text(m6x11, "Named styles define color() and/or font() per name", #666666): 0, 332

  // Section 5: Nesting
  text(exo2_16, "Nested Markup", #7fdbda): 0, 360
  bitmap(generated(color(600, 30, #282838))): 0, 388
  richText(dd, "[damage]critical [highlight]50[/] damage[/] to [ice]frozen[/] target", white, left, 600,
      styles: {damage: color(#FF4444), highlight: color(yellow), ice: color(#44FFFF)}): 8, 394
  text(m6x11, "Named style tags nest inside other named style blocks", #666666): 0, 422

  // Section 6: Element colors
  text(exo2_16, "Element Colors", #7fdbda): 0, 450
  bitmap(generated(color(600, 30, #282838))): 0, 478
  richText(dd, "[fire]fire[/] [ice]ice[/] [nature]nature[/] [arcane]arcane[/]", white, left, 600,
      styles: {fire: color(red), ice: color(cyan), nature: color(lime), arcane: color(#FF44FF)}): 8, 484
  text(m6x11, 'styles: {fire: color(red), ice: color(cyan), nature: color(lime)}', #666666): 0, 512

  // Section 7: Inline images
  text(exo2_16, "Inline Images", #7fdbda): 0, 540
  bitmap(generated(color(600, 30, #282838))): 0, 568
  richText(dd, "Cost [img:coin] 100 gold  [img:gem] 5 gems  HP [img:hp] full", white, left, 600,
      images: {coin: generated(color(10, 10, #FFD700)), gem: generated(color(10, 10, #44AAFF)), hp: generated(color(10, 10, #FF4444))}): 8, 574
  text(m6x11, 'images: {coin: generated(color(10, 10, #FFD700)), ...}', #666666): 0, 602

  // Section 8: Game-like example
  text(exo2_16, "Game-Like Example", #7fdbda): 0, 630
  bitmap(generated(color(600, 60, #282838))): 0, 658
  richText(dd, "[title]Flame Sword[/] [rarity](Rare)[/]\\n[atk]+25[/] attack  [img:fire] fire damage\\nSells for [img:coin] [price]150g[/]", white, left, 580,
      styles: {title: color(gold), rarity: color(#888888), atk: color(#FF4444), price: color(gold)},
      images: {fire: generated(color(10, 10, #FF4400)), coin: generated(color(10, 10, #FFD700))}): 8, 664

  // Section 9: Changing style color + value
  text(exo2_16, "Dynamic Style Color", #7fdbda): 640, 0
  bitmap(generated(color(540, 30, #282838))): 640, 28
  richText(dd, 'Dealt [dmg]\${dmg}[/] damage to [target]Dragon[/]', white, left, 540,
      styles: {dmg: color($dmgColor), target: color(#FF8844)}): 648, 34
  text(m6x11, "style color($dmgColor) changes with dmg value", #666666): 640, 62

  // Section 10: Changing text, styles always defined
  text(exo2_16, "Changing Text, Same Styles", #7fdbda): 640, 100
  bitmap(generated(color(540, 40, #282838))): 640, 128
  @(quest => accepted) richText(dd, "[npc]Elder[/] gave you [quest]Dragon Slayer[/]", white, left, 520,
      styles: {npc: color(cyan), quest: color(gold), reward: color(#44FF44)}): 648, 134
  @(quest => progress) richText(dd, "Kill 3 more dragons to complete quest", white, left, 520,
      styles: {npc: color(cyan), quest: color(gold), reward: color(#44FF44)}): 648, 134
  @(quest => complete) richText(dd, "[npc]Elder[/]: Well done! [reward]+500g[/]", white, left, 520,
      styles: {npc: color(cyan), quest: color(gold), reward: color(#44FF44)}): 648, 134
  text(m6x11, "all styles defined, text uses them or not", #666666): 640, 172

  // Section 11: Changing text with optional images
  text(exo2_16, "Optional Image Usage", #7fdbda): 640, 200
  bitmap(generated(color(540, 40, #282838))): 640, 228
  @(equip => sword) richText(dd, "[item]Iron Sword[/] [img:sword] equipped", white, left, 520,
      styles: {item: color(gold), dim: color(#666666)},
      images: {sword: generated(color(10, 10, #AAAAAA)), shield: generated(color(10, 10, #4488CC))}): 648, 234
  @(equip => shield) richText(dd, "[item]Oak Shield[/] [img:shield] equipped", white, left, 520,
      styles: {item: color(gold), dim: color(#666666)},
      images: {sword: generated(color(10, 10, #AAAAAA)), shield: generated(color(10, 10, #4488CC))}): 648, 234
  @(equip => empty) richText(dd, "[dim]Empty slot[/] - no item", white, left, 520,
      styles: {item: color(gold), dim: color(#666666)},
      images: {sword: generated(color(10, 10, #AAAAAA)), shield: generated(color(10, 10, #4488CC))}): 648, 234
  text(m6x11, "all images defined, richText uses them or not", #666666): 640, 272

  // Section 12: Alignment markup
  text(exo2_16, "Alignment Markup", #7fdbda): 640, 310
  bitmap(generated(color(540, 70, #282838))): 640, 338
  richText(dd, "left aligned\\n[align:center]center aligned[/]\\n[align:right]right aligned[/]", white, left, 520): 648, 344
  text(m6x11, "[align:center]...[/] and [align:right]...[/]", #666666): 640, 412

  // Section 13: Drop shadow
  text(exo2_16, "Drop Shadow", #7fdbda): 640, 440
  bitmap(generated(color(540, 30, #282838))): 640, 468
  richText(dd, "[title]Shadow Text[/] with [glow]glow effect[/]", white, left, 520,
      styles: {title: color(gold), glow: color(#44FFFF)},
      dropShadowXY: 2, 2, dropShadowColor: #000000, dropShadowAlpha: 0.8): 648, 474
  text(m6x11, "dropShadowXY: 2, 2, dropShadowColor, dropShadowAlpha", #666666): 640, 502

  // Section 14: Letter and line spacing
  text(exo2_16, "Letter & Line Spacing", #7fdbda): 640, 530
  bitmap(generated(color(540, 50, #282838))): 640, 558
  richText(dd, "[wide]S P A C E D[/]\\ncompact lines\\nclose together", white, left, 520,
      styles: {wide: color(#FFD700)},
      letterSpacing: 2, lineSpacing: -2): 648, 564
  text(m6x11, "letterSpacing: 2, lineSpacing: -2", #666666): 640, 612

  // Section 15: Condense white + Escape sequence
  text(exo2_16, "Condense White & Escapes", #7fdbda): 640, 640
  bitmap(generated(color(540, 50, #282838))): 640, 668
  richText(dd, "spaces   condensed   here", white, left, 520,
      condenseWhite: true): 648, 674
  richText(dd, "Use [[tag] for literal [em][[/][/] in markup", white, left, 520,
      styles: {em: color(#44FFFF)}): 648, 694
  text(m6x11, "condenseWhite: true / [[ escapes literal bracket", #666666): 640, 722

  // Section 16: Hyperlinks (interactive)
  text(exo2_16, "Hyperlinks (click me!)", #7fdbda): 640, 750
  bitmap(generated(color(540, 30, #282838))): 640, 778
  richText(dd, "Visit [link:shop][hl]the Shop[/][/] or open [link:inventory][hl]Inventory[/][/]", white, left, 520,
      styles: {hl: color(cyan)}): 648, 784
  text(m6x11, '[link:id]...[/] fires callback on click', #666666): 640, 812

  // Section 17: Explicit line breaks with [br]
  text(exo2_16, "Line Breaks [br]", #7fdbda): 0, 850
  bitmap(generated(color(600, 58, #282838))): 0, 878
  richText(dd, "First line[br]second line[br]third line", white, left, 600): 8, 882
  text(m6x11, "[br] forces a line break (self-closing markup tag)", #666666): 0, 944
}
`,f1=`version: 1.0

// Text Centring Demo
// Centring a label in a box with ($h - $ctx.font(f).lineHeight) div 2 sits most pixel fonts a pixel
// or two high: the line is taller than the capitals, by the room above them and the descenders below.
// $ctx.font(f).capTop and .capHeight give the box of the capital letters ('H': where its glyph starts
// and how tall it is), so ($h - capHeight) div 2 - capTop centres the capitals for any font.
// Every row below draws one font twice, at twice its size: by lineHeight (orange) and by the capitals
// (cyan), the band behind the word being where its capitals are. The slider sets the box height:
// a setParameter on the demo, forwarded to each row's dynamicRef.

#capRow programmable(font:string="m6x11", h:uint=24) {
    @final w = 80
    @final capTop = $ctx.font($font).capTop
    @final capHeight = $ctx.font($font).capHeight
    @final byLine = ($h - $ctx.font($font).lineHeight) div 2
    @final byCaps = ($h - $capHeight) div 2 - $capTop
    @final lineAbove = $byLine + $capTop
    @final capsAbove = $byCaps + $capTop
    // In text the sums are written out: '\${$lineAbove}' would read the @final as text, "4" + "-1"

    // The font and its four numbers
    text(exo2_14, $font, #ffffff): 0, 2
    text(exo2_14, 'lineHeight \${$ctx.font($font).lineHeight}, baseLine \${$ctx.font($font).baseLine}', #888888): 0, 20
    text(exo2_14, 'capTop \${$capTop}, capHeight \${$capHeight}', #888888): 0, 38

    point {
        pos: 160, 0
        scale: 2

        // By lineHeight
        bitmap(generated(color($w, $h, #3a4660))): 0, 0
        bitmap(generated(color($w, $capHeight, #ff884455))): 0, $lineAbove
        text($font, "Start", #ffffff, center, $w): 0, $byLine

        // By the capitals
        bitmap(generated(color($w, $h, #3a4660))): 100, 0
        bitmap(generated(color($w, $capHeight, #7fdbda55))): 100, $capsAbove
        text($font, "Start", #ffffff, center, $w): 100, $byCaps
    }

    // The room above and below the capitals, in font pixels
    text(exo2_14, 'above \${$byLine + $capTop}, below \${$h - $byLine - $capTop - $capHeight}', #ff8844): 160, $h * 2 + 4
    text(exo2_14, 'above \${$byCaps + $capTop}, below \${$h - $byCaps - $capTop - $capHeight}', #7fdbda): 360, $h * 2 + 4
}

#textCentringDemo programmable(h:uint=24) {
    pos: 50, 80

    text(exo2_16, "Text Centring", #7fdbda): 0, 0
    text(exo2_14, 'a label centred in a box \${h} px high, drawn twice the size', #aaaaaa, left, 500): 150, 4
    bitmap(generated(color(1000, 1, #7fdbda33))): 0, 22

    text(exo2_14, "Box height:", #aaaaaa): 0, 38
    placeholder(generated(cross(200, 16, #FF0000)), builderParameter("heightSlider")) {
        pos: 90, 40
        settings{size:int=>200}
    }

    text(exo2_14, "by lineHeight", #ff8844): 160, 72
    text(exo2_14, "($h - lineHeight) div 2", #888888): 160, 88
    text(exo2_14, "by the capitals", #7fdbda): 360, 72
    text(exo2_14, "($h - capHeight) div 2 - capTop", #888888): 360, 88

    // One row a font; each row is $h * 2 + 36 high, so the rows move apart as the boxes grow
    dynamicRef(capRow, font=>"m6x11", h=>$h): 0, 112
    dynamicRef(capRow, font=>"m3x6", h=>$h): 0, 112 + 1 * ($h * 2 + 36)
    dynamicRef(capRow, font=>"o4b03", h=>$h): 0, 112 + 2 * ($h * 2 + 36)
    dynamicRef(capRow, font=>"pixellari", h=>$h): 0, 112 + 3 * ($h * 2 + 36)
    dynamicRef(capRow, font=>"dd", h=>$h): 0, 112 + 4 * ($h * 2 + 36)
    dynamicRef(capRow, font=>"exo2_16", h=>$h): 0, 112 + 5 * ($h * 2 + 36)
    dynamicRef(capRow, font=>"kreon_16", h=>$h): 0, 112 + 6 * ($h * 2 + 36)

    text(exo2_14, "Why lineHeight sits high", #7fdbda): 660, 72
    text(exo2_light_14, "A line is taller than its capitals: there is room above them for accents, and below them for the descenders of g, p and y. Centring the whole line in a box puts the capitals above its middle, by a pixel or two in a small pixel font.", #aaaaaa, left, 300): 660, 92
    text(exo2_14, "The capitals' box", #7fdbda): 660, 210
    text(exo2_light_14, "$ctx.font(f).capTop is where the glyph of H starts, from the top of the line, and .capHeight how tall it is (whole numbers, with the offset the font was registered with; 0 and baseLine for a font without H). y = ($h - capHeight) div 2 - capTop leaves as much room above the capitals as below, give or take the one pixel an odd height cannot split.", #aaaaaa, left, 300): 660, 230
}
`,m1=`version: 1.0

#textFontsShowcase programmable() {
  // Section 1: Bitmap fonts
  text(exo2_16, "Bitmap Fonts:", #cccccc): 0, 0

  text(m6x11, "Font name", #888888): 0, 28
  text(m6x11, "Sample text", #888888): 200, 28

  text(m6x11, "m3x6", #aaaaaa): 0, 48
  text(m3x6, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 48

  text(m6x11, "m5x7", #aaaaaa): 0, 68
  text(m5x7, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 68

  text(m6x11, "f7x5", #aaaaaa): 0, 88
  text(f7x5, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 88

  text(m6x11, "m6x11", #aaaaaa): 0, 108
  text(m6x11, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 108

  text(m6x11, "pixellari", #aaaaaa): 0, 128
  text(pixellari, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 128

  text(m6x11, "dd (DigitalDisco)", #aaaaaa): 0, 148
  text(dd, "The quick brown fox jumps over the lazy dog", #ffffff): 200, 148

  text(m6x11, "dd_thin", #aaaaaa): 0, 168
  text(dd_thin, "The quick brown fox jumps over the lazy dog", #ffffff): 200, 168

  // Section 2: SDF fonts at different sizes
  text(exo2_16, "SDF Fonts (scalable):", #cccccc): 0, 200

  text(exo2_14, "exo2_14: The quick brown fox jumps over the lazy dog", #ffffff): 0, 228
  text(exo2_16, "exo2_16: The quick brown fox jumps over the lazy dog", #ffffff): 0, 248
  text(exo2_20, "exo2_20: The quick brown fox", #ffffff): 0, 270
  text(exo2_30, "exo2_30: Quick brown fox", #ffffff): 0, 296

  text(exo2_light_14, "exo2_light_14: Light weight text sample", #dddddd): 0, 336
  text(exo2_light_20, "exo2_light_20: Light weight text", #dddddd): 0, 356

  text(exo2_black_16, "exo2_black_16: Bold weight text sample", #ffffff): 0, 386
  text(exo2_black_20, "exo2_black_20: Bold weight text", #ffffff): 0, 408

  // Section 3: Text colors
  text(exo2_16, "Colors:", #cccccc): 0, 445

  text(m6x11, "Red text", #ff4444): 0, 475
  text(m6x11, "Green text", #44ff44): 100, 475
  text(m6x11, "Blue text", #4444ff): 200, 475
  text(m6x11, "Yellow text", #ffff44): 300, 475
  text(m6x11, "Cyan text", #44ffff): 410, 475
  text(m6x11, "Magenta text", #ff44ff): 510, 475

  // Section 4: Text alignment
  text(exo2_16, "Alignment (maxWidth: 300):", #cccccc): 0, 510

  bitmap(generated(color(300, 1, #444444))): 0, 540
  text(m6x11, "Left aligned text", #ffffff, left, 300): 0, 545
  bitmap(generated(color(300, 1, #444444))): 0, 560
  text(m6x11, "Center aligned text", #ffffff, center, 300): 0, 565
  bitmap(generated(color(300, 1, #444444))): 0, 580
  text(m6x11, "Right aligned text", #ffffff, right, 300): 0, 585
  bitmap(generated(color(300, 1, #444444))): 0, 600

  // Section 5: Drop shadows
  text(exo2_16, "Drop Shadows:", #cccccc): 0, 630

  // Dark shadow on light background
  bitmap(generated(color(300, 34, #cccccc))): 0, 658
  text(exo2_16, "Dark shadow on light bg", #333333, left, 300, dropShadowXY: 2.0, 2.0, dropShadowColor: #000000, dropShadowAlpha: 0.5): 8, 664

  // Classic black shadow on dark background
  bitmap(generated(color(300, 34, #222244))): 0, 700
  text(exo2_16, "Black shadow, dark bg", #ffffff, left, 300, dropShadowXY: 2.0, 2.0, dropShadowColor: #000000, dropShadowAlpha: 0.8): 8, 706

  // Red glow shadow
  bitmap(generated(color(300, 34, #1a0000))): 0, 742
  text(exo2_16, "Red shadow glow", #ff4444, left, 300, dropShadowXY: 2.0, 2.0, dropShadowColor: #ff0000, dropShadowAlpha: 1.0): 8, 748

  // Blue shadow on dark blue
  bitmap(generated(color(300, 34, #000022))): 0, 784
  text(exo2_16, "Blue shadow, navy bg", #88ccff, left, 300, dropShadowXY: 1.0, 2.0, dropShadowColor: #0044ff, dropShadowAlpha: 0.9): 8, 790

  // Green neon shadow
  bitmap(generated(color(300, 34, #001100))): 0, 826
  text(exo2_16, "Neon green shadow", #44ff44, left, 300, dropShadowXY: 1.0, 1.0, dropShadowColor: #00ff00, dropShadowAlpha: 1.0): 8, 832

  // Gold shadow on brown
  bitmap(generated(color(300, 34, #2a1a00))): 0, 868
  text(exo2_16, "Gold text with shadow", #ffcc44, left, 300, dropShadowXY: 2.0, 2.0, dropShadowColor: #885500, dropShadowAlpha: 0.8): 8, 874

  // White shadow (glow effect) on dark
  bitmap(generated(color(300, 34, #111111))): 0, 910
  text(exo2_16, "White glow shadow", #ffffff, left, 300, dropShadowXY: 1.0, 1.0, dropShadowColor: #ffffff, dropShadowAlpha: 0.6): 8, 916

  // Pixel font shadows
  text(exo2_16, "Pixel Font Shadows:", #cccccc): 0, 960

  bitmap(generated(color(300, 28, #222222))): 0, 988
  @scale(2) text(m6x11, "m6x11 with shadow", #ffffff, left, 300, dropShadowXY: 1.0, 1.0, dropShadowColor: #000000, dropShadowAlpha: 0.8): 4, 992

  bitmap(generated(color(300, 28, #220000))): 0, 1024
  @scale(2) text(dd, "DigitalDisco shadow", #ffcc44, left, 300, dropShadowXY: 2.0, 2.0, dropShadowColor: #ff0000, dropShadowAlpha: 1.0): 4, 1028

  bitmap(generated(color(300, 28, #002200))): 0, 1060
  @scale(2) text(pixellari, "Pixellari green glow", #88ff88, left, 300, dropShadowXY: 1.0, 1.0, dropShadowColor: #00ff44, dropShadowAlpha: 0.9): 4, 1064

  // Section 6: Additional bitmap fonts
  text(exo2_16, "More Bitmap Fonts:", #cccccc): 0, 1110

  text(m6x11, "departuremono", #aaaaaa): 0, 1140
  text(departuremono, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 1140

  text(m6x11, "f3x5 (tiny)", #aaaaaa): 0, 1160
  text(f3x5, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 1160

  text(m6x11, "o4b03", #aaaaaa): 0, 1180
  text(o4b03, "The quick brown fox jumps over the lazy dog 0123456789", #ffffff): 200, 1180

  // Section 7: ASCII / Unicode box drawing (departuremono is monospace + has box glyphs)
  text(exo2_16, "Box Drawing (departuremono):", #cccccc): 0, 1224

  // Single-line box with a title divider
  text(departuremono, "┌───────────────┐", #7fdbda): 0, 1294
  text(departuremono, "│ Single  Box   │", #ffffff): 0, 1306
  text(departuremono, "├───────────────┤", #7fdbda): 0, 1318
  text(departuremono, "│ row a │ val 1 │", #cccccc): 0, 1330
  text(departuremono, "│ row b │ val 2 │", #cccccc): 0, 1342
  text(departuremono, "└───────────────┘", #7fdbda): 0, 1354

  // Double-line box
  text(departuremono, "╔═══════════════╗", #ffcc44): 240, 1294
  text(departuremono, "║ Double  Box   ║", #ffffff): 240, 1306
  text(departuremono, "╠═══════╦═══════╣", #ffcc44): 240, 1318
  text(departuremono, "║ left  ║ right ║", #cccccc): 240, 1330
  text(departuremono, "╚═══════╩═══════╝", #ffcc44): 240, 1354

  // Rounded-corner box + tree connectors
  text(departuremono, "╭───────────────╮", #88ff88): 480, 1294
  text(departuremono, "│ Rounded Box   │", #ffffff): 480, 1306
  text(departuremono, "╰───────────────╯", #88ff88): 480, 1318
  text(departuremono, "├─ item one",        #cccccc): 480, 1336
  text(departuremono, "├─ item two",        #cccccc): 480, 1348
  text(departuremono, "└─ item three",      #cccccc): 480, 1360
}
`,h1=`version: 1.0

// Combo States Demo
// Shows @if, @else, @default conditional patterns

#comboStatesShowcase programmable(mode:[idle, active, warning, error]=idle, level:[low, medium, high, critical]=low, state:[on, off, standby, unknown]=on) {
  pos: 40, 80

  // Animate parameter-driven branch changes instead of instant pops.
  transition {
    mode: crossfade(0.15, easeoutquad)
    level: slide(left, 0.2, 30, easeoutcubic)
    state: flipX(0.25)
  }

  // Section 1: @if per-state — each @(param=>value) is independent
  text(exo2_16, "@if per-state conditionals:", #cccccc): 0, 0
  point {
    pos: 0, 30
    bitmap(generated(color(120, 40, #222222))): 0, 0
    @(mode=>idle) bitmap(generated(color(116, 36, #334455))): 2, 2
    @(mode=>active) bitmap(generated(color(116, 36, #335533))): 2, 2
    @(mode=>warning) bitmap(generated(color(116, 36, #555533))): 2, 2
    @(mode=>error) bitmap(generated(color(116, 36, #553333))): 2, 2
    @(mode=>idle) text(m6x11, "IDLE", #8888aa, center, 120): 0, 14
    @(mode=>active) text(m6x11, "ACTIVE", #88ff88, center, 120): 0, 14
    @(mode=>warning) text(m6x11, "WARNING", #ffff88, center, 120): 0, 14
    @(mode=>error) text(m6x11, "ERROR", #ff8888, center, 120): 0, 14
  }
  #modeText(updatable) text(exo2_light_14, "mode: idle", #7fdbda, left, 200): 140, 42
  placeholder(generated(cross(120, 24, #FF0000)), builderParameter("cycleMode")) {
    pos: 350, 34
  }

  // Section 2: @else chain — if/else-if/else pattern
  text(exo2_16, "@else / @else(cond) chain:", #cccccc): 0, 100
  point {
    pos: 0, 130
    bitmap(generated(color(120, 40, #222222))): 0, 0
    @(level=>low) bitmap(generated(color(116, 36, #003366))): 2, 2
    @else(level=>medium) bitmap(generated(color(116, 36, #006633))): 2, 2
    @else(level=>high) bitmap(generated(color(116, 36, #663300))): 2, 2
    @else bitmap(generated(color(116, 36, #660000))): 2, 2
    @(level=>low) text(m6x11, "LOW", #88ccff, center, 120): 0, 14
    @else(level=>medium) text(m6x11, "MED", #88ff88, center, 120): 0, 14
    @else(level=>high) text(m6x11, "HIGH", #ffcc88, center, 120): 0, 14
    @else text(m6x11, "CRIT!", #ff8888, center, 120): 0, 14
  }
  #levelText(updatable) text(exo2_light_14, "level: low", #7fdbda, left, 200): 140, 142
  placeholder(generated(cross(120, 24, #FF0000)), builderParameter("cycleLevel")) {
    pos: 350, 134
  }

  // Section 3: @default — specific matches + catch-all fallback
  text(exo2_16, "@default catch-all:", #cccccc): 0, 200
  point {
    pos: 0, 230
    bitmap(generated(color(120, 40, #222222))): 0, 0
    @(state=>on) bitmap(generated(color(116, 36, #006600))): 2, 2
    @(state=>off) bitmap(generated(color(116, 36, #660000))): 2, 2
    @default bitmap(generated(color(116, 36, #444444))): 2, 2
    @(state=>on) text(m6x11, "ON", #88ff88, center, 120): 0, 14
    @(state=>off) text(m6x11, "OFF", #ff8888, center, 120): 0, 14
    @default text(m6x11, "OTHER", #aaaaaa, center, 120): 0, 14
  }
  #stateText(updatable) text(exo2_light_14, "state: on", #7fdbda, left, 200): 140, 242
  placeholder(generated(cross(120, 24, #FF0000)), builderParameter("cycleState")) {
    pos: 350, 234
  }

  // Section 4: @switch — dedicated multi-state construct with block arms
  text(exo2_16, "@switch(mode) multi-state:", #cccccc): 0, 300
  point {
    pos: 0, 330
    bitmap(generated(color(120, 40, #222222))): 0, 0
    @switch(mode) {
      idle {
        bitmap(generated(color(116, 36, #334455))): 2, 2
        text(m6x11, "SWITCH: IDLE", #8888aa, center, 120): 0, 14
      }
      active {
        bitmap(generated(color(116, 36, #335533))): 2, 2
        text(m6x11, "SWITCH: ACTIVE", #88ff88, center, 120): 0, 14
      }
      warning {
        bitmap(generated(color(116, 36, #555533))): 2, 2
        text(m6x11, "SWITCH: WARN", #ffff88, center, 120): 0, 14
      }
      default {
        bitmap(generated(color(116, 36, #553333))): 2, 2
        text(m6x11, "SWITCH: ERROR", #ff8888, center, 120): 0, 14
      }
    }
  }
  text(exo2_light_14, "@switch shares the mode cycle button above", #888888, left, 300): 140, 342
}
`,g1=`version: 1.0

// A health bar that changes color based on value
#healthBar programmable(value:uint=50, label:string="HP") {
  // Background
  bitmap(generated(color(200, 20, #333333))): 0, 0
  // Bar fill (width based on value * 2)
  @(value >= 50) bitmap(generated(color($value * 2, 16, #44cc44))): 2, 2
  @(value < 50) bitmap(generated(color($value * 2, 16, #cc4444))): 2, 2
  // Label
  text(m6x11, $label, #ffffff): 5, 4
  // Value text
  text(m6x11, $value, #ffffff, right, 190): 0, 4
}

// A stat display that uses dynamicRef
#statDisplay programmable(statName:string="Stat", statValue:uint=0, barColor:color=#4488cc) {
  text(m6x11, $statName, #aaaaaa): 0, 0
  bitmap(generated(color($statValue, 8, $barColor))): 80, 2
  text(m6x11, $statValue, #ffffff): 190, 0
}

// Main showcase with dynamicRefs
#dynamicRefsShowcase programmable(barValue:uint=50) {
  pos: 50, 80

  // Section 1: Dynamic health bar controlled by slider
  text(exo2_16, "Dynamic health bar (use slider):", #cccccc): 0, 0

  dynamicRef(healthBar, value=>$barValue, label=>"Player HP"): 0, 30

  // Slider control
  placeholder(generated(cross(210, 20, #FF0000)), builderParameter("slider")) {
    pos: 0, 60
  }
  #sliderValue(updatable) text(exo2_light_14, "50", #cccccc): 230, 60

  // Section 2: Derived health bars (all driven by slider)
  text(exo2_16, "Derived bars (expressions of slider):", #cccccc): 0, 100

  dynamicRef(healthBar, value=>100 - $barValue, label=>"Inverse"): 0, 130
  dynamicRef(healthBar, value=>$barValue / 2 + 10, label=>"Half+10"): 0, 160
  dynamicRef(healthBar, value=>$barValue * 3 / 4 + 10, label=>"3/4+10"): 0, 190
  dynamicRef(healthBar, value=>($barValue + 30) % 100, label=>"Wrap"): 0, 220

  // Section 3: Stat displays (derived from slider)
  text(exo2_16, "Stat displays (derived from slider):", #cccccc): 0, 260

  dynamicRef(statDisplay, statName=>"Attack", statValue=>$barValue, barColor=>#cc4444): 0, 290
  dynamicRef(statDisplay, statName=>"Defense", statValue=>100 - $barValue, barColor=>#4488cc): 0, 310
  dynamicRef(statDisplay, statName=>"Speed", statValue=>$barValue / 2 + 25, barColor=>#44cc44): 0, 330
  dynamicRef(statDisplay, statName=>"Magic", statValue=>$barValue * 3 / 4, barColor=>#cc44cc): 0, 350
  dynamicRef(statDisplay, statName=>"Luck", statValue=>($barValue + 60) % 100, barColor=>#cccc44): 0, 370
}
`,x1=`version: 1.0

// Colored box for flow items
#flowItem programmable(w:uint=40, h:uint=20, color:color=#448, num:uint=0) {
  bitmap(generated(color($w, $h, $color)));
  text(m6x11, $num, #ffffff, center, $w): 0, 4
}

#flowControls programmable() {
  pos: 40, 80
  text(m6x11, "Flow item count:", #cccccc, left, 200): 0, 0
  #countText(updatable) text(m6x11, "3", #7fdbda, left, 50): 140, 0

  placeholder(generated(cross(210, 20, #FF0000)), builderParameter("countSlider")) {
    pos: 0, 22
    settings{size:int=>200}
    settings{min:int=>0}
    settings{max:int=>5}
    settings{step:int=>1}
  }
}

#flowLayoutShowcase programmable(count: 0..5 = 3) {
  pos: 40, 130
  // Section 1: Basic layouts
  text(exo2_16, "Vertical layout:", #cccccc): 0, 0

  point {
    pos: 0, 30
    flow(minWidth: 60, layout: vertical, padding: 4, verticalSpacing: 4, debug: true) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>50, h=>20, color=>#cc4444, num=>$i);
      }
    }
  }

  text(exo2_16, "Horizontal layout:", #cccccc): 200, 0

  point {
    pos: 200, 30
    flow(minHeight: 30, layout: horizontal, padding: 4, horizontalSpacing: 4, debug: true) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>50, h=>25, color=>#44cc44, num=>$i);
      }
    }
  }

  text(exo2_16, "Stack layout:", #cccccc): 500, 0

  point {
    pos: 500, 30
    flow(minWidth: 90, minHeight: 90, layout: stack, padding: 4, debug: true) {
      repeatable($i, range(0, $count)) {
        @alpha(0.3) staticRef(flowItem, w=>80 - $i * 12, h=>80 - $i * 12, color=>#553366, num=>$i);
      }
    }
  }

  // Section 2: Overflow modes
  text(exo2_16, "Overflow expand (maxWidth:80):", #cccccc): 0, 160

  point {
    pos: 0, 190
    flow(maxWidth: 80, layout: horizontal, overflow: expand) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#cc4488, num=>$i);
      }
    }
  }
  // maxWidth limit marker
  @alpha(0.4) bitmap(generated(color(1, 24, #ffff00))): 80, 188

  text(exo2_16, "Overflow hidden (maxWidth:80):", #cccccc): 300, 160

  point {
    pos: 300, 190
    flow(maxWidth: 80, layout: horizontal, overflow: hidden) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#44cc88, num=>$i);
      }
    }
  }
  // maxWidth limit marker
  @alpha(0.4) bitmap(generated(color(1, 24, #ffff00))): 380, 188

  // Section 3: Multiline flow
  text(exo2_16, "Multiline flow (maxWidth:150):", #cccccc): 0, 240

  point {
    pos: 0, 270
    flow(maxWidth: 150, layout: horizontal, multiline: true, padding: 4, horizontalSpacing: 4, verticalSpacing: 4, debug: true) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#8844cc, num=>$i);
      }
    }
  }

  // Section 4: Reverse
  text(exo2_16, "Reverse:", #cccccc): 600, 160

  point {
    pos: 600, 190
    flow(layout: horizontal, horizontalSpacing: 4, reverse: true) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#4444cc, num=>$i);
      }
    }
  }

  // Section 5: Spacers - toolbar groups
  text(exo2_16, "Spacers (toolbar groups):", #cccccc): 0, 340

  point {
    pos: 0, 370
    flow(layout: horizontal, horizontalSpacing: 2, padding: 4, debug: true) {
      // Group A
      repeatable($a, range(0, $count)) {
        staticRef(flowItem, w=>20, h=>20, color=>#cc4444, num=>$a);
      }
      spacer(12, 0);
      staticRef(flowItem, w=>2, h=>20, color=>#666666);
      spacer(12, 0);
      // Group B
      repeatable($b, range(0, $count)) {
        staticRef(flowItem, w=>20, h=>20, color=>#44cc44, num=>$b);
      }
      spacer(12, 0);
      staticRef(flowItem, w=>2, h=>20, color=>#666666);
      spacer(12, 0);
      // Group C
      repeatable($c, range(0, $count)) {
        staticRef(flowItem, w=>20, h=>20, color=>#4444cc, num=>$c);
      }
    }
  }

  // Section 6: Spacers - vertical with growing gaps
  text(exo2_16, "Spacers (vertical list):", #cccccc): 400, 240

  point {
    pos: 400, 270
    flow(layout: vertical, verticalSpacing: 2, padding: 4, debug: true) {
      repeatable($d, range(0, $count)) {
        staticRef(flowItem, w=>80, h=>15, color=>#cc8844, num=>$d);
        spacer(0, 4 + $d * 4);
      }
    }
  }

  // Section 7: Text in flow
  text(exo2_16, "Text in flow:", #cccccc): 600, 240

  point {
    pos: 600, 270
    flow(minWidth: 120, layout: vertical, verticalSpacing: 4, padding: 6, debug: true) {
      repeatable($t, range(0, $count)) {
        text(m6x11, 'text \${$t}', #ff8888, left);
      }
    }
  }

  // Section 8: Overflow scroll (maxWidth:80)
  text(exo2_16, "Overflow scroll (maxWidth:80):", #cccccc): 0, 440

  point {
    pos: 0, 470
    flow(maxWidth: 80, layout: horizontal, overflow: scroll) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#4488cc, num=>$i);
      }
    }
  }
  @alpha(0.4) bitmap(generated(color(1, 24, #ffff00))): 80, 468

  // Section 9: Overflow limit (maxWidth:80)
  text(exo2_16, "Overflow limit (maxWidth:80):", #cccccc): 300, 440

  point {
    pos: 300, 470
    flow(maxWidth: 80, layout: horizontal, overflow: limit) {
      repeatable($i, range(0, $count)) {
        staticRef(flowItem, w=>40, h=>20, color=>#cc8844, num=>$i);
      }
    }
  }
  @alpha(0.4) bitmap(generated(color(1, 24, #ffff00))): 380, 468

  // Section 10: Per-child @flow.* annotations (halign / offset / absolute)
  text(exo2_16, "Per-child @flow.* + verticalAlign:", #cccccc): 600, 440

  point {
    pos: 600, 470
    flow(minWidth: 90, layout: vertical, verticalSpacing: 3, padding: 3, debug: true) {
      staticRef(flowItem, w=>80, h=>14, color=>#cc4444, num=>0);
      @flow.halign(right) staticRef(flowItem, w=>40, h=>14, color=>#44cc44, num=>1);
      @flow.halign(middle) @flow.offset(0, 4) staticRef(flowItem, w=>50, h=>14, color=>#8844cc, num=>2);
      @flow.absolute staticRef(flowItem, w=>16, h=>16, color=>#ffcc00, num=>9): 70, 2
    }
  }

  // Section 11: Container alignment (horizontalAlign / verticalAlign apply to all children)
  text(exo2_16, "Container align (middle):", #cccccc): 0, 560

  point {
    pos: 0, 590
    flow(minWidth: 120, minHeight: 60, layout: vertical, verticalSpacing: 3, padding: 4, horizontalAlign: middle, verticalAlign: middle, debug: true) {
      staticRef(flowItem, w=>30, h=>14, color=>#4488cc, num=>0);
      staticRef(flowItem, w=>70, h=>14, color=>#44cc88, num=>1);
      staticRef(flowItem, w=>50, h=>14, color=>#cc8844, num=>2);
    }
  }

  // Section 12: fillWidth stretches each child's cell to the flow width
  text(exo2_16, "fillWidth (stretch to flow):", #cccccc): 300, 560

  point {
    pos: 300, 590
    flow(maxWidth: 140, layout: vertical, verticalSpacing: 3, padding: 4, fillWidth: true, background: ninepatch("ui", "Window_3x3_idle")) {
      staticRef(flowItem, w=>20, h=>16, color=>#cc4488, num=>0);
      staticRef(flowItem, w=>20, h=>16, color=>#44cc88, num=>1);
      staticRef(flowItem, w=>20, h=>16, color=>#8844cc, num=>2);
    }
  }
}
`,b1=`version: 1.0

layouts {
    // Hex ring: 7 hexes (center + 6 neighbors) via cube coordinates
    hexgrid: pointy(22.0, 22.0) {
        offset: 90, 700 {
            #hexRing list {
                point: $hex.cube(0, 0, 0)
                point: $hex.cube(1, -1, 0)
                point: $hex.cube(1, 0, -1)
                point: $hex.cube(0, 1, -1)
                point: $hex.cube(-1, 1, 0)
                point: $hex.cube(-1, 0, 1)
                point: $hex.cube(0, -1, 1)
            }
        }
    }
    // Sequence: 5 evenly-spaced points along a row
    #seqRow sequence($i: 0..4) point: $i * 44, 0
}

#repeatableControls programmable() {
  text(m6x11, "Repeatable count:", #cccccc, left, 200): 0, 0
  #countText(updatable) text(m6x11, "3", #7fdbda, left, 50): 160, 0

  placeholder(generated(cross(210, 20, #FF0000)), builderParameter("countSlider")) {
    pos: 0, 22
    settings{size:int=>200}
    settings{min:int=>0}
    settings{max:int=>5}
    settings{step:int=>1}
  }
}

#repeatableShowcase programmable(count: 0..5 = 3) {
  // Section 1: Basic horizontal step
  text(exo2_16, "Horizontal step:", #cccccc): 0, 0

  point {
    pos: 0, 30
    repeatable($i, step($count, dx: 60)) {
      bitmap(generated(color(50, 50, #4488cc))): 0, 0
      text(m6x11, $i, #ffffff, center, 50): 0, 18
    }
  }

  // Section 2: Vertical step
  text(exo2_16, "Vertical step:", #cccccc): 400, 0

  point {
    pos: 400, 30
    repeatable($j, step($count, dy: 35)) {
      bitmap(generated(color(120, 28, #cc4488))): 0, 0
      text(m6x11, $j, #ffffff): 5, 8
    }
  }

  // Section 3: Diagonal step
  text(exo2_16, "Diagonal step:", #cccccc): 0, 120

  point {
    pos: 0, 150
    repeatable($k, step($count, dx: 50, dy: 20)) {
      bitmap(generated(color(40, 16, #44cc88))): 0, 0
      text(m6x11, $k, #ffffff, center, 40): 0, 2
    }
  }

  // Section 4: Indexed named elements with #name[$i]
  text(exo2_16, "Indexed elements #cell[$i]:", #cccccc): 0, 300

  point {
    pos: 0, 330
    repeatable($idx, step($count, dx: 80)) {
      #cell[$idx] bitmap(generated(color(70, 70, #553322))): 0, 0
      #label[$idx] text(m6x11, $idx, #ffffff, center, 70): 0, 28
    }
  }

  // Section 5: Grid using nested repeatables
  text(exo2_16, "2D grid (range):", #cccccc): 0, 430

  point {
    pos: 0, 460
    repeatable($row, range(0, $count)) {
      repeatable($col, range(0, $count)) {
        bitmap(generated(color(30, 30, #445566))): $col * 38, $row * 38
      }
    }
  }

  // Section 6: Fading alpha with expression
  text(exo2_16, "Fading alpha:", #cccccc): 400, 300

  point {
    pos: 400, 330
    repeatable($n, step($count, dx: 40)) {
      @alpha(1.0 - $n / 5) bitmap(generated(color(30, 30, #ff7f50))): 0, 0
      text(m6x11, $n, #ffffff, center, 30): 0, 10
    }
  }

  // Section 7: 2D grid via the dedicated repeatable2d iterator (vs nested repeatable in Section 5)
  text(exo2_16, "2D grid (repeatable2d):", #cccccc): 400, 430

  point {
    pos: 400, 460
    repeatable2d($col, $row, range(0, $count), range(0, $count)) {
      bitmap(generated(color(30, 30, #66aa55))): $col * 38, $row * 38
      text(m6x11, ""+$col+","+$row, #ffffff, center, 30): $col * 38, $row * 38 + 10
    }
  }

  // Section 8: Hex grid coordinate system via layout("hexRing")
  text(exo2_16, "Hex grid (hexgrid + layout()):", #cccccc): 0, 600

  repeatable($h, layout("hexRing")) {
    bitmap(generated(color(36, 36, #7755cc))): -18, -18
    text(m6x11, $h, #ffffff, center, 36): -18, -8
  }

  // Section 9: Named sequence() layout via layout("seqRow")
  text(exo2_16, "sequence() layout:", #cccccc): 400, 600

  point {
    pos: 400, 630
    repeatable($s, layout("seqRow")) {
      bitmap(generated(color(40, 40, #cc7744))): 0, 0
      text(m6x11, $s, #ffffff, center, 40): 0, 12
    }
  }
}
`,v1=`version: 1.0

// Item that goes into a slot - uses same icons as inventory demo
#slotItem programmable(itemType:[empty, hpot, mpot, lsword, ssword, shield, ring, boots, scroll, helm, armor] = empty) {
  // Colored background per item type (48x48 matching inventory)
  @(itemType => empty)   bitmap(generated(color(48, 48, #2a2a3a))): 0, 0
  @(itemType => hpot)    bitmap(generated(color(48, 48, #cc3333))): 0, 0
  @(itemType => mpot)    bitmap(generated(color(48, 48, #3366bb))): 0, 0
  @(itemType => lsword)  bitmap(generated(color(48, 48, #88aa44))): 0, 0
  @(itemType => ssword)  bitmap(generated(color(48, 48, #669944))): 0, 0
  @(itemType => shield)  bitmap(generated(color(48, 48, #4488cc))): 0, 0
  @(itemType => ring)    bitmap(generated(color(48, 48, #ccaa33))): 0, 0
  @(itemType => boots)   bitmap(generated(color(48, 48, #44aa88))): 0, 0
  @(itemType => scroll)  bitmap(generated(color(48, 48, #aa66cc))): 0, 0
  @(itemType => helm)    bitmap(generated(color(48, 48, #999999))): 0, 0
  @(itemType => armor)   bitmap(generated(color(48, 48, #445588))): 0, 0

  // Item sprites from roguelike atlas (3x scale = 48x48)
  @(itemType => hpot)    scale(3) bitmap(sheet("roguelikeitems", "potion", 0)): 0, 0
  @(itemType => mpot)    scale(3) bitmap(sheet("roguelikeitems", "potion", 2)): 0, 0
  @(itemType => lsword)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 9)): 0, 0
  @(itemType => ssword)  scale(3) bitmap(sheet("roguelikeitems", "weapon", 11)): 0, 0
  @(itemType => shield)  scale(3) bitmap(sheet("roguelikeitems", "shield", 6)): 0, 0
  @(itemType => ring)    scale(3) bitmap(sheet("roguelikeitems", "ring", 0)): 0, 0
  @(itemType => boots)   scale(3) bitmap(sheet("roguelikeitems", "boots", 0)): 0, 0
  @(itemType => scroll)  scale(3) bitmap(sheet("roguelikeitems", "scroll", 0)): 0, 0
  @(itemType => helm)    scale(3) bitmap(sheet("roguelikeitems", "helmet", 0)): 0, 0
  @(itemType => armor)   scale(3) bitmap(sheet("roguelikeitems", "armor", 0)): 0, 0

  // Item name labels
  @(itemType => empty)   text(m5x7, "empty", #888888, center, 48): 0, 32
  @(itemType => hpot)    text(m5x7, "H.Pot", #ff8888, center, 48): 0, 32
  @(itemType => mpot)    text(m5x7, "M.Pot", #88aaff, center, 48): 0, 32
  @(itemType => lsword)  text(m5x7, "L.Sword", #bbcc88, center, 48): 0, 32
  @(itemType => ssword)  text(m5x7, "S.Sword", #99cc77, center, 48): 0, 32
  @(itemType => shield)  text(m5x7, "Shield", #88bbdd, center, 48): 0, 32
  @(itemType => ring)    text(m5x7, "Ring", #ddbb66, center, 48): 0, 32
  @(itemType => boots)   text(m5x7, "Boots", #88ddbb, center, 48): 0, 32
  @(itemType => scroll)  text(m5x7, "Scroll", #bb99dd, center, 48): 0, 32
  @(itemType => helm)    text(m5x7, "Helm", #bbbbbb, center, 48): 0, 32
  @(itemType => armor)   text(m5x7, "Armor", #7799bb, center, 48): 0, 32
}

// Main showcase with 10 slots in 2 rows of 5
#slotsShowcase programmable() {
  pos: 40, 80

  text(exo2_16, "Slot Items", #7fdbda): 0, 0
  bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
  text(exo2_light_14, "Click an empty slot to fill it. Auto-fills every second. Clears when full.", #aaaaaa): 0, 30

  // Row 1: slots 0-4
  point {
    pos: 0, 55
    repeatable($i, step(5, dx: 80)) {
      bitmap(generated(color(70, 70, #333344))): 0, 0
      #slot[$i] slot {
        bitmap(generated(color(1, 1, #33334400))): 0, 0
      }
    }
  }

  // Row 2: slots 5-9
  point {
    pos: 0, 145
    repeatable($j, step(5, dx: 80)) {
      bitmap(generated(color(70, 70, #333344))): 0, 0
      #slot2[$j] slot {
        bitmap(generated(color(1, 1, #33334400))): 0, 0
      }
    }
  }

  // Container for programmatic status texts and interactives
  #slotContainer(updatable) point: 0, 0

  // Auto-add checkbox
  placeholder(generated(cross(20, 20, #FF0000)), builderParameter("autoAddChk")) { pos: 0, 240 }
  text(exo2_light_14, "Auto-add", #aaaaaa): 24, 240

  // Counter
  #slotCountText(updatable) text(exo2_16, "Slots: 0 / 10 occupied", #ffffff, left, 400): 0, 265

  // Log
  #logText(updatable) text(exo2_light_14, "Click a slot or wait for auto-fill.", #666666, left, 500): 0, 290

  // --- Slot Combinations ---
  // Parametrized slots with state: en/ec/eb (enabled none/cursed/blessed), dn/dc/db (disabled)
  // Content goes to contentRoot — overlays (borders, X marks) persist around inserted items
  text(exo2_16, "Slot Combinations", #7fdbda): 0, 325
  bitmap(generated(color(700, 1, #7fdbda33))): 0, 347
  text(exo2_light_14, "Status: enabled (clickable), disabled (X mark, non-clickable).", #aaaaaa): 0, 357
  text(exo2_light_14, "Extra: none, cursed (violet border), blessed (golden glow on item).", #aaaaaa): 0, 373
  text(exo2_light_14, "Click enabled slots to toggle items. Overlays persist around content.", #aaaaaa): 0, 389

  // Column headers
  text(exo2_light_14, "None", #888888, center, 60): 100, 410
  text(exo2_light_14, "Cursed", #9944cc, center, 60): 180, 410
  text(exo2_light_14, "Blessed", #ddaa44, center, 60): 260, 410

  // ===== Row 1: ENABLED =====
  text(exo2_light_14, "Enabled", #66cc99): 10, 448

  point {
    pos: 100, 426
    repeatable($i, step(3, dx: 80)) {
      bitmap(generated(color(60, 60, #333344))): 0, 0
      #cs_e[$i] slot(state:[en, ec, eb, dn, dc, db] = en) {
        bitmap(generated(color(1, 1, #00000000))): 0, 0
        // Disabled grey overlay
        @(state => dn) bitmap(generated(color(60, 60, #44444499))): 0, 0
        @(state => dc) bitmap(generated(color(60, 60, #44444499))): 0, 0
        @(state => db) bitmap(generated(color(60, 60, #44444499))): 0, 0
        // Cursed violet border
        @(state => ec) graphics(
          line(#7700aa, 2, 0, 0, 59, 0);
          line(#7700aa, 2, 0, 59, 59, 59);
          line(#7700aa, 2, 0, 0, 0, 59);
          line(#7700aa, 2, 59, 0, 59, 59);
        ): 0, 0
        @(state => dc) graphics(
          line(#7700aa, 2, 0, 0, 59, 0);
          line(#7700aa, 2, 0, 59, 59, 59);
          line(#7700aa, 2, 0, 0, 0, 59);
          line(#7700aa, 2, 59, 0, 59, 59);
        ): 0, 0
        // Blessed golden border
        @(state => eb) graphics(
          line(#ddaa44, 1, 0, 0, 59, 0);
          line(#ddaa44, 1, 0, 59, 59, 59);
          line(#ddaa44, 1, 0, 0, 0, 59);
          line(#ddaa44, 1, 59, 0, 59, 59);
        ): 0, 0
        @(state => db) graphics(
          line(#ddaa44, 1, 0, 0, 59, 0);
          line(#ddaa44, 1, 0, 59, 59, 59);
          line(#ddaa44, 1, 0, 0, 0, 59);
          line(#ddaa44, 1, 59, 0, 59, 59);
        ): 0, 0
        // Disabled X mark
        @(state => dn) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
        @(state => dc) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
        @(state => db) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
      }
    }
  }

  // ===== Row 2: DISABLED =====
  text(exo2_light_14, "Disabled", #cc6666): 10, 526

  point {
    pos: 100, 504
    repeatable($j, step(3, dx: 80)) {
      bitmap(generated(color(60, 60, #333344))): 0, 0
      #cs_d[$j] slot(state:[en, ec, eb, dn, dc, db] = dn) {
        bitmap(generated(color(1, 1, #00000000))): 0, 0
        @(state => dn) bitmap(generated(color(60, 60, #44444499))): 0, 0
        @(state => dc) bitmap(generated(color(60, 60, #44444499))): 0, 0
        @(state => db) bitmap(generated(color(60, 60, #44444499))): 0, 0
        @(state => ec) graphics(
          line(#7700aa, 2, 0, 0, 59, 0);
          line(#7700aa, 2, 0, 59, 59, 59);
          line(#7700aa, 2, 0, 0, 0, 59);
          line(#7700aa, 2, 59, 0, 59, 59);
        ): 0, 0
        @(state => dc) graphics(
          line(#7700aa, 2, 0, 0, 59, 0);
          line(#7700aa, 2, 0, 59, 59, 59);
          line(#7700aa, 2, 0, 0, 0, 59);
          line(#7700aa, 2, 59, 0, 59, 59);
        ): 0, 0
        @(state => eb) graphics(
          line(#ddaa44, 1, 0, 0, 59, 0);
          line(#ddaa44, 1, 0, 59, 59, 59);
          line(#ddaa44, 1, 0, 0, 0, 59);
          line(#ddaa44, 1, 59, 0, 59, 59);
        ): 0, 0
        @(state => db) graphics(
          line(#ddaa44, 1, 0, 0, 59, 0);
          line(#ddaa44, 1, 0, 59, 59, 59);
          line(#ddaa44, 1, 0, 0, 0, 59);
          line(#ddaa44, 1, 59, 0, 59, 59);
        ): 0, 0
        @(state => dn) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
        @(state => dc) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
        @(state => db) graphics(
          line(#cc4444, 2, 6, 6, 54, 54);
          line(#cc4444, 2, 54, 6, 6, 54);
        ): 0, 0
      }
    }
  }

  // Combo status / info
  #comboStatusText(updatable) text(exo2_light_14, "Click an enabled slot to add/remove an item.", #666666, left, 500): 0, 575
  #comboInfoText(updatable) text(exo2_light_14, "", #aaaaaa, left, 500): 0, 593
}
`,w1=`version: 1.0

// Child programmable: a colored card with configurable size and color
#colorCard programmable(w:uint=60, h:uint=40, cardColor:color=#4488cc, label:string="Card") {
  bitmap(generated(colorWithText($w, $h, $cardColor, $label, #ffffff, m6x11))): 0, 0
}

// Child programmable: a labeled badge
#badge programmable(size:uint=30, badgeColor:color=#cc4444, number:uint=0) {
  bitmap(generated(colorWithText($size, $size, $badgeColor, $number, #ffffff, m6x11))): 0, 0
  graphics (
    polygon(#ffffff33, filled, 0,0, 10,0, 0,10);
  );
}

// Parent programmable that embeds children via staticRef
#staticRefsShowcase programmable() {
  // Section 1: Same child, different sizes
  text(exo2_16, "Same child, different sizes:", #cccccc): 0, 0

  staticRef(colorCard, w=>80, h=>50, cardColor=>#2c5f7c, label=>"Small"): 0, 30
  staticRef(colorCard, w=>150, h=>70, cardColor=>#4a90a4, label=>"Medium"): 100, 30
  staticRef(colorCard, w=>250, h=>90, cardColor=>#7fdbda, label=>"Large"): 270, 30

  // Section 2: Same child, different colors
  text(exo2_16, "Same child, different colors:", #cccccc): 0, 150

  staticRef(colorCard, w=>100, h=>50, cardColor=>#ff7f50, label=>"Orange"): 0, 180
  staticRef(colorCard, w=>100, h=>50, cardColor=>#4caf50, label=>"Green"): 120, 180
  staticRef(colorCard, w=>100, h=>50, cardColor=>#ff4444, label=>"Red"): 240, 180
  staticRef(colorCard, w=>100, h=>50, cardColor=>#ffeb3b, label=>"Yellow"): 360, 180
  staticRef(colorCard, w=>100, h=>50, cardColor=>#9c27b0, label=>"Purple"): 480, 180

  // Section 3: Badge grid using staticRef
  text(exo2_16, "Badges via staticRef:", #cccccc): 0, 260

  staticRef(badge, size=>40, badgeColor=>#cc4444, number=>1): 0, 290
  staticRef(badge, size=>40, badgeColor=>#44cc44, number=>2): 50, 290
  staticRef(badge, size=>40, badgeColor=>#4444cc, number=>3): 100, 290
  staticRef(badge, size=>40, badgeColor=>#cc8844, number=>4): 150, 290
  staticRef(badge, size=>40, badgeColor=>#cc44cc, number=>5): 200, 290

  // Section 4: Nested children
  text(exo2_16, "Nesting different children:", #cccccc): 0, 360

  point {
    pos: 0, 390
    staticRef(colorCard, w=>300, h=>150, cardColor=>#333344, label=>"Outer Container"): 0, 0

    point {
      pos: 15, 30
      staticRef(colorCard, w=>120, h=>100, cardColor=>#2c5f7c, label=>"Inner A"): 0, 0
      staticRef(badge, size=>25, badgeColor=>#ff4444, number=>1): 10, 60
      staticRef(badge, size=>25, badgeColor=>#44ff44, number=>2): 45, 60
      staticRef(badge, size=>25, badgeColor=>#4444ff, number=>3): 80, 60
    }

    point {
      pos: 160, 30
      staticRef(colorCard, w=>120, h=>100, cardColor=>#4a5a6a, label=>"Inner B"): 0, 0
      staticRef(badge, size=>25, badgeColor=>#ffcc44, number=>4): 10, 60
      staticRef(badge, size=>25, badgeColor=>#cc44ff, number=>5): 45, 60
    }
  }
}
`,y1=`version: 1.0

// Buttons Demo
// Shows all button styles from buttons.manim builder: Normal, Warning, Small
// Plus custom settings: text shadow, font colors, sizes, color buttons

#buttonsDemo programmable() {
    pos: 50, 80

    // Section: Normal Buttons (buttons.main)
    text(exo2_16, "Normal Buttons", #7fdbda): 0, 0
    bitmap(generated(color(660, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(200, 30, white)), builderParameter("normalBtn1")) {
        pos: 0, 40
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("normalBtn2")) {
        pos: 220, 40
        settings{text=>"Action"}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("normalBtn3")) {
        pos: 440, 40
        settings{text=>"Submit"}
    }

    // Section: Warning Buttons (buttons.warning)
    text(exo2_16, "Warning Buttons", #ff7f50): 0, 100
    bitmap(generated(color(660, 1, #ff7f5033))): 0, 122

    placeholder(generated(cross(200, 30, white)), builderParameter("warningBtn1")) {
        pos: 0, 140
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("warningBtn2")) {
        pos: 220, 140
        settings{text=>"Delete"}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("warningBtn3")) {
        pos: 440, 140
        settings{text=>"Reset"}
    }

    // Section: Small Buttons (buttons.small)
    text(exo2_16, "Small Buttons", #4caf50): 0, 200
    bitmap(generated(color(660, 1, #4caf5033))): 0, 222

    placeholder(generated(cross(64, 32, white)), builderParameter("smallBtn1")) {
        pos: 0, 240
    }
    placeholder(generated(cross(64, 32, white)), builderParameter("smallBtn2")) {
        pos: 80, 240
        settings{text=>"No"}
    }
    placeholder(generated(cross(64, 32, white)), builderParameter("smallBtn3")) {
        pos: 160, 240
        settings{text=>"Info"}
    }

    // Section: Text Shadow
    text(exo2_16, "Text Shadow", #b0b0b0): 0, 300
    bitmap(generated(color(660, 1, #b0b0b033))): 0, 322

    placeholder(generated(cross(200, 30, white)), builderParameter("shadowBtn1")) {
        pos: 0, 340
        settings{text=>"Shadow", textShadow:bool=>true}
    }
    placeholder(generated(cross(200, 40, white)), builderParameter("shadowBtn2")) {
        pos: 220, 335
        settings{text=>"Big Shadow", width:int=>200, height:int=>40, font=>"exo2_16", textShadow:bool=>true}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("shadowBtn3")) {
        pos: 440, 340
        settings{buildName=>"warning", text=>"Warning Shadow", textShadow:bool=>true}
    }

    // Section: Font Colors
    text(exo2_16, "Font Colors", #ffeb3b): 0, 400
    bitmap(generated(color(660, 1, #ffeb3b33))): 0, 422

    placeholder(generated(cross(200, 30, white)), builderParameter("colorTextBtn1")) {
        pos: 0, 440
        settings{text=>"Red Text", fontColor:int=>0xFFff4444}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("colorTextBtn2")) {
        pos: 220, 440
        settings{text=>"Green Text", fontColor:int=>0xFF44ff44}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("colorTextBtn3")) {
        pos: 440, 440
        settings{text=>"Gold Text", fontColor:int=>0xFFffcc44}
    }

    // Section: Size Variants
    text(exo2_16, "Size Variants", #4a90a4): 0, 500
    bitmap(generated(color(660, 1, #4a90a433))): 0, 522

    placeholder(generated(cross(120, 22, white)), builderParameter("sizeBtn1")) {
        pos: 0, 540
        settings{text=>"Compact", width:int=>120, height:int=>22, font=>"m6x11"}
    }
    placeholder(generated(cross(200, 30, white)), builderParameter("sizeBtn2")) {
        pos: 140, 536
        settings{text=>"Standard"}
    }
    placeholder(generated(cross(300, 50, white)), builderParameter("sizeBtn3")) {
        pos: 360, 526
        settings{text=>"Large Button", width:int=>300, height:int=>50, font=>"exo2_20"}
    }

    // Section: Color Buttons
    text(exo2_16, "Color Buttons", #ff7f50): 0, 600
    bitmap(generated(color(660, 1, #ff7f5033))): 0, 622

    placeholder(generated(cross(60, 30, white)), builderParameter("colorBtn1")) {
        pos: 0, 640
        settings{buildName=>"color", color:int=>0xFFff4444, width:int=>60, height:int=>30}
    }
    placeholder(generated(cross(60, 30, white)), builderParameter("colorBtn2")) {
        pos: 80, 640
        settings{buildName=>"color", color:int=>0xFF4caf50, width:int=>60, height:int=>30}
    }
    placeholder(generated(cross(60, 30, white)), builderParameter("colorBtn3")) {
        pos: 160, 640
        settings{buildName=>"color", color:int=>0xFF2196f3, width:int=>60, height:int=>30}
    }
    placeholder(generated(cross(100, 30, white)), builderParameter("colorBtn4")) {
        pos: 240, 640
        settings{buildName=>"color", color:int=>0xFFffcc44, width:int=>100, height:int=>30}
    }

    // Click counter display
    text(exo2_16, "Click Counter", #7fdbda): 0, 700
    bitmap(generated(color(660, 1, #7fdbda33))): 0, 722
    ninepatch("ui", "Window_3x3_idle", 300, 40): 0, 740
    #counterText(updatable) text(exo2_20, "Clicks: 0", #ffffff, left, 280): 15, 748

    // Disable toggle section
    text(exo2_16, "Disable Toggle", #7fdbda): 0, 810
    bitmap(generated(color(660, 1, #7fdbda33))): 0, 832
    placeholder(generated(cross(200, 20, white)), builderParameter("disableCheckbox")) {
        pos: 0, 850
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle to disable all buttons", #aaaaaa): 30, 852
}
`,_1=`version: 1.0

// Checkboxes Demo
// Shows checkbox, tickbox, toggle, radio, and simple variants with selected count.
// Uses checkbox.manim builder styles from ui and ui-new atlases.

#checkboxesDemo programmable() {
    pos: 50, 80

    // Section: Checkbox Variants (ui atlas)
    text(exo2_16, "Checkbox Variants (ui)", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Checkbox style (checkbox.checkbox)
    text(exo2_light_14, "Checkbox", #cccccc): 0, 35
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("checkbox1")) {
        pos: 0, 55
        settings{buildName=>checkbox}
    }

    // Tickbox style
    text(exo2_light_14, "Tickbox", #cccccc): 120, 35
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("checkbox2")) {
        pos: 120, 55
        settings{buildName=>tickbox}
    }

    // Toggle style
    text(exo2_light_14, "Toggle", #cccccc): 240, 35
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("checkbox3")) {
        pos: 240, 55
        settings{buildName=>toggle}
    }

    // Radio style
    text(exo2_light_14, "Radio", #cccccc): 360, 35
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("checkbox4")) {
        pos: 360, 55
        settings{buildName=>radio}
    }

    // Radio2 style
    text(exo2_light_14, "Radio2", #cccccc): 480, 35
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("checkbox5")) {
        pos: 480, 55
        settings{buildName=>radio2}
    }

    // Section: Simple Checkbox (ui-new atlas)
    text(exo2_16, "Simple Checkbox (ui-new)", #4caf50): 0, 110
    bitmap(generated(color(700, 1, #4caf5033))): 0, 132

    text(exo2_light_14, "Simple", #cccccc): 0, 145
    placeholder(generated(cross(24, 24, #FF0000)), builderParameter("checkbox6")) {
        pos: 0, 165
        settings{buildName=>simple}
    }

    // Selected count display
    text(exo2_16, "Status", #7fdbda): 0, 220
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 242
    ninepatch("ui", "Window_3x3_idle", 350, 40): 0, 255
    #countText(updatable) text(exo2_20, "Selected: 0 / 6", #ffffff, left, 330): 15, 263

    // Disabled state demo
    text(exo2_16, "Disabled State", #7fdbda): 0, 330
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 352

    text(exo2_light_14, "Disabled Checkbox", #cccccc): 0, 365
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disabledCheckbox1")) {
        pos: 0, 385
        settings{buildName=>checkbox}
    }

    text(exo2_light_14, "Disabled Toggle", #cccccc): 160, 365
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disabledCheckbox2")) {
        pos: 160, 385
        settings{buildName=>toggle}
    }

    // Enable/disable toggle
    text(exo2_16, "Controls", #7fdbda): 0, 440
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 462
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disableToggle")) {
        pos: 0, 480
        settings{buildName=>toggle}
    }
    text(exo2_light_14, "Toggle disabled state", #aaaaaa): 60, 482
}
`,S1=`version: 1.0

// Cursors Demo
// A \`cursor { }\` block makes cursors from the file's art (atlas cells and images); the screen
// manager registers them by name when the file loads, so \`cursor => "name"\` on an interactive
// finds them like an OS cursor name.

#demoCursors cursor {
  arrowIcon: sheet("ui", "icon_forward_idle"), hot: 1, 5
  dropIcon: sheet("ui", "icon_drop"), hot: 5, 5
  dot: file("dot.png"), hot: 8, 8
  star: file("star.png"), hot: 24, 24
}

#cursorsDemo programmable() {
    pos: 50, 80

    text(exo2_16, "Cursors from the file's art", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "#demoCursors cursor { name: sheet(...)|file(...), hot: x, y } — each region names one with cursor => metadata.", #aaaaaa, left, 700): 0, 35

    // Atlas cells
    point {
        pos: 0, 70
        bitmap(generated(color(160, 45, #3a4a3a))): 0, 0
        text(m6x11, "cursor: arrowIcon", #88cc88, left, 150): 10, 16
        interactive(160, 45, "curArrow", cursor => "arrowIcon"): 0, 0
    }
    point {
        pos: 180, 70
        bitmap(generated(color(160, 45, #4a3a3a))): 0, 0
        text(m6x11, "cursor: dropIcon", #cc8888, left, 150): 10, 16
        interactive(160, 45, "curDrop", cursor => "dropIcon"): 0, 0
    }
    // Images
    point {
        pos: 360, 70
        bitmap(generated(color(160, 45, #3a3a4a))): 0, 0
        text(m6x11, "cursor: dot", #8888cc, left, 150): 10, 16
        interactive(160, 45, "curDot", cursor => "dot"): 0, 0
    }
    point {
        pos: 540, 70
        bitmap(generated(color(160, 45, #4a4a3a))): 0, 0
        text(m6x11, "cursor: star", #cccc88, left, 150): 10, 16
        interactive(160, 45, "curStar", cursor => "star"): 0, 0
    }

    // A state cursor and an OS one beside them
    text(exo2_16, "Per state, and the OS cursors", #7fdbda): 0, 140
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 162
    point {
        pos: 0, 175
        bitmap(generated(color(340, 45, #3a4a4a))): 0, 0
        text(m6x11, "cursor: pointer, cursor.hover: star", #88cccc, left, 330): 10, 16
        interactive(340, 45, "curHover", cursor => "pointer", cursor.hover => "star"): 0, 0
    }
    placeholder(generated(cross(160, 30, white)), builderParameter("button")) {
        pos: 360, 182
        settings{buildName=>button, width:int=>160}
    }
    text(m6x11, "a button: the OS pointer", #888888): 540, 192

    // What is registered
    text(exo2_16, "Registered cursor names", #7fdbda): 0, 250
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 272
    #namesText(updatable) text(exo2_light_14, "", #cccccc, left, 700): 0, 285
    #statusText(updatable) text(exo2_light_14, "Hover a region", #ffffff, left, 700): 0, 330
}
`,F1=`version: 1.0

// Dialogs Demo
// Shows modal dialogs with different overlay configurations.

// Dialog with no overlay (no settings block)
#dialogNoOverlay programmable(dialogText = "Are you sure?") {
    pos: 300, 150

    ninepatch("ui", "Droppanel_3x3_idle", 500, 250): 0, 0
    text(exo2_black_20, "No Overlay", #ffffff, center, 460): 20, 20
    bitmap(generated(color(460, 1, #ffffff33))): 20, 50
    #dialogText(updatable) text(exo2_light_14, $dialogText, #cccccc, center, 400): 50, 80

    point {
        pos: 20, 180
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")): 0, 0
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")): 260, 0
    }
}

// Dialog with dark overlay (default black, 50% alpha)
#dialogDarkOverlay programmable(dialogText = "Are you sure?",
    overlayColor:color = #000000, overlayAlpha:float = 0.5,
    overlayFadeIn:float = 0.3, overlayFadeOut:float = 0.2) {
    settings {
        overlay.color:color => $overlayColor,
        overlay.alpha:float => $overlayAlpha,
        overlay.fadeIn:float => $overlayFadeIn,
        overlay.fadeOut:float => $overlayFadeOut
    }
    pos: 300, 150

    ninepatch("ui", "Droppanel_3x3_idle", 500, 250): 0, 0
    text(exo2_black_20, "Dark Overlay", #ffffff, center, 460): 20, 20
    bitmap(generated(color(460, 1, #ffffff33))): 20, 50
    #dialogText(updatable) text(exo2_light_14, $dialogText, #cccccc, center, 400): 50, 80

    point {
        pos: 20, 180
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")): 0, 0
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")): 260, 0
    }
}

// Dialog with blue-tinted overlay
#dialogBlueOverlay programmable(dialogText = "Are you sure?",
    overlayColor:color = #001144, overlayAlpha:float = 0.6,
    overlayFadeIn:float = 0.4, overlayFadeOut:float = 0.3) {
    settings {
        overlay.color:color => $overlayColor,
        overlay.alpha:float => $overlayAlpha,
        overlay.fadeIn:float => $overlayFadeIn,
        overlay.fadeOut:float => $overlayFadeOut
    }
    pos: 300, 150

    ninepatch("ui", "Droppanel_3x3_idle", 500, 250): 0, 0
    text(exo2_black_20, "Blue Overlay", #aaccff, center, 460): 20, 20
    bitmap(generated(color(460, 1, #aaccff33))): 20, 50
    #dialogText(updatable) text(exo2_light_14, $dialogText, #ccccee, center, 400): 50, 80

    point {
        pos: 20, 180
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")): 0, 0
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")): 260, 0
    }
}

// Dialog with heavy dark overlay (high alpha)
#dialogHeavyOverlay programmable(dialogText = "Are you sure?",
    overlayColor:color = #000000, overlayAlpha:float = 0.85,
    overlayFadeIn:float = 0.5, overlayFadeOut:float = 0.3) {
    settings {
        overlay.color:color => $overlayColor,
        overlay.alpha:float => $overlayAlpha,
        overlay.fadeIn:float => $overlayFadeIn,
        overlay.fadeOut:float => $overlayFadeOut
    }
    pos: 300, 150

    ninepatch("ui", "Droppanel_3x3_idle", 500, 250): 0, 0
    text(exo2_black_20, "Heavy Overlay", #ff8888, center, 460): 20, 20
    bitmap(generated(color(460, 1, #ff888833))): 20, 50
    #dialogText(updatable) text(exo2_light_14, $dialogText, #cccccc, center, 400): 50, 80

    point {
        pos: 20, 180
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")): 0, 0
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")): 260, 0
    }
}

// Dialog with red warning overlay
#dialogRedOverlay programmable(dialogText = "Are you sure?",
    overlayColor:color = #330000, overlayAlpha:float = 0.5,
    overlayFadeIn:float = 0.2, overlayFadeOut:float = 0.15) {
    settings {
        overlay.color:color => $overlayColor,
        overlay.alpha:float => $overlayAlpha,
        overlay.fadeIn:float => $overlayFadeIn,
        overlay.fadeOut:float => $overlayFadeOut
    }
    pos: 300, 150

    ninepatch("ui", "Droppanel_3x3_idle", 500, 250): 0, 0
    text(exo2_black_20, "Warning!", #ff4444, center, 460): 20, 20
    bitmap(generated(color(460, 1, #ff444433))): 20, 50
    #dialogText(updatable) text(exo2_light_14, $dialogText, #ffcccc, center, 400): 50, 80

    point {
        pos: 20, 180
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("ok")): 0, 0
        placeholder(generated(cross(20, 20, #FF0000)), builderParameter("cancel")): 260, 0
    }
}

#dialogsDemo programmable() {
    pos: 50, 80

    // Section: Modal Dialogs
    text(exo2_16, "Modal Dialogs - Overlay Variants", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    text(exo2_light_14, "Each button opens a dialog with a different overlay style:", #cccccc): 0, 35

    // Row 1: No overlay vs Dark overlay
    text(exo2_light_14, "No Overlay:", #888888): 0, 58
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("openButton1")) {
        pos: 0, 72
    }
    text(exo2_light_14, "Dark (50%):", #888888): 220, 58
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("openButton2")) {
        pos: 220, 72
    }
    text(exo2_light_14, "Blue Tint:", #888888): 440, 58
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("openButton3")) {
        pos: 440, 72
    }

    // Row 2: Heavy dark, Red warning
    text(exo2_light_14, "Heavy Dark (85%):", #888888): 0, 112
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("openButton4")) {
        pos: 0, 126
    }
    text(exo2_light_14, "Red Warning:", #888888): 220, 112
    placeholder(generated(cross(200, 30, #FF0000)), builderParameter("openButton5")) {
        pos: 220, 126
    }

    // Result display
    text(exo2_16, "Dialog Result", #7fdbda): 0, 190
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 212
    ninepatch("ui", "Window_3x3_idle", 500, 50): 0, 230
    #resultText(updatable) text(exo2_20, "No dialog opened yet", #ffffff, left, 480): 15, 245

    // History
    text(exo2_16, "Dialog History", #7fdbda): 0, 310
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 332
    ninepatch("ui", "Window_3x3_idle", 500, 150): 0, 345
    #historyText1(updatable) text(exo2_light_14, "", #aaaaaa, left, 480): 15, 355
    #historyText2(updatable) text(exo2_light_14, "", #aaaaaa, left, 480): 15, 375
    #historyText3(updatable) text(exo2_light_14, "", #aaaaaa, left, 480): 15, 395
    #historyText4(updatable) text(exo2_light_14, "", #aaaaaa, left, 480): 15, 415
    #historyText5(updatable) text(exo2_light_14, "", #aaaaaa, left, 480): 15, 435
}
`,k1=`version: 1.0

// Draggable Demo
// All drag & drop modes: snap zones, constraints, priority, layer, alpha/highlight.

curves {
    #elasticBounce curve {
        easing: easeoutelastic
    }
    #easeOut curve {
        easing: easeoutcubic
    }
}

paths {
    #straightLine path {
        lineTo(100, 0)
    }
}

// Elastic return — bounces to origin like a card snapping back
#returnAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.5
    0.0: progressCurve: elasticBounce
}

// Quick snap to drop zone
#snapAnim animatedPath {
    path: straightLine
    type: time
    duration: 0.15
    0.0: progressCurve: easeOut
}

// Linear return for simple cases
#linearReturn animatedPath {
    path: straightLine
    type: time
    duration: 0.2
}

#draggableDemo programmable() {
    pos: 50, 80

    // Section 1: Drop Zones with Snap Animation
    text(exo2_16, "Drop Zones + Elastic Return", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    text(exo2_light_14, "Blue rect: alpha dims while dragging, brightens on zone hover.", #cccccc): 0, 35

    // Drop zone 1
    ninepatch("ui", "Window_3x3_idle", 120, 120): 0, 60
    text(exo2_light_14, "Zone 1", #ffffffaa, center, 120): 0, 185

    // Drop zone 2
    ninepatch("ui", "Window_3x3_idle", 120, 120): 150, 60
    text(exo2_light_14, "Zone 2", #ffffffaa, center, 120): 150, 185

    // Section 2: Horizontal Constraint
    text(exo2_16, "Horizontal Constraint (clamped)", #7fdbda): 0, 215
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 237

    text(exo2_light_14, "Green rect: locked to Y, X clamped to rail (50..550):", #cccccc): 0, 250
    bitmap(generated(color(500, 2, #ffffff44))): 0, 280

    // Section 3: Priority Zones (Overlapping)
    text(exo2_16, "Priority Zones (Overlapping)", #7fdbda): 0, 310
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 332

    text(exo2_light_14, "Inner zone = high priority. Elastic return on miss.", #cccccc): 0, 345

    // Outer zone (low priority)
    ninepatch("ui", "Window_3x3_idle", 180, 120): 0, 370
    text(exo2_light_14, "Low", #ff8888aa, center, 180): 0, 495

    // Inner zone (high priority, overlapping)
    ninepatch("ui", "Window_3x3_idle", 80, 80): 50, 390
    text(exo2_light_14, "High", #88ff88aa, center, 80): 50, 475

    // Section 4: Background Layer
    text(exo2_16, "Background Layer", #7fdbda): 350, 215
    bitmap(generated(color(350, 1, #7fdbda33))): 350, 237

    text(exo2_light_14, "Purple rect goes behind everything while dragging:", #cccccc): 350, 250

    // Events panel
    text(exo2_16, "Events", #7fdbda): 350, 0
    bitmap(generated(color(350, 1, #7fdbda33))): 350, 22

    ninepatch("ui", "Window_3x3_idle", 350, 160): 350, 35
    #eventText(updatable) text(exo2_light_14, "Drag items to see events here", #ffffff, left, 330): 365, 50

    // Disable toggle section
    text(exo2_16, "Disable Toggle", #7fdbda): 350, 310
    bitmap(generated(color(350, 1, #7fdbda33))): 350, 332
    placeholder(generated(cross(200, 20, white)), builderParameter("disableCheckbox")) {
        pos: 350, 350
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle to disable all draggables", #aaaaaa): 380, 352
}
`,C1=`version: 1.0

// Dropdowns Demo
// Shows dropdown modes: scrollable (fixed height) and scalable (auto-sizing).

#dropdownsDemo programmable() {
    pos: 50, 80

    // Section: Scrollable (default)
    text(exo2_16, "Scrollable (default)", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "Fixed panel height, always scrolls:", #cccccc): 0, 35

    placeholder(generated(cross(120, 30, #FF0000)), builderParameter("dropdownScrollable")) {
        pos: 0, 55
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, height:int=>150}
    }

    #scrollableText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 180, 65

    // Section: Autoscale (few items)
    text(exo2_16, "Autoscale (few items)", #7fdbda): 0, 140
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 162
    text(exo2_light_14, "Sizes to fit; auto-closes when pointer leaves:", #cccccc): 0, 175

    placeholder(generated(cross(120, 30, #FF0000)), builderParameter("dropdownAutoFew")) {
        pos: 0, 195
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, panelMode=>scalable, height:int=>300, autoCloseOnLeave=>true, closeOnOutsideClick=>true}
    }

    #autoFewText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 180, 205

    // Section: Autoscale (many items)
    text(exo2_16, "Autoscale (many items)", #7fdbda): 0, 280
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 302
    text(exo2_light_14, "Auto-sizes up to max height, then scrolls:", #cccccc): 0, 315

    placeholder(generated(cross(120, 30, #FF0000)), builderParameter("dropdownAutoMany")) {
        pos: 0, 335
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, panelMode=>scalable, height:int=>150}
    }

    #autoManyText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 180, 345

    // Section: Custom Font & Color
    text(exo2_16, "Custom Font & Color", #ffeb3b): 0, 420
    bitmap(generated(color(600, 1, #ffeb3b33))): 0, 442
    text(exo2_light_14, "White text with dd font:", #cccccc): 0, 455

    placeholder(generated(cross(120, 30, #FF0000)), builderParameter("dropdownCustom")) {
        pos: 0, 475
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, height:int=>150, font=>"dd", fontColor:color=>white}
    }

    #customText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 180, 485

    // Section: Wide Dropdown (180px)
    text(exo2_16, "Wide Dropdown (180px)", #7fdbda): 0, 560
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 582
    text(exo2_light_14, "Wider dropdown with pixellari font:", #cccccc): 0, 595

    placeholder(generated(cross(180, 30, #FF0000)), builderParameter("dropdownWide")) {
        pos: 0, 615
        settings{dropdownBuildName=>dropdown-w, dropdown.btnWidth:int=>180, itemBuildName=>list-item-w, width:int=>180, height:int=>150, font=>"pixellari", fontColor:color=>#7fdbda}
    }

    #wideText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 240, 625

    // Section: Large Dropdown (200x40)
    text(exo2_16, "Large Dropdown (200x40)", #ffeb3b): 0, 700
    bitmap(generated(color(600, 1, #ffeb3b33))): 0, 722
    text(exo2_light_14, "Extra large button with exo2_16 font:", #cccccc): 0, 735

    placeholder(generated(cross(200, 40, #FF0000)), builderParameter("dropdownLarge")) {
        pos: 0, 755
        settings{dropdownBuildName=>dropdown-w, dropdown.btnWidth:int=>200, dropdown.btnHeight:int=>40, itemBuildName=>list-item-w, item.itemHeight:int=>28, width:int=>200, height:int=>150, font=>"exo2_16", fontColor:color=>#ffeb3b}
    }

    #largeText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 260, 770

    // Section: Disabled
    text(exo2_16, "Disabled", #b0b0b0): 0, 840
    bitmap(generated(color(600, 1, #b0b0b033))): 0, 862
    text(exo2_light_14, "Dropdown with disabled state:", #cccccc): 0, 875

    placeholder(generated(cross(120, 30, #FF0000)), builderParameter("dropdownDisabled")) {
        pos: 0, 895
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, height:int=>150}
    }

    #disabledText(updatable) text(exo2_light_14, "Selected: None", #aaaaaa): 180, 905

    // Disable toggle section
    text(exo2_16, "Disable Toggle", #7fdbda): 0, 970
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 992
    placeholder(generated(cross(200, 20, white)), builderParameter("disableCheckbox")) {
        pos: 0, 1010
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle to disable all dropdowns", #aaaaaa): 30, 1012
}
`,$1=`version: 1.0

// Progress Bar Demo
// Shows progress bars at various values with auto-animation.

#progressBar programmable(value:0..100=50) {
    bitmap(generated(color(202, 20, #333333))): 0, 0

    @(value => 0..25) bitmap(generated(color($value * 2, 16, #ff4444))): 1, 2
    @(value => 26..60) bitmap(generated(color($value * 2, 16, #ffaa00))): 1, 2
    @(value => 61..100) bitmap(generated(color($value * 2, 16, #44cc44))): 1, 2

    text(dd, $value, white, left): 210, 3
}

#progressBarWide programmable(value:0..100=50) {
    bitmap(generated(color(302, 24, #333333))): 0, 0

    @(value => 0..33) bitmap(generated(color($value * 3, 20, #cc2222))): 1, 2
    @(value => 34..66) bitmap(generated(color($value * 3, 20, #dddd44))): 1, 2
    @(value => 67..100) bitmap(generated(color($value * 3, 20, #22cc44))): 1, 2

    text(dd, $value, white, center, 300): 0, 5
}

#progressBarThin programmable(value:0..100=50) {
    bitmap(generated(color(152, 12, #444444))): 0, 0

    @(value => 0..50) bitmap(generated(color($value * 150 div 100, 8, #4a90a4))): 1, 2
    @(value => 51..100) bitmap(generated(color($value * 150 div 100, 8, #7fdbda))): 1, 2
}

#progressBarPixel programmable(value:0..100=50) {
    bitmap(generated(color(252, 24, #222222))): 0, 0

    @(value => 0..33) bitmap(generated(color($value * 250 div 100, 20, #cc3333))): 1, 2
    @(value => 34..66) bitmap(generated(color($value * 250 div 100, 20, #cc8800))): 1, 2
    @(value => 67..100) bitmap(generated(color($value * 250 div 100, 20, #33aa33))): 1, 2

    text(m6x11, '\${$value}%', white, center, 252): 0, 7
}

#progressBarDemo programmable() {
    pos: 50, 80

    // Section: Static Progress Bars
    text(exo2_16, "Progress Bars (Static)", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    text(exo2_light_14, "25% - Low", #cccccc): 0, 35
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("bar1")) {
        pos: 0, 55
        settings{buildName=>progressBar}
    }

    text(exo2_light_14, "60% - Medium", #cccccc): 0, 85
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("bar2")) {
        pos: 0, 105
        settings{buildName=>progressBar}
    }

    text(exo2_light_14, "90% - High", #cccccc): 0, 135
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("bar3")) {
        pos: 0, 155
        settings{buildName=>progressBar}
    }

    // Section: Auto-Animated Progress Bar
    text(exo2_16, "Auto-Animated (0 -> 100, resets)", #7fdbda): 0, 210
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 232

    text(exo2_light_14, "Wide bar with auto-increment:", #cccccc): 0, 245
    placeholder(generated(cross(310, 24, #FF0000)), builderParameter("animBar")) {
        pos: 0, 265
        settings{buildName=>progressBarWide}
    }

    // Section: Animated with Pixel Art Counter
    text(exo2_16, "Animated + Pixel Counter (m6x11)", #7fdbda): 0, 320
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 342

    text(exo2_light_14, "Centered percentage with pixel art font:", #cccccc): 0, 355
    placeholder(generated(cross(252, 24, #FF0000)), builderParameter("pixelBar")) {
        pos: 0, 375
        settings{buildName=>progressBarPixel}
    }

    // Section: Thin Progress Bars
    text(exo2_16, "Thin Style", #7fdbda): 0, 430
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 452

    placeholder(generated(cross(152, 12, #FF0000)), builderParameter("thinBar1")) {
        pos: 0, 470
        settings{buildName=>progressBarThin}
    }
    placeholder(generated(cross(152, 12, #FF0000)), builderParameter("thinBar2")) {
        pos: 170, 470
        settings{buildName=>progressBarThin}
    }
    placeholder(generated(cross(152, 12, #FF0000)), builderParameter("thinBar3")) {
        pos: 340, 470
        settings{buildName=>progressBarThin}
    }

    // Current animated value display
    ninepatch("ui", "Window_3x3_idle", 300, 40): 0, 510
    #valueText(updatable) text(exo2_20, "Animated: 0%", #ffffff, left, 280): 15, 518

    // Section: the standard #progressBar from std.manim, drawn from the ui atlas
    text(exo2_16, "std.manim #progressBar (ui atlas, value changed in place)", #7fdbda): 0, 570
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 592
    text(exo2_light_14, "A track and a fill stretched to the value; width and height from settings:", #cccccc): 0, 605

    placeholder(generated(cross(200, 12, #FF0000)), builderParameter("stdBar1")) {
        pos: 0, 630
        settings{buildName=>progressBar}
    }
    placeholder(generated(cross(300, 12, #FF0000)), builderParameter("stdBar2")) {
        pos: 220, 630
        settings{buildName=>progressBar, width:int=>300}
    }
    placeholder(generated(cross(200, 20, #FF0000)), builderParameter("stdBar3")) {
        pos: 0, 655
        settings{buildName=>progressBar, height:int=>20}
    }
    placeholder(generated(cross(300, 20, #FF0000)), builderParameter("stdAnimBar")) {
        pos: 220, 655
        settings{buildName=>progressBar, width:int=>300, height:int=>20}
    }
    text(exo2_light_14, "25%, 60%, 90%, and the animated value", #aaaaaa): 0, 690
}
`,P1=`version: 1.0

// Radio Buttons Demo
// Shows vertical and horizontal radio groups with selection feedback.

#radioDemo programmable() {
    pos: 50, 80

    // Section: Vertical Radio Group
    text(exo2_16, "Vertical Radio Group", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(200, 150, #FF0000)), builderParameter("radioVertical")) {
        pos: 0, 40
    }

    // Vertical selection display
    ninepatch("ui", "Window_3x3_idle", 300, 40): 250, 40
    #verticalText(updatable) text(exo2_16, "Selected: Option A", #ffffff, left, 280): 265, 50

    // Section: Horizontal Radio Group
    text(exo2_16, "Horizontal Radio Group", #7fdbda): 0, 210
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 232

    placeholder(generated(cross(500, 30, #FF0000)), builderParameter("radioHorizontal")) {
        pos: 0, 250
    }

    // Horizontal selection display
    ninepatch("ui", "Window_3x3_idle", 300, 40): 0, 300
    #horizontalText(updatable) text(exo2_16, "Selected: Small", #ffffff, left, 280): 15, 310

    // Section: Radio2 Style
    text(exo2_16, "Radio2 Button Style", #7fdbda): 0, 370
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 392

    placeholder(generated(cross(200, 120, #FF0000)), builderParameter("radioVertical2")) {
        pos: 0, 410
    }

    ninepatch("ui", "Window_3x3_idle", 300, 40): 250, 410
    #radio2Text(updatable) text(exo2_16, "Selected: Easy", #ffffff, left, 280): 265, 420
}
`,T1=`version: 1.0

// Radio Buttons Demo
// Shows vertical and horizontal radio groups with different styles, selection feedback, and disabled state.

#radiosDemo programmable() {
    pos: 50, 80

    // Section: Vertical Radio Group (radio style)
    text(exo2_16, "Vertical Radio Group", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(200, 150, #FF0000)), builderParameter("radioVertical")) {
        pos: 0, 40
        settings{radioButtonBuildName=>radio}
    }

    // Vertical selection display
    ninepatch("ui", "Window_3x3_idle", 300, 40): 250, 40
    #verticalText(updatable) text(exo2_16, "Selected: Option A", #ffffff, left, 280): 265, 50

    // Section: Horizontal Radio Group (radio style)
    text(exo2_16, "Horizontal Radio Group", #7fdbda): 0, 210
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 232

    placeholder(generated(cross(500, 30, #FF0000)), builderParameter("radioHorizontal")) {
        pos: 0, 250
        settings{radioButtonBuildName=>radio}
    }

    // Horizontal selection display
    ninepatch("ui", "Window_3x3_idle", 300, 40): 0, 300
    #horizontalText(updatable) text(exo2_16, "Selected: Small", #ffffff, left, 280): 15, 310

    // Section: Radio2 Button Style
    text(exo2_16, "Radio2 Button Style", #7fdbda): 0, 370
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 392

    placeholder(generated(cross(200, 120, #FF0000)), builderParameter("radioVertical2")) {
        pos: 0, 410
        settings{radioButtonBuildName=>radio2}
    }

    ninepatch("ui", "Window_3x3_idle", 300, 40): 250, 410
    #radio2Text(updatable) text(exo2_16, "Selected: Easy", #ffffff, left, 280): 265, 420

    // Disabled state demo
    text(exo2_16, "Disabled State", #7fdbda): 0, 550
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 572

    placeholder(generated(cross(200, 120, #FF0000)), builderParameter("disabledRadio")) {
        pos: 0, 590
        settings{radioButtonBuildName=>radio}
    }

    // Enable/disable toggle
    text(exo2_16, "Controls", #7fdbda): 0, 730
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 752
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disableToggle")) {
        pos: 0, 770
        settings{buildName=>radio}
    }
    text(exo2_light_14, "Toggle disabled state", #aaaaaa): 60, 772
}
`,R1=`version: 1.0

// Scrollable List Demo
// Shows a scrollable list with 20+ items and selected item display.

#scrollableListDemo programmable() {
    pos: 50, 80

    // Section: Scrollable List
    text(exo2_16, "Scrollable List", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    text(exo2_light_14, "Scroll through items and click to select:", #cccccc): 0, 35

    // Scrollable list placeholder
    placeholder(generated(cross(200, 300, #FF0000)), builderParameter("scrollableList")) {
        pos: 0, 55
        settings{panelBuildName=>list-panel, itemBuildName=>list-item-120, height:int=>300, width:int=>200, font=>"dd", fontColor:color=>white}
    }

    // Selected item display
    text(exo2_16, "Selected Item", #7fdbda): 250, 0
    bitmap(generated(color(350, 1, #7fdbda33))): 250, 22
    ninepatch("ui", "Window_3x3_idle", 350, 50): 250, 40
    #selectedText(updatable) text(exo2_20, "Selected: None", #ffffff, left, 330): 265, 55

    // Double-click display
    text(exo2_16, "Double-Click", #7fdbda): 250, 100
    bitmap(generated(color(350, 1, #7fdbda33))): 250, 122
    ninepatch("ui", "Window_3x3_idle", 350, 50): 250, 140
    #doubleClickText(updatable) text(exo2_20, "Confirmed: None", #ffdd44, left, 330): 265, 155

    // Instructions
    ninepatch("ui", "Window_3x3_idle", 350, 80): 250, 210
    text(exo2_light_14, "Use mouse wheel to scroll", #aaaaaa, left, 320): 265, 225
    text(exo2_light_14, "Click an item to select it", #aaaaaa, left, 320): 265, 245
    text(exo2_light_14, "Double-click for confirmation", #aaaaaa, left, 320): 265, 265

    // Disable toggle section
    text(exo2_16, "Disable Toggle", #7fdbda): 0, 370
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 392
    placeholder(generated(cross(200, 20, white)), builderParameter("disableCheckbox")) {
        pos: 0, 410
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle to disable scrollable list", #aaaaaa): 30, 412
}
`,E1=`version: 1.0

// Sliders Demo
// Shows sliders of different sizes, scales, and min/max/step combinations.

#slidersDemo programmable() {
    pos: 50, 80

    // Section: Slider Sizes
    text(exo2_16, "Slider Sizes", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22

    // Small slider (100)
    text(exo2_light_14, "Small (100px)", #cccccc): 0, 35
    placeholder(generated(cross(310, 20, #FF0000)), builderParameter("slider1")) {
        pos: 0, 55
        settings{size:int=>100}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 330, 48
    #value1(updatable) text(exo2_14, "0", #ffffff, center, 100): 340, 55

    // Medium slider (200)
    text(exo2_light_14, "Medium (200px)", #cccccc): 0, 100
    placeholder(generated(cross(310, 20, #FF0000)), builderParameter("slider2")) {
        pos: 0, 120
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 330, 113
    #value2(updatable) text(exo2_14, "0", #ffffff, center, 100): 340, 120

    // Large slider (300)
    text(exo2_light_14, "Large (300px)", #cccccc): 0, 165
    placeholder(generated(cross(310, 20, #FF0000)), builderParameter("slider3")) {
        pos: 0, 185
        settings{size:int=>300}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 330, 178
    #value3(updatable) text(exo2_14, "0", #ffffff, center, 100): 340, 185

    // Section: Scaled Sliders
    text(exo2_16, "Scaled Sliders", #7fdbda): 0, 230
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 252

    // Scale x2
    text(exo2_light_14, "Scale x2", #cccccc): 0, 265
    placeholder(generated(cross(310, 20, #FF0000)), builderParameter("sliderScale2")) {
        pos: 0, 285
        settings{size:int=>300}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 630, 278
    #valueScale2(updatable) text(exo2_14, "0", #ffffff, center, 100): 640, 285

    // Scale x0.5
    text(exo2_light_14, "Scale x0.5", #cccccc): 0, 340
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("sliderScale05")) {
        pos: 0, 360
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 130, 353
    #valueScale05(updatable) text(exo2_14, "0", #ffffff, center, 100): 140, 360

    // Section: Min/Max & Step Combinations
    text(exo2_16, "Min/Max & Step", #7fdbda): 0, 410
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 432

    // Range 0-10, step 1
    text(exo2_light_14, "0-10, step 1", #cccccc): 0, 445
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("sliderStep1")) {
        pos: 0, 465
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 230, 458
    #valueStep1(updatable) text(exo2_14, "0", #ffffff, center, 100): 240, 465

    // Range -50 to 50
    text(exo2_light_14, "-50 to 50", #cccccc): 0, 510
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("sliderRange1")) {
        pos: 0, 530
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 230, 523
    #valueRange1(updatable) text(exo2_14, "-50", #ffffff, center, 100): 240, 530

    // Range 0-1000, step 100
    text(exo2_light_14, "0-1000, step 100", #cccccc): 0, 575
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("sliderStep100")) {
        pos: 0, 595
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 230, 588
    #valueStep100(updatable) text(exo2_14, "0", #ffffff, center, 100): 240, 595

    // Range 0-100, step 25
    text(exo2_light_14, "0-100, step 25", #cccccc): 0, 640
    placeholder(generated(cross(210, 20, #FF0000)), builderParameter("sliderStep25")) {
        pos: 0, 660
        settings{size:int=>200}
    }
    ninepatch("ui", "Window_3x3_idle", 120, 30): 230, 653
    #valueStep25(updatable) text(exo2_14, "0", #ffffff, center, 100): 240, 660

    // Section: Vertical sliders (std.manim #sliderVertical: #start above #end, dragged along y)
    text(exo2_16, "Vertical Sliders", #7fdbda): 400, 410
    bitmap(generated(color(300, 1, #7fdbda33))): 400, 432
    text(exo2_light_14, "100px", #cccccc): 400, 445
    placeholder(generated(cross(20, 110, #FF0000)), builderParameter("sliderV1")) {
        pos: 410, 465
        settings{buildName=>sliderVertical, size:int=>100}
    }
    ninepatch("ui", "Window_3x3_idle", 80, 30): 440, 500
    #valueV1(updatable) text(exo2_14, "0", #ffffff, center, 60): 450, 507

    text(exo2_light_14, "200px, 0-10 step 1", #cccccc): 550, 445
    placeholder(generated(cross(20, 210, #FF0000)), builderParameter("sliderV2")) {
        pos: 560, 465
        settings{buildName=>sliderVertical, size:int=>200, min:float=>0, max:float=>10, step:float=>1}
    }
    ninepatch("ui", "Window_3x3_idle", 80, 30): 590, 550
    #valueV2(updatable) text(exo2_14, "0", #ffffff, center, 60): 600, 557

    // Disable toggle section
    text(exo2_16, "Disable Toggle", #7fdbda): 0, 710
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 732
    placeholder(generated(cross(200, 20, white)), builderParameter("disableCheckbox")) {
        pos: 0, 750
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle to disable all sliders", #aaaaaa): 30, 752
}
`,A1=`version: 1.0

// Tabs Demo
// Shows tab bars with content switching, disabled tabs, and custom sizes.

#tabsDemo programmable() {
    pos: 50, 80

    // Section: Basic Tabs
    text(exo2_16, "Basic Tabs", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    placeholder(generated(cross(400, 40, #FF0000)), builderParameter("basicTabs")) {
        pos: 0, 40
        settings{tabButtonBuildName=>tab, tabPanel.width=>600, tabPanel.height=>200}
    }

    #basicContent(updatable) text(exo2_16, "Tab content area", #ffffff, left, 480): 15, 79

    // Section: Wide Tabs
    text(exo2_16, "Wide Tabs (custom width)", #7fdbda): 0, 295
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 317

    placeholder(generated(cross(500, 40, #FF0000)), builderParameter("wideTabs")) {
        pos: 0, 335
        settings{spacing=>10, tabButtonBuildName=>tab, tabButton.width=>180, tabButton.height=>35, tabPanel.width=>768, tabPanel.height=>150}
    }

    #wideContent(updatable) text(exo2_16, "Wide tab content", #ffffff, left, 540): 15, 379

    // Section: Disabled Tabs
    text(exo2_16, "Disabled Tabs", #7fdbda): 0, 550
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 572

    placeholder(generated(cross(400, 40, #FF0000)), builderParameter("disabledTabs")) {
        pos: 0, 590
        settings{tabButtonBuildName=>tab, tabPanel.width=>500, tabPanel.height=>100}
    }

    #disabledContent(updatable) text(exo2_16, "Disabled tab content", #ffffff, left, 480): 15, 629

    // Controls
    text(exo2_16, "Controls", #7fdbda): 0, 750
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 772
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disableToggle")) {
        pos: 0, 790
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Toggle disable all tabs", #aaaaaa): 60, 792
}
`,B1=`version: 1.0

// Text Input Demo
// Shows text input variants, input filters, and tab navigation between fields.

#textInputDemo programmable() {
    pos: 50, 80

    // Section: Basic Styles
    text(exo2_16, "Basic Styles", #7fdbda): 0, 0
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 22

    text(exo2_light_14, "Color", #aaaaaa): 0, 30
    placeholder(generated(cross(250, 24, #FF0000)), builderParameter("colorInput")) {
        pos: 0, 48
        settings{buildName=>textInput, font=>dd, placeholder=>"Color style input...", inputWidth=>190}
    }

    text(exo2_light_14, "Grey", #aaaaaa): 270, 30
    placeholder(generated(cross(250, 24, #FF0000)), builderParameter("greyInput")) {
        pos: 270, 48
        settings{buildName=>textInputGrey, font=>dd, placeholder=>"Grey style input...", inputWidth=>190}
    }

    text(exo2_light_14, "Title Color", #aaaaaa): 0, 80
    placeholder(generated(cross(250, 30, #FF0000)), builderParameter("titleColorInput")) {
        pos: 0, 98
        settings{buildName=>textInputTitle, font=>dd, placeholder=>"Title color style...", inputWidth=>190}
    }

    text(exo2_light_14, "Title Grey", #aaaaaa): 270, 80
    placeholder(generated(cross(250, 30, #FF0000)), builderParameter("titleGreyInput")) {
        pos: 270, 98
        settings{buildName=>textInputTitleGrey, font=>dd, placeholder=>"Title grey style...", inputWidth=>190}
    }

    // Section: Features
    text(exo2_16, "Features", #7fdbda): 0, 150
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 172

    text(exo2_light_14, "Max 10 characters", #aaaaaa): 0, 180
    placeholder(generated(cross(300, 24, #FF0000)), builderParameter("maxLenInput")) {
        pos: 0, 198
        settings{buildName=>textInput, font=>dd, placeholder=>"Max 10 chars...", maxLength=>10, inputWidth=>240, width=>300}
    }

    text(exo2_light_14, "Numeric only", #aaaaaa): 320, 180
    placeholder(generated(cross(200, 24, #FF0000)), builderParameter("numericInput")) {
        pos: 320, 198
        settings{buildName=>textInput, font=>dd, placeholder=>"Numbers only...", filter=>numeric, inputWidth=>140}
    }

    text(exo2_light_14, "Read-only", #aaaaaa): 0, 230
    placeholder(generated(cross(300, 24, #FF0000)), builderParameter("readOnlyInput")) {
        pos: 0, 248
        settings{buildName=>textInputGrey, font=>dd, text=>"This is read-only", readOnly=>true, inputWidth=>240, width=>300}
    }

    text(exo2_light_14, "Disabled", #aaaaaa): 320, 230
    placeholder(generated(cross(200, 24, #FF0000)), builderParameter("disabledInput")) {
        pos: 320, 248
        settings{buildName=>textInput, font=>dd, text=>"Disabled input", inputWidth=>140}
    }

    // Section: Tab Navigation
    text(exo2_16, "Tab Navigation (Tab / Shift+Tab)", #7fdbda): 0, 300
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 322

    text(exo2_light_14, "First name", #aaaaaa): 0, 330
    placeholder(generated(cross(180, 24, #FF0000)), builderParameter("firstNameInput")) {
        pos: 0, 348
        settings{buildName=>textInput, font=>dd, placeholder=>"First name...", inputWidth=>120, width=>180}
    }

    text(exo2_light_14, "Last name", #aaaaaa): 200, 330
    placeholder(generated(cross(180, 24, #FF0000)), builderParameter("lastNameInput")) {
        pos: 200, 348
        settings{buildName=>textInput, font=>dd, placeholder=>"Last name...", inputWidth=>120, width=>180}
    }

    text(exo2_light_14, "Email", #aaaaaa): 400, 330
    placeholder(generated(cross(180, 24, #FF0000)), builderParameter("emailInput")) {
        pos: 400, 348
        settings{buildName=>textInput, font=>dd, placeholder=>"Email...", inputWidth=>120, width=>180}
    }

    // Controls
    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("enterAdvancesToggle")) {
        pos: 0, 385
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Enter advances to next field", #aaaaaa): 30, 387

    placeholder(generated(cross(20, 20, #FF0000)), builderParameter("disableAllToggle")) {
        pos: 300, 385
        settings{buildName=>checkbox}
    }
    text(exo2_light_14, "Disable all inputs", #aaaaaa): 330, 387

    // Events
    text(exo2_16, "Events", #7fdbda): 0, 425
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 447
    #eventLog(updatable) text(exo2_light_14, "Interact with inputs to see events here...", #ffffff, left, 580): 0, 460

    // Section: Multiline & Alphanumeric
    text(exo2_16, "Multiline & Alphanumeric", #7fdbda): 0, 500
    bitmap(generated(color(600, 1, #7fdbda33))): 0, 522

    text(exo2_light_14, "Multiline (Enter = newline)", #aaaaaa): 0, 530
    placeholder(generated(cross(300, 60, #FF0000)), builderParameter("multilineInput")) {
        pos: 0, 548
        settings{buildName=>textInput, font=>dd, placeholder=>"Multiple lines...", multiline=>true, inputWidth=>240, width=>300}
    }

    text(exo2_light_14, "Alphanumeric only", #aaaaaa): 320, 530
    placeholder(generated(cross(200, 24, #FF0000)), builderParameter("alphanumericInput")) {
        pos: 320, 548
        settings{buildName=>textInput, font=>dd, placeholder=>"Letters + digits...", filter=>alphanumeric, inputWidth=>140}
    }
}
`,D1=`version: 1.0

// Tooltips & Panels Demo
// Hover tooltips (UITooltipHelper), click panels (UIPanelHelper),
// and rich interactive state binding (UIRichInteractiveHelper + bind metadata)

// ─── Tooltip Builds ────────────────────────────────────────

#tooltipSimple programmable(label:string="Tooltip") {
    ninepatch("ui", "Window_3x3_idle", 140, 28): 0, 0
    text(m6x11, $label, #ffffff, center, 130): 5, 8
}

#tooltipRich programmable(name:string="Item", desc:string="Description", color:color=#7fdbda) {
    ninepatch("ui", "Window_3x3_idle", 180, 60): 0, 0
    text(exo2_14, $name, $color, left, 160): 10, 8
    text(m6x11, $desc, #aaaaaa, left, 160): 10, 30
    bitmap(generated(color(160, 1, $color))): 10, 50
}

#tooltipItem programmable(name:string="Item", rarity:string="Common", damage:string="Damage: 0", color:color=#aaaaaa) {
    ninepatch("ui", "Window_3x3_idle", 190, 80): 0, 0
    bitmap(generated(color(4, 60, $color))): 10, 10
    text(exo2_14, $name, $color, left, 160): 22, 8
    text(m6x11, $rarity, #888888, left, 160): 22, 28
    text(m6x11, $damage, #cccccc, left, 160): 22, 44
    bitmap(generated(color(170, 1, $color))): 10, 66
}

// ─── Panel Builds (with interactive bind for hover/pressed) ─

#panelActions programmable(equipS:[normal, hover, pressed]=normal, dropS:[normal, hover, pressed]=normal, infoS:[normal, hover, pressed]=normal) {
    ninepatch("ui", "Window_3x3_idle", 130, 100): 0, 0
    text(m5x7, "Actions", #888888, left, 120): 10, 6

    point {
        pos: 10, 22
        @(equipS => normal)  bitmap(generated(color(110, 22, #334466))): 0, 0
        @(equipS => hover)   bitmap(generated(color(110, 22, #445577))): 0, 0
        @(equipS => pressed) bitmap(generated(color(110, 22, #223355))): 0, 0
        text(m6x11, "Equip", #7fdbda, center, 110): 0, 5
        interactive(110, 22, "equip", bind => "equipS"): 0, 0
    }

    point {
        pos: 10, 48
        @(dropS => normal)  bitmap(generated(color(110, 22, #553333))): 0, 0
        @(dropS => hover)   bitmap(generated(color(110, 22, #664444))): 0, 0
        @(dropS => pressed) bitmap(generated(color(110, 22, #442222))): 0, 0
        text(m6x11, "Drop", #ff8888, center, 110): 0, 5
        interactive(110, 22, "drop", bind => "dropS"): 0, 0
    }

    point {
        pos: 10, 74
        @(infoS => normal)  bitmap(generated(color(110, 22, #334466))): 0, 0
        @(infoS => hover)   bitmap(generated(color(110, 22, #445577))): 0, 0
        @(infoS => pressed) bitmap(generated(color(110, 22, #223355))): 0, 0
        text(m6x11, "Info", #aaaaaa, center, 110): 0, 5
        interactive(110, 22, "info", bind => "infoS"): 0, 0
    }
}

#panelColors programmable(redS:[normal, hover]=normal, greenS:[normal, hover]=normal, blueS:[normal, hover]=normal, yellowS:[normal, hover]=normal, purpleS:[normal, hover]=normal, cyanS:[normal, hover]=normal) {
    ninepatch("ui", "Window_3x3_idle", 100, 80): 0, 0
    text(m5x7, "Pick Color", #888888, left, 90): 10, 6

    // Row 1
    point {
        pos: 10, 22
        bitmap(generated(color(24, 22, #ff4444))): 0, 0
        @(redS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 0, 0
        interactive(24, 22, "colorRed", bind => "redS"): 0, 0

        bitmap(generated(color(24, 22, #44ff44))): 28, 0
        @(greenS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 28, 0
        interactive(24, 22, "colorGreen", bind => "greenS"): 28, 0

        bitmap(generated(color(24, 22, #4488ff))): 56, 0
        @(blueS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 56, 0
        interactive(24, 22, "colorBlue", bind => "blueS"): 56, 0
    }

    // Row 2
    point {
        pos: 10, 48
        bitmap(generated(color(24, 22, #ffff44))): 0, 0
        @(yellowS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 0, 0
        interactive(24, 22, "colorYellow", bind => "yellowS"): 0, 0

        bitmap(generated(color(24, 22, #ff44ff))): 28, 0
        @(purpleS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 28, 0
        interactive(24, 22, "colorPurple", bind => "purpleS"): 28, 0

        bitmap(generated(color(24, 22, #44ffff))): 56, 0
        @(cyanS => hover) graphics(line(#ffffff, 1, 0, 0, 23, 0); line(#ffffff, 1, 23, 0, 23, 21); line(#ffffff, 1, 23, 21, 0, 21); line(#ffffff, 1, 0, 21, 0, 0);): 56, 0
        interactive(24, 22, "colorCyan", bind => "cyanS"): 56, 0
    }
}

#panelManual programmable(closeS:[normal, hover, pressed]=normal) {
    ninepatch("ui", "Window_3x3_idle", 170, 65): 0, 0
    text(m6x11, "Manual close panel", #cccccc, left, 150): 10, 10
    text(m5x7, "Only closes via button below", #888888, left, 150): 10, 26

    point {
        pos: 10, 40
        @(closeS => normal)  bitmap(generated(color(60, 18, #553333))): 0, 0
        @(closeS => hover)   bitmap(generated(color(60, 18, #664444))): 0, 0
        @(closeS => pressed) bitmap(generated(color(60, 18, #442222))): 0, 0
        text(m6x11, "Close", #ff8888, center, 60): 0, 3
        interactive(60, 18, "closeBtn", bind => "closeS"): 0, 0
    }
}

// ─── Fade Panel (for Section 5) ────────────────────────────

#panelFade programmable(closeS:[normal, hover, pressed]=normal) {
    ninepatch("ui", "Window_3x3_idle", 200, 90): 0, 0
    text(exo2_14, "Fading Panel", #88cc88, left, 180): 10, 10
    text(m6x11, "This panel fades in and out", #aaaaaa, left, 180): 10, 32
    text(m5x7, "fadeIn: 0.3s  fadeOut: 0.2s", #666666, left, 180): 10, 50

    point {
        pos: 10, 64
        @(closeS => normal)  bitmap(generated(color(60, 18, #553333))): 0, 0
        @(closeS => hover)   bitmap(generated(color(60, 18, #664444))): 0, 0
        @(closeS => pressed) bitmap(generated(color(60, 18, #442222))): 0, 0
        text(m6x11, "Close", #ff8888, center, 60): 0, 3
        interactive(60, 18, "closeBtn", bind => "closeS"): 0, 0
    }
}

// ─── Combo Panel (for Section 4) ───────────────────────────

#panelCombo programmable(equipS:[normal, hover, pressed]=normal, discardS:[normal, hover, pressed]=normal) {
    ninepatch("ui", "Window_3x3_idle", 140, 78): 0, 0
    text(m5x7, "Item Options", #888888, left, 120): 10, 6

    point {
        pos: 10, 22
        @(equipS => normal)  bitmap(generated(color(120, 22, #334466))): 0, 0
        @(equipS => hover)   bitmap(generated(color(120, 22, #445577))): 0, 0
        @(equipS => pressed) bitmap(generated(color(120, 22, #223355))): 0, 0
        text(m6x11, "Equip", #7fdbda, center, 120): 0, 5
        interactive(120, 22, "comboEquip", bind => "equipS"): 0, 0
    }

    point {
        pos: 10, 48
        @(discardS => normal)  bitmap(generated(color(120, 22, #553333))): 0, 0
        @(discardS => hover)   bitmap(generated(color(120, 22, #664444))): 0, 0
        @(discardS => pressed) bitmap(generated(color(120, 22, #442222))): 0, 0
        text(m6x11, "Discard", #ff8888, center, 120): 0, 5
        interactive(120, 22, "comboDiscard", bind => "discardS"): 0, 0
    }
}

// ─── Main Layout ───────────────────────────────────────────

#tooltipsPanelsDemo programmable(
    aboveS:[normal, hover, pressed]=normal, belowS:[normal, hover, pressed]=normal,
    leftS:[normal, hover, pressed]=normal, rightS:[normal, hover, pressed]=normal,
    swordS:[normal, hover]=normal, shieldS:[normal, hover]=normal, crownS:[normal, hover]=normal,
    actionsS:[normal, hover, pressed]=normal, colorsS:[normal, hover, pressed]=normal, manualS:[normal, hover, pressed]=normal,
    comboS:[normal, hover, pressed]=normal,
    fadeInstantS:[normal, hover, pressed]=normal, fadeSmoothS:[normal, hover, pressed]=normal
) {
    pos: 50, 80

    // ── Section 1: Tooltip Positioning ─────────────────────
    text(exo2_16, "Tooltip Positioning", #7fdbda): 0, 0
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 22
    text(exo2_light_14, "Hover to see tooltips at different positions. Buttons highlight on hover/press (bind).", #aaaaaa, left, 700): 0, 30

    // Above
    point {
        pos: 0, 60
        @(aboveS => normal)  bitmap(generated(color(120, 40, #334466))): 0, 0
        @(aboveS => hover)   bitmap(generated(color(120, 40, #445588))): 0, 0
        @(aboveS => pressed) bitmap(generated(color(120, 40, #283a54))): 0, 0
        text(m6x11, "Above", #7fdbda, center, 120): 0, 13
        interactive(120, 40, "btnAbove", tooltip => "tooltipSimple", label => "Above!", bind => "aboveS"): 0, 0
    }

    // Below
    point {
        pos: 140, 60
        @(belowS => normal)  bitmap(generated(color(120, 40, #334466))): 0, 0
        @(belowS => hover)   bitmap(generated(color(120, 40, #445588))): 0, 0
        @(belowS => pressed) bitmap(generated(color(120, 40, #283a54))): 0, 0
        text(m6x11, "Below", #7fdbda, center, 120): 0, 13
        interactive(120, 40, "btnBelow", tooltip => "tooltipSimple", label => "Below!", bind => "belowS"): 0, 0
    }

    // Left
    point {
        pos: 280, 60
        @(leftS => normal)  bitmap(generated(color(120, 40, #334466))): 0, 0
        @(leftS => hover)   bitmap(generated(color(120, 40, #445588))): 0, 0
        @(leftS => pressed) bitmap(generated(color(120, 40, #283a54))): 0, 0
        text(m6x11, "Left", #7fdbda, center, 120): 0, 13
        interactive(120, 40, "btnLeft", tooltip => "tooltipSimple", label => "Left!", bind => "leftS"): 0, 0
    }

    // Right
    point {
        pos: 420, 60
        @(rightS => normal)  bitmap(generated(color(120, 40, #334466))): 0, 0
        @(rightS => hover)   bitmap(generated(color(120, 40, #445588))): 0, 0
        @(rightS => pressed) bitmap(generated(color(120, 40, #283a54))): 0, 0
        text(m6x11, "Right", #7fdbda, center, 120): 0, 13
        interactive(120, 40, "btnRight", tooltip => "tooltipSimple", label => "Right!", bind => "rightS"): 0, 0
    }

    #statusTooltip(updatable) text(m6x11, "Hover a button to see a tooltip", #666666): 0, 110

    // ── Section 2: Rich Tooltips ───────────────────────────
    text(exo2_16, "Rich Tooltips", #7fdbda): 0, 145
    bitmap(generated(color(700, 1, #7fdbda33))): 0, 167
    text(exo2_light_14, "Metadata-driven content. Items use events:[hover] filter + hover border highlight.", #aaaaaa, left, 700): 0, 175

    // Item: Sword (instant) — events: [hover] = hover-only, no click/push
    point {
        pos: 0, 205
        ninepatch("ui", "Window_3x3_idle", 140, 50): 0, 0
        @(swordS => hover) graphics(line(#aaaaaa, 1, 0, 0, 139, 0); line(#aaaaaa, 1, 139, 0, 139, 49); line(#aaaaaa, 1, 139, 49, 0, 49); line(#aaaaaa, 1, 0, 49, 0, 0);): 0, 0
        text(m6x11, "Iron Sword", #aaaaaa, left, 120): 10, 8
        text(m5x7, "common  |  delay: 0s", #666666, left, 120): 10, 26
        interactive(140, 50, "itemSword", tooltip => "tooltipItem", name => "Iron Sword", rarity => "Common", damage => "Damage: 12", color => "#aaaaaa", bind => "swordS", events: [hover]): 0, 0
    }

    // Item: Shield (default delay)
    point {
        pos: 160, 205
        ninepatch("ui", "Window_3x3_idle", 140, 50): 0, 0
        @(shieldS => hover) graphics(line(#7fdbda, 1, 0, 0, 139, 0); line(#7fdbda, 1, 139, 0, 139, 49); line(#7fdbda, 1, 139, 49, 0, 49); line(#7fdbda, 1, 0, 49, 0, 0);): 0, 0
        text(m6x11, "Mana Shield", #7fdbda, left, 120): 10, 8
        text(m5x7, "rare  |  delay: 0.3s", #666666, left, 120): 10, 26
        interactive(140, 50, "itemShield", tooltip => "tooltipItem", name => "Mana Shield", rarity => "Rare", damage => "Block: 28", color => "#7fdbda", bind => "shieldS", events: [hover]): 0, 0
    }

    // Item: Crown (slow delay)
    point {
        pos: 320, 205
        ninepatch("ui", "Window_3x3_idle", 140, 50): 0, 0
        @(crownS => hover) graphics(line(#ffeb3b, 1, 0, 0, 139, 0); line(#ffeb3b, 1, 139, 0, 139, 49); line(#ffeb3b, 1, 139, 49, 0, 49); line(#ffeb3b, 1, 0, 49, 0, 0);): 0, 0
        text(m6x11, "Dragon Crown", #ffeb3b, left, 120): 10, 8
        text(m5x7, "legendary  |  delay: 1s", #666666, left, 120): 10, 26
        interactive(140, 50, "itemCrown", tooltip => "tooltipItem", name => "Dragon Crown", rarity => "Legendary", damage => "Power: 99", color => "#ffeb3b", bind => "crownS", events: [hover]): 0, 0
    }

    #statusRich(updatable) text(m6x11, "Hover an item card to see a rich tooltip", #666666): 0, 265

    // ── Section 3: Click Panels ────────────────────────────
    text(exo2_16, "Click Panels", #ffeb3b): 0, 300
    bitmap(generated(color(700, 1, #ffeb3b33))): 0, 322
    text(exo2_light_14, "Click to open panels. Panel buttons also use bind for hover/pressed states.", #aaaaaa, left, 700): 0, 330

    // Actions panel trigger
    point {
        pos: 0, 360
        @(actionsS => normal)  bitmap(generated(color(120, 40, #443366))): 0, 0
        @(actionsS => hover)   bitmap(generated(color(120, 40, #554477))): 0, 0
        @(actionsS => pressed) bitmap(generated(color(120, 40, #332255))): 0, 0
        text(m6x11, "Actions", #ffeb3b, center, 120): 0, 13
        interactive(120, 40, "triggerActions", panel => "panelActions", bind => "actionsS"): 0, 0
    }

    // Color picker trigger
    point {
        pos: 140, 360
        @(colorsS => normal)  bitmap(generated(color(120, 40, #336644))): 0, 0
        @(colorsS => hover)   bitmap(generated(color(120, 40, #447755))): 0, 0
        @(colorsS => pressed) bitmap(generated(color(120, 40, #225533))): 0, 0
        text(m6x11, "Colors", #ffeb3b, center, 120): 0, 13
        interactive(120, 40, "triggerColors", panel => "panelColors", bind => "colorsS"): 0, 0
    }

    // Manual close trigger
    point {
        pos: 280, 360
        @(manualS => normal)  bitmap(generated(color(120, 40, #664433))): 0, 0
        @(manualS => hover)   bitmap(generated(color(120, 40, #775544))): 0, 0
        @(manualS => pressed) bitmap(generated(color(120, 40, #553322))): 0, 0
        text(m6x11, "Manual", #ffeb3b, center, 120): 0, 13
        interactive(120, 40, "triggerManual", panel => "panelManual", bind => "manualS"): 0, 0
    }

    #statusPanel(updatable) text(m6x11, "Click a button to open a panel", #666666): 0, 510

    // ── Section 4: Tooltip + Panel Combo ───────────────────
    text(exo2_16, "Tooltip + Panel Combo", #b0b0b0): 0, 540
    bitmap(generated(color(700, 1, #b0b0b033))): 0, 562
    text(exo2_light_14, "Hover shows tooltip. Click opens panel (tooltip hides). Demonstrates lifecycle.", #aaaaaa, left, 700): 0, 570

    point {
        pos: 0, 600
        ninepatch("ui", "Window_3x3_idle", 160, 50): 0, 0
        @(comboS => hover) graphics(line(#ff88ff, 1, 0, 0, 159, 0); line(#ff88ff, 1, 159, 0, 159, 49); line(#ff88ff, 1, 159, 49, 0, 49); line(#ff88ff, 1, 0, 49, 0, 0);): 0, 0
        text(m6x11, "Magic Ring", #ff88ff, left, 140): 10, 8
        text(m5x7, "hover + click me", #666666, left, 140): 10, 26
        interactive(160, 50, "comboItem", tooltip => "tooltipRich", panel => "panelCombo", name => "Magic Ring", desc => "Hover=tooltip, Click=panel", color => "#ff88ff", bind => "comboS"): 0, 0
    }

    #statusCombo(updatable) text(m6x11, "Hover for tooltip, click for panel", #666666): 0, 660

    // ── Section 5: Fade Transitions ─────────────────────
    text(exo2_16, "Fade Transitions", #88cc88): 0, 700
    bitmap(generated(color(700, 1, #88cc8833))): 0, 722
    text(exo2_light_14, "Panels with configurable fade-in/fade-out via TweenManager. Tooltips above also fade smoothly.", #aaaaaa, left, 700): 0, 730

    // Instant panel (no fade — existing behavior)
    point {
        pos: 0, 760
        @(fadeInstantS => normal)  bitmap(generated(color(140, 40, #444444))): 0, 0
        @(fadeInstantS => hover)   bitmap(generated(color(140, 40, #555555))): 0, 0
        @(fadeInstantS => pressed) bitmap(generated(color(140, 40, #333333))): 0, 0
        text(m6x11, "Instant Panel", #cccccc, center, 140): 0, 13
        interactive(140, 40, "fadeInstant", panel => "panelFade", bind => "fadeInstantS"): 0, 0
    }

    // Fading panel (fadeIn: 0.3, fadeOut: 0.2)
    point {
        pos: 160, 760
        @(fadeSmoothS => normal)  bitmap(generated(color(140, 40, #335533))): 0, 0
        @(fadeSmoothS => hover)   bitmap(generated(color(140, 40, #447744))): 0, 0
        @(fadeSmoothS => pressed) bitmap(generated(color(140, 40, #224422))): 0, 0
        text(m6x11, "Fading Panel", #88cc88, center, 140): 0, 13
        interactive(140, 40, "fadeSmooth", panel => "panelFade", bind => "fadeSmoothS"): 0, 0
    }

    #statusFade(updatable) text(m6x11, "Click to compare instant vs fading panels", #666666): 0, 810
}
`,L1=`version: 1.0

// NavScreen Carousel — 7 feature highlight slides
// Controlled by currentSlide parameter, switched via setParameter() in NavScreen.hx

// ── Helper: animated ninepatch for slide 2 ────────────────────
#npPreview programmable(w:uint=200, h:uint=80) {
    ninepatch("ui", "Window_3x3_idle", $w, $h): 0, 0
}

// ── Helper: animated health bar for slide 3 ───────────────────
#condBar programmable(value:uint=50) {
    bitmap(generated(color(200, 14, #222233))): 0, 0
    @(value >= 50) bitmap(generated(color($value * 2, 14, #44cc44))): 0, 0
    @(value < 50) bitmap(generated(color($value * 2, 14, #cc4444))): 0, 0
}

// ── Particle systems for slide 6 (top-level, managed by Haxe) ─
#navFireworkLauncher particles {
    count: 6
    emit: cone(dist: 0, distRand: 3, angle: 270deg, angleSpread: 15deg)
    tiles: file("circle_hard.png")
    loop: true
    maxLife: 1.0
    lifeRandom: 0.3
    speed: 90
    speedRandom: 0.3
    gravity: 60
    gravityAngle: 90deg
    size: 0.35
    fadeIn: 0.0
    fadeOut: 0.8
    colorStops: 0.0 #FFFFFF, 1.0 #FFFF88
    blendMode: add
    emitSync: 0.15
    bounds: kill, box(x: -260, y: -150, w: 520, h: 225)
    subEmitters: [{
        groupId: "navFireworkBurst"
        trigger: ondeath
        probability: 1.0
        burstCount: 18
    }]
}

#navFireworkBurst particles {
    count: 0
    emit: point(dist: 0, distRand: 20)
    tiles: file("star.png") file("dot.png")
    loop: false
    maxLife: 1.4
    lifeRandom: 0.3
    speed: 70
    speedRandom: 0.5
    gravity: 40
    gravityAngle: 90deg
    size: 0.35
    sizeRandom: 0.3
    fadeIn: 0.0
    fadeOut: 0.5
    colorStops: 0.0 #FFFFFF, 0.3 #88DDFF, 0.7 #FF44AA, 1.0 #4400AA
    blendMode: add
    rotationSpeed: 60deg
    rotationSpeedRandom: 0.5
    bounds: bounce(0.6), box(x: -260, y: -150, w: 520, h: 225)
}

#carouselContent programmable(currentSlide:0..6=0, condValue:uint=50, condState:0..2=0, npW:uint=200, npH:uint=80) {

  // Dark background for carousel area
  bitmap(generated(color(540, 240, #0d0d1a))): 0, 0

  // ── Slide 0: Sprite Animations ──────────────────────────────
  @(currentSlide => 0) point {
    pos: 20, 15

    text(m6x11, "shooting", #888888): 30, 0
    bitmap(generated(color(64, 64, #181828))): 20, 14
    stateAnim construct("s",
      "s" => sheet "crew2", marine_r_shooting_u, 10, loop
    ): 52, 62

    text(m6x11, "killed", #888888): 130, 0
    bitmap(generated(color(64, 64, #181828))): 120, 14
    stateAnim construct("s",
      "s" => sheet "crew2", marine_l_killed, 10, loop
    ): 152, 62

    text(m6x11, "idle", #888888): 230, 0
    bitmap(generated(color(64, 64, #181828))): 220, 14
    stateAnim construct("s",
      "s" => sheet "crew2", marine_r_standing, 10, loop
    ): 252, 62

    text(exo2_black_16, "Sprite Animations", #7fdbda): 0, 110
    text(m5x7, "State machine animations from .anim files", #888888): 0, 132
  }

  // ── Slide 1: Visual Filters ─────────────────────────────────
  @(currentSlide => 1) point {
    pos: 20, 15

    // Normal
    text(m6x11, "normal", #888888): 30, 0
    bitmap(generated(color(64, 64, #181828))): 20, 14
    @scale(2) bitmap(sheet("crew2", "marine_r_standing")): 35, 20

    // Glow
    text(m6x11, "glow", #888888): 150, 0
    bitmap(generated(color(64, 64, #181828))): 140, 14
    point {
      pos: 155, 20
      filter: glow(color: #ffaa00, alpha: 0.8, radius: 10, smoothColor: true)
      @scale(2) bitmap(sheet("crew2", "marine_r_standing")): 0, 0
    }

    // Outline
    text(m6x11, "outline", #888888): 280, 0
    bitmap(generated(color(64, 64, #181828))): 270, 14
    point {
      pos: 285, 20
      filter: outline(2, #ff4444)
      @scale(2) bitmap(sheet("crew2", "marine_r_standing")): 0, 0
    }

    text(exo2_black_16, "Visual Filters", #7fdbda): 0, 110
    text(m5x7, "GPU filters: glow, outline, blur, saturate, dropShadow...", #888888): 0, 132
  }

  // ── Slide 2: 9-Patch Animated Resize ────────────────────────
  @(currentSlide => 2) point {
    pos: 20, 15

    dynamicRef(npPreview, w=>$npW, h=>$npH): 0, 0
    #npSizeText(updatable) text(m6x11, "200 x 80", #aaaaaa): 0, 90

    text(exo2_black_16, "9-Patch Panels", #7fdbda): 0, 110
    text(m5x7, "Scalable UI panels — define once, render at any size", #888888): 0, 132
  }

  // ── Slide 3: Conditionals (animated) ────────────────────────
  @(currentSlide => 3) point {
    pos: 20, 15

    // A/B/C state cycling
    text(m6x11, "param state:", #888888): 0, 0
    @(condState => 0) text(m6x11, "A", #44ff44): 100, 0
    @(condState => 0) text(m6x11, "(not C)", #666666): 120, 0
    @(condState => 1) text(m6x11, "B", #ff4444): 100, 0
    @(condState => 1) text(m6x11, "(not C)", #666666): 120, 0
    @(condState => 2) text(m6x11, "C", #4444ff): 100, 0

    // Active indicator
    text(m6x11, "A", #888888): 0, 24
    text(m6x11, "B", #888888): 20, 24
    text(m6x11, "C", #888888): 40, 24
    @(condState => 0) bitmap(generated(color(8, 2, #44ff44))): 0, 36
    @(condState => 1) bitmap(generated(color(8, 2, #ff4444))): 20, 36
    @(condState => 2) bitmap(generated(color(8, 2, #4444ff))): 40, 36

    // Animated health bar
    text(m6x11, "value-driven bar:", #888888): 0, 52
    dynamicRef(condBar, value=>$condValue): 0, 68
    #condBarValue(updatable) text(m6x11, "50", #ffffff, right, 195): 0, 68

    text(exo2_black_16, "Runtime Conditionals", #7fdbda): 0, 110
    text(m5x7, "@(param=>value) switching, expressions, and negation", #888888): 0, 132
  }

  // ── Slide 4: Repeatable Patterns ────────────────────────────
  @(currentSlide => 4) point {
    pos: 20, 15

    // Grid with div/mod and fading
    text(m6x11, "div/mod grid:", #888888): 0, 0
    tileGroup {
      pos: 0, 14
      repeatable($i, step(20, dx:0)) {
        @alpha(1.0 - $i / 20.0) bitmap(generated(color(14, 14, #ff4444))): ($i % 5) * 18, ($i div 5) * 18
      }
    }

    // Marine afterimage
    text(m6x11, "afterimage trail:", #888888): 130, 0
    point {
      pos: 130, 14
      repeatable($n, step(5, dx:6, dy:1)) {
        @alpha(1.0 - $n/5.0) scale(2) bitmap(sheet("crew2", "marine_r_shooting_d")): 0, 50
      }
    }

    // Fading row
    text(m6x11, "fading tileGroup:", #888888): 330, 0
    tileGroup {
      pos: 330, 14
      repeatable($j, step(8, dx:6, dy:1)) {
        @alpha(1.0 - $j/8.0) bitmap(generated(color(20, 20, white))): 0, 0
      }
    }

    text(exo2_black_16, "Repeatable Patterns", #7fdbda): 0, 110
    text(m5x7, "repeatable($i, step(...)) with expressions for alpha, position, color", #888888): 0, 132
  }

  // ── Slide 5: Pixel Art & Text ───────────────────────────────
  @(currentSlide => 5) point {
    pos: 20, 15

    // Crossed lines
    pixels (
      line 0, 0, 40, 40, #ff4444
      line 40, 0, 0, 40, #44ff44
      line 0, 20, 40, 20, #4444ff
      line 20, 0, 20, 40, #ffff44
    ) {
      scale: 2
    }

    // Font samples
    text(m6x11, "m6x11 pixel font", #ff4444): 160, 0
    text(m5x7, "m5x7 tiny font", #44ff44): 160, 16
    text(exo2_14, "Exo2 SDF scalable", #4488cc): 160, 30
    text(pixeled6, "pixeled6 retro", #ffcc44): 160, 50

    // Alignment demo
    text(m6x11, "text alignment:", #888888): 160, 76
    bitmap(generated(color(200, 1, #333333))): 160, 90
    text(m6x11, "left", #ff4444, left): 160, 92
    text(m6x11, "center", #44ff44, center, 200): 160, 92
    text(m6x11, "right", #4444ff, right, 200): 160, 92

    text(exo2_black_16, "Pixel Art & Text", #7fdbda): 0, 110
    text(m5x7, "Procedural line drawing and multi-font text rendering", #888888): 0, 132
  }

  // ── Slide 6: Particle Effects (labels only, particles managed by Haxe) ──
  @(currentSlide => 6) point {
    pos: 20, 15

    text(exo2_black_16, "Particle Effects", #7fdbda): 0, 110
    text(m5x7, "Fireworks with subEmitters — burst spawns on particle death", #888888): 0, 132
  }

  // ── Dot indicators ─────────────────────────────────────────────
  // Base dots (always visible, inactive color)
  tileGroup {
    pos: 98, 250
    repeatable($d, step(7, dx:18)) {
      bitmap(generated(color(10, 10, #444444))): 0, 0
    }
  }
  // Active dot overlay (only matching slide visible)
  @(currentSlide => 0) bitmap(generated(color(10, 10, #7fdbda))): 98, 250
  @(currentSlide => 1) bitmap(generated(color(10, 10, #7fdbda))): 116, 250
  @(currentSlide => 2) bitmap(generated(color(10, 10, #7fdbda))): 134, 250
  @(currentSlide => 3) bitmap(generated(color(10, 10, #7fdbda))): 152, 250
  @(currentSlide => 4) bitmap(generated(color(10, 10, #7fdbda))): 170, 250
  @(currentSlide => 5) bitmap(generated(color(10, 10, #7fdbda))): 188, 250
  @(currentSlide => 6) bitmap(generated(color(10, 10, #7fdbda))): 206, 250
}
`,z1=`version: 1.0

// NavScreen layout — positions, info panel, control buttons
// Carousel visual and particles are built separately, positioned via layouts

layouts {
    // Component positions (carousel visual, particle center)
    #positions list {
        point: 40, 42
        point: 310, 200
    }

    // Category header positions
    #catHeaders list {
        point: 40, 310
        point: 40, 400
        point: 40, 490
        point: 40, 548
        point: 40, 606
        point: 40, 696
    }

    // All nav card positions (colWidth=155, spacingX=5, 7 per row)
    #navCards list {
        // Advanced Features (9, wraps to 2 rows)
        point: 40, 330
        point: 200, 330
        point: 360, 330
        point: 520, 330
        point: 680, 330
        point: 840, 330
        point: 1000, 330
        point: 40, 362
        point: 200, 362
        // UI Components (12, wraps to 2 rows)
        point: 40, 420
        point: 200, 420
        point: 360, 420
        point: 520, 420
        point: 680, 420
        point: 840, 420
        point: 1000, 420
        point: 40, 452
        point: 200, 452
        point: 360, 452
        point: 520, 452
        point: 680, 452
        // Layout & Composition (6)
        point: 40, 510
        point: 200, 510
        point: 360, 510
        point: 520, 510
        point: 680, 510
        point: 840, 510
        // Graphics & Rendering (7)
        point: 40, 568
        point: 200, 568
        point: 360, 568
        point: 520, 568
        point: 680, 568
        point: 840, 568
        point: 1000, 568
        // Animation & Effects (10, wraps to 2 rows)
        point: 40, 626
        point: 200, 626
        point: 360, 626
        point: 520, 626
        point: 680, 626
        point: 840, 626
        point: 1000, 626
        point: 40, 658
        point: 200, 658
        point: 360, 658
        // Game-Like Demos (18, wraps to 3 rows)
        point: 40, 716
        point: 200, 716
        point: 360, 716
        point: 520, 716
        point: 680, 716
        point: 840, 716
        point: 1000, 716
        point: 40, 748
        point: 200, 748
        point: 360, 748
        point: 520, 748
        point: 680, 748
        point: 840, 748
        point: 1000, 748
        point: 40, 780
        point: 200, 780
        point: 360, 780
        point: 520, 780
    }
}

#navLayout programmable() {
    // Title
    text(exo2_black_30, "hx-multianim Showcase", #ffffff): 40, 8

    // Info panel (right side of carousel)
    point {
        pos: 600, 42
        ninepatch("ui", "Window_3x3_idle", 450, 240): 0,0
        #slideTitle(updatable) text(exo2_black_20, "Sprite Animations", #7fdbda, left, 420): 15,15
        #slideDesc(updatable) text(exo2_light_14, "Description", #aaaaaa, left, 420): 15,50
        text(m6x11, "Syntax:", #555555, left, 60): 15,90
        #slideSyntax(updatable) text(m5x7, "syntax example", #44ff44, left, 420): 15,106
        placeholder(generated(cross(140, 30, #FF0000)), builderParameter("viewDemoButton")) {
            pos: 15,190
        }
    }

    // Carousel control buttons
    placeholder(generated(cross(26, 22, #FF0000)), builderParameter("prevBtn")): 40, 286
    placeholder(generated(cross(26, 22, #FF0000)), builderParameter("pauseBtn")): 70, 286
    placeholder(generated(cross(26, 22, #FF0000)), builderParameter("playBtn")): 70, 286
    placeholder(generated(cross(26, 22, #FF0000)), builderParameter("nextBtn")): 100, 286
}
`,I1=`version: 1.0

// Radio Button Styles Builder
// #radio    - Small radio button (ui atlas: RadioButton_off/on_*)
// #radio2   - Large radio button (ui atlas: RadioButton2_off/on_*)
// Radio group layouts for vertical and horizontal arrangements

#radio programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton_on_disabled"));
}

#radio2 programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
    @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton2_off_idle"));
    @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton2_off_hover"));
    @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton2_off_pressed"));
    @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton2_off_disabled"));
    @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton2_on_idle"));
    @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton2_on_hover"));
    @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton2_on_pressed"));
    @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton2_on_disabled"));
}

#radioButtonsVertical programmable(count:int){
    repeatable($index, step($count, dy:30)) {
        placeholder(generated(cross(15, 15, #FF0000)), callback("checkbox", $index)):0,0
        text(m6x11, callback("label", $index), 0xffffffff, left, 120): 24,4
    }
}

#radioButtonsHorizontal programmable(count:int){
    repeatable($index, step($count, dx:120)) {
        placeholder(generated(cross(15, 15, #FF0000)), callback("checkbox", $index)):0,0
        text(m6x11, callback("label", $index), 0xffffffff, left, 120): 24,4
    }
}
`,N1=`version: 1.0

      #main palette {
      #1a1a1a  #2c5f7c  #4a90a4  #7fdbda  #ff7f50  #ff4444  #4caf50  #ffeb3b  #ffffff  #666666  #b0b0b0  #000000
      }

  #slider programmable(status:[hover, pressed, normal]=normal, value:0..100=0, size:[100,200,300], disabled:[true, false]) {
    
    @if(size=>300) point {
      ninepatch("ui", "Sliderbar_H_3x1", 310, 8) {
        grid: 3, 1;
        #start point:$grid.pos(0, -1)
        #end point:$grid.pos(100, -1)
        #slider @(status=>hover)  bitmap(sheet("ui", "Slider_button_hover")):$grid.pos($value,-1)
        #slider @(status=>normal)  bitmap(sheet("ui", "Slider_button_idle")):$grid.pos($value,-1)
        #slider @(status=>pressed)  bitmap(sheet("ui", "Slider_button_pressed")):$grid.pos($value,-1)
        #slider @(status=>*, disabled=>true)  bitmap(sheet("ui", "Slider_button_disabled")):$grid.pos($value,-1)
      }
    
    }
     @(size=>200, value=>*, status=>*) point {
      
      ninepatch("ui", "Sliderbar_H_3x1", 210, 8) {
        grid:2, 1
        #start point:$grid.pos(0, -1)
        #end point:$grid.pos(100, -1)

        #slider @(status=>hover)  bitmap(sheet("ui", "Slider_button_hover")):$grid.pos($value,-1)
        #slider @(status=>normal)  bitmap(sheet("ui", "Slider_button_idle")):$grid.pos($value,-1)
        #slider @(status=>pressed)  bitmap(sheet("ui", "Slider_button_pressed")):$grid.pos($value,-1)
        #slider @(status=>*, disabled=>true)  bitmap(sheet("ui", "Slider_button_disabled")):$grid.pos($value,-1)
        
      
    }
    }
     
     @(size=>100, value=>*) point {
      
      ninepatch("ui", "Sliderbar_H_3x1", 110, 8) {
        grid:1, 1
        #start point:$grid.pos(0, -1)
        #end point:$grid.pos(100, -1)

        #slider @(status=>hover)  bitmap(sheet("ui", "Slider_button_hover")):$grid.pos($value,-1)
        #slider @(status=>normal)  bitmap(sheet("ui", "Slider_button_idle")):$grid.pos($value,-1)
        #slider @(status=>pressed)  bitmap(sheet("ui", "Slider_button_pressed")):$grid.pos($value,-1)
        #slider @(status=>*, disabled=>true)  bitmap(sheet("ui", "Slider_button_disabled")):$grid.pos($value,-1)
      
    }
    }
  }


 #button programmable(status:[hover, pressed,normal], disabled:[true, false], buttonText="Button", width:uint=200, height:uint=30, font="dd", fontColor:int=0xffffffff, textShadow:[true, false]=false) {
      @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", $width, $height):     0,1
      @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", $width, $height):     0,0
      @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", $width, $height): 0,0
      @(status=>*, disabled=>true) ninepatch("ui", "button-disabled", $width, $height):       0,0

      @(textShadow=>false) text($font, $buttonText, $fontColor, center, $width): 0, ($height - $ctx.font($font).lineHeight) / 2
      @(textShadow=>true) text($font, $buttonText, $fontColor, center, $width, dropShadowXY: 1, 1): 0, ($height - $ctx.font($font).lineHeight) / 2
}

 #colorButton programmable(status:[hover, pressed, normal], disabled:[true, false], buttonText="", width:uint=60, height:uint=22, color:int=0xFFff0000) {
      @(status=>normal, disabled=>false) ninepatch("ui", "button-idle", $width, $height):     0,1
      @(status=>hover, disabled=>false) ninepatch("ui", "button-hover", $width, $height):     0,0
      @(status=>pressed, disabled=>false) ninepatch("ui", "button-pressed", $width, $height): 0,0
      @(status=>*, disabled=>true) ninepatch("ui", "button-disabled", $width, $height):       0,0
      bitmap(generated(color($width - 8, $height - 8, $color))): 4, 4
}

 #radio programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
      @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton_off_idle"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton_off_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton_off_pressed"));
      @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton_off_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton_on_idle"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton_on_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton_on_pressed"));
      @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton_on_disabled"));
 }

 

 #radio2 programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
      @(status=>normal, checked=>false) bitmap(sheet("ui", "RadioButton2_off_idle"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "RadioButton2_off_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "RadioButton2_off_pressed"));
      @(disabled=>true, checked=>false) bitmap(sheet("ui", "RadioButton2_off_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "RadioButton2_on_idle"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "RadioButton2_on_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "RadioButton2_on_pressed"));
      @(disabled=>true, checked=>true) bitmap(sheet("ui", "RadioButton2_on_disabled"));
       
}
 #tickbox programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
      @(status=>normal, checked=>false) bitmap(sheet("ui", "TickBox2_off_idle"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "TickBox2_off_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "TickBox2_off_pressed"));
      @(disabled=>true, checked=>false) bitmap(sheet("ui", "TickBox2_off_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "TickBox2_on_idle"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "TickBox2_on_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "TickBox2_on_pressed"));
      @(disabled=>true, checked=>true) bitmap(sheet("ui", "TickBox2_on_disabled"));
}


 #toggle programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
      @(status=>normal, checked=>false) bitmap(sheet("ui", "Toggle_off_idle"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "Toggle_off_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "Toggle_off_pressed"));
      @(disabled=>true, checked=>false) bitmap(sheet("ui", "Toggle_off_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "Toggle_on_idle"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "Toggle_on_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "Toggle_on_pressed"));
      @(disabled=>true, checked=>true) bitmap(sheet("ui", "Toggle_on_disabled"));
}

 #checkbox programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
      @(status=>normal, checked=>false) bitmap(sheet("ui", "CheckBox_off_idle"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "CheckBox_off_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "CheckBox_off_pressed"));
      @(disabled=>true, checked=>false) bitmap(sheet("ui", "CheckBox_off_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "CheckBox_on_idle"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "CheckBox_on_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "CheckBox_on_pressed"));
      @(disabled=>true, checked=>true) bitmap(sheet("ui", "CheckBox_on_disabled"));
       
}

#checkbox2 programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false]) {
  scale:2
      @(status=>normal, checked=>false) bitmap(sheet("ui", "checkbox_unchecked_normal"));
      @(status=>hover, checked=>false) bitmap(sheet("ui", "checkbox_unchecked_hover"));
      @(status=>pressed, checked=>false) bitmap(sheet("ui", "checkbox_unchecked_pressed"));
      //@(status=>disabled, checked=>false) bitmap(sheet("ui", "checkbox_unchecked_disabled"));
      @(status=>normal, checked=>true) bitmap(sheet("ui", "checkbox_checked_normal"));
      @(status=>hover, checked=>true) bitmap(sheet("ui", "checkbox_checked_hover"));
      @(status=>pressed, checked=>true) bitmap(sheet("ui", "checkbox_checked_pressed"));
      //@(status=>disabled, checked=>true) bitmap(sheet("ui", "checkbox_checked_disabled"));
       
}


#checkboxWithText programmable(textColor:int, title="checkbox label", font="m6x11"){
    point {
     placeholder(generated(cross(15, 15, white)), builderParameter("checkbox")):0,0
      text($font, $title, white, left): 40,4
    }
}


#radioButtons programmable(count:int){
      repeatable($index, step($count, dy:20)) {
            placeholder(generated(cross(15, 15, white)), callback("checkbox", $index)):0,0
            text(m6x11, callback("label", $index), 0xffffffff, left, 120): 24,4
            
      }
}

#radioButtonsHorizontal programmable(count:int){
      repeatable($index, step($count, dx:120 )) {
            placeholder(generated(cross(15, 15, white)), callback("checkbox", $index)):0,0
            text(m6x11, callback("label", $index), 0xffffffff, left, 120): 24,4
            
      }
}

#radioButtonsVertical programmable(count:int){
      repeatable($index, step($count, dy:30 )) {
            placeholder(generated(cross(15, 15, white)), callback("checkbox", $index)):0,0
            text(m6x11, callback("label", $index), 0xffffffff, left, 120): 24,4
            
      }
}


#dropdown programmable(images:[none,placeholder,tile]=placeholder, status:[hover, pressed, disabled,normal], panel:[open, closed], font="m6x11", fontColor:int=0xffffffff) {
      
      #panelPoint (updatable) point: 0, 30;
      //placeholder(generated(cross(120, 200)), builderParameter("panel")):5,10
      @(status=>hover) ninepatch("ui", "dropdown-button-hover", 120, 30);
      @(status=>normal) ninepatch("ui", "dropdown-button-idle", 120, 30);
      @(status=>pressed) ninepatch("ui", "dropdown-button-pressed", 120, 30);
      @(status=>disabled) ninepatch("ui", "dropdown-button-disabled", 120, 30);
      @(panel=>closed) bitmap(sheet("ui", "icon_drop_fold_idle")):108,17
      @(panel=>open) bitmap(sheet("ui", "icon_drop_open")):108,17
      #selectedName(updatable) text($font, callback("selectedName"), $fontColor, center, 120): -4,6
      // @(images=>placeholder) placeholder(generated(cross(15, 15)), callback("test")):8,5
      settings{transitionTimer:float=>0.2}
}

#dropdown-w programmable(images:[none,placeholder,tile]=placeholder, status:[hover, pressed, disabled, normal], panel:[open, closed], btnWidth:uint=120, btnHeight:uint=30, font="m6x11", fontColor:int=0xffffffff) {
      #panelPoint (updatable) point: 0, $btnHeight;
      @(status=>hover) ninepatch("ui", "dropdown-button-hover", $btnWidth, $btnHeight);
      @(status=>normal) ninepatch("ui", "dropdown-button-idle", $btnWidth, $btnHeight);
      @(status=>pressed) ninepatch("ui", "dropdown-button-pressed", $btnWidth, $btnHeight);
      @(status=>disabled) ninepatch("ui", "dropdown-button-disabled", $btnWidth, $btnHeight);
      @(panel=>closed) bitmap(sheet("ui", "icon_drop_fold_idle")): $btnWidth - 12, $btnHeight / 2 + 2
      @(panel=>open) bitmap(sheet("ui", "icon_drop_open")): $btnWidth - 12, $btnHeight / 2 + 2
      #selectedName(updatable) text($font, callback("selectedName"), $fontColor, center, $btnWidth): -4, ($btnHeight - $ctx.font($font).lineHeight) / 2
      settings{transitionTimer:float=>0.2}
}

#dropdown-shadow programmable(images:[none,placeholder,tile]=placeholder, status:[hover, pressed, disabled, normal], panel:[open, closed], font="m6x11", fontColor:int=0xffffffff) {
      #panelPoint (updatable) point: 0, 30;
      @(status=>hover) ninepatch("ui", "dropdown-button-hover", 120, 30);
      @(status=>normal) ninepatch("ui", "dropdown-button-idle", 120, 30);
      @(status=>pressed) ninepatch("ui", "dropdown-button-pressed", 120, 30);
      @(status=>disabled) ninepatch("ui", "dropdown-button-disabled", 120, 30);
      @(panel=>closed) bitmap(sheet("ui", "icon_drop_fold_idle")):108,17
      @(panel=>open) bitmap(sheet("ui", "icon_drop_open")):108,17
      #selectedName(updatable) text($font, callback("selectedName"), $fontColor, center, 120, dropShadowXY: 1, -1): -4,6
      settings{transitionTimer:float=>0.2}
}

#list-item-w programmable(images:[none,placeholder,tile]=placeholder, status:[hover, pressed, normal], selected:[true, false], disabled:[true, false], tile:tile, itemWidth:uint=114, itemHeight:uint=20, index:uint=0, title="title", font="m6x11", fontColor:int=0xffffffff) {
        @(status=>normal, selected=>false, disabled=>false) ninepatch("ui", "droppanel-mid-idle", $itemWidth+4, $itemHeight): -2,0
        @(status=>normal, selected=>true, disabled=>false) ninepatch("ui", "droppanel-mid-pressed", $itemWidth+4, $itemHeight): -2,0
        @(status=>pressed, disabled=>false) ninepatch("ui", "droppanel-mid-pressed", $itemWidth+4, $itemHeight) {
          pos:-2,0;
          alpha:0.1;
          blendMode: alphaAdd;
        }
        @(status=>hover, disabled=>false) ninepatch("ui", "droppanel-mid-hover", $itemWidth+4, $itemHeight) {
          pos:-2,0;
          alpha:0.1;
          blendMode: alphaAdd;
        }
        @(disabled=>true) ninepatch("ui", "droppanel-mid-disabled", $itemWidth+4, $itemHeight): -2,0
        text($font, $title, $fontColor, left, $itemWidth): 24, ($itemHeight - $ctx.font($font).lineHeight) / 2
        @(images=>placeholder) placeholder(generated(cross(15, 15, white)), callback("test")):5, ($itemHeight - 15) / 2
        @(images=>tile) bitmap($tile):5, ($itemHeight - 15) / 2
        interactive($itemWidth, $itemHeight, $index);
        settings{height:float=>$itemHeight, font:string=>$font, fontColor:int=>$fontColor}
}

#list-item-120 programmable(images:[none,placeholder,tile]=placeholder,status:[hover, pressed, normal], selected:[true, false], disabled:[true, false], tile:tile, itemWidth:uint=114,  index:uint=0, title="title", font="m6x11", fontColor:int=0xffffffff) {

        @(status=>normal, selected=>false, disabled=>false) ninepatch("ui", "droppanel-mid-idle", $itemWidth+4, 20): -2,0
        @(status=>normal, selected=>true, disabled=>false) ninepatch("ui", "droppanel-mid-pressed", $itemWidth+4, 20): -2,0

        @(status=>pressed, disabled=>false) ninepatch("ui", "droppanel-mid-pressed", $itemWidth+4, 20) {
          pos:-2,0;
          alpha:0.1;
          blendMode: alphaAdd;
        }
        @(status=>hover, disabled=>false) ninepatch("ui", "droppanel-mid-hover", $itemWidth+4, 20) {
          pos:-2,0;
          alpha:0.1;
          blendMode: alphaAdd;
        }

        @(disabled=>true) ninepatch("ui", "droppanel-mid-disabled", $itemWidth+4, 20): -2,0

        text($font, $title, $fontColor, left, 120): 24,4
        @(images=>placeholder) placeholder(generated(cross(15, 15, white)), callback("test")):5,3
        @(images=>tile) bitmap($tile):5,3
        interactive($itemWidth , 20, $index);
        settings{height:float=>20, font:string=>$font, fontColor:int=>$fontColor}
}

#list-panel programmable(width:uint=200, height:uint=200, topClearance:uint = 0) {
  
  ninepatch("ui", "Window_3x3_idle", $width+4, $height+8+$topClearance): -2,-4-$topClearance
  placeholder(generated(cross($width, $height, white)), builderParameter("mask")):0,0
  #scrollbar @layer(100) point: $width - 4, 0
}

// A scrollbar that is dragged (UIMultiAnimScrollbar's contract): a status parameter and a #thumb.
// The track is drawn behind the thumb; the thumb's height and place are the art's own formula.
#scrollbar programmable(status:[normal, hover, pressed]=normal, disabled:bool=false, panelHeight:uint=100, scrollableHeight:uint=200, scrollPosition:uint=0) {
  #track ninepatch("ui", "Sliderbar_V_1x3", 8, $panelHeight, stretch): -2, 0
  @(status=>normal) #thumb ninepatch("ui", "scrollbar-1", 4, $panelHeight * $panelHeight / $scrollableHeight): 0, $scrollPosition * $panelHeight / $scrollableHeight
  @(status=>hover) #thumb ninepatch("ui", "scrollbar-1", 4, $panelHeight * $panelHeight / $scrollableHeight) {
    pos: 0, $scrollPosition * $panelHeight / $scrollableHeight
    filter: brightness(1.5)
  }
  @(status=>pressed) #thumb ninepatch("ui", "scrollbar-1", 4, $panelHeight * $panelHeight / $scrollableHeight) {
    pos: 0, $scrollPosition * $panelHeight / $scrollableHeight
    filter: brightness(0.7)
  }
  @(disabled=>true) apply { alpha: 0.5 }
  settings{scrollSpeed:float=>250, arrowStep:int=>20}
}

// The position-only scrollbar of older files: it shows where the list is and is not dragged.
#scrollbarStatic programmable(panelHeight:uint=100, scrollableHeight:uint=200, scrollPosition:uint = 0) {
  ninepatch("ui", "scrollbar-1", 4, $panelHeight * $panelHeight / $scrollableHeight): 0, $scrollPosition*$panelHeight/$scrollableHeight
  settings{scrollSpeed:float=>250}
}

// A progress bar from the atlas: a track and a fill stretched to the value. The widget passes
// \`value\`; \`width\` and \`height\` come from settings (settings{width:int=>300}) or the defaults.
#progressBar programmable(value:0..100=0, width:uint=200, height:uint=12) {
  ninepatch("ui", "Sliderbar_H_3x1", $width, $height, stretch): 0, 0
  @(value > 0) ninepatch("ui", "scrollbar-1", $value * ($width - 4) / 100, $height - 4, stretch): 2, 2
}

// A vertical slider: #start above #end, so the widget drags it along y (SliderDirection.Auto).
#sliderVertical programmable(status:[hover, pressed, normal]=normal, value:0..100=0, size:[100,200]=100, disabled:[true, false]=false) {
  @(size=>200) point {
    ninepatch("ui", "Sliderbar_V_1x3", 8, 210) {
      grid: 1, 2
      #start point: $grid.pos(-1, 0)
      #end point: $grid.pos(-1, 100)
      #slider @(status=>hover) bitmap(sheet("ui", "Slider_button_hover")): $grid.pos(-1, $value)
      #slider @(status=>normal) bitmap(sheet("ui", "Slider_button_idle")): $grid.pos(-1, $value)
      #slider @(status=>pressed) bitmap(sheet("ui", "Slider_button_pressed")): $grid.pos(-1, $value)
      #slider @(status=>*, disabled=>true) bitmap(sheet("ui", "Slider_button_disabled")): $grid.pos(-1, $value)
    }
  }
  @(size=>100) point {
    ninepatch("ui", "Sliderbar_V_1x3", 8, 110) {
      grid: 1, 1
      #start point: $grid.pos(-1, 0)
      #end point: $grid.pos(-1, 100)
      #slider @(status=>hover) bitmap(sheet("ui", "Slider_button_hover")): $grid.pos(-1, $value)
      #slider @(status=>normal) bitmap(sheet("ui", "Slider_button_idle")): $grid.pos(-1, $value)
      #slider @(status=>pressed) bitmap(sheet("ui", "Slider_button_pressed")): $grid.pos(-1, $value)
      #slider @(status=>*, disabled=>true) bitmap(sheet("ui", "Slider_button_disabled")): $grid.pos(-1, $value)
    }
  }
}


#okCancelDialog programmable(dialogText = "Your text here") {
      pos:400,200

      ninepatch("ui", "Droppanel_3x3_idle", 550, 300): 0,0
       #dialogText(updatable) text(dd, $dialogText, #ffffff00, center, 400): 50,50
      point {
        pos: 50,250
        placeholder(generated(cross(20, 20, white)), builderParameter("ok")) {

          
        }
        placeholder(generated(cross(20, 20, white)), builderParameter("cancel")):250,0
      }
}

#tab programmable(status:[hover, pressed, normal], checked:[true, false], disabled:[true, false], width:uint=120, height:uint=30, font="m6x11", fontColor:int=0xffffffff, buttonText="Tab") {
      @(status=>normal, checked=>false) ninepatch("ui", "Tab_off_idle", $width, $height);
      @(status=>hover, checked=>false) ninepatch("ui", "Tab_off_hover", $width, $height);
      @(status=>pressed, checked=>false) ninepatch("ui", "Tab_off_pressed", $width, $height);
      @(status=>normal, checked=>true) ninepatch("ui", "Tab_on_idle", $width, $height);
      @(status=>hover, checked=>true) ninepatch("ui", "Tab_on_hover", $width, $height);
      @(status=>pressed, checked=>true) ninepatch("ui", "Tab_on_pressed", $width, $height);
      @(disabled=>true) ninepatch("ui", "Tab_off_disabled", $width, $height);
      text($font, $buttonText, $fontColor, center, $width): 0, ($height - 6 - $ctx.font($font).lineHeight) / 2
}

#tabBar programmable(count:int, panelWidth:uint=0, panelHeight:uint=0, tabButtonHeight:uint=30, spacing:int=0, offset:int=8, contentPadTop:int=3, contentPadLeft:int=8) {
      // offset=8: matches Window_tabbed_3x3 pad-left so tabs align with panel content area
      // panelOffset formula: tabButtonHeight - 9 = (6px tab transparent bottom) + (3px panel top border overlap)
      flow(layout: horizontal, horizontalSpacing: $spacing, paddingLeft: $offset) {
            repeatable($index, range(0, $count)) {
                  placeholder(generated(cross(15, 15, #FF0000)), callback("tabButton", $index));
            }
      }
      @(panelHeight > 0) @layer(-100) ninepatch("ui", "Window_tabbed_3x3_idle", $panelWidth, $panelHeight): 0, $tabButtonHeight - 9
      @(panelHeight > 0) #contentArea point: $contentPadLeft, $tabButtonHeight - 9 + $contentPadTop
}

#tabBarVertical programmable(count:int, spacing:int=0, offset:int=0) {
      flow(layout: vertical, verticalSpacing: $spacing, paddingTop: $offset) {
            repeatable($index, range(0, $count)) {
                  placeholder(generated(cross(15, 15, #FF0000)), callback("tabButton", $index));
            }
      }
}

#textInput programmable(
    status:[normal,hover,focused,disabled]=normal,
    placeholder:[true, false]=true,
    width:uint=200,
    height:uint=24,
    placeholderText:string="Type here..."
) {
    @(status=>normal)   ninepatch("ui", "Text_Color_3x3_idle", $width, $height): 0, 0
    @(status=>hover)    ninepatch("ui", "Text_Color_3x3_hover", $width, $height): 0, 0
    @(status=>focused)  ninepatch("ui", "Text_Color_3x3_pressed", $width, $height): 0, 0
    @(status=>disabled) ninepatch("ui", "Text_Color_3x3_disabled", $width, $height): 0, 0

    @(placeholder=>true) text(dd, $placeholderText, #888888): 4, 4

    #textArea point: 4, 4
}

#textInputGrey programmable(
    status:[normal,hover,focused,disabled]=normal,
    placeholder:[true, false]=true,
    width:uint=200,
    height:uint=24,
    placeholderText:string="Type here..."
) {
    @(status=>normal)   ninepatch("ui", "Text_Grey_3x3_idle", $width, $height): 0, 0
    @(status=>hover)    ninepatch("ui", "Text_Grey_3x3_hover", $width, $height): 0, 0
    @(status=>focused)  ninepatch("ui", "Text_Grey_3x3_pressed", $width, $height): 0, 0
    @(status=>disabled) ninepatch("ui", "Text_Grey_3x3_disabled", $width, $height): 0, 0

    @(placeholder=>true) text(dd, $placeholderText, #888888): 4, 4

    #textArea point: 4, 4
}

#textInputTitle programmable(
    status:[normal,hover,focused,disabled]=normal,
    placeholder:[true, false]=true,
    width:uint=200,
    height:uint=30,
    placeholderText:string="Type here..."
) {
    @(status=>normal)   ninepatch("ui", "Text_Title_Color_3x3_idle", $width, $height): 0, 0
    @(status=>hover)    ninepatch("ui", "Text_Title_Color_3x3_hover", $width, $height): 0, 0
    @(status=>focused)  ninepatch("ui", "Text_Title_Color_3x3_pressed", $width, $height): 0, 0
    @(status=>disabled) ninepatch("ui", "Text_Title_Color_3x3_disabled", $width, $height): 0, 0

    @(placeholder=>true) text(dd, $placeholderText, #888888): 6, 6

    #textArea point: 6, 6
}

#textInputTitleGrey programmable(
    status:[normal,hover,focused,disabled]=normal,
    placeholder:[true, false]=true,
    width:uint=200,
    height:uint=30,
    placeholderText:string="Type here..."
) {
    @(status=>normal)   ninepatch("ui", "Text_Title_Grey_3x3_idle", $width, $height): 0, 0
    @(status=>hover)    ninepatch("ui", "Text_Title_Grey_3x3_hover", $width, $height): 0, 0
    @(status=>focused)  ninepatch("ui", "Text_Title_Grey_3x3_pressed", $width, $height): 0, 0
    @(status=>disabled) ninepatch("ui", "Text_Title_Grey_3x3_disabled", $width, $height): 0, 0

    @(placeholder=>true) text(dd, $placeholderText, #888888): 6, 6

    #textArea point: 6, 6
}`,O1=`sheet: crew2
allowedExtraPoints: ["point", "text"]
center: 64,64
fps: 10

animation dir0 {
    loop: yes
    playlist {
        sheet: "Arrow_dir0"
    }
    extrapoints {
        point: 0, 0
        text: -60, 0
    }
}

animation dir1 {
    loop: yes
    playlist {
        sheet: "Arrow_dir1"
    }
    extrapoints {
        point: 0, 0
        text: -24, 50
    }
}

animation dir2 {
    loop: yes
    playlist {
        sheet: "Arrow_dir2"
    }
    extrapoints {
        point: 0, 0
        text: 24, 50
    }
}

animation dir3 {
    loop: yes
    playlist {
        sheet: "Arrow_dir3"
    }
    extrapoints {
        point: 0, 0
        text: 64, 0
    }
}

animation dir4 {
    loop: yes
    playlist {
        sheet: "Arrow_dir4"
    }
    extrapoints {
        point: 0, 0
        text: 25, -60
    }
}

animation dir5 {
    loop: yes
    playlist {
        sheet: "Arrow_dir5"
    }
    extrapoints {
        point: 0, 0
        text: -25, -60
    }
}
`,W1=`sheet: crew2
center: 32,48

animation outline-blink {
    fps: 6
    loop: yes
    playlist {
        filter outline: 1, #FFFF00
        sheet: "marine_r_idle"
        filter none
        sheet: "marine_r_idle"
    }
}

animation tint-blink {
    fps: 10
    loop: yes
    playlist {
        filter tint: #FF4444
        sheet: "marine_r_idle"
        filter none
        sheet: "marine_r_idle"
    }
}

animation brightness-blink {
    fps: 16
    loop: yes
    playlist {
        filter brightness: 1.8
        sheet: "marine_r_idle"
        filter none
        sheet: "marine_r_idle"
    }
}
`,H1=`sheet: crew2
allowedExtraPoints: [fire, targeting]
states: direction(l, r)
center: 32,48
fps: 20

animation idle {
    fps: 4
    loop: yes
    playlist {
        sheet: "marine_\${direction}_idle"
    }
    extrapoints {
        @(direction=>l) targeting: -1, -12
        @else targeting: 5, -12
    }
}

animation fire-up {
    loop: 2
    playlist {
        sheet: "marine_r_shooting_u"
    }
    extrapoints {
        fire: 5, -19
    }
}

animation fire-down {
    fps: 10
    playlist {
        sheet: marine_l_shooting_d
    }
    extrapoints {
        fire: -2, -2
    }
}

animation fire-left {
    playlist {
        sheet: marine_l_shooting_u
    }
    extrapoints {
        fire: -10, -8
    }
}

animation fire-right {
    playlist {
        sheet: marine_r_shooting_d
    }
    extrapoints {
        fire: 10, -8
    }
}

animation fire-upright {
    playlist {
        sheet: marine_r_shooting
    }
    extrapoints {
        fire: 12, -12
    }
}

animation fire-downleft {
    playlist {
        sheet: marine_l_shooting
    }
    extrapoints {
        fire: -7, -3
    }
}

animation fire-upleft {
    playlist {
        sheet: marine_l_shooting_uu
    }
    extrapoints {
        fire: -7, -11
    }
}

animation fire-downright {
    playlist {
        sheet: marine_r_shooting_dd
    }
    extrapoints {
        fire: 7, -6
    }
}

animation hit {
    loop: yes
    playlist {
        sheet: "marine_\${direction}_hit"
        event hit random 0,-10, 10
    }
}

animation killed {
    playlist {
        sheet: "marine_\${direction}_killed"
    }
}

animation dead {
    fps: 1
    loop: yes
    playlist {
        sheet: "marine_\${direction}_dead"
    }
}

animation stand {
    fps: 1
    loop: yes
    playlist {
        sheet: "marine_\${direction}_standing"
    }
}

animation dodge {
    fps: 4
    playlist {
        sheet: "marine_\${direction}_dodging_\${direction}" frames: 0..3
    }
}
`,M1=`// A layered .anim for the tests: the marine's own frames stand in for a body, a hat and a glow.
sheet: crew2
states: direction(l, r), hat(none, cap), glow(off, on)
layers: body, hat, glow
center: 32, 48
fps: 4

animation walk {
    loop: yes
    layer body { sheet: "marine_\${direction}_idle" }
    layer hat @(hat != none) { sheet: "marine_\${direction}_shooting" }
}

animation pose {
    loop: yes
    layer body { sheet: "marine_\${direction}_standing" }
    layer hat @(hat != none) { sheet: "marine_\${direction}_dead" }
    layer glow @(glow => on) { sheet: "marine_\${direction}_standing" blend: add }
}
`,V1=`sheet: crew2
allowedExtraPoints: ["line_TR", "line_BR", "line_TL", "line_BL"]
states: direction(l, r)
center: 32,48

animation idle_0 {
    fps: 4
    loop: yes
    playlist {
        sheet: "shield_\${direction}_layer0"
    }
    extrapoints {
        line_TR: 8, -16
        line_TL: -8, -16
        line_BR: 7, -1
        line_BL: -7, -1
    }
}

animation impact {
    fps: 10
    loop: yes
    playlist {
        sheet: "shield_\${direction}_layer2_impact fast"
    }
}

animation idle_1 {
    fps: 10
    loop: yes
    playlist {
        sheet: "shield_\${direction}_layer1"
    }
}
`,j1=`sheet: crew2
center: 32,48

animation explode {
    fps: 16
    playlist {
        sheet: "Turret_Explode_SW"
    }
}

animation hit {
    fps: 10
    loop: yes
    playlist {
        sheet: "Turret_Idle_SW_A" frames: 2..6
    }
}

animation idle {
    fps: 14
    loop: yes
    playlist {
        sheet: "Turret_Idle_SW_B"
    }
}

animation shoot {
    fps: 16
    loop: yes
    playlist {
        sheet: "Turret_Shoot_SW"
    }
}

animation destroyed {
    fps: 1
    playlist {
        sheet: "Turret_Destroyed_SW"
    }
}
`,G1=Object.assign({"../public/assets/buttons.manim":Yu,"../public/assets/checkbox.manim":Xu,"../public/assets/demo-common.manim":Ku,"../public/assets/demos/advanced/conditionals.manim":Zu,"../public/assets/demos/advanced/expressions.manim":Ju,"../public/assets/demos/advanced/extensions.manim":ep,"../public/assets/demos/advanced/feature-showcase.manim":np,"../public/assets/demos/advanced/incremental.manim":tp,"../public/assets/demos/advanced/interactives.manim":ap,"../public/assets/demos/advanced/loadout-lab.manim":rp,"../public/assets/demos/advanced/macro-performance.manim":ip,"../public/assets/demos/advanced/settings.manim":op,"../public/assets/demos/animation/anim-layers.manim":lp,"../public/assets/demos/animation/anim-path.manim":sp,"../public/assets/demos/animation/color-picker-dialog.manim":dp,"../public/assets/demos/animation/curves.manim":cp,"../public/assets/demos/animation/filters.manim":up,"../public/assets/demos/animation/floating-text.manim":pp,"../public/assets/demos/animation/particles-basics.manim":fp,"../public/assets/demos/animation/particles-bounds.manim":mp,"../public/assets/demos/animation/particles-colors.manim":hp,"../public/assets/demos/animation/particles-demo.manim":gp,"../public/assets/demos/animation/particles-motion.manim":xp,"../public/assets/demos/animation/particles-paths.manim":bp,"../public/assets/demos/animation/particles-subemitters.manim":vp,"../public/assets/demos/animation/particles.manim":wp,"../public/assets/demos/animation/paths.manim":yp,"../public/assets/demos/animation/screen-shake.manim":_p,"../public/assets/demos/animation/state-anim-filters.manim":Sp,"../public/assets/demos/animation/state-anim-gallery.manim":Fp,"../public/assets/demos/animation/state-anim-interactive.manim":kp,"../public/assets/demos/animation/state-anim-points.manim":Cp,"../public/assets/demos/animation/state-anim.manim":$p,"../public/assets/demos/animation/transitions.manim":Pp,"../public/assets/demos/gamelike/autotile.manim":Tp,"../public/assets/demos/gamelike/battle-hud.manim":Rp,"../public/assets/demos/gamelike/card-hand.manim":Ep,"../public/assets/demos/gamelike/card-states.manim":Ap,"../public/assets/demos/gamelike/cards-demo.manim":Bp,"../public/assets/demos/gamelike/character-sheet.manim":Dp,"../public/assets/demos/gamelike/dialogue.manim":Lp,"../public/assets/demos/gamelike/grid-demo.manim":zp,"../public/assets/demos/gamelike/inventory.manim":Ip,"../public/assets/demos/gamelike/project-list.manim":Np,"../public/assets/demos/gamelike/skill-tree.manim":Op,"../public/assets/demos/gamelike/sound.manim":Wp,"../public/assets/demos/gamelike/status-effects.manim":Hp,"../public/assets/demos/gamelike/tile-heights.manim":Mp,"../public/assets/demos/gamelike/tile-layers.manim":Vp,"../public/assets/demos/gamelike/tile-walk.manim":jp,"../public/assets/demos/gamelike/tile3d/flat-faces.manim":Gp,"../public/assets/demos/gamelike/tile3d/flat-lift12.manim":Up,"../public/assets/demos/gamelike/tile3d/flat-offset.manim":qp,"../public/assets/demos/gamelike/tile3d/flat.manim":Qp,"../public/assets/demos/gamelike/tile3d/iso-faces.manim":Yp,"../public/assets/demos/gamelike/tile3d/iso-lift16.manim":Xp,"../public/assets/demos/gamelike/tile3d/iso-offset.manim":Kp,"../public/assets/demos/gamelike/tile3d/iso.manim":Zp,"../public/assets/demos/gamelike/tile3d/pointy-faces.manim":Jp,"../public/assets/demos/gamelike/tile3d/pointy-lift4.manim":e1,"../public/assets/demos/gamelike/tile3d/pointy-offset.manim":n1,"../public/assets/demos/gamelike/tile3d/pointy.manim":t1,"../public/assets/demos/gamelike/tile3d/square.manim":a1,"../public/assets/demos/gamelike/tilemap-fill.manim":r1,"../public/assets/demos/gamelike/tilemap-grids.manim":i1,"../public/assets/demos/gamelike/tilemap.manim":o1,"../public/assets/demos/gamelike/tiles-3d.manim":l1,"../public/assets/demos/graphics/bitmaps-atlas.manim":s1,"../public/assets/demos/graphics/ninepatch.manim":d1,"../public/assets/demos/graphics/pixels-graphics.manim":c1,"../public/assets/demos/graphics/rich-text-autofit.manim":u1,"../public/assets/demos/graphics/rich-text.manim":p1,"../public/assets/demos/graphics/text-centring.manim":f1,"../public/assets/demos/graphics/text-fonts.manim":m1,"../public/assets/demos/layout/combo-states.manim":h1,"../public/assets/demos/layout/dynamic-refs.manim":g1,"../public/assets/demos/layout/flow-layout.manim":x1,"../public/assets/demos/layout/repeatable.manim":b1,"../public/assets/demos/layout/slots.manim":v1,"../public/assets/demos/layout/static-refs.manim":w1,"../public/assets/demos/ui/buttons-demo.manim":y1,"../public/assets/demos/ui/checkboxes-demo.manim":_1,"../public/assets/demos/ui/cursors.manim":S1,"../public/assets/demos/ui/dialogs.manim":F1,"../public/assets/demos/ui/draggable.manim":k1,"../public/assets/demos/ui/dropdowns.manim":C1,"../public/assets/demos/ui/progress-bar.manim":$1,"../public/assets/demos/ui/radio.manim":P1,"../public/assets/demos/ui/radios-demo.manim":T1,"../public/assets/demos/ui/scrollable-list.manim":R1,"../public/assets/demos/ui/sliders.manim":E1,"../public/assets/demos/ui/tabs-demo.manim":A1,"../public/assets/demos/ui/textinput-demo.manim":B1,"../public/assets/demos/ui/tooltips-panels.manim":D1,"../public/assets/nav-carousel.manim":L1,"../public/assets/nav-screen.manim":z1,"../public/assets/radio.manim":I1,"../public/assets/std.manim":N1}),U1=Object.assign({"../public/assets/arrows.anim":O1,"../public/assets/marine-blink.anim":W1,"../public/assets/marine.anim":H1,"../public/assets/marineLayers.anim":M1,"../public/assets/shield.anim":V1,"../public/assets/turret.anim":j1}),q1=Object.fromEntries([...Object.entries(G1).map(([e,n])=>[e.replace("../public/assets/",""),n]),...Object.entries(U1).map(([e,n])=>[e.replace("../public/assets/",""),n])]),Fa=e=>q1[e]||null,lr=[{name:"Advanced Features",screens:[{name:"featureShowcase",displayName:"Feature Showcase",category:"Advanced Features",manimFile:"demos/advanced/feature-showcase.manim"},{name:"incremental",displayName:"Incremental",category:"Advanced Features",manimFile:"demos/advanced/incremental.manim"},{name:"interactives",displayName:"Interactives",category:"Advanced Features",manimFile:"demos/advanced/interactives.manim"},{name:"conditionals",displayName:"Conditionals",category:"Advanced Features",manimFile:"demos/advanced/conditionals.manim"},{name:"expressions",displayName:"Expressions",category:"Advanced Features",manimFile:"demos/advanced/expressions.manim"},{name:"settings",displayName:"Settings",category:"Advanced Features",manimFile:"demos/advanced/settings.manim"},{name:"macroPerformance",displayName:"Macro Performance",category:"Advanced Features",manimFile:"demos/advanced/macro-performance.manim"},{name:"loadoutRuntime",displayName:"Loadout Lab (runtime)",category:"Advanced Features",manimFile:"demos/advanced/loadout-lab.manim"},{name:"loadoutCodegen",displayName:"Loadout Lab (codegen)",category:"Advanced Features",manimFile:"demos/advanced/loadout-lab.manim"},{name:"extensions",displayName:"Integration Points",category:"Advanced Features",manimFile:"demos/advanced/extensions.manim",codeFiles:[{name:"VinePoint.hx",content:qu},{name:"ExtensionsDemoScreen.hx",content:Qu}]}]},{name:"UI Components",screens:[{name:"buttons",displayName:"Buttons",category:"UI Components",manimFile:"demos/ui/buttons-demo.manim"},{name:"checkboxes",displayName:"Checkboxes",category:"UI Components",manimFile:"demos/ui/checkboxes-demo.manim"},{name:"sliders",displayName:"Sliders",category:"UI Components",manimFile:"demos/ui/sliders.manim"},{name:"dropdowns",displayName:"Dropdowns",category:"UI Components",manimFile:"demos/ui/dropdowns.manim"},{name:"scrollableList",displayName:"Scrollable List",category:"UI Components",manimFile:"demos/ui/scrollable-list.manim"},{name:"radio",displayName:"Radio Buttons",category:"UI Components",manimFile:"demos/ui/radios-demo.manim"},{name:"progressBar",displayName:"Progress Bars",category:"UI Components",manimFile:"demos/ui/progress-bar.manim"},{name:"cursors",displayName:"Cursors",category:"UI Components",manimFile:"demos/ui/cursors.manim"},{name:"draggable",displayName:"Draggable",category:"UI Components",manimFile:"demos/ui/draggable.manim"},{name:"dialogs",displayName:"Dialogs",category:"UI Components",manimFile:"demos/ui/dialogs.manim"},{name:"tabs",displayName:"Tabs",category:"UI Components",manimFile:"demos/ui/tabs-demo.manim"},{name:"textInput",displayName:"Text Input",category:"UI Components",manimFile:"demos/ui/textinput-demo.manim"},{name:"tooltipsPanels",displayName:"Tooltips & Panels",category:"UI Components",manimFile:"demos/ui/tooltips-panels.manim"}]},{name:"Layout & Composition",screens:[{name:"staticRefs",displayName:"Static Refs",category:"Layout & Composition",manimFile:"demos/layout/static-refs.manim"},{name:"dynamicRefs",displayName:"Dynamic Refs",category:"Layout & Composition",manimFile:"demos/layout/dynamic-refs.manim"},{name:"flowLayout",displayName:"Flow Layout",category:"Layout & Composition",manimFile:"demos/layout/flow-layout.manim"},{name:"repeatable",displayName:"Repeatable",category:"Layout & Composition",manimFile:"demos/layout/repeatable.manim"},{name:"slots",displayName:"Slots",category:"Layout & Composition",manimFile:"demos/layout/slots.manim"},{name:"comboStates",displayName:"Combo States",category:"Layout & Composition",manimFile:"demos/layout/combo-states.manim"}]},{name:"Graphics & Rendering",screens:[{name:"bitmapsAtlas",displayName:"Bitmaps & Atlas",category:"Graphics & Rendering",manimFile:"demos/graphics/bitmaps-atlas.manim"},{name:"ninepatch",displayName:"Ninepatch",category:"Graphics & Rendering",manimFile:"demos/graphics/ninepatch.manim"},{name:"textFonts",displayName:"Text & Fonts",category:"Graphics & Rendering",manimFile:"demos/graphics/text-fonts.manim"},{name:"textCentring",displayName:"Text Centring",category:"Graphics & Rendering",manimFile:"demos/graphics/text-centring.manim"},{name:"richText",displayName:"Rich Text",category:"Graphics & Rendering",manimFile:"demos/graphics/rich-text.manim"},{name:"richTextAutofit",displayName:"Rich Text AutoFit",category:"Graphics & Rendering",manimFile:"demos/graphics/rich-text-autofit.manim"},{name:"pixelsGraphics",displayName:"Pixels & Graphics",category:"Graphics & Rendering",manimFile:"demos/graphics/pixels-graphics.manim"}]},{name:"Animation & Effects",screens:[{name:"stateAnim",displayName:"State Animations",category:"Animation & Effects",manimFile:"demos/animation/state-anim.manim"},{name:"animLayers",displayName:"Layers in .anim",category:"Animation & Effects",manimFile:"demos/animation/anim-layers.manim"},{name:"particles",displayName:"Particles",category:"Animation & Effects",manimFile:"demos/animation/particles-basics.manim"},{name:"paths",displayName:"Paths",category:"Animation & Effects",manimFile:"demos/animation/paths.manim"},{name:"curves",displayName:"Curves",category:"Animation & Effects",manimFile:"demos/animation/curves.manim"},{name:"animPath",displayName:"Anim Paths",category:"Animation & Effects",manimFile:"demos/animation/anim-path.manim"},{name:"filters",displayName:"Filters",category:"Animation & Effects",manimFile:"demos/animation/filters.manim"},{name:"floatingText",displayName:"Floating Text",category:"Animation & Effects",manimFile:"demos/animation/floating-text.manim"},{name:"screenShake",displayName:"Screen Shake",category:"Animation & Effects",manimFile:"demos/animation/screen-shake.manim"},{name:"transitions",displayName:"Transitions",category:"Animation & Effects",manimFile:"demos/animation/transitions.manim"}]},{name:"Game-Like Demos",screens:[{name:"inventory",displayName:"Inventory Grid",category:"Game-Like Demos",manimFile:"demos/gamelike/inventory.manim"},{name:"characterSheet",displayName:"Character Sheet",category:"Game-Like Demos",manimFile:"demos/gamelike/character-sheet.manim"},{name:"autotile",displayName:"Autotile Lab",category:"Game-Like Demos",manimFile:"demos/gamelike/autotile.manim"},{name:"tilemap",displayName:"Tile Map",category:"Game-Like Demos",manimFile:"demos/gamelike/tilemap.manim"},{name:"tilemapFill",displayName:"Tile Fill",category:"Game-Like Demos",manimFile:"demos/gamelike/tilemap-fill.manim"},{name:"tilemapGrids",displayName:"Iso & Hex Maps",category:"Game-Like Demos",manimFile:"demos/gamelike/tilemap-grids.manim"},{name:"tileHeights",displayName:"Tile Heights",category:"Game-Like Demos",manimFile:"demos/gamelike/tile-heights.manim"},{name:"tileLayers",displayName:"Tile Layers",category:"Game-Like Demos",manimFile:"demos/gamelike/tile-layers.manim"},{name:"tileWalk",displayName:"Tile Walk",category:"Game-Like Demos",manimFile:"demos/gamelike/tile-walk.manim"},{name:"tiles3d",displayName:"Tiles from 3D",category:"Game-Like Demos",manimFile:"demos/gamelike/tiles-3d.manim"},{name:"battleHud",displayName:"Battle HUD",category:"Game-Like Demos",manimFile:"demos/gamelike/battle-hud.manim"},{name:"skillTree",displayName:"Skill Tree",category:"Game-Like Demos",manimFile:"demos/gamelike/skill-tree.manim"},{name:"dialogue",displayName:"Dialogue Box",category:"Game-Like Demos",manimFile:"demos/gamelike/dialogue.manim"},{name:"statusEffects",displayName:"Status Effects",category:"Game-Like Demos",manimFile:"demos/gamelike/status-effects.manim"},{name:"cards",displayName:"Cards",category:"Game-Like Demos",manimFile:"demos/gamelike/cards-demo.manim"},{name:"gridComponent",displayName:"Grid Component",category:"Game-Like Demos",manimFile:"demos/gamelike/grid-demo.manim"},{name:"projectList",displayName:"Project List",category:"Game-Like Demos",manimFile:"demos/gamelike/project-list.manim"},{name:"sound",displayName:"Sound",category:"Game-Like Demos",manimFile:"demos/gamelike/sound.manim"}]}];class Q1{constructor(){tn(this,"mainApp",null);tn(this,"currentScreen",null);this.setupFileLoader(),this.waitForMainApp()}setupFileLoader(){var t;const n=((t=window.location)==null?void 0:t.href)||"";window.FileLoader={baseUrl:n,resolveUrl:a=>{if(a.startsWith("http")||a.startsWith("//")||a.startsWith("file://"))return a;try{return new URL(a,n).href}catch{return n+a}},load:a=>this.loadFile(a),stringToArrayBuffer:this.stringToArrayBuffer}}waitForMainApp(){var t;const n=(t=window.PlaygroundMain)==null?void 0:t.instance;n&&n.screenManager?(this.mainApp=n,this.currentScreen&&this.currentScreen!=="nav"&&this.switchScreen(this.currentScreen)):setTimeout(()=>this.waitForMainApp(),100)}stringToArrayBuffer(n){return new TextEncoder().encode(n).buffer}loadFile(n){const t=this.findFileContent(n);if(t)return this.stringToArrayBuffer(t);const a=new XMLHttpRequest;return a.open("GET",n,!1),a.overrideMimeType("text/plain; charset=x-user-defined"),a.send(),a.status===200?this.binaryStringToArrayBuffer(a.responseText):new ArrayBuffer(0)}binaryStringToArrayBuffer(n){const t=new Uint8Array(n.length);for(let a=0;a<n.length;a++)t[a]=n.charCodeAt(a)&255;return t.buffer}findFileContent(n){const t=n.split("?")[0].split("#")[0];let a=Fa(t);if(a)return a;const r=t.indexOf("/assets/");if(r>=0&&(a=Fa(t.substring(r+8)),a))return a;const i=t.split("/"),o=i[i.length-1];return o&&(a=Fa(o),a)?a:null}switchScreen(n){var t;if(this.currentScreen=n,(t=window.PlaygroundMain)!=null&&t.instance)try{return window.PlaygroundMain.instance.navigateTo(n),{success:!0,error:null,file:null,line:null,col:null}}catch(a){return console.error("Failed to switch screen:",a),null}return null}getSourceForScreen(n){for(const t of lr){const a=t.screens.find(r=>r.name===n);if(a)return Fa(a.manimFile)}return null}getCodeFilesForScreen(n){for(const t of lr){const a=t.screens.find(r=>r.name===n);if(a)return a.codeFiles??[]}return[]}dispose(){this.mainApp&&typeof this.mainApp.dispose=="function"&&this.mainApp.dispose()}}function Y1({currentScreen:e,onScreenSelect:n,collapsed:t,onToggleCollapse:a}){const[r,i]=ie.useState(new Set(lr.map(l=>l.name))),o=l=>{i(c=>{const p=new Set(c);return p.has(l)?p.delete(l):p.add(l),p})};return t?B.jsx("div",{className:"w-10 bg-gray-800 border-r border-gray-700 flex flex-col items-center pt-3",children:B.jsx("button",{onClick:a,className:"text-gray-400 hover:text-white text-xs p-1",title:"Expand sidebar",children:"»"})}):B.jsxs("div",{className:"w-[250px] bg-gray-800 border-r border-gray-700 flex flex-col h-full",children:[B.jsxs("div",{className:"px-4 py-3 border-b border-gray-700 flex items-center justify-between",children:[B.jsx("button",{onClick:()=>n("nav"),className:"text-base font-bold text-gray-100 hover:text-blue-300 transition-colors",children:"Demos"}),B.jsx("button",{onClick:a,className:"text-gray-400 hover:text-white text-sm px-2 py-1",title:"Collapse sidebar",children:"«"})]}),B.jsx("div",{className:"flex-1 overflow-y-auto scrollable p-2",children:lr.map(l=>B.jsxs("div",{className:"mb-1",children:[B.jsxs("button",{onClick:()=>o(l.name),className:"w-full text-left px-2 py-1.5 text-sm font-medium text-gray-400 hover:text-gray-200 flex items-center",children:[B.jsx("span",{className:"mr-1.5 text-[10px]",children:r.has(l.name)?"▾":"▸"}),l.name]}),r.has(l.name)&&B.jsx("div",{className:"ml-6",children:l.screens.map(c=>B.jsx("button",{onClick:()=>n(c.name),className:`w-full text-left px-3 py-1 text-xs rounded transition-colors ${e===c.name?"bg-blue-600 text-white":"text-gray-300 hover:bg-gray-700"}`,children:c.displayName},c.name))})]},l.name))})]})}var md={exports:{}};(function(e){var n=typeof window<"u"?window:typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope?self:{};/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */var t=function(a){var r=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,i=0,o={},l={manual:a.Prism&&a.Prism.manual,disableWorkerMessageHandler:a.Prism&&a.Prism.disableWorkerMessageHandler,util:{encode:function s(d){return d instanceof c?new c(d.type,s(d.content),d.alias):Array.isArray(d)?d.map(s):d.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(s){return Object.prototype.toString.call(s).slice(8,-1)},objId:function(s){return s.__id||Object.defineProperty(s,"__id",{value:++i}),s.__id},clone:function s(d,f){f=f||{};var h,g;switch(l.util.type(d)){case"Object":if(g=l.util.objId(d),f[g])return f[g];h={},f[g]=h;for(var y in d)d.hasOwnProperty(y)&&(h[y]=s(d[y],f));return h;case"Array":return g=l.util.objId(d),f[g]?f[g]:(h=[],f[g]=h,d.forEach(function(_,C){h[C]=s(_,f)}),h);default:return d}},getLanguage:function(s){for(;s;){var d=r.exec(s.className);if(d)return d[1].toLowerCase();s=s.parentElement}return"none"},setLanguage:function(s,d){s.className=s.className.replace(RegExp(r,"gi"),""),s.classList.add("language-"+d)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(h){var s=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(h.stack)||[])[1];if(s){var d=document.getElementsByTagName("script");for(var f in d)if(d[f].src==s)return d[f]}return null}},isActive:function(s,d,f){for(var h="no-"+d;s;){var g=s.classList;if(g.contains(d))return!0;if(g.contains(h))return!1;s=s.parentElement}return!!f}},languages:{plain:o,plaintext:o,text:o,txt:o,extend:function(s,d){var f=l.util.clone(l.languages[s]);for(var h in d)f[h]=d[h];return f},insertBefore:function(s,d,f,h){h=h||l.languages;var g=h[s],y={};for(var _ in g)if(g.hasOwnProperty(_)){if(_==d)for(var C in f)f.hasOwnProperty(C)&&(y[C]=f[C]);f.hasOwnProperty(_)||(y[_]=g[_])}var T=h[s];return h[s]=y,l.languages.DFS(l.languages,function(L,pe){pe===T&&L!=s&&(this[L]=y)}),y},DFS:function s(d,f,h,g){g=g||{};var y=l.util.objId;for(var _ in d)if(d.hasOwnProperty(_)){f.call(d,_,d[_],h||_);var C=d[_],T=l.util.type(C);T==="Object"&&!g[y(C)]?(g[y(C)]=!0,s(C,f,null,g)):T==="Array"&&!g[y(C)]&&(g[y(C)]=!0,s(C,f,_,g))}}},plugins:{},highlightAll:function(s,d){l.highlightAllUnder(document,s,d)},highlightAllUnder:function(s,d,f){var h={callback:f,container:s,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};l.hooks.run("before-highlightall",h),h.elements=Array.prototype.slice.apply(h.container.querySelectorAll(h.selector)),l.hooks.run("before-all-elements-highlight",h);for(var g=0,y;y=h.elements[g++];)l.highlightElement(y,d===!0,h.callback)},highlightElement:function(s,d,f){var h=l.util.getLanguage(s),g=l.languages[h];l.util.setLanguage(s,h);var y=s.parentElement;y&&y.nodeName.toLowerCase()==="pre"&&l.util.setLanguage(y,h);var _=s.textContent,C={element:s,language:h,grammar:g,code:_};function T(pe){C.highlightedCode=pe,l.hooks.run("before-insert",C),C.element.innerHTML=C.highlightedCode,l.hooks.run("after-highlight",C),l.hooks.run("complete",C),f&&f.call(C.element)}if(l.hooks.run("before-sanity-check",C),y=C.element.parentElement,y&&y.nodeName.toLowerCase()==="pre"&&!y.hasAttribute("tabindex")&&y.setAttribute("tabindex","0"),!C.code){l.hooks.run("complete",C),f&&f.call(C.element);return}if(l.hooks.run("before-highlight",C),!C.grammar){T(l.util.encode(C.code));return}if(d&&a.Worker){var L=new Worker(l.filename);L.onmessage=function(pe){T(pe.data)},L.postMessage(JSON.stringify({language:C.language,code:C.code,immediateClose:!0}))}else T(l.highlight(C.code,C.grammar,C.language))},highlight:function(s,d,f){var h={code:s,grammar:d,language:f};if(l.hooks.run("before-tokenize",h),!h.grammar)throw new Error('The language "'+h.language+'" has no grammar.');return h.tokens=l.tokenize(h.code,h.grammar),l.hooks.run("after-tokenize",h),c.stringify(l.util.encode(h.tokens),h.language)},tokenize:function(s,d){var f=d.rest;if(f){for(var h in f)d[h]=f[h];delete d.rest}var g=new x;return m(g,g.head,s),b(s,g,d,g.head,0),S(g)},hooks:{all:{},add:function(s,d){var f=l.hooks.all;f[s]=f[s]||[],f[s].push(d)},run:function(s,d){var f=l.hooks.all[s];if(!(!f||!f.length))for(var h=0,g;g=f[h++];)g(d)}},Token:c};a.Prism=l;function c(s,d,f,h){this.type=s,this.content=d,this.alias=f,this.length=(h||"").length|0}c.stringify=function s(d,f){if(typeof d=="string")return d;if(Array.isArray(d)){var h="";return d.forEach(function(T){h+=s(T,f)}),h}var g={type:d.type,content:s(d.content,f),tag:"span",classes:["token",d.type],attributes:{},language:f},y=d.alias;y&&(Array.isArray(y)?Array.prototype.push.apply(g.classes,y):g.classes.push(y)),l.hooks.run("wrap",g);var _="";for(var C in g.attributes)_+=" "+C+'="'+(g.attributes[C]||"").replace(/"/g,"&quot;")+'"';return"<"+g.tag+' class="'+g.classes.join(" ")+'"'+_+">"+g.content+"</"+g.tag+">"};function p(s,d,f,h){s.lastIndex=d;var g=s.exec(f);if(g&&h&&g[1]){var y=g[1].length;g.index+=y,g[0]=g[0].slice(y)}return g}function b(s,d,f,h,g,y){for(var _ in f)if(!(!f.hasOwnProperty(_)||!f[_])){var C=f[_];C=Array.isArray(C)?C:[C];for(var T=0;T<C.length;++T){if(y&&y.cause==_+","+T)return;var L=C[T],pe=L.inside,nn=!!L.lookbehind,ht=!!L.greedy,Fr=L.alias;if(ht&&!L.pattern.global){var gt=L.pattern.toString().match(/[imsuy]*$/)[0];L.pattern=RegExp(L.pattern.source,gt+"g")}for(var Nn=L.pattern||L,k=h.next,R=g;k!==d.tail&&!(y&&R>=y.reach);R+=k.value.length,k=k.next){var E=k.value;if(d.length>s.length)return;if(!(E instanceof c)){var N=1,z;if(ht){if(z=p(Nn,R,s,nn),!z||z.index>=s.length)break;var Fe=z.index,On=z.index+z[0].length,te=R;for(te+=k.value.length;Fe>=te;)k=k.next,te+=k.value.length;if(te-=k.value.length,R=te,k.value instanceof c)continue;for(var Ve=k;Ve!==d.tail&&(te<On||typeof Ve.value=="string");Ve=Ve.next)N++,te+=Ve.value.length;N--,E=s.slice(R,te),z.index-=R}else if(z=p(Nn,0,E,nn),!z)continue;var Fe=z.index,je=z[0],kr=E.slice(0,Fe),Uo=E.slice(Fe+je.length),Cr=R+E.length;y&&Cr>y.reach&&(y.reach=Cr);var oa=k.prev;kr&&(oa=m(d,oa,kr),R+=kr.length),v(d,oa,N);var xd=new c(_,pe?l.tokenize(je,pe):je,Fr,je);if(k=m(d,oa,xd),Uo&&m(d,k,Uo),N>1){var $r={cause:_+","+T,reach:Cr};b(s,d,f,k.prev,R,$r),y&&$r.reach>y.reach&&(y.reach=$r.reach)}}}}}}function x(){var s={value:null,prev:null,next:null},d={value:null,prev:s,next:null};s.next=d,this.head=s,this.tail=d,this.length=0}function m(s,d,f){var h=d.next,g={value:f,prev:d,next:h};return d.next=g,h.prev=g,s.length++,g}function v(s,d,f){for(var h=d.next,g=0;g<f&&h!==s.tail;g++)h=h.next;d.next=h,h.prev=d,s.length-=g}function S(s){for(var d=[],f=s.head.next;f!==s.tail;)d.push(f.value),f=f.next;return d}if(!a.document)return a.addEventListener&&(l.disableWorkerMessageHandler||a.addEventListener("message",function(s){var d=JSON.parse(s.data),f=d.language,h=d.code,g=d.immediateClose;a.postMessage(l.highlight(h,l.languages[f],f)),g&&a.close()},!1)),l;var w=l.util.currentScript();w&&(l.filename=w.src,w.hasAttribute("data-manual")&&(l.manual=!0));function $(){l.manual||l.highlightAll()}if(!l.manual){var u=document.readyState;u==="loading"||u==="interactive"&&w&&w.defer?document.addEventListener("DOMContentLoaded",$):window.requestAnimationFrame?window.requestAnimationFrame($):window.setTimeout($,16)}return l}(n);e.exports&&(e.exports=t),typeof ni<"u"&&(ni.Prism=t),t.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},t.languages.markup.tag.inside["attr-value"].inside.entity=t.languages.markup.entity,t.languages.markup.doctype.inside["internal-subset"].inside=t.languages.markup,t.hooks.add("wrap",function(a){a.type==="entity"&&(a.attributes.title=a.content.replace(/&amp;/,"&"))}),Object.defineProperty(t.languages.markup.tag,"addInlined",{value:function(r,i){var o={};o["language-"+i]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:t.languages[i]},o.cdata=/^<!\[CDATA\[|\]\]>$/i;var l={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:o}};l["language-"+i]={pattern:/[\s\S]+/,inside:t.languages[i]};var c={};c[r]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return r}),"i"),lookbehind:!0,greedy:!0,inside:l},t.languages.insertBefore("markup","cdata",c)}}),Object.defineProperty(t.languages.markup.tag,"addAttribute",{value:function(a,r){t.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+a+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[r,"language-"+r],inside:t.languages[r]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),t.languages.html=t.languages.markup,t.languages.mathml=t.languages.markup,t.languages.svg=t.languages.markup,t.languages.xml=t.languages.extend("markup",{}),t.languages.ssml=t.languages.xml,t.languages.atom=t.languages.xml,t.languages.rss=t.languages.xml,function(a){var r=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;a.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+r.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+r.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+r.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+r.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:r,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},a.languages.css.atrule.inside.rest=a.languages.css;var i=a.languages.markup;i&&(i.tag.addInlined("style","css"),i.tag.addAttribute("style","css"))}(t),t.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},t.languages.javascript=t.languages.extend("clike",{"class-name":[t.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),t.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,t.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:t.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:t.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:t.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:t.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:t.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),t.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:t.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),t.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),t.languages.markup&&(t.languages.markup.tag.addInlined("script","javascript"),t.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),t.languages.js=t.languages.javascript,function(){if(typeof t>"u"||typeof document>"u")return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var a="Loading…",r=function(w,$){return"✖ Error "+w+" while fetching file: "+$},i="✖ Error: File does not exist or is empty",o={js:"javascript",py:"python",rb:"ruby",ps1:"powershell",psm1:"powershell",sh:"bash",bat:"batch",h:"c",tex:"latex"},l="data-src-status",c="loading",p="loaded",b="failed",x="pre[data-src]:not(["+l+'="'+p+'"]):not(['+l+'="'+c+'"])';function m(w,$,u){var s=new XMLHttpRequest;s.open("GET",w,!0),s.onreadystatechange=function(){s.readyState==4&&(s.status<400&&s.responseText?$(s.responseText):s.status>=400?u(r(s.status,s.statusText)):u(i))},s.send(null)}function v(w){var $=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(w||"");if($){var u=Number($[1]),s=$[2],d=$[3];return s?d?[u,Number(d)]:[u,void 0]:[u,u]}}t.hooks.add("before-highlightall",function(w){w.selector+=", "+x}),t.hooks.add("before-sanity-check",function(w){var $=w.element;if($.matches(x)){w.code="",$.setAttribute(l,c);var u=$.appendChild(document.createElement("CODE"));u.textContent=a;var s=$.getAttribute("data-src"),d=w.language;if(d==="none"){var f=(/\.(\w+)$/.exec(s)||[,"none"])[1];d=o[f]||f}t.util.setLanguage(u,d),t.util.setLanguage($,d);var h=t.plugins.autoloader;h&&h.loadLanguages(d),m(s,function(g){$.setAttribute(l,p);var y=v($.getAttribute("data-range"));if(y){var _=g.split(/\r\n?|\n/g),C=y[0],T=y[1]==null?_.length:y[1];C<0&&(C+=_.length),C=Math.max(0,Math.min(C-1,_.length)),T<0&&(T+=_.length),T=Math.max(0,Math.min(T,_.length)),g=_.slice(C,T).join(`
`),$.hasAttribute("data-start")||$.setAttribute("data-start",String(C+1))}u.textContent=g,t.highlightElement(u)},function(g){$.setAttribute(l,b),u.textContent=g})}}),t.plugins.fileHighlight={highlight:function($){for(var u=($||document).querySelectorAll(x),s=0,d;d=u[s++];)t.highlightElement(d)}};var S=!1;t.fileHighlight=function(){S||(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),S=!0),t.plugins.fileHighlight.highlight.apply(this,arguments)}}()})(md);var X1=md.exports;const Yi=Xi(X1);Prism.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/};Prism.languages.haxe=Prism.languages.extend("clike",{string:{pattern:/"(?:[^"\\]|\\[\s\S])*"/,greedy:!0},"class-name":[{pattern:/(\b(?:abstract|class|enum|extends|implements|interface|new|typedef)\s+)[A-Z_]\w*/,lookbehind:!0},/\b[A-Z]\w*/],keyword:/\bthis\b|\b(?:abstract|as|break|case|cast|catch|class|continue|default|do|dynamic|else|enum|extends|extern|final|for|from|function|if|implements|import|in|inline|interface|macro|new|null|operator|overload|override|package|private|public|return|static|super|switch|throw|to|try|typedef|untyped|using|var|while)(?!\.)\b/,function:{pattern:/\b[a-z_]\w*(?=\s*(?:<[^<>]*>\s*)?\()/i,greedy:!0},operator:/\.{3}|\+\+|--|&&|\|\||->|=>|(?:<<?|>{1,3}|[-+*/%!=&|^])=?|[?:~]/});Prism.languages.insertBefore("haxe","string",{"string-interpolation":{pattern:/'(?:[^'\\]|\\[\s\S])*'/,greedy:!0,inside:{interpolation:{pattern:/(^|[^\\])\$(?:\w+|\{[^{}]+\})/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{?|\}$/,alias:"punctuation"},expression:{pattern:/[\s\S]+/,inside:Prism.languages.haxe}}},string:/[\s\S]+/}}});Prism.languages.insertBefore("haxe","class-name",{regex:{pattern:/~\/(?:[^\/\\\r\n]|\\.)+\/[a-z]*/,greedy:!0,inside:{"regex-flags":/\b[a-z]+$/,"regex-source":{pattern:/^(~\/)[\s\S]+(?=\/$)/,lookbehind:!0,alias:"language-regex",inside:Prism.languages.regex},"regex-delimiter":/^~\/|\/$/}}});Prism.languages.insertBefore("haxe","keyword",{preprocessor:{pattern:/#(?:else|elseif|end|if)\b.*/,alias:"property"},metadata:{pattern:/@:?[\w.]+/,alias:"symbol"},reification:{pattern:/\$(?:\w+|(?=\{))/,alias:"important"}});Yi.languages.manim||(Yi.languages.manim={comment:/\/\/.*/,string:/"[^"]*"/,keyword:/\b(version|programmable|bitmap|text|ninepatch|placeholder|staticRef|dynamicRef|slot|spacer|interactive|layers|mask|flow|repeatable|tilegroup|stateanim|point|apply|graphics|pixels|particles|import|filter|settings|curves|paths|atlas2|animatedPath|data)\b/,"attr-name":/\b(sheet|generated|color|file|center|left|right|grid|hex|layout|construct|emit|tiles|loop|count|maxLife|speed|speedRandom|speedRand|gravity|gravityAngle|size|sizeRandom|sizeRand|fadeIn|fadeOut|blendMode|rotationSpeed|rotSpeed|rotateAuto|autoRotate|forwardAngle|emitSync|emitDelay|delay|lifeRandom|lifeRand|bounds|colorStops|sizeCurve|velocityCurve|forceFields|relative|attachTo|spawnCurve|subEmitters|cone|box|circle|path|kill|bounce|wrap|none|dist|distRand|angle|angleSpread|deg|rad|turn|up|down|easeInQuad|easeOutQuad|easeInOutQuad|easeInCubic|easeOutCubic|easeInOutCubic|linear|attractor|repulsor|vortex|wind|turbulence|pathguide|styles|images|condenseWhite|dropShadowXY|dropShadowColor|dropShadowAlpha)\b/,boolean:/\b(true|false)\b/,number:/\b0x[0-9a-fA-F]+\b|\b\d+\.?\d*\b/,operator:/=>|@\(|@if|@any|@all|@else|@default|@\)|!=|>=|<=|>|</,punctuation:/[{}():,;]/,variable:/\$\w+/,"class-name":/#\w+/,tag:/@\w+/});function K1({source:e,visible:n,codeFiles:t=[]}){const a=ie.useRef(null),[r,i]=ie.useState(-1);ie.useEffect(()=>{i(-1)},[e]);const o=r>=0?t[r]:void 0,l=o?o.content:e,c=o?"language-haxe":"language-manim";if(ie.useEffect(()=>{a.current&&l&&(a.current.textContent=l,a.current.className=c,Yi.highlightElement(a.current))},[l,c]),!n||!e)return null;const p=b=>`px-2 py-0.5 rounded transition-colors ${b?"bg-gray-700 text-white":"text-gray-400 hover:text-white"}`;return B.jsxs("div",{className:"border-t border-gray-700 flex-1 min-h-0 min-w-0 flex flex-col",children:[B.jsx("div",{className:"px-3 py-1.5 border-b border-gray-700 text-xs font-medium text-gray-300 flex-shrink-0 flex items-center gap-1",children:t.length===0?B.jsx("span",{children:".manim Source"}):B.jsxs(B.Fragment,{children:[B.jsx("button",{className:p(r<0),onClick:()=>i(-1),children:".manim"}),t.map((b,x)=>B.jsx("button",{className:p(r===x),onClick:()=>i(x),children:b.name},b.name))]})}),B.jsx("div",{className:"flex-1 overflow-auto p-3 bg-gray-900",children:B.jsx("pre",{className:"text-xs leading-relaxed",style:{margin:0},children:B.jsx("code",{ref:a,className:c,children:l})})})]})}const ei="nav";function Z1(){const[e,n]=ie.useState(ei),[t,a]=ie.useState(!1),[r,i]=ie.useState(!1),[o,l]=ie.useState(null),[c,p]=ie.useState([]),[b]=ie.useState(()=>new Q1);ie.useEffect(()=>{window.playgroundLoader=b;const S=window.location.hash.match(/screen=(\w+)/);return window.defaultScreen=S?S[1]:ei,()=>{b.dispose()}},[b]),ie.useEffect(()=>{const v=()=>{const w=window.location.hash.match(/screen=(\w+)/);if(w){const $=w[1];n($),b.switchScreen($)}};return v(),window.addEventListener("hashchange",v),()=>window.removeEventListener("hashchange",v)},[b]);const x=v=>{n(v),window.location.hash=`screen=${v}`,b.switchScreen(v);const S=b.getSourceForScreen(v);l(S),p(b.getCodeFilesForScreen(v))},m=()=>{if(!r){const v=b.getSourceForScreen(e);l(v),p(b.getCodeFilesForScreen(e))}i(!r)};return B.jsxs("div",{className:"flex h-screen w-screen bg-gray-900 text-white",children:[B.jsx(Y1,{currentScreen:e,onScreenSelect:x,collapsed:t,onToggleCollapse:()=>a(!t)}),B.jsxs("div",{className:"flex-1 flex flex-col h-full min-h-0 min-w-0",children:[B.jsxs("div",{className:"border-b border-gray-700 flex-shrink-0 flex items-center justify-between px-6 py-3",children:[B.jsx("button",{onClick:()=>x(ei),className:"text-sm font-semibold text-gray-200 hover:text-white transition-colors tracking-wide",children:"hx-multianim Showcase"}),B.jsx("div",{className:"flex items-center space-x-3",children:B.jsx("button",{onClick:m,className:`text-xs px-2 py-0.5 rounded transition-colors ${r?"bg-blue-600 text-white":"text-gray-400 hover:text-white"}`,children:r?"Hide Source":"View .manim"})})]}),B.jsxs("div",{className:"flex-1 flex min-h-0 min-w-0",children:[B.jsx("div",{className:`${r?"w-2/3":"w-full"} min-h-0 min-w-0 overflow-hidden`,children:B.jsx("canvas",{id:"webgl",className:"w-full h-full block"})}),r&&B.jsx("div",{className:"w-1/3 border-l border-gray-700 flex flex-col min-h-0 min-w-0",children:B.jsx(K1,{source:o,visible:r,codeFiles:c})})]})]})]})}var hd={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(ni,function(){var t=function(){},a={},r={},i={};function o(m,v){m=m.push?m:[m];var S=[],w=m.length,$=w,u,s,d,f;for(u=function(h,g){g.length&&S.push(h),$--,$||v(S)};w--;){if(s=m[w],d=r[s],d){u(s,d);continue}f=i[s]=i[s]||[],f.push(u)}}function l(m,v){if(m){var S=i[m];if(r[m]=v,!!S)for(;S.length;)S[0](m,v),S.splice(0,1)}}function c(m,v){m.call&&(m={success:m}),v.length?(m.error||t)(v):(m.success||t)(m)}function p(m,v,S,w){var $=document,u=S.async,s=(S.numRetries||0)+1,d=S.before||t,f=m.replace(/[\?|#].*$/,""),h=m.replace(/^(css|img|module|nomodule)!/,""),g,y,_;if(w=w||0,/(^css!|\.css$)/.test(f))_=$.createElement("link"),_.rel="stylesheet",_.href=h,g="hideFocus"in _,g&&_.relList&&(g=0,_.rel="preload",_.as="style");else if(/(^img!|\.(png|gif|jpg|svg|webp)$)/.test(f))_=$.createElement("img"),_.src=h;else if(_=$.createElement("script"),_.src=h,_.async=u===void 0?!0:u,y="noModule"in _,/^module!/.test(f)){if(!y)return v(m,"l");_.type="module"}else if(/^nomodule!/.test(f)&&y)return v(m,"l");_.onload=_.onerror=_.onbeforeload=function(C){var T=C.type[0];if(g)try{_.sheet.cssText.length||(T="e")}catch(L){L.code!=18&&(T="e")}if(T=="e"){if(w+=1,w<s)return p(m,v,S,w)}else if(_.rel=="preload"&&_.as=="style")return _.rel="stylesheet";v(m,T,C.defaultPrevented)},d(m,_)!==!1&&$.head.appendChild(_)}function b(m,v,S){m=m.push?m:[m];var w=m.length,$=w,u=[],s,d;for(s=function(f,h,g){if(h=="e"&&u.push(f),h=="b")if(g)u.push(f);else return;w--,w||v(u)},d=0;d<$;d++)p(m[d],s,S)}function x(m,v,S){var w,$;if(v&&v.trim&&(w=v),$=(w?S:v)||{},w){if(w in a)throw"LoadJS";a[w]=!0}function u(s,d){b(m,function(f){c($,f),s&&c({success:s,error:d},f),l(w,f)},$)}if($.returnPromise)return new Promise(u);u()}return x.ready=function(v,S){return o(v,function(w){c(S,w)}),x},x.done=function(v){l(v,[])},x.reset=function(){a={},r={},i={}},x.isDefined=function(v){return v in a},x})})(hd);var J1=hd.exports;const ef=Xi(J1);class nf{constructor(n={}){tn(this,"maxRetries");tn(this,"retryDelay");tn(this,"timeout");tn(this,"retryCount",0);tn(this,"isLoaded",!1);this.maxRetries=n.maxRetries||5,this.retryDelay=n.retryDelay||2e3,this.timeout=n.timeout||1e4}waitForReactApp(){document.getElementById("root")&&window.playgroundLoader?(console.log("React app ready, loading Haxe application..."),this.loadHaxeApp()):setTimeout(()=>this.waitForReactApp(),300)}loadHaxeApp(){console.log(`Attempting to load playground.js (attempt ${this.retryCount+1}/${this.maxRetries+1})`);const n=setTimeout(()=>{console.error("Timeout loading playground.js"),this.handleLoadError()},this.timeout);ef("playground.js",{success:()=>{clearTimeout(n),console.log("playground.js loaded successfully"),this.isLoaded=!0,this.waitForPlaygroundMain()},error:t=>{clearTimeout(n),console.error("Failed to load playground.js:",t),this.handleLoadError()}})}handleLoadError(){this.retryCount++,this.retryCount<=this.maxRetries?(console.log(`Retrying in ${this.retryDelay}ms... (${this.retryCount}/${this.maxRetries})`),setTimeout(()=>this.loadHaxeApp(),this.retryDelay)):console.error(`Failed to load playground.js after ${this.maxRetries} retries`)}waitForPlaygroundMain(){typeof window.PlaygroundMain<"u"&&window.PlaygroundMain.instance?(console.log("Haxe application initialized successfully"),window.playgroundLoader&&(window.playgroundLoader.mainApp=window.PlaygroundMain.instance)):setTimeout(()=>this.waitForPlaygroundMain(),100)}start(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.waitForReactApp()):this.waitForReactApp()}}const gd=new nf({maxRetries:5,retryDelay:2e3,timeout:1e4});gd.start();window.haxeLoader=gd;ti.createRoot(document.getElementById("root")).render(B.jsx(Ld.StrictMode,{children:B.jsx(Z1,{})}));
//# sourceMappingURL=index-DLx7KDDJ.js.map
