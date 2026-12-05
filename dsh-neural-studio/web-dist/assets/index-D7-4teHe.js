(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var xf={exports:{}},Sa={},yf={exports:{}},Et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function y_(){if(Fm)return Et;Fm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function v(b){return b===null||typeof b!="object"?null:(b=_&&b[_]||b["@@iterator"],typeof b=="function"?b:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(b,z,oe){this.props=b,this.context=z,this.refs=M,this.updater=oe||S}x.prototype.isReactComponent={},x.prototype.setState=function(b,z){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,z,"setState")},x.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function y(){}y.prototype=x.prototype;function C(b,z,oe){this.props=b,this.context=z,this.refs=M,this.updater=oe||S}var P=C.prototype=new y;P.constructor=C,E(P,x.prototype),P.isPureReactComponent=!0;var N=Array.isArray,O=Object.prototype.hasOwnProperty,B={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function F(b,z,oe){var G,re={},J=null,de=null;if(z!=null)for(G in z.ref!==void 0&&(de=z.ref),z.key!==void 0&&(J=""+z.key),z)O.call(z,G)&&!I.hasOwnProperty(G)&&(re[G]=z[G]);var Te=arguments.length-2;if(Te===1)re.children=oe;else if(1<Te){for(var Ce=Array(Te),Ie=0;Ie<Te;Ie++)Ce[Ie]=arguments[Ie+2];re.children=Ce}if(b&&b.defaultProps)for(G in Te=b.defaultProps,Te)re[G]===void 0&&(re[G]=Te[G]);return{$$typeof:s,type:b,key:J,ref:de,props:re,_owner:B.current}}function le(b,z){return{$$typeof:s,type:b.type,key:z,ref:b.ref,props:b.props,_owner:b._owner}}function w(b){return typeof b=="object"&&b!==null&&b.$$typeof===s}function A(b){var z={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(oe){return z[oe]})}var te=/\/+/g;function ie(b,z){return typeof b=="object"&&b!==null&&b.key!=null?A(""+b.key):z.toString(36)}function se(b,z,oe,G,re){var J=typeof b;(J==="undefined"||J==="boolean")&&(b=null);var de=!1;if(b===null)de=!0;else switch(J){case"string":case"number":de=!0;break;case"object":switch(b.$$typeof){case s:case e:de=!0}}if(de)return de=b,re=re(de),b=G===""?"."+ie(de,0):G,N(re)?(oe="",b!=null&&(oe=b.replace(te,"$&/")+"/"),se(re,z,oe,"",function(Ie){return Ie})):re!=null&&(w(re)&&(re=le(re,oe+(!re.key||de&&de.key===re.key?"":(""+re.key).replace(te,"$&/")+"/")+b)),z.push(re)),1;if(de=0,G=G===""?".":G+":",N(b))for(var Te=0;Te<b.length;Te++){J=b[Te];var Ce=G+ie(J,Te);de+=se(J,z,oe,Ce,re)}else if(Ce=v(b),typeof Ce=="function")for(b=Ce.call(b),Te=0;!(J=b.next()).done;)J=J.value,Ce=G+ie(J,Te++),de+=se(J,z,oe,Ce,re);else if(J==="object")throw z=String(b),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return de}function Se(b,z,oe){if(b==null)return b;var G=[],re=0;return se(b,G,"","",function(J){return z.call(oe,J,re++)}),G}function X(b){if(b._status===-1){var z=b._result;z=z(),z.then(function(oe){(b._status===0||b._status===-1)&&(b._status=1,b._result=oe)},function(oe){(b._status===0||b._status===-1)&&(b._status=2,b._result=oe)}),b._status===-1&&(b._status=0,b._result=z)}if(b._status===1)return b._result.default;throw b._result}var _e={current:null},H={transition:null},ge={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:H,ReactCurrentOwner:B};function q(){throw Error("act(...) is not supported in production builds of React.")}return Et.Children={map:Se,forEach:function(b,z,oe){Se(b,function(){z.apply(this,arguments)},oe)},count:function(b){var z=0;return Se(b,function(){z++}),z},toArray:function(b){return Se(b,function(z){return z})||[]},only:function(b){if(!w(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Et.Component=x,Et.Fragment=t,Et.Profiler=a,Et.PureComponent=C,Et.StrictMode=r,Et.Suspense=h,Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ge,Et.act=q,Et.cloneElement=function(b,z,oe){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var G=E({},b.props),re=b.key,J=b.ref,de=b._owner;if(z!=null){if(z.ref!==void 0&&(J=z.ref,de=B.current),z.key!==void 0&&(re=""+z.key),b.type&&b.type.defaultProps)var Te=b.type.defaultProps;for(Ce in z)O.call(z,Ce)&&!I.hasOwnProperty(Ce)&&(G[Ce]=z[Ce]===void 0&&Te!==void 0?Te[Ce]:z[Ce])}var Ce=arguments.length-2;if(Ce===1)G.children=oe;else if(1<Ce){Te=Array(Ce);for(var Ie=0;Ie<Ce;Ie++)Te[Ie]=arguments[Ie+2];G.children=Te}return{$$typeof:s,type:b.type,key:re,ref:J,props:G,_owner:de}},Et.createContext=function(b){return b={$$typeof:u,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:l,_context:b},b.Consumer=b},Et.createElement=F,Et.createFactory=function(b){var z=F.bind(null,b);return z.type=b,z},Et.createRef=function(){return{current:null}},Et.forwardRef=function(b){return{$$typeof:f,render:b}},Et.isValidElement=w,Et.lazy=function(b){return{$$typeof:g,_payload:{_status:-1,_result:b},_init:X}},Et.memo=function(b,z){return{$$typeof:p,type:b,compare:z===void 0?null:z}},Et.startTransition=function(b){var z=H.transition;H.transition={};try{b()}finally{H.transition=z}},Et.unstable_act=q,Et.useCallback=function(b,z){return _e.current.useCallback(b,z)},Et.useContext=function(b){return _e.current.useContext(b)},Et.useDebugValue=function(){},Et.useDeferredValue=function(b){return _e.current.useDeferredValue(b)},Et.useEffect=function(b,z){return _e.current.useEffect(b,z)},Et.useId=function(){return _e.current.useId()},Et.useImperativeHandle=function(b,z,oe){return _e.current.useImperativeHandle(b,z,oe)},Et.useInsertionEffect=function(b,z){return _e.current.useInsertionEffect(b,z)},Et.useLayoutEffect=function(b,z){return _e.current.useLayoutEffect(b,z)},Et.useMemo=function(b,z){return _e.current.useMemo(b,z)},Et.useReducer=function(b,z,oe){return _e.current.useReducer(b,z,oe)},Et.useRef=function(b){return _e.current.useRef(b)},Et.useState=function(b){return _e.current.useState(b)},Et.useSyncExternalStore=function(b,z,oe){return _e.current.useSyncExternalStore(b,z,oe)},Et.useTransition=function(){return _e.current.useTransition()},Et.version="18.3.1",Et}var Om;function ih(){return Om||(Om=1,yf.exports=y_()),yf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function S_(){if(km)return Sa;km=1;var s=ih(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var g,_={},v=null,S=null;p!==void 0&&(v=""+p),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(S=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(_[g]=h[g]);if(f&&f.defaultProps)for(g in h=f.defaultProps,h)_[g]===void 0&&(_[g]=h[g]);return{$$typeof:e,type:f,key:v,ref:S,props:_,_owner:a.current}}return Sa.Fragment=t,Sa.jsx=u,Sa.jsxs=u,Sa}var zm;function M_(){return zm||(zm=1,xf.exports=S_()),xf.exports}var L=M_(),He=ih(),Vl={},Sf={exports:{}},Kn={},Mf={exports:{}},Ef={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bm;function E_(){return Bm||(Bm=1,function(s){function e(H,ge){var q=H.length;H.push(ge);e:for(;0<q;){var b=q-1>>>1,z=H[b];if(0<a(z,ge))H[b]=ge,H[q]=z,q=b;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var ge=H[0],q=H.pop();if(q!==ge){H[0]=q;e:for(var b=0,z=H.length,oe=z>>>1;b<oe;){var G=2*(b+1)-1,re=H[G],J=G+1,de=H[J];if(0>a(re,q))J<z&&0>a(de,re)?(H[b]=de,H[J]=q,b=J):(H[b]=re,H[G]=q,b=G);else if(J<z&&0>a(de,q))H[b]=de,H[J]=q,b=J;else break e}}return ge}function a(H,ge){var q=H.sortIndex-ge.sortIndex;return q!==0?q:H.id-ge.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],p=[],g=1,_=null,v=3,S=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(H){for(var ge=t(p);ge!==null;){if(ge.callback===null)r(p);else if(ge.startTime<=H)r(p),ge.sortIndex=ge.expirationTime,e(h,ge);else break;ge=t(p)}}function N(H){if(M=!1,P(H),!E)if(t(h)!==null)E=!0,X(O);else{var ge=t(p);ge!==null&&_e(N,ge.startTime-H)}}function O(H,ge){E=!1,M&&(M=!1,y(F),F=-1),S=!0;var q=v;try{for(P(ge),_=t(h);_!==null&&(!(_.expirationTime>ge)||H&&!A());){var b=_.callback;if(typeof b=="function"){_.callback=null,v=_.priorityLevel;var z=b(_.expirationTime<=ge);ge=s.unstable_now(),typeof z=="function"?_.callback=z:_===t(h)&&r(h),P(ge)}else r(h);_=t(h)}if(_!==null)var oe=!0;else{var G=t(p);G!==null&&_e(N,G.startTime-ge),oe=!1}return oe}finally{_=null,v=q,S=!1}}var B=!1,I=null,F=-1,le=5,w=-1;function A(){return!(s.unstable_now()-w<le)}function te(){if(I!==null){var H=s.unstable_now();w=H;var ge=!0;try{ge=I(!0,H)}finally{ge?ie():(B=!1,I=null)}}else B=!1}var ie;if(typeof C=="function")ie=function(){C(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Se=se.port2;se.port1.onmessage=te,ie=function(){Se.postMessage(null)}}else ie=function(){x(te,0)};function X(H){I=H,B||(B=!0,ie())}function _e(H,ge){F=x(function(){H(s.unstable_now())},ge)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,X(O))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(H){switch(v){case 1:case 2:case 3:var ge=3;break;default:ge=v}var q=v;v=ge;try{return H()}finally{v=q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,ge){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=v;v=H;try{return ge()}finally{v=q}},s.unstable_scheduleCallback=function(H,ge,q){var b=s.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?b+q:b):q=b,H){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=q+z,H={id:g++,callback:ge,priorityLevel:H,startTime:q,expirationTime:z,sortIndex:-1},q>b?(H.sortIndex=q,e(p,H),t(h)===null&&H===t(p)&&(M?(y(F),F=-1):M=!0,_e(N,q-b))):(H.sortIndex=z,e(h,H),E||S||(E=!0,X(O))),H},s.unstable_shouldYield=A,s.unstable_wrapCallback=function(H){var ge=v;return function(){var q=v;v=ge;try{return H.apply(this,arguments)}finally{v=q}}}}(Ef)),Ef}var Hm;function w_(){return Hm||(Hm=1,Mf.exports=E_()),Mf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function T_(){if(Vm)return Kn;Vm=1;var s=ih(),e=w_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function v(n){return h.call(_,n)?!0:h.call(g,n)?!1:p.test(n)?_[n]=!0:(g[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(n,i,o,c,d,m,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new M(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,C);x[i]=new M(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,C);x[i]=new M(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,C);x[i]=new M(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,o,c){var d=x.hasOwnProperty(i)?x[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,d,c)&&(o=null),c||d===null?v(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):d.mustUseProperty?n[d.propertyName]=o===null?d.type===3?!1:"":o:(i=d.attributeName,c=d.attributeNamespace,o===null?n.removeAttribute(i):(d=d.type,o=d===3||d===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var N=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),B=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),le=Symbol.for("react.profiler"),w=Symbol.for("react.provider"),A=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),Se=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),H=Symbol.iterator;function ge(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,b;function z(n){if(b===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);b=i&&i[1]||""}return`
`+b+n}var oe=!1;function G(n,i){if(!n||oe)return"";oe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(pe){var c=pe}Reflect.construct(n,[],i)}else{try{i.call()}catch(pe){c=pe}n.call(i.prototype)}else{try{throw Error()}catch(pe){c=pe}n()}}catch(pe){if(pe&&c&&typeof pe.stack=="string"){for(var d=pe.stack.split(`
`),m=c.stack.split(`
`),T=d.length-1,k=m.length-1;1<=T&&0<=k&&d[T]!==m[k];)k--;for(;1<=T&&0<=k;T--,k--)if(d[T]!==m[k]){if(T!==1||k!==1)do if(T--,k--,0>k||d[T]!==m[k]){var j=`
`+d[T].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=T&&0<=k);break}}}finally{oe=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?z(n):""}function re(n){switch(n.tag){case 5:return z(n.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return n=G(n.type,!1),n;case 11:return n=G(n.type.render,!1),n;case 1:return n=G(n.type,!0),n;default:return""}}function J(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case B:return"Portal";case le:return"Profiler";case F:return"StrictMode";case ie:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case A:return(n.displayName||"Context")+".Consumer";case w:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Se:return i=n.displayName||null,i!==null?i:J(n.type)||"Memo";case X:i=n._payload,n=n._init;try{return J(n(i))}catch{}}return null}function de(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return J(i);case 8:return i===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ce(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ie(n){var i=Ce(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var d=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,m.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ye(n){n._valueTracker||(n._valueTracker=Ie(n))}function qe(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ce(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function V(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function St(n,i){var o=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function lt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Te(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ct(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function Ze(n,i){ct(n,i);var o=Te(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?st(n,i.type,o):i.hasOwnProperty("defaultValue")&&st(n,i.type,Te(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function mt(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function st(n,i,o){(i!=="number"||V(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var U=Array.isArray;function R(n,i,o,c){if(n=n.options,i){i={};for(var d=0;d<o.length;d++)i["$"+o[d]]=!0;for(o=0;o<n.length;o++)d=i.hasOwnProperty("$"+n[o].value),n[o].selected!==d&&(n[o].selected=d),d&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Te(o),i=null,d=0;d<n.length;d++){if(n[d].value===o){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function ne(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function xe(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(U(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Te(o)}}function Pe(n,i){var o=Te(i.value),c=Te(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Me(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Je(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ye(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Je(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Re,Ge=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,d)})}:n}(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ce(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Ae={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Ae).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ae[i]=Ae[n]})});function Ue(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ae.hasOwnProperty(n)&&Ae[n]?(""+i).trim():i+"px"}function W(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,d=Ue(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,d):n[o]=d}}var be=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function we(n,i){if(i){if(be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function tt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var K=null;function ke(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Y=null,ve=null;function Ee(n){if(n=oa(n)){if(typeof me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=il(i),me(n.stateNode,n.type,i))}}function Qe(n){Y?ve?ve.push(n):ve=[n]:Y=n}function je(){if(Y){var n=Y,i=ve;if(ve=Y=null,Ee(n),i)for(n=0;n<i.length;n++)Ee(i[n])}}function vt(n,i){return n(i)}function ht(){}var Lt=!1;function Jt(n,i,o){if(Lt)return n(i,o);Lt=!0;try{return vt(n,i,o)}finally{Lt=!1,(Y!==null||ve!==null)&&(ht(),je())}}function Sn(n,i){var o=n.stateNode;if(o===null)return null;var c=il(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var Un=!1;if(f)try{var en={};Object.defineProperty(en,"passive",{get:function(){Un=!0}}),window.addEventListener("test",en,en),window.removeEventListener("test",en,en)}catch{Un=!1}function ei(n,i,o,c,d,m,T,k,j){var pe=Array.prototype.slice.call(arguments,3);try{i.apply(o,pe)}catch(De){this.onError(De)}}var Vn=!1,Gn=null,rn=!1,sn=null,ci={onError:function(n){Vn=!0,Gn=n}};function Ji(n,i,o,c,d,m,T,k,j){Vn=!1,Gn=null,ei.apply(ci,arguments)}function pn(n,i,o,c,d,m,T,k,j){if(Ji.apply(this,arguments),Vn){if(Vn){var pe=Gn;Vn=!1,Gn=null}else throw Error(t(198));rn||(rn=!0,sn=pe)}}function on(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,i.flags&4098&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function mn(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ti(n){if(on(n)!==n)throw Error(t(188))}function D(n){var i=n.alternate;if(!i){if(i=on(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var d=o.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){o=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===o)return ti(d),n;if(m===c)return ti(d),i;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=d,c=m;else{for(var T=!1,k=d.child;k;){if(k===o){T=!0,o=d,c=m;break}if(k===c){T=!0,c=d,o=m;break}k=k.sibling}if(!T){for(k=m.child;k;){if(k===o){T=!0,o=m,c=d;break}if(k===c){T=!0,c=m,o=d;break}k=k.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function Q(n){return n=D(n),n!==null?ue(n):null}function ue(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ue(n);if(i!==null)return i;n=n.sibling}return null}var he=e.unstable_scheduleCallback,ee=e.unstable_cancelCallback,Oe=e.unstable_shouldYield,Xe=e.unstable_requestPaint,ze=e.unstable_now,it=e.unstable_getCurrentPriorityLevel,ut=e.unstable_ImmediatePriority,pt=e.unstable_UserBlockingPriority,rt=e.unstable_NormalPriority,Ct=e.unstable_LowPriority,Nt=e.unstable_IdlePriority,It=null,Ot=null;function At(n){if(Ot&&typeof Ot.onCommitFiberRoot=="function")try{Ot.onCommitFiberRoot(It,n,void 0,(n.current.flags&128)===128)}catch{}}var $e=Math.clz32?Math.clz32:Cn,kt=Math.log,Tt=Math.LN2;function Cn(n){return n>>>=0,n===0?32:31-(kt(n)/Tt|0)|0}var Wn=64,Vt=4194304;function Ei(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ft(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,T=o&268435455;if(T!==0){var k=T&~d;k!==0?c=Ei(k):(m&=T,m!==0&&(c=Ei(m)))}else T=o&~d,T!==0?c=Ei(T):m!==0&&(c=Ei(m));if(c===0)return 0;if(i!==0&&i!==c&&!(i&d)&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if(c&4&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-$e(i),d=1<<o,c|=n[o],i&=~d;return c}function ni(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function as(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var T=31-$e(m),k=1<<T,j=d[T];j===-1?(!(k&o)||k&c)&&(d[T]=ni(k,i)):j<=i&&(n.expiredLanes|=k),m&=~k}}function gn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Bi(){var n=Wn;return Wn<<=1,!(Wn&4194240)&&(Wn=64),n}function Mt(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Gt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-$e(i),n[i]=o}function ui(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var d=31-$e(o),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,o&=~m}}function Ar(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-$e(o),d=1<<c;d&i|n[c]&i&&(n[c]|=i),o&=~d}}var wt=0;function er(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Cr,Hi,Rr,br,Vi,tr=!1,Bs=[],Gi=null,Wi=null,ji=null,ls=new Map,cs=new Map,wi=[],Hs="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function us(n,i){switch(n){case"focusin":case"focusout":Gi=null;break;case"dragenter":case"dragleave":Wi=null;break;case"mouseover":case"mouseout":ji=null;break;case"pointerover":case"pointerout":ls.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":cs.delete(i.pointerId)}}function Pr(n,i,o,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=oa(i),i!==null&&Hi(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Ga(n,i,o,c,d){switch(i){case"focusin":return Gi=Pr(Gi,n,i,o,c,d),!0;case"dragenter":return Wi=Pr(Wi,n,i,o,c,d),!0;case"mouseover":return ji=Pr(ji,n,i,o,c,d),!0;case"pointerover":var m=d.pointerId;return ls.set(m,Pr(ls.get(m)||null,n,i,o,c,d)),!0;case"gotpointercapture":return m=d.pointerId,cs.set(m,Pr(cs.get(m)||null,n,i,o,c,d)),!0}return!1}function Lr(n){var i=hs(n.target);if(i!==null){var o=on(i);if(o!==null){if(i=o.tag,i===13){if(i=mn(o),i!==null){n.blockedOn=i,Vi(n.priority,function(){Rr(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ti(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Yo(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);K=c,o.target.dispatchEvent(c),K=null}else return i=oa(o),i!==null&&Hi(i),n.blockedOn=o,!1;i.shift()}return!0}function Vs(n,i,o){Ti(n)&&o.delete(i)}function jc(){tr=!1,Gi!==null&&Ti(Gi)&&(Gi=null),Wi!==null&&Ti(Wi)&&(Wi=null),ji!==null&&Ti(ji)&&(ji=null),ls.forEach(Vs),cs.forEach(Vs)}function Dr(n,i){n.blockedOn===i&&(n.blockedOn=null,tr||(tr=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,jc)))}function Nr(n){function i(d){return Dr(d,n)}if(0<Bs.length){Dr(Bs[0],n);for(var o=1;o<Bs.length;o++){var c=Bs[o];c.blockedOn===n&&(c.blockedOn=null)}}for(Gi!==null&&Dr(Gi,n),Wi!==null&&Dr(Wi,n),ji!==null&&Dr(ji,n),ls.forEach(i),cs.forEach(i),o=0;o<wi.length;o++)c=wi[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<wi.length&&(o=wi[0],o.blockedOn===null);)Lr(o),o.blockedOn===null&&wi.shift()}var fs=N.ReactCurrentBatchConfig,Gs=!0;function Xo(n,i,o,c){var d=wt,m=fs.transition;fs.transition=null;try{wt=1,$o(n,i,o,c)}finally{wt=d,fs.transition=m}}function Wa(n,i,o,c){var d=wt,m=fs.transition;fs.transition=null;try{wt=4,$o(n,i,o,c)}finally{wt=d,fs.transition=m}}function $o(n,i,o,c){if(Gs){var d=Yo(n,i,o,c);if(d===null)lu(n,i,c,ds,o),us(n,c);else if(Ga(d,n,i,o,c))c.stopPropagation();else if(us(n,c),i&4&&-1<Hs.indexOf(n)){for(;d!==null;){var m=oa(d);if(m!==null&&Cr(m),m=Yo(n,i,o,c),m===null&&lu(n,i,c,ds,o),m===d)break;d=m}d!==null&&c.stopPropagation()}else lu(n,i,c,null,o)}}var ds=null;function Yo(n,i,o,c){if(ds=null,n=ke(c),n=hs(n),n!==null)if(i=on(n),i===null)n=null;else if(o=i.tag,o===13){if(n=mn(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ds=n,null}function ja(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(it()){case ut:return 1;case pt:return 4;case rt:case Ct:return 16;case Nt:return 536870912;default:return 16}default:return 16}}var Ir=null,Xc=null,Xa=null;function Eh(){if(Xa)return Xa;var n,i=Xc,o=i.length,c,d="value"in Ir?Ir.value:Ir.textContent,m=d.length;for(n=0;n<o&&i[n]===d[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===d[m-c];c++);return Xa=d.slice(n,1<c?1-c:void 0)}function $a(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ya(){return!0}function wh(){return!1}function ii(n){function i(o,c,d,m,T){this._reactName=o,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(o=n[k],this[k]=o?o(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Ya:wh,this.isPropagationStopped=wh,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ya)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ya)},persist:function(){},isPersistent:Ya}),i}var Ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$c=ii(Ws),qo=q({},Ws,{view:0,detail:0}),$0=ii(qo),Yc,qc,Ko,qa=q({},qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ko&&(Ko&&n.type==="mousemove"?(Yc=n.screenX-Ko.screenX,qc=n.screenY-Ko.screenY):qc=Yc=0,Ko=n),Yc)},movementY:function(n){return"movementY"in n?n.movementY:qc}}),Th=ii(qa),Y0=q({},qa,{dataTransfer:0}),q0=ii(Y0),K0=q({},qo,{relatedTarget:0}),Kc=ii(K0),Z0=q({},Ws,{animationName:0,elapsedTime:0,pseudoElement:0}),Q0=ii(Z0),J0=q({},Ws,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ev=ii(J0),tv=q({},Ws,{data:0}),Ah=ii(tv),nv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=rv[n])?!!i[n]:!1}function Zc(){return sv}var ov=q({},qo,{key:function(n){if(n.key){var i=nv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=$a(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?iv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zc,charCode:function(n){return n.type==="keypress"?$a(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$a(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),av=ii(ov),lv=q({},qa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ch=ii(lv),cv=q({},qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zc}),uv=ii(cv),fv=q({},Ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),dv=ii(fv),hv=q({},qa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),pv=ii(hv),mv=[9,13,27,32],Qc=f&&"CompositionEvent"in window,Zo=null;f&&"documentMode"in document&&(Zo=document.documentMode);var gv=f&&"TextEvent"in window&&!Zo,Rh=f&&(!Qc||Zo&&8<Zo&&11>=Zo),bh=" ",Ph=!1;function Lh(n,i){switch(n){case"keyup":return mv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var js=!1;function vv(n,i){switch(n){case"compositionend":return Dh(i);case"keypress":return i.which!==32?null:(Ph=!0,bh);case"textInput":return n=i.data,n===bh&&Ph?null:n;default:return null}}function _v(n,i){if(js)return n==="compositionend"||!Qc&&Lh(n,i)?(n=Eh(),Xa=Xc=Ir=null,js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Rh&&i.locale!=="ko"?null:i.data;default:return null}}var xv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!xv[n.type]:i==="textarea"}function Ih(n,i,o,c){Qe(c),i=el(i,"onChange"),0<i.length&&(o=new $c("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var Qo=null,Jo=null;function yv(n){Qh(n,0)}function Ka(n){var i=Ks(n);if(qe(i))return n}function Sv(n,i){if(n==="change")return i}var Uh=!1;if(f){var Jc;if(f){var eu="oninput"in document;if(!eu){var Fh=document.createElement("div");Fh.setAttribute("oninput","return;"),eu=typeof Fh.oninput=="function"}Jc=eu}else Jc=!1;Uh=Jc&&(!document.documentMode||9<document.documentMode)}function Oh(){Qo&&(Qo.detachEvent("onpropertychange",kh),Jo=Qo=null)}function kh(n){if(n.propertyName==="value"&&Ka(Jo)){var i=[];Ih(i,Jo,n,ke(n)),Jt(yv,i)}}function Mv(n,i,o){n==="focusin"?(Oh(),Qo=i,Jo=o,Qo.attachEvent("onpropertychange",kh)):n==="focusout"&&Oh()}function Ev(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ka(Jo)}function wv(n,i){if(n==="click")return Ka(i)}function Tv(n,i){if(n==="input"||n==="change")return Ka(i)}function Av(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Ai=typeof Object.is=="function"?Object.is:Av;function ea(n,i){if(Ai(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var d=o[c];if(!h.call(i,d)||!Ai(n[d],i[d]))return!1}return!0}function zh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Bh(n,i){var o=zh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=zh(o)}}function Hh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Hh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Vh(){for(var n=window,i=V();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=V(n.document)}return i}function tu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Cv(n){var i=Vh(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Hh(o.ownerDocument.documentElement,o)){if(c!==null&&tu(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=o.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=Bh(o,m);var T=Bh(o,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Rv=f&&"documentMode"in document&&11>=document.documentMode,Xs=null,nu=null,ta=null,iu=!1;function Gh(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;iu||Xs==null||Xs!==V(c)||(c=Xs,"selectionStart"in c&&tu(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ta&&ea(ta,c)||(ta=c,c=el(nu,"onSelect"),0<c.length&&(i=new $c("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=Xs)))}function Za(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var $s={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionend:Za("Transition","TransitionEnd")},ru={},Wh={};f&&(Wh=document.createElement("div").style,"AnimationEvent"in window||(delete $s.animationend.animation,delete $s.animationiteration.animation,delete $s.animationstart.animation),"TransitionEvent"in window||delete $s.transitionend.transition);function Qa(n){if(ru[n])return ru[n];if(!$s[n])return n;var i=$s[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Wh)return ru[n]=i[o];return n}var jh=Qa("animationend"),Xh=Qa("animationiteration"),$h=Qa("animationstart"),Yh=Qa("transitionend"),qh=new Map,Kh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ur(n,i){qh.set(n,i),l(i,[n])}for(var su=0;su<Kh.length;su++){var ou=Kh[su],bv=ou.toLowerCase(),Pv=ou[0].toUpperCase()+ou.slice(1);Ur(bv,"on"+Pv)}Ur(jh,"onAnimationEnd"),Ur(Xh,"onAnimationIteration"),Ur($h,"onAnimationStart"),Ur("dblclick","onDoubleClick"),Ur("focusin","onFocus"),Ur("focusout","onBlur"),Ur(Yh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lv=new Set("cancel close invalid load scroll toggle".split(" ").concat(na));function Zh(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,pn(c,i,void 0,n),n.currentTarget=null}function Qh(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var T=c.length-1;0<=T;T--){var k=c[T],j=k.instance,pe=k.currentTarget;if(k=k.listener,j!==m&&d.isPropagationStopped())break e;Zh(d,k,pe),m=j}else for(T=0;T<c.length;T++){if(k=c[T],j=k.instance,pe=k.currentTarget,k=k.listener,j!==m&&d.isPropagationStopped())break e;Zh(d,k,pe),m=j}}}if(rn)throw n=sn,rn=!1,sn=null,n}function Wt(n,i){var o=i[pu];o===void 0&&(o=i[pu]=new Set);var c=n+"__bubble";o.has(c)||(Jh(i,n,2,!1),o.add(c))}function au(n,i,o){var c=0;i&&(c|=4),Jh(o,n,c,i)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function ia(n){if(!n[Ja]){n[Ja]=!0,r.forEach(function(o){o!=="selectionchange"&&(Lv.has(o)||au(o,!1,n),au(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ja]||(i[Ja]=!0,au("selectionchange",!1,i))}}function Jh(n,i,o,c){switch(ja(i)){case 1:var d=Xo;break;case 4:d=Wa;break;default:d=$o}o=d.bind(null,i,o,n),d=void 0,!Un||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,o,{capture:!0,passive:d}):n.addEventListener(i,o,!0):d!==void 0?n.addEventListener(i,o,{passive:d}):n.addEventListener(i,o,!1)}function lu(n,i,o,c,d){var m=c;if(!(i&1)&&!(i&2)&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var k=c.stateNode.containerInfo;if(k===d||k.nodeType===8&&k.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var j=T.tag;if((j===3||j===4)&&(j=T.stateNode.containerInfo,j===d||j.nodeType===8&&j.parentNode===d))return;T=T.return}for(;k!==null;){if(T=hs(k),T===null)return;if(j=T.tag,j===5||j===6){c=m=T;continue e}k=k.parentNode}}c=c.return}Jt(function(){var pe=m,De=ke(o),Ne=[];e:{var Le=qh.get(n);if(Le!==void 0){var Ke=$c,nt=n;switch(n){case"keypress":if($a(o)===0)break e;case"keydown":case"keyup":Ke=av;break;case"focusin":nt="focus",Ke=Kc;break;case"focusout":nt="blur",Ke=Kc;break;case"beforeblur":case"afterblur":Ke=Kc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ke=Th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ke=q0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ke=uv;break;case jh:case Xh:case $h:Ke=Q0;break;case Yh:Ke=dv;break;case"scroll":Ke=$0;break;case"wheel":Ke=pv;break;case"copy":case"cut":case"paste":Ke=ev;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ke=Ch}var ot=(i&4)!==0,tn=!ot&&n==="scroll",ae=ot?Le!==null?Le+"Capture":null:Le;ot=[];for(var Z=pe,fe;Z!==null;){fe=Z;var Fe=fe.stateNode;if(fe.tag===5&&Fe!==null&&(fe=Fe,ae!==null&&(Fe=Sn(Z,ae),Fe!=null&&ot.push(ra(Z,Fe,fe)))),tn)break;Z=Z.return}0<ot.length&&(Le=new Ke(Le,nt,null,o,De),Ne.push({event:Le,listeners:ot}))}}if(!(i&7)){e:{if(Le=n==="mouseover"||n==="pointerover",Ke=n==="mouseout"||n==="pointerout",Le&&o!==K&&(nt=o.relatedTarget||o.fromElement)&&(hs(nt)||nt[nr]))break e;if((Ke||Le)&&(Le=De.window===De?De:(Le=De.ownerDocument)?Le.defaultView||Le.parentWindow:window,Ke?(nt=o.relatedTarget||o.toElement,Ke=pe,nt=nt?hs(nt):null,nt!==null&&(tn=on(nt),nt!==tn||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ke=null,nt=pe),Ke!==nt)){if(ot=Th,Fe="onMouseLeave",ae="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(ot=Ch,Fe="onPointerLeave",ae="onPointerEnter",Z="pointer"),tn=Ke==null?Le:Ks(Ke),fe=nt==null?Le:Ks(nt),Le=new ot(Fe,Z+"leave",Ke,o,De),Le.target=tn,Le.relatedTarget=fe,Fe=null,hs(De)===pe&&(ot=new ot(ae,Z+"enter",nt,o,De),ot.target=fe,ot.relatedTarget=tn,Fe=ot),tn=Fe,Ke&&nt)t:{for(ot=Ke,ae=nt,Z=0,fe=ot;fe;fe=Ys(fe))Z++;for(fe=0,Fe=ae;Fe;Fe=Ys(Fe))fe++;for(;0<Z-fe;)ot=Ys(ot),Z--;for(;0<fe-Z;)ae=Ys(ae),fe--;for(;Z--;){if(ot===ae||ae!==null&&ot===ae.alternate)break t;ot=Ys(ot),ae=Ys(ae)}ot=null}else ot=null;Ke!==null&&ep(Ne,Le,Ke,ot,!1),nt!==null&&tn!==null&&ep(Ne,tn,nt,ot,!0)}}e:{if(Le=pe?Ks(pe):window,Ke=Le.nodeName&&Le.nodeName.toLowerCase(),Ke==="select"||Ke==="input"&&Le.type==="file")var at=Sv;else if(Nh(Le))if(Uh)at=Tv;else{at=Ev;var ft=Mv}else(Ke=Le.nodeName)&&Ke.toLowerCase()==="input"&&(Le.type==="checkbox"||Le.type==="radio")&&(at=wv);if(at&&(at=at(n,pe))){Ih(Ne,at,o,De);break e}ft&&ft(n,Le,pe),n==="focusout"&&(ft=Le._wrapperState)&&ft.controlled&&Le.type==="number"&&st(Le,"number",Le.value)}switch(ft=pe?Ks(pe):window,n){case"focusin":(Nh(ft)||ft.contentEditable==="true")&&(Xs=ft,nu=pe,ta=null);break;case"focusout":ta=nu=Xs=null;break;case"mousedown":iu=!0;break;case"contextmenu":case"mouseup":case"dragend":iu=!1,Gh(Ne,o,De);break;case"selectionchange":if(Rv)break;case"keydown":case"keyup":Gh(Ne,o,De)}var dt;if(Qc)e:{switch(n){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else js?Lh(n,o)&&(_t="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(_t="onCompositionStart");_t&&(Rh&&o.locale!=="ko"&&(js||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&js&&(dt=Eh()):(Ir=De,Xc="value"in Ir?Ir.value:Ir.textContent,js=!0)),ft=el(pe,_t),0<ft.length&&(_t=new Ah(_t,n,null,o,De),Ne.push({event:_t,listeners:ft}),dt?_t.data=dt:(dt=Dh(o),dt!==null&&(_t.data=dt)))),(dt=gv?vv(n,o):_v(n,o))&&(pe=el(pe,"onBeforeInput"),0<pe.length&&(De=new Ah("onBeforeInput","beforeinput",null,o,De),Ne.push({event:De,listeners:pe}),De.data=dt))}Qh(Ne,i)})}function ra(n,i,o){return{instance:n,listener:i,currentTarget:o}}function el(n,i){for(var o=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=Sn(n,o),m!=null&&c.unshift(ra(n,m,d)),m=Sn(n,i),m!=null&&c.push(ra(n,m,d))),n=n.return}return c}function Ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ep(n,i,o,c,d){for(var m=i._reactName,T=[];o!==null&&o!==c;){var k=o,j=k.alternate,pe=k.stateNode;if(j!==null&&j===c)break;k.tag===5&&pe!==null&&(k=pe,d?(j=Sn(o,m),j!=null&&T.unshift(ra(o,j,k))):d||(j=Sn(o,m),j!=null&&T.push(ra(o,j,k)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var Dv=/\r\n?/g,Nv=/\u0000|\uFFFD/g;function tp(n){return(typeof n=="string"?n:""+n).replace(Dv,`
`).replace(Nv,"")}function tl(n,i,o){if(i=tp(i),tp(n)!==i&&o)throw Error(t(425))}function nl(){}var cu=null,uu=null;function fu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var du=typeof setTimeout=="function"?setTimeout:void 0,Iv=typeof clearTimeout=="function"?clearTimeout:void 0,np=typeof Promise=="function"?Promise:void 0,Uv=typeof queueMicrotask=="function"?queueMicrotask:typeof np<"u"?function(n){return np.resolve(null).then(n).catch(Fv)}:du;function Fv(n){setTimeout(function(){throw n})}function hu(n,i){var o=i,c=0;do{var d=o.nextSibling;if(n.removeChild(o),d&&d.nodeType===8)if(o=d.data,o==="/$"){if(c===0){n.removeChild(d),Nr(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=d}while(o);Nr(i)}function Fr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function ip(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var qs=Math.random().toString(36).slice(2),Xi="__reactFiber$"+qs,sa="__reactProps$"+qs,nr="__reactContainer$"+qs,pu="__reactEvents$"+qs,Ov="__reactListeners$"+qs,kv="__reactHandles$"+qs;function hs(n){var i=n[Xi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[nr]||o[Xi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=ip(n);n!==null;){if(o=n[Xi])return o;n=ip(n)}return i}n=o,o=n.parentNode}return null}function oa(n){return n=n[Xi]||n[nr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ks(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function il(n){return n[sa]||null}var mu=[],Zs=-1;function Or(n){return{current:n}}function jt(n){0>Zs||(n.current=mu[Zs],mu[Zs]=null,Zs--)}function zt(n,i){Zs++,mu[Zs]=n.current,n.current=i}var kr={},Rn=Or(kr),jn=Or(!1),ps=kr;function Qs(n,i){var o=n.type.contextTypes;if(!o)return kr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in o)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Xn(n){return n=n.childContextTypes,n!=null}function rl(){jt(jn),jt(Rn)}function rp(n,i,o){if(Rn.current!==kr)throw Error(t(168));zt(Rn,i),zt(jn,o)}function sp(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,de(n)||"Unknown",d));return q({},o,c)}function sl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||kr,ps=Rn.current,zt(Rn,n),zt(jn,jn.current),!0}function op(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=sp(n,i,ps),c.__reactInternalMemoizedMergedChildContext=n,jt(jn),jt(Rn),zt(Rn,n)):jt(jn),zt(jn,o)}var ir=null,ol=!1,gu=!1;function ap(n){ir===null?ir=[n]:ir.push(n)}function zv(n){ol=!0,ap(n)}function zr(){if(!gu&&ir!==null){gu=!0;var n=0,i=wt;try{var o=ir;for(wt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}ir=null,ol=!1}catch(d){throw ir!==null&&(ir=ir.slice(n+1)),he(ut,zr),d}finally{wt=i,gu=!1}}return null}var Js=[],eo=0,al=null,ll=0,fi=[],di=0,ms=null,rr=1,sr="";function gs(n,i){Js[eo++]=ll,Js[eo++]=al,al=n,ll=i}function lp(n,i,o){fi[di++]=rr,fi[di++]=sr,fi[di++]=ms,ms=n;var c=rr;n=sr;var d=32-$e(c)-1;c&=~(1<<d),o+=1;var m=32-$e(i)+d;if(30<m){var T=d-d%5;m=(c&(1<<T)-1).toString(32),c>>=T,d-=T,rr=1<<32-$e(i)+d|o<<d|c,sr=m+n}else rr=1<<m|o<<d|c,sr=n}function vu(n){n.return!==null&&(gs(n,1),lp(n,1,0))}function _u(n){for(;n===al;)al=Js[--eo],Js[eo]=null,ll=Js[--eo],Js[eo]=null;for(;n===ms;)ms=fi[--di],fi[di]=null,sr=fi[--di],fi[di]=null,rr=fi[--di],fi[di]=null}var ri=null,si=null,Yt=!1,Ci=null;function cp(n,i){var o=gi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function up(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ri=n,si=Fr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ri=n,si=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=ms!==null?{id:rr,overflow:sr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=gi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,ri=n,si=null,!0):!1;default:return!1}}function xu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function yu(n){if(Yt){var i=si;if(i){var o=i;if(!up(n,i)){if(xu(n))throw Error(t(418));i=Fr(o.nextSibling);var c=ri;i&&up(n,i)?cp(c,o):(n.flags=n.flags&-4097|2,Yt=!1,ri=n)}}else{if(xu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,ri=n}}}function fp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function cl(n){if(n!==ri)return!1;if(!Yt)return fp(n),Yt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!fu(n.type,n.memoizedProps)),i&&(i=si)){if(xu(n))throw dp(),Error(t(418));for(;i;)cp(n,i),i=Fr(i.nextSibling)}if(fp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){si=Fr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}si=null}}else si=ri?Fr(n.stateNode.nextSibling):null;return!0}function dp(){for(var n=si;n;)n=Fr(n.nextSibling)}function to(){si=ri=null,Yt=!1}function Su(n){Ci===null?Ci=[n]:Ci.push(n)}var Bv=N.ReactCurrentBatchConfig;function aa(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(T){var k=d.refs;T===null?delete k[m]:k[m]=T},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function ul(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function hp(n){var i=n._init;return i(n._payload)}function pp(n){function i(ae,Z){if(n){var fe=ae.deletions;fe===null?(ae.deletions=[Z],ae.flags|=16):fe.push(Z)}}function o(ae,Z){if(!n)return null;for(;Z!==null;)i(ae,Z),Z=Z.sibling;return null}function c(ae,Z){for(ae=new Map;Z!==null;)Z.key!==null?ae.set(Z.key,Z):ae.set(Z.index,Z),Z=Z.sibling;return ae}function d(ae,Z){return ae=$r(ae,Z),ae.index=0,ae.sibling=null,ae}function m(ae,Z,fe){return ae.index=fe,n?(fe=ae.alternate,fe!==null?(fe=fe.index,fe<Z?(ae.flags|=2,Z):fe):(ae.flags|=2,Z)):(ae.flags|=1048576,Z)}function T(ae){return n&&ae.alternate===null&&(ae.flags|=2),ae}function k(ae,Z,fe,Fe){return Z===null||Z.tag!==6?(Z=hf(fe,ae.mode,Fe),Z.return=ae,Z):(Z=d(Z,fe),Z.return=ae,Z)}function j(ae,Z,fe,Fe){var at=fe.type;return at===I?De(ae,Z,fe.props.children,Fe,fe.key):Z!==null&&(Z.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===X&&hp(at)===Z.type)?(Fe=d(Z,fe.props),Fe.ref=aa(ae,Z,fe),Fe.return=ae,Fe):(Fe=Il(fe.type,fe.key,fe.props,null,ae.mode,Fe),Fe.ref=aa(ae,Z,fe),Fe.return=ae,Fe)}function pe(ae,Z,fe,Fe){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==fe.containerInfo||Z.stateNode.implementation!==fe.implementation?(Z=pf(fe,ae.mode,Fe),Z.return=ae,Z):(Z=d(Z,fe.children||[]),Z.return=ae,Z)}function De(ae,Z,fe,Fe,at){return Z===null||Z.tag!==7?(Z=ws(fe,ae.mode,Fe,at),Z.return=ae,Z):(Z=d(Z,fe),Z.return=ae,Z)}function Ne(ae,Z,fe){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=hf(""+Z,ae.mode,fe),Z.return=ae,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case O:return fe=Il(Z.type,Z.key,Z.props,null,ae.mode,fe),fe.ref=aa(ae,null,Z),fe.return=ae,fe;case B:return Z=pf(Z,ae.mode,fe),Z.return=ae,Z;case X:var Fe=Z._init;return Ne(ae,Fe(Z._payload),fe)}if(U(Z)||ge(Z))return Z=ws(Z,ae.mode,fe,null),Z.return=ae,Z;ul(ae,Z)}return null}function Le(ae,Z,fe,Fe){var at=Z!==null?Z.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return at!==null?null:k(ae,Z,""+fe,Fe);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case O:return fe.key===at?j(ae,Z,fe,Fe):null;case B:return fe.key===at?pe(ae,Z,fe,Fe):null;case X:return at=fe._init,Le(ae,Z,at(fe._payload),Fe)}if(U(fe)||ge(fe))return at!==null?null:De(ae,Z,fe,Fe,null);ul(ae,fe)}return null}function Ke(ae,Z,fe,Fe,at){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ae=ae.get(fe)||null,k(Z,ae,""+Fe,at);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case O:return ae=ae.get(Fe.key===null?fe:Fe.key)||null,j(Z,ae,Fe,at);case B:return ae=ae.get(Fe.key===null?fe:Fe.key)||null,pe(Z,ae,Fe,at);case X:var ft=Fe._init;return Ke(ae,Z,fe,ft(Fe._payload),at)}if(U(Fe)||ge(Fe))return ae=ae.get(fe)||null,De(Z,ae,Fe,at,null);ul(Z,Fe)}return null}function nt(ae,Z,fe,Fe){for(var at=null,ft=null,dt=Z,_t=Z=0,xn=null;dt!==null&&_t<fe.length;_t++){dt.index>_t?(xn=dt,dt=null):xn=dt.sibling;var bt=Le(ae,dt,fe[_t],Fe);if(bt===null){dt===null&&(dt=xn);break}n&&dt&&bt.alternate===null&&i(ae,dt),Z=m(bt,Z,_t),ft===null?at=bt:ft.sibling=bt,ft=bt,dt=xn}if(_t===fe.length)return o(ae,dt),Yt&&gs(ae,_t),at;if(dt===null){for(;_t<fe.length;_t++)dt=Ne(ae,fe[_t],Fe),dt!==null&&(Z=m(dt,Z,_t),ft===null?at=dt:ft.sibling=dt,ft=dt);return Yt&&gs(ae,_t),at}for(dt=c(ae,dt);_t<fe.length;_t++)xn=Ke(dt,ae,_t,fe[_t],Fe),xn!==null&&(n&&xn.alternate!==null&&dt.delete(xn.key===null?_t:xn.key),Z=m(xn,Z,_t),ft===null?at=xn:ft.sibling=xn,ft=xn);return n&&dt.forEach(function(Yr){return i(ae,Yr)}),Yt&&gs(ae,_t),at}function ot(ae,Z,fe,Fe){var at=ge(fe);if(typeof at!="function")throw Error(t(150));if(fe=at.call(fe),fe==null)throw Error(t(151));for(var ft=at=null,dt=Z,_t=Z=0,xn=null,bt=fe.next();dt!==null&&!bt.done;_t++,bt=fe.next()){dt.index>_t?(xn=dt,dt=null):xn=dt.sibling;var Yr=Le(ae,dt,bt.value,Fe);if(Yr===null){dt===null&&(dt=xn);break}n&&dt&&Yr.alternate===null&&i(ae,dt),Z=m(Yr,Z,_t),ft===null?at=Yr:ft.sibling=Yr,ft=Yr,dt=xn}if(bt.done)return o(ae,dt),Yt&&gs(ae,_t),at;if(dt===null){for(;!bt.done;_t++,bt=fe.next())bt=Ne(ae,bt.value,Fe),bt!==null&&(Z=m(bt,Z,_t),ft===null?at=bt:ft.sibling=bt,ft=bt);return Yt&&gs(ae,_t),at}for(dt=c(ae,dt);!bt.done;_t++,bt=fe.next())bt=Ke(dt,ae,_t,bt.value,Fe),bt!==null&&(n&&bt.alternate!==null&&dt.delete(bt.key===null?_t:bt.key),Z=m(bt,Z,_t),ft===null?at=bt:ft.sibling=bt,ft=bt);return n&&dt.forEach(function(x_){return i(ae,x_)}),Yt&&gs(ae,_t),at}function tn(ae,Z,fe,Fe){if(typeof fe=="object"&&fe!==null&&fe.type===I&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case O:e:{for(var at=fe.key,ft=Z;ft!==null;){if(ft.key===at){if(at=fe.type,at===I){if(ft.tag===7){o(ae,ft.sibling),Z=d(ft,fe.props.children),Z.return=ae,ae=Z;break e}}else if(ft.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===X&&hp(at)===ft.type){o(ae,ft.sibling),Z=d(ft,fe.props),Z.ref=aa(ae,ft,fe),Z.return=ae,ae=Z;break e}o(ae,ft);break}else i(ae,ft);ft=ft.sibling}fe.type===I?(Z=ws(fe.props.children,ae.mode,Fe,fe.key),Z.return=ae,ae=Z):(Fe=Il(fe.type,fe.key,fe.props,null,ae.mode,Fe),Fe.ref=aa(ae,Z,fe),Fe.return=ae,ae=Fe)}return T(ae);case B:e:{for(ft=fe.key;Z!==null;){if(Z.key===ft)if(Z.tag===4&&Z.stateNode.containerInfo===fe.containerInfo&&Z.stateNode.implementation===fe.implementation){o(ae,Z.sibling),Z=d(Z,fe.children||[]),Z.return=ae,ae=Z;break e}else{o(ae,Z);break}else i(ae,Z);Z=Z.sibling}Z=pf(fe,ae.mode,Fe),Z.return=ae,ae=Z}return T(ae);case X:return ft=fe._init,tn(ae,Z,ft(fe._payload),Fe)}if(U(fe))return nt(ae,Z,fe,Fe);if(ge(fe))return ot(ae,Z,fe,Fe);ul(ae,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,Z!==null&&Z.tag===6?(o(ae,Z.sibling),Z=d(Z,fe),Z.return=ae,ae=Z):(o(ae,Z),Z=hf(fe,ae.mode,Fe),Z.return=ae,ae=Z),T(ae)):o(ae,Z)}return tn}var no=pp(!0),mp=pp(!1),fl=Or(null),dl=null,io=null,Mu=null;function Eu(){Mu=io=dl=null}function wu(n){var i=fl.current;jt(fl),n._currentValue=i}function Tu(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function ro(n,i){dl=n,Mu=io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&i&&($n=!0),n.firstContext=null)}function hi(n){var i=n._currentValue;if(Mu!==n)if(n={context:n,memoizedValue:i,next:null},io===null){if(dl===null)throw Error(t(308));io=n,dl.dependencies={lanes:0,firstContext:n}}else io=io.next=n;return i}var vs=null;function Au(n){vs===null?vs=[n]:vs.push(n)}function gp(n,i,o,c){var d=i.interleaved;return d===null?(o.next=o,Au(i)):(o.next=d.next,d.next=o),i.interleaved=o,or(n,c)}function or(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Br=!1;function Cu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ar(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Hr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,Rt&2){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,or(n,o)}return d=c.interleaved,d===null?(i.next=i,Au(c)):(i.next=d.next,d.next=i),c.interleaved=i,or(n,o)}function hl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Ar(n,o)}}function _p(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var d=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?d=m=T:m=m.next=T,o=o.next}while(o!==null);m===null?d=m=i:m=m.next=i}else d=m=i;o={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function pl(n,i,o,c){var d=n.updateQueue;Br=!1;var m=d.firstBaseUpdate,T=d.lastBaseUpdate,k=d.shared.pending;if(k!==null){d.shared.pending=null;var j=k,pe=j.next;j.next=null,T===null?m=pe:T.next=pe,T=j;var De=n.alternate;De!==null&&(De=De.updateQueue,k=De.lastBaseUpdate,k!==T&&(k===null?De.firstBaseUpdate=pe:k.next=pe,De.lastBaseUpdate=j))}if(m!==null){var Ne=d.baseState;T=0,De=pe=j=null,k=m;do{var Le=k.lane,Ke=k.eventTime;if((c&Le)===Le){De!==null&&(De=De.next={eventTime:Ke,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var nt=n,ot=k;switch(Le=i,Ke=o,ot.tag){case 1:if(nt=ot.payload,typeof nt=="function"){Ne=nt.call(Ke,Ne,Le);break e}Ne=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=ot.payload,Le=typeof nt=="function"?nt.call(Ke,Ne,Le):nt,Le==null)break e;Ne=q({},Ne,Le);break e;case 2:Br=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Le=d.effects,Le===null?d.effects=[k]:Le.push(k))}else Ke={eventTime:Ke,lane:Le,tag:k.tag,payload:k.payload,callback:k.callback,next:null},De===null?(pe=De=Ke,j=Ne):De=De.next=Ke,T|=Le;if(k=k.next,k===null){if(k=d.shared.pending,k===null)break;Le=k,k=Le.next,Le.next=null,d.lastBaseUpdate=Le,d.shared.pending=null}}while(!0);if(De===null&&(j=Ne),d.baseState=j,d.firstBaseUpdate=pe,d.lastBaseUpdate=De,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);ys|=T,n.lanes=T,n.memoizedState=Ne}}function xp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=o,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var la={},$i=Or(la),ca=Or(la),ua=Or(la);function _s(n){if(n===la)throw Error(t(174));return n}function Ru(n,i){switch(zt(ua,i),zt(ca,n),zt($i,la),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ye(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ye(i,n)}jt($i),zt($i,i)}function so(){jt($i),jt(ca),jt(ua)}function yp(n){_s(ua.current);var i=_s($i.current),o=ye(i,n.type);i!==o&&(zt(ca,n),zt($i,o))}function bu(n){ca.current===n&&(jt($i),jt(ca))}var Kt=Or(0);function ml(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if(i.flags&128)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Pu=[];function Lu(){for(var n=0;n<Pu.length;n++)Pu[n]._workInProgressVersionPrimary=null;Pu.length=0}var gl=N.ReactCurrentDispatcher,Du=N.ReactCurrentBatchConfig,xs=0,Zt=null,un=null,vn=null,vl=!1,fa=!1,da=0,Hv=0;function bn(){throw Error(t(321))}function Nu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!Ai(n[o],i[o]))return!1;return!0}function Iu(n,i,o,c,d,m){if(xs=m,Zt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,gl.current=n===null||n.memoizedState===null?jv:Xv,n=o(c,d),fa){m=0;do{if(fa=!1,da=0,25<=m)throw Error(t(301));m+=1,vn=un=null,i.updateQueue=null,gl.current=$v,n=o(c,d)}while(fa)}if(gl.current=yl,i=un!==null&&un.next!==null,xs=0,vn=un=Zt=null,vl=!1,i)throw Error(t(300));return n}function Uu(){var n=da!==0;return da=0,n}function Yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Zt.memoizedState=vn=n:vn=vn.next=n,vn}function pi(){if(un===null){var n=Zt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var i=vn===null?Zt.memoizedState:vn.next;if(i!==null)vn=i,un=n;else{if(n===null)throw Error(t(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},vn===null?Zt.memoizedState=vn=n:vn=vn.next=n}return vn}function ha(n,i){return typeof i=="function"?i(n):i}function Fu(n){var i=pi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=un,d=c.baseQueue,m=o.pending;if(m!==null){if(d!==null){var T=d.next;d.next=m.next,m.next=T}c.baseQueue=d=m,o.pending=null}if(d!==null){m=d.next,c=c.baseState;var k=T=null,j=null,pe=m;do{var De=pe.lane;if((xs&De)===De)j!==null&&(j=j.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),c=pe.hasEagerState?pe.eagerState:n(c,pe.action);else{var Ne={lane:De,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};j===null?(k=j=Ne,T=c):j=j.next=Ne,Zt.lanes|=De,ys|=De}pe=pe.next}while(pe!==null&&pe!==m);j===null?T=c:j.next=k,Ai(c,i.memoizedState)||($n=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=j,o.lastRenderedState=c}if(n=o.interleaved,n!==null){d=n;do m=d.lane,Zt.lanes|=m,ys|=m,d=d.next;while(d!==n)}else d===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Ou(n){var i=pi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,d=o.pending,m=i.memoizedState;if(d!==null){o.pending=null;var T=d=d.next;do m=n(m,T.action),T=T.next;while(T!==d);Ai(m,i.memoizedState)||($n=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,c]}function Sp(){}function Mp(n,i){var o=Zt,c=pi(),d=i(),m=!Ai(c.memoizedState,d);if(m&&(c.memoizedState=d,$n=!0),c=c.queue,ku(Tp.bind(null,o,c,n),[n]),c.getSnapshot!==i||m||vn!==null&&vn.memoizedState.tag&1){if(o.flags|=2048,pa(9,wp.bind(null,o,c,d,i),void 0,null),_n===null)throw Error(t(349));xs&30||Ep(o,i,d)}return d}function Ep(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function wp(n,i,o,c){i.value=o,i.getSnapshot=c,Ap(i)&&Cp(n)}function Tp(n,i,o){return o(function(){Ap(i)&&Cp(n)})}function Ap(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!Ai(n,o)}catch{return!0}}function Cp(n){var i=or(n,1);i!==null&&Li(i,n,1,-1)}function Rp(n){var i=Yi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:n},i.queue=n,n=n.dispatch=Wv.bind(null,Zt,n),[i.memoizedState,n]}function pa(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function bp(){return pi().memoizedState}function _l(n,i,o,c){var d=Yi();Zt.flags|=n,d.memoizedState=pa(1|i,o,void 0,c===void 0?null:c)}function xl(n,i,o,c){var d=pi();c=c===void 0?null:c;var m=void 0;if(un!==null){var T=un.memoizedState;if(m=T.destroy,c!==null&&Nu(c,T.deps)){d.memoizedState=pa(i,o,m,c);return}}Zt.flags|=n,d.memoizedState=pa(1|i,o,m,c)}function Pp(n,i){return _l(8390656,8,n,i)}function ku(n,i){return xl(2048,8,n,i)}function Lp(n,i){return xl(4,2,n,i)}function Dp(n,i){return xl(4,4,n,i)}function Np(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ip(n,i,o){return o=o!=null?o.concat([n]):null,xl(4,4,Np.bind(null,i,n),o)}function zu(){}function Up(n,i){var o=pi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Nu(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Fp(n,i){var o=pi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Nu(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Op(n,i,o){return xs&21?(Ai(o,i)||(o=Bi(),Zt.lanes|=o,ys|=o,n.baseState=!0),i):(n.baseState&&(n.baseState=!1,$n=!0),n.memoizedState=o)}function Vv(n,i){var o=wt;wt=o!==0&&4>o?o:4,n(!0);var c=Du.transition;Du.transition={};try{n(!1),i()}finally{wt=o,Du.transition=c}}function kp(){return pi().memoizedState}function Gv(n,i,o){var c=jr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},zp(n))Bp(i,o);else if(o=gp(n,i,o,c),o!==null){var d=On();Li(o,n,c,d),Hp(o,i,c)}}function Wv(n,i,o){var c=jr(n),d={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(zp(n))Bp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var T=i.lastRenderedState,k=m(T,o);if(d.hasEagerState=!0,d.eagerState=k,Ai(k,T)){var j=i.interleaved;j===null?(d.next=d,Au(i)):(d.next=j.next,j.next=d),i.interleaved=d;return}}catch{}finally{}o=gp(n,i,d,c),o!==null&&(d=On(),Li(o,n,c,d),Hp(o,i,c))}}function zp(n){var i=n.alternate;return n===Zt||i!==null&&i===Zt}function Bp(n,i){fa=vl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Hp(n,i,o){if(o&4194240){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Ar(n,o)}}var yl={readContext:hi,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},jv={readContext:hi,useCallback:function(n,i){return Yi().memoizedState=[n,i===void 0?null:i],n},useContext:hi,useEffect:Pp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,_l(4194308,4,Np.bind(null,i,n),o)},useLayoutEffect:function(n,i){return _l(4194308,4,n,i)},useInsertionEffect:function(n,i){return _l(4,2,n,i)},useMemo:function(n,i){var o=Yi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Yi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Gv.bind(null,Zt,n),[c.memoizedState,n]},useRef:function(n){var i=Yi();return n={current:n},i.memoizedState=n},useState:Rp,useDebugValue:zu,useDeferredValue:function(n){return Yi().memoizedState=n},useTransition:function(){var n=Rp(!1),i=n[0];return n=Vv.bind(null,n[1]),Yi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Zt,d=Yi();if(Yt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),_n===null)throw Error(t(349));xs&30||Ep(c,i,o)}d.memoizedState=o;var m={value:o,getSnapshot:i};return d.queue=m,Pp(Tp.bind(null,c,m,n),[n]),c.flags|=2048,pa(9,wp.bind(null,c,m,o,i),void 0,null),o},useId:function(){var n=Yi(),i=_n.identifierPrefix;if(Yt){var o=sr,c=rr;o=(c&~(1<<32-$e(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=da++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Hv++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Xv={readContext:hi,useCallback:Up,useContext:hi,useEffect:ku,useImperativeHandle:Ip,useInsertionEffect:Lp,useLayoutEffect:Dp,useMemo:Fp,useReducer:Fu,useRef:bp,useState:function(){return Fu(ha)},useDebugValue:zu,useDeferredValue:function(n){var i=pi();return Op(i,un.memoizedState,n)},useTransition:function(){var n=Fu(ha)[0],i=pi().memoizedState;return[n,i]},useMutableSource:Sp,useSyncExternalStore:Mp,useId:kp,unstable_isNewReconciler:!1},$v={readContext:hi,useCallback:Up,useContext:hi,useEffect:ku,useImperativeHandle:Ip,useInsertionEffect:Lp,useLayoutEffect:Dp,useMemo:Fp,useReducer:Ou,useRef:bp,useState:function(){return Ou(ha)},useDebugValue:zu,useDeferredValue:function(n){var i=pi();return un===null?i.memoizedState=n:Op(i,un.memoizedState,n)},useTransition:function(){var n=Ou(ha)[0],i=pi().memoizedState;return[n,i]},useMutableSource:Sp,useSyncExternalStore:Mp,useId:kp,unstable_isNewReconciler:!1};function Ri(n,i){if(n&&n.defaultProps){i=q({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Bu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:q({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Sl={isMounted:function(n){return(n=n._reactInternals)?on(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=On(),d=jr(n),m=ar(c,d);m.payload=i,o!=null&&(m.callback=o),i=Hr(n,m,d),i!==null&&(Li(i,n,d,c),hl(i,n,d))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=On(),d=jr(n),m=ar(c,d);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=Hr(n,m,d),i!==null&&(Li(i,n,d,c),hl(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=On(),c=jr(n),d=ar(o,c);d.tag=2,i!=null&&(d.callback=i),i=Hr(n,d,c),i!==null&&(Li(i,n,c,o),hl(i,n,c))}};function Vp(n,i,o,c,d,m,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,T):i.prototype&&i.prototype.isPureReactComponent?!ea(o,c)||!ea(d,m):!0}function Gp(n,i,o){var c=!1,d=kr,m=i.contextType;return typeof m=="object"&&m!==null?m=hi(m):(d=Xn(i)?ps:Rn.current,c=i.contextTypes,m=(c=c!=null)?Qs(n,d):kr),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Sl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function Wp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Sl.enqueueReplaceState(i,i.state,null)}function Hu(n,i,o,c){var d=n.stateNode;d.props=o,d.state=n.memoizedState,d.refs={},Cu(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=hi(m):(m=Xn(i)?ps:Rn.current,d.context=Qs(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Bu(n,i,m,o),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Sl.enqueueReplaceState(d,d.state,null),pl(n,o,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function oo(n,i){try{var o="",c=i;do o+=re(c),c=c.return;while(c);var d=o}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Vu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Gu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var Yv=typeof WeakMap=="function"?WeakMap:Map;function jp(n,i,o){o=ar(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Rl||(Rl=!0,sf=c),Gu(n,i)},o}function Xp(n,i,o){o=ar(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;o.payload=function(){return c(d)},o.callback=function(){Gu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Gu(n,i),typeof c!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function $p(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new Yv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(o)||(d.add(o),n=l_.bind(null,n,i,o),i.then(n,n))}function Yp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function qp(n,i,o,c,d){return n.mode&1?(n.flags|=65536,n.lanes=d,n):(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=ar(-1,1),i.tag=2,Hr(o,i,1))),o.lanes|=1),n)}var qv=N.ReactCurrentOwner,$n=!1;function Fn(n,i,o,c){i.child=n===null?mp(i,null,o,c):no(i,n.child,o,c)}function Kp(n,i,o,c,d){o=o.render;var m=i.ref;return ro(i,d),c=Iu(n,i,o,c,m,d),o=Uu(),n!==null&&!$n?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,lr(n,i,d)):(Yt&&o&&vu(i),i.flags|=1,Fn(n,i,c,d),i.child)}function Zp(n,i,o,c,d){if(n===null){var m=o.type;return typeof m=="function"&&!df(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,Qp(n,i,m,c,d)):(n=Il(o.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,!(n.lanes&d)){var T=m.memoizedProps;if(o=o.compare,o=o!==null?o:ea,o(T,c)&&n.ref===i.ref)return lr(n,i,d)}return i.flags|=1,n=$r(m,c),n.ref=i.ref,n.return=i,i.child=n}function Qp(n,i,o,c,d){if(n!==null){var m=n.memoizedProps;if(ea(m,c)&&n.ref===i.ref)if($n=!1,i.pendingProps=c=m,(n.lanes&d)!==0)n.flags&131072&&($n=!0);else return i.lanes=n.lanes,lr(n,i,d)}return Wu(n,i,o,c,d)}function Jp(n,i,o){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if(!(i.mode&1))i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(lo,oi),oi|=o;else{if(!(o&1073741824))return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(lo,oi),oi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,zt(lo,oi),oi|=c}else m!==null?(c=m.baseLanes|o,i.memoizedState=null):c=o,zt(lo,oi),oi|=c;return Fn(n,i,d,o),i.child}function em(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Wu(n,i,o,c,d){var m=Xn(o)?ps:Rn.current;return m=Qs(i,m),ro(i,d),o=Iu(n,i,o,c,m,d),c=Uu(),n!==null&&!$n?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,lr(n,i,d)):(Yt&&c&&vu(i),i.flags|=1,Fn(n,i,o,d),i.child)}function tm(n,i,o,c,d){if(Xn(o)){var m=!0;sl(i)}else m=!1;if(ro(i,d),i.stateNode===null)El(n,i),Gp(i,o,c),Hu(i,o,c,d),c=!0;else if(n===null){var T=i.stateNode,k=i.memoizedProps;T.props=k;var j=T.context,pe=o.contextType;typeof pe=="object"&&pe!==null?pe=hi(pe):(pe=Xn(o)?ps:Rn.current,pe=Qs(i,pe));var De=o.getDerivedStateFromProps,Ne=typeof De=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ne||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==c||j!==pe)&&Wp(i,T,c,pe),Br=!1;var Le=i.memoizedState;T.state=Le,pl(i,c,T,d),j=i.memoizedState,k!==c||Le!==j||jn.current||Br?(typeof De=="function"&&(Bu(i,o,De,c),j=i.memoizedState),(k=Br||Vp(i,o,k,c,Le,j,pe))?(Ne||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=j),T.props=c,T.state=j,T.context=pe,c=k):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,vp(n,i),k=i.memoizedProps,pe=i.type===i.elementType?k:Ri(i.type,k),T.props=pe,Ne=i.pendingProps,Le=T.context,j=o.contextType,typeof j=="object"&&j!==null?j=hi(j):(j=Xn(o)?ps:Rn.current,j=Qs(i,j));var Ke=o.getDerivedStateFromProps;(De=typeof Ke=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==Ne||Le!==j)&&Wp(i,T,c,j),Br=!1,Le=i.memoizedState,T.state=Le,pl(i,c,T,d);var nt=i.memoizedState;k!==Ne||Le!==nt||jn.current||Br?(typeof Ke=="function"&&(Bu(i,o,Ke,c),nt=i.memoizedState),(pe=Br||Vp(i,o,pe,c,Le,nt,j)||!1)?(De||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,nt,j),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,nt,j)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Le===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Le===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=nt),T.props=c,T.state=nt,T.context=j,c=pe):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Le===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Le===n.memoizedState||(i.flags|=1024),c=!1)}return ju(n,i,o,c,m,d)}function ju(n,i,o,c,d,m){em(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&op(i,o,!1),lr(n,i,m);c=i.stateNode,qv.current=i;var k=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=no(i,n.child,null,m),i.child=no(i,null,k,m)):Fn(n,i,k,m),i.memoizedState=c.state,d&&op(i,o,!0),i.child}function nm(n){var i=n.stateNode;i.pendingContext?rp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&rp(n,i.context,!1),Ru(n,i.containerInfo)}function im(n,i,o,c,d){return to(),Su(d),i.flags|=256,Fn(n,i,o,c),i.child}var Xu={dehydrated:null,treeContext:null,retryLane:0};function $u(n){return{baseLanes:n,cachePool:null,transitions:null}}function rm(n,i,o){var c=i.pendingProps,d=Kt.current,m=!1,T=(i.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(d&2)!==0),k?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),zt(Kt,d&1),n===null)return yu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(i.mode&1?n.data==="$!"?i.lanes=8:i.lanes=1073741824:i.lanes=1,null):(T=c.children,n=c.fallback,m?(c=i.mode,m=i.child,T={mode:"hidden",children:T},!(c&1)&&m!==null?(m.childLanes=0,m.pendingProps=T):m=Ul(T,c,0,null),n=ws(n,c,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=$u(o),i.memoizedState=Xu,n):Yu(i,T));if(d=n.memoizedState,d!==null&&(k=d.dehydrated,k!==null))return Kv(n,i,T,c,k,d,o);if(m){m=c.fallback,T=i.mode,d=n.child,k=d.sibling;var j={mode:"hidden",children:c.children};return!(T&1)&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=j,i.deletions=null):(c=$r(d,j),c.subtreeFlags=d.subtreeFlags&14680064),k!==null?m=$r(k,m):(m=ws(m,T,o,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,T=n.child.memoizedState,T=T===null?$u(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},m.memoizedState=T,m.childLanes=n.childLanes&~o,i.memoizedState=Xu,c}return m=n.child,n=m.sibling,c=$r(m,{mode:"visible",children:c.children}),!(i.mode&1)&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Yu(n,i){return i=Ul({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ml(n,i,o,c){return c!==null&&Su(c),no(i,n.child,null,o),n=Yu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Kv(n,i,o,c,d,m,T){if(o)return i.flags&256?(i.flags&=-257,c=Vu(Error(t(422))),Ml(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=Ul({mode:"visible",children:c.children},d,0,null),m=ws(m,d,T,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,i.mode&1&&no(i,n.child,null,T),i.child.memoizedState=$u(T),i.memoizedState=Xu,m);if(!(i.mode&1))return Ml(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var k=c.dgst;return c=k,m=Error(t(419)),c=Vu(m,c,void 0),Ml(n,i,T,c)}if(k=(T&n.childLanes)!==0,$n||k){if(c=_n,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=d&(c.suspendedLanes|T)?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,or(n,d),Li(c,n,d,-1))}return ff(),c=Vu(Error(t(421))),Ml(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=c_.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,si=Fr(d.nextSibling),ri=i,Yt=!0,Ci=null,n!==null&&(fi[di++]=rr,fi[di++]=sr,fi[di++]=ms,rr=n.id,sr=n.overflow,ms=i),i=Yu(i,c.children),i.flags|=4096,i)}function sm(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Tu(n.return,i,o)}function qu(n,i,o,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=d)}function om(n,i,o){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Fn(n,i,c.children,o),c=Kt.current,c&2)c=c&1|2,i.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&sm(n,o,i);else if(n.tag===19)sm(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Kt,c),!(i.mode&1))i.memoizedState=null;else switch(d){case"forwards":for(o=i.child,d=null;o!==null;)n=o.alternate,n!==null&&ml(n)===null&&(d=o),o=o.sibling;o=d,o===null?(d=i.child,i.child=null):(d=o.sibling,o.sibling=null),qu(i,!1,d,o,m);break;case"backwards":for(o=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&ml(n)===null){i.child=d;break}n=d.sibling,d.sibling=o,o=d,d=n}qu(i,!0,o,null,m);break;case"together":qu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function El(n,i){!(i.mode&1)&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function lr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),ys|=i.lanes,!(o&i.childLanes))return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=$r(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=$r(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Zv(n,i,o){switch(i.tag){case 3:nm(i),to();break;case 5:yp(i);break;case 1:Xn(i.type)&&sl(i);break;case 4:Ru(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;zt(fl,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Kt,Kt.current&1),i.flags|=128,null):o&i.child.childLanes?rm(n,i,o):(zt(Kt,Kt.current&1),n=lr(n,i,o),n!==null?n.sibling:null);zt(Kt,Kt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,n.flags&128){if(c)return om(n,i,o);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),zt(Kt,Kt.current),c)break;return null;case 22:case 23:return i.lanes=0,Jp(n,i,o)}return lr(n,i,o)}var am,Ku,lm,cm;am=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ku=function(){},lm=function(n,i,o,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,_s($i.current);var m=null;switch(o){case"input":d=St(n,d),c=St(n,c),m=[];break;case"select":d=q({},d,{value:void 0}),c=q({},c,{value:void 0}),m=[];break;case"textarea":d=ne(n,d),c=ne(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=nl)}we(o,c);var T;o=null;for(pe in d)if(!c.hasOwnProperty(pe)&&d.hasOwnProperty(pe)&&d[pe]!=null)if(pe==="style"){var k=d[pe];for(T in k)k.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(a.hasOwnProperty(pe)?m||(m=[]):(m=m||[]).push(pe,null));for(pe in c){var j=c[pe];if(k=d?.[pe],c.hasOwnProperty(pe)&&j!==k&&(j!=null||k!=null))if(pe==="style")if(k){for(T in k)!k.hasOwnProperty(T)||j&&j.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in j)j.hasOwnProperty(T)&&k[T]!==j[T]&&(o||(o={}),o[T]=j[T])}else o||(m||(m=[]),m.push(pe,o)),o=j;else pe==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,k=k?k.__html:void 0,j!=null&&k!==j&&(m=m||[]).push(pe,j)):pe==="children"?typeof j!="string"&&typeof j!="number"||(m=m||[]).push(pe,""+j):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(a.hasOwnProperty(pe)?(j!=null&&pe==="onScroll"&&Wt("scroll",n),m||k===j||(m=[])):(m=m||[]).push(pe,j))}o&&(m=m||[]).push("style",o);var pe=m;(i.updateQueue=pe)&&(i.flags|=4)}},cm=function(n,i,o,c){o!==c&&(i.flags|=4)};function ma(n,i){if(!Yt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Pn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function Qv(n,i,o){var c=i.pendingProps;switch(_u(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(i),null;case 1:return Xn(i.type)&&rl(),Pn(i),null;case 3:return c=i.stateNode,so(),jt(jn),jt(Rn),Lu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(cl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&!(i.flags&256)||(i.flags|=1024,Ci!==null&&(lf(Ci),Ci=null))),Ku(n,i),Pn(i),null;case 5:bu(i);var d=_s(ua.current);if(o=i.type,n!==null&&i.stateNode!=null)lm(n,i,o,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Pn(i),null}if(n=_s($i.current),cl(i)){c=i.stateNode,o=i.type;var m=i.memoizedProps;switch(c[Xi]=i,c[sa]=m,n=(i.mode&1)!==0,o){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(d=0;d<na.length;d++)Wt(na[d],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":lt(c,m),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Wt("invalid",c);break;case"textarea":xe(c,m),Wt("invalid",c)}we(o,m),d=null;for(var T in m)if(m.hasOwnProperty(T)){var k=m[T];T==="children"?typeof k=="string"?c.textContent!==k&&(m.suppressHydrationWarning!==!0&&tl(c.textContent,k,n),d=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&tl(c.textContent,k,n),d=["children",""+k]):a.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&Wt("scroll",c)}switch(o){case"input":Ye(c),mt(c,m,!0);break;case"textarea":Ye(c),Me(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=nl)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Je(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Xi]=i,n[sa]=c,am(n,i,!1,!1),i.stateNode=n;e:{switch(T=tt(o,c),o){case"dialog":Wt("cancel",n),Wt("close",n),d=c;break;case"iframe":case"object":case"embed":Wt("load",n),d=c;break;case"video":case"audio":for(d=0;d<na.length;d++)Wt(na[d],n);d=c;break;case"source":Wt("error",n),d=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),d=c;break;case"details":Wt("toggle",n),d=c;break;case"input":lt(n,c),d=St(n,c),Wt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=q({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":xe(n,c),d=ne(n,c),Wt("invalid",n);break;default:d=c}we(o,d),k=d;for(m in k)if(k.hasOwnProperty(m)){var j=k[m];m==="style"?W(n,j):m==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Ge(n,j)):m==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&ce(n,j):typeof j=="number"&&ce(n,""+j):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?j!=null&&m==="onScroll"&&Wt("scroll",n):j!=null&&P(n,m,j,T))}switch(o){case"input":Ye(n),mt(n,c,!1);break;case"textarea":Ye(n),Me(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Te(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?R(n,!!c.multiple,m,!1):c.defaultValue!=null&&R(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=nl)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Pn(i),null;case 6:if(n&&i.stateNode!=null)cm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=_s(ua.current),_s($i.current),cl(i)){if(c=i.stateNode,o=i.memoizedProps,c[Xi]=i,(m=c.nodeValue!==o)&&(n=ri,n!==null))switch(n.tag){case 3:tl(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tl(c.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Xi]=i,i.stateNode=c}return Pn(i),null;case 13:if(jt(Kt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&si!==null&&i.mode&1&&!(i.flags&128))dp(),to(),i.flags|=98560,m=!1;else if(m=cl(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Xi]=i}else to(),!(i.flags&128)&&(i.memoizedState=null),i.flags|=4;Pn(i),m=!1}else Ci!==null&&(lf(Ci),Ci=null),m=!0;if(!m)return i.flags&65536?i:null}return i.flags&128?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,i.mode&1&&(n===null||Kt.current&1?fn===0&&(fn=3):ff())),i.updateQueue!==null&&(i.flags|=4),Pn(i),null);case 4:return so(),Ku(n,i),n===null&&ia(i.stateNode.containerInfo),Pn(i),null;case 10:return wu(i.type._context),Pn(i),null;case 17:return Xn(i.type)&&rl(),Pn(i),null;case 19:if(jt(Kt),m=i.memoizedState,m===null)return Pn(i),null;if(c=(i.flags&128)!==0,T=m.rendering,T===null)if(c)ma(m,!1);else{if(fn!==0||n!==null&&n.flags&128)for(n=i.child;n!==null;){if(T=ml(n),T!==null){for(i.flags|=128,ma(m,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)m=o,n=c,m.flags&=14680066,T=m.alternate,T===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=T.childLanes,m.lanes=T.lanes,m.child=T.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=T.memoizedProps,m.memoizedState=T.memoizedState,m.updateQueue=T.updateQueue,m.type=T.type,n=T.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return zt(Kt,Kt.current&1|2),i.child}n=n.sibling}m.tail!==null&&ze()>co&&(i.flags|=128,c=!0,ma(m,!1),i.lanes=4194304)}else{if(!c)if(n=ml(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),ma(m,!0),m.tail===null&&m.tailMode==="hidden"&&!T.alternate&&!Yt)return Pn(i),null}else 2*ze()-m.renderingStartTime>co&&o!==1073741824&&(i.flags|=128,c=!0,ma(m,!1),i.lanes=4194304);m.isBackwards?(T.sibling=i.child,i.child=T):(o=m.last,o!==null?o.sibling=T:i.child=T,m.last=T)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=ze(),i.sibling=null,o=Kt.current,zt(Kt,c?o&1|2:o&1),i):(Pn(i),null);case 22:case 23:return uf(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&i.mode&1?oi&1073741824&&(Pn(i),i.subtreeFlags&6&&(i.flags|=8192)):Pn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Jv(n,i){switch(_u(i),i.tag){case 1:return Xn(i.type)&&rl(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return so(),jt(jn),jt(Rn),Lu(),n=i.flags,n&65536&&!(n&128)?(i.flags=n&-65537|128,i):null;case 5:return bu(i),null;case 13:if(jt(Kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));to()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(Kt),null;case 4:return so(),null;case 10:return wu(i.type._context),null;case 22:case 23:return uf(),null;case 24:return null;default:return null}}var wl=!1,Ln=!1,e_=typeof WeakSet=="function"?WeakSet:Set,et=null;function ao(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Qt(n,i,c)}else o.current=null}function Zu(n,i,o){try{o()}catch(c){Qt(n,i,c)}}var um=!1;function t_(n,i){if(cu=Gs,n=Vh(),tu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var T=0,k=-1,j=-1,pe=0,De=0,Ne=n,Le=null;t:for(;;){for(var Ke;Ne!==o||d!==0&&Ne.nodeType!==3||(k=T+d),Ne!==m||c!==0&&Ne.nodeType!==3||(j=T+c),Ne.nodeType===3&&(T+=Ne.nodeValue.length),(Ke=Ne.firstChild)!==null;)Le=Ne,Ne=Ke;for(;;){if(Ne===n)break t;if(Le===o&&++pe===d&&(k=T),Le===m&&++De===c&&(j=T),(Ke=Ne.nextSibling)!==null)break;Ne=Le,Le=Ne.parentNode}Ne=Ke}o=k===-1||j===-1?null:{start:k,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(uu={focusedElem:n,selectionRange:o},Gs=!1,et=i;et!==null;)if(i=et,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,et=n;else for(;et!==null;){i=et;try{var nt=i.alternate;if(i.flags&1024)switch(i.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var ot=nt.memoizedProps,tn=nt.memoizedState,ae=i.stateNode,Z=ae.getSnapshotBeforeUpdate(i.elementType===i.type?ot:Ri(i.type,ot),tn);ae.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var fe=i.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){Qt(i,i.return,Fe)}if(n=i.sibling,n!==null){n.return=i.return,et=n;break}et=i.return}return nt=um,um=!1,nt}function ga(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Zu(i,o,m)}d=d.next}while(d!==c)}}function Tl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Qu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function fm(n){var i=n.alternate;i!==null&&(n.alternate=null,fm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Xi],delete i[sa],delete i[pu],delete i[Ov],delete i[kv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function dm(n){return n.tag===5||n.tag===3||n.tag===4}function hm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||dm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ju(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=nl));else if(c!==4&&(n=n.child,n!==null))for(Ju(n,i,o),n=n.sibling;n!==null;)Ju(n,i,o),n=n.sibling}function ef(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(ef(n,i,o),n=n.sibling;n!==null;)ef(n,i,o),n=n.sibling}var Mn=null,bi=!1;function Vr(n,i,o){for(o=o.child;o!==null;)pm(n,i,o),o=o.sibling}function pm(n,i,o){if(Ot&&typeof Ot.onCommitFiberUnmount=="function")try{Ot.onCommitFiberUnmount(It,o)}catch{}switch(o.tag){case 5:Ln||ao(o,i);case 6:var c=Mn,d=bi;Mn=null,Vr(n,i,o),Mn=c,bi=d,Mn!==null&&(bi?(n=Mn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Mn.removeChild(o.stateNode));break;case 18:Mn!==null&&(bi?(n=Mn,o=o.stateNode,n.nodeType===8?hu(n.parentNode,o):n.nodeType===1&&hu(n,o),Nr(n)):hu(Mn,o.stateNode));break;case 4:c=Mn,d=bi,Mn=o.stateNode.containerInfo,bi=!0,Vr(n,i,o),Mn=c,bi=d;break;case 0:case 11:case 14:case 15:if(!Ln&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,T=m.destroy;m=m.tag,T!==void 0&&(m&2||m&4)&&Zu(o,i,T),d=d.next}while(d!==c)}Vr(n,i,o);break;case 1:if(!Ln&&(ao(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(k){Qt(o,i,k)}Vr(n,i,o);break;case 21:Vr(n,i,o);break;case 22:o.mode&1?(Ln=(c=Ln)||o.memoizedState!==null,Vr(n,i,o),Ln=c):Vr(n,i,o);break;default:Vr(n,i,o)}}function mm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new e_),i.forEach(function(c){var d=u_.bind(null,n,c);o.has(c)||(o.add(c),c.then(d,d))})}}function Pi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var d=o[c];try{var m=n,T=i,k=T;e:for(;k!==null;){switch(k.tag){case 5:Mn=k.stateNode,bi=!1;break e;case 3:Mn=k.stateNode.containerInfo,bi=!0;break e;case 4:Mn=k.stateNode.containerInfo,bi=!0;break e}k=k.return}if(Mn===null)throw Error(t(160));pm(m,T,d),Mn=null,bi=!1;var j=d.alternate;j!==null&&(j.return=null),d.return=null}catch(pe){Qt(d,i,pe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)gm(i,n),i=i.sibling}function gm(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Pi(i,n),qi(n),c&4){try{ga(3,n,n.return),Tl(3,n)}catch(ot){Qt(n,n.return,ot)}try{ga(5,n,n.return)}catch(ot){Qt(n,n.return,ot)}}break;case 1:Pi(i,n),qi(n),c&512&&o!==null&&ao(o,o.return);break;case 5:if(Pi(i,n),qi(n),c&512&&o!==null&&ao(o,o.return),n.flags&32){var d=n.stateNode;try{ce(d,"")}catch(ot){Qt(n,n.return,ot)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,T=o!==null?o.memoizedProps:m,k=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&ct(d,m),tt(k,T);var pe=tt(k,m);for(T=0;T<j.length;T+=2){var De=j[T],Ne=j[T+1];De==="style"?W(d,Ne):De==="dangerouslySetInnerHTML"?Ge(d,Ne):De==="children"?ce(d,Ne):P(d,De,Ne,pe)}switch(k){case"input":Ze(d,m);break;case"textarea":Pe(d,m);break;case"select":var Le=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ke=m.value;Ke!=null?R(d,!!m.multiple,Ke,!1):Le!==!!m.multiple&&(m.defaultValue!=null?R(d,!!m.multiple,m.defaultValue,!0):R(d,!!m.multiple,m.multiple?[]:"",!1))}d[sa]=m}catch(ot){Qt(n,n.return,ot)}}break;case 6:if(Pi(i,n),qi(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(ot){Qt(n,n.return,ot)}}break;case 3:if(Pi(i,n),qi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Nr(i.containerInfo)}catch(ot){Qt(n,n.return,ot)}break;case 4:Pi(i,n),qi(n);break;case 13:Pi(i,n),qi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(rf=ze())),c&4&&mm(n);break;case 22:if(De=o!==null&&o.memoizedState!==null,n.mode&1?(Ln=(pe=Ln)||De,Pi(i,n),Ln=pe):Pi(i,n),qi(n),c&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!De&&n.mode&1)for(et=n,De=n.child;De!==null;){for(Ne=et=De;et!==null;){switch(Le=et,Ke=Le.child,Le.tag){case 0:case 11:case 14:case 15:ga(4,Le,Le.return);break;case 1:ao(Le,Le.return);var nt=Le.stateNode;if(typeof nt.componentWillUnmount=="function"){c=Le,o=Le.return;try{i=c,nt.props=i.memoizedProps,nt.state=i.memoizedState,nt.componentWillUnmount()}catch(ot){Qt(c,o,ot)}}break;case 5:ao(Le,Le.return);break;case 22:if(Le.memoizedState!==null){xm(Ne);continue}}Ke!==null?(Ke.return=Le,et=Ke):xm(Ne)}De=De.sibling}e:for(De=null,Ne=n;;){if(Ne.tag===5){if(De===null){De=Ne;try{d=Ne.stateNode,pe?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=Ne.stateNode,j=Ne.memoizedProps.style,T=j!=null&&j.hasOwnProperty("display")?j.display:null,k.style.display=Ue("display",T))}catch(ot){Qt(n,n.return,ot)}}}else if(Ne.tag===6){if(De===null)try{Ne.stateNode.nodeValue=pe?"":Ne.memoizedProps}catch(ot){Qt(n,n.return,ot)}}else if((Ne.tag!==22&&Ne.tag!==23||Ne.memoizedState===null||Ne===n)&&Ne.child!==null){Ne.child.return=Ne,Ne=Ne.child;continue}if(Ne===n)break e;for(;Ne.sibling===null;){if(Ne.return===null||Ne.return===n)break e;De===Ne&&(De=null),Ne=Ne.return}De===Ne&&(De=null),Ne.sibling.return=Ne.return,Ne=Ne.sibling}}break;case 19:Pi(i,n),qi(n),c&4&&mm(n);break;case 21:break;default:Pi(i,n),qi(n)}}function qi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(dm(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(ce(d,""),c.flags&=-33);var m=hm(n);ef(n,m,d);break;case 3:case 4:var T=c.stateNode.containerInfo,k=hm(n);Ju(n,k,T);break;default:throw Error(t(161))}}catch(j){Qt(n,n.return,j)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function n_(n,i,o){et=n,vm(n)}function vm(n,i,o){for(var c=(n.mode&1)!==0;et!==null;){var d=et,m=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||wl;if(!T){var k=d.alternate,j=k!==null&&k.memoizedState!==null||Ln;k=wl;var pe=Ln;if(wl=T,(Ln=j)&&!pe)for(et=d;et!==null;)T=et,j=T.child,T.tag===22&&T.memoizedState!==null?ym(d):j!==null?(j.return=T,et=j):ym(d);for(;m!==null;)et=m,vm(m),m=m.sibling;et=d,wl=k,Ln=pe}_m(n)}else d.subtreeFlags&8772&&m!==null?(m.return=d,et=m):_m(n)}}function _m(n){for(;et!==null;){var i=et;if(i.flags&8772){var o=i.alternate;try{if(i.flags&8772)switch(i.tag){case 0:case 11:case 15:Ln||Tl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Ln)if(o===null)c.componentDidMount();else{var d=i.elementType===i.type?o.memoizedProps:Ri(i.type,o.memoizedProps);c.componentDidUpdate(d,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&xp(i,m,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}xp(i,T,o)}break;case 5:var k=i.stateNode;if(o===null&&i.flags&4){o=k;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var pe=i.alternate;if(pe!==null){var De=pe.memoizedState;if(De!==null){var Ne=De.dehydrated;Ne!==null&&Nr(Ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ln||i.flags&512&&Qu(i)}catch(Le){Qt(i,i.return,Le)}}if(i===n){et=null;break}if(o=i.sibling,o!==null){o.return=i.return,et=o;break}et=i.return}}function xm(n){for(;et!==null;){var i=et;if(i===n){et=null;break}var o=i.sibling;if(o!==null){o.return=i.return,et=o;break}et=i.return}}function ym(n){for(;et!==null;){var i=et;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Tl(4,i)}catch(j){Qt(i,o,j)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(j){Qt(i,d,j)}}var m=i.return;try{Qu(i)}catch(j){Qt(i,m,j)}break;case 5:var T=i.return;try{Qu(i)}catch(j){Qt(i,T,j)}}}catch(j){Qt(i,i.return,j)}if(i===n){et=null;break}var k=i.sibling;if(k!==null){k.return=i.return,et=k;break}et=i.return}}var i_=Math.ceil,Al=N.ReactCurrentDispatcher,tf=N.ReactCurrentOwner,mi=N.ReactCurrentBatchConfig,Rt=0,_n=null,an=null,En=0,oi=0,lo=Or(0),fn=0,va=null,ys=0,Cl=0,nf=0,_a=null,Yn=null,rf=0,co=1/0,cr=null,Rl=!1,sf=null,Gr=null,bl=!1,Wr=null,Pl=0,xa=0,of=null,Ll=-1,Dl=0;function On(){return Rt&6?ze():Ll!==-1?Ll:Ll=ze()}function jr(n){return n.mode&1?Rt&2&&En!==0?En&-En:Bv.transition!==null?(Dl===0&&(Dl=Bi()),Dl):(n=wt,n!==0||(n=window.event,n=n===void 0?16:ja(n.type)),n):1}function Li(n,i,o,c){if(50<xa)throw xa=0,of=null,Error(t(185));Gt(n,o,c),(!(Rt&2)||n!==_n)&&(n===_n&&(!(Rt&2)&&(Cl|=o),fn===4&&Xr(n,En)),qn(n,c),o===1&&Rt===0&&!(i.mode&1)&&(co=ze()+500,ol&&zr()))}function qn(n,i){var o=n.callbackNode;as(n,i);var c=Ft(n,n===_n?En:0);if(c===0)o!==null&&ee(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&ee(o),i===1)n.tag===0?zv(Mm.bind(null,n)):ap(Mm.bind(null,n)),Uv(function(){!(Rt&6)&&zr()}),o=null;else{switch(er(c)){case 1:o=ut;break;case 4:o=pt;break;case 16:o=rt;break;case 536870912:o=Nt;break;default:o=rt}o=Pm(o,Sm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Sm(n,i){if(Ll=-1,Dl=0,Rt&6)throw Error(t(327));var o=n.callbackNode;if(uo()&&n.callbackNode!==o)return null;var c=Ft(n,n===_n?En:0);if(c===0)return null;if(c&30||c&n.expiredLanes||i)i=Nl(n,c);else{i=c;var d=Rt;Rt|=2;var m=wm();(_n!==n||En!==i)&&(cr=null,co=ze()+500,Ms(n,i));do try{o_();break}catch(k){Em(n,k)}while(!0);Eu(),Al.current=m,Rt=d,an!==null?i=0:(_n=null,En=0,i=fn)}if(i!==0){if(i===2&&(d=gn(n),d!==0&&(c=d,i=af(n,d))),i===1)throw o=va,Ms(n,0),Xr(n,c),qn(n,ze()),o;if(i===6)Xr(n,c);else{if(d=n.current.alternate,!(c&30)&&!r_(d)&&(i=Nl(n,c),i===2&&(m=gn(n),m!==0&&(c=m,i=af(n,m))),i===1))throw o=va,Ms(n,0),Xr(n,c),qn(n,ze()),o;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Es(n,Yn,cr);break;case 3:if(Xr(n,c),(c&130023424)===c&&(i=rf+500-ze(),10<i)){if(Ft(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){On(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=du(Es.bind(null,n,Yn,cr),i);break}Es(n,Yn,cr);break;case 4:if(Xr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-$e(c);m=1<<T,T=i[T],T>d&&(d=T),c&=~m}if(c=d,c=ze()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*i_(c/1960))-c,10<c){n.timeoutHandle=du(Es.bind(null,n,Yn,cr),c);break}Es(n,Yn,cr);break;case 5:Es(n,Yn,cr);break;default:throw Error(t(329))}}}return qn(n,ze()),n.callbackNode===o?Sm.bind(null,n):null}function af(n,i){var o=_a;return n.current.memoizedState.isDehydrated&&(Ms(n,i).flags|=256),n=Nl(n,i),n!==2&&(i=Yn,Yn=o,i!==null&&lf(i)),n}function lf(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function r_(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var d=o[c],m=d.getSnapshot;d=d.value;try{if(!Ai(m(),d))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Xr(n,i){for(i&=~nf,i&=~Cl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-$e(i),c=1<<o;n[o]=-1,i&=~c}}function Mm(n){if(Rt&6)throw Error(t(327));uo();var i=Ft(n,0);if(!(i&1))return qn(n,ze()),null;var o=Nl(n,i);if(n.tag!==0&&o===2){var c=gn(n);c!==0&&(i=c,o=af(n,c))}if(o===1)throw o=va,Ms(n,0),Xr(n,i),qn(n,ze()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Es(n,Yn,cr),qn(n,ze()),null}function cf(n,i){var o=Rt;Rt|=1;try{return n(i)}finally{Rt=o,Rt===0&&(co=ze()+500,ol&&zr())}}function Ss(n){Wr!==null&&Wr.tag===0&&!(Rt&6)&&uo();var i=Rt;Rt|=1;var o=mi.transition,c=wt;try{if(mi.transition=null,wt=1,n)return n()}finally{wt=c,mi.transition=o,Rt=i,!(Rt&6)&&zr()}}function uf(){oi=lo.current,jt(lo)}function Ms(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,Iv(o)),an!==null)for(o=an.return;o!==null;){var c=o;switch(_u(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&rl();break;case 3:so(),jt(jn),jt(Rn),Lu();break;case 5:bu(c);break;case 4:so();break;case 13:jt(Kt);break;case 19:jt(Kt);break;case 10:wu(c.type._context);break;case 22:case 23:uf()}o=o.return}if(_n=n,an=n=$r(n.current,null),En=oi=i,fn=0,va=null,nf=Cl=ys=0,Yn=_a=null,vs!==null){for(i=0;i<vs.length;i++)if(o=vs[i],c=o.interleaved,c!==null){o.interleaved=null;var d=c.next,m=o.pending;if(m!==null){var T=m.next;m.next=d,c.next=T}o.pending=c}vs=null}return n}function Em(n,i){do{var o=an;try{if(Eu(),gl.current=yl,vl){for(var c=Zt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}vl=!1}if(xs=0,vn=un=Zt=null,fa=!1,da=0,tf.current=null,o===null||o.return===null){fn=1,va=i,an=null;break}e:{var m=n,T=o.return,k=o,j=i;if(i=En,k.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var pe=j,De=k,Ne=De.tag;if(!(De.mode&1)&&(Ne===0||Ne===11||Ne===15)){var Le=De.alternate;Le?(De.updateQueue=Le.updateQueue,De.memoizedState=Le.memoizedState,De.lanes=Le.lanes):(De.updateQueue=null,De.memoizedState=null)}var Ke=Yp(T);if(Ke!==null){Ke.flags&=-257,qp(Ke,T,k,m,i),Ke.mode&1&&$p(m,pe,i),i=Ke,j=pe;var nt=i.updateQueue;if(nt===null){var ot=new Set;ot.add(j),i.updateQueue=ot}else nt.add(j);break e}else{if(!(i&1)){$p(m,pe,i),ff();break e}j=Error(t(426))}}else if(Yt&&k.mode&1){var tn=Yp(T);if(tn!==null){!(tn.flags&65536)&&(tn.flags|=256),qp(tn,T,k,m,i),Su(oo(j,k));break e}}m=j=oo(j,k),fn!==4&&(fn=2),_a===null?_a=[m]:_a.push(m),m=T;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ae=jp(m,j,i);_p(m,ae);break e;case 1:k=j;var Z=m.type,fe=m.stateNode;if(!(m.flags&128)&&(typeof Z.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Gr===null||!Gr.has(fe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Fe=Xp(m,k,i);_p(m,Fe);break e}}m=m.return}while(m!==null)}Am(o)}catch(at){i=at,an===o&&o!==null&&(an=o=o.return);continue}break}while(!0)}function wm(){var n=Al.current;return Al.current=yl,n===null?yl:n}function ff(){(fn===0||fn===3||fn===2)&&(fn=4),_n===null||!(ys&268435455)&&!(Cl&268435455)||Xr(_n,En)}function Nl(n,i){var o=Rt;Rt|=2;var c=wm();(_n!==n||En!==i)&&(cr=null,Ms(n,i));do try{s_();break}catch(d){Em(n,d)}while(!0);if(Eu(),Rt=o,Al.current=c,an!==null)throw Error(t(261));return _n=null,En=0,fn}function s_(){for(;an!==null;)Tm(an)}function o_(){for(;an!==null&&!Oe();)Tm(an)}function Tm(n){var i=bm(n.alternate,n,oi);n.memoizedProps=n.pendingProps,i===null?Am(n):an=i,tf.current=null}function Am(n){var i=n;do{var o=i.alternate;if(n=i.return,i.flags&32768){if(o=Jv(o,i),o!==null){o.flags&=32767,an=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{fn=6,an=null;return}}else if(o=Qv(o,i,oi),o!==null){an=o;return}if(i=i.sibling,i!==null){an=i;return}an=i=n}while(i!==null);fn===0&&(fn=5)}function Es(n,i,o){var c=wt,d=mi.transition;try{mi.transition=null,wt=1,a_(n,i,o,c)}finally{mi.transition=d,wt=c}return null}function a_(n,i,o,c){do uo();while(Wr!==null);if(Rt&6)throw Error(t(327));o=n.finishedWork;var d=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(ui(n,m),n===_n&&(an=_n=null,En=0),!(o.subtreeFlags&2064)&&!(o.flags&2064)||bl||(bl=!0,Pm(rt,function(){return uo(),null})),m=(o.flags&15990)!==0,o.subtreeFlags&15990||m){m=mi.transition,mi.transition=null;var T=wt;wt=1;var k=Rt;Rt|=4,tf.current=null,t_(n,o),gm(o,n),Cv(uu),Gs=!!cu,uu=cu=null,n.current=o,n_(o),Xe(),Rt=k,wt=T,mi.transition=m}else n.current=o;if(bl&&(bl=!1,Wr=n,Pl=d),m=n.pendingLanes,m===0&&(Gr=null),At(o.stateNode),qn(n,ze()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)d=i[o],c(d.value,{componentStack:d.stack,digest:d.digest});if(Rl)throw Rl=!1,n=sf,sf=null,n;return Pl&1&&n.tag!==0&&uo(),m=n.pendingLanes,m&1?n===of?xa++:(xa=0,of=n):xa=0,zr(),null}function uo(){if(Wr!==null){var n=er(Pl),i=mi.transition,o=wt;try{if(mi.transition=null,wt=16>n?16:n,Wr===null)var c=!1;else{if(n=Wr,Wr=null,Pl=0,Rt&6)throw Error(t(331));var d=Rt;for(Rt|=4,et=n.current;et!==null;){var m=et,T=m.child;if(et.flags&16){var k=m.deletions;if(k!==null){for(var j=0;j<k.length;j++){var pe=k[j];for(et=pe;et!==null;){var De=et;switch(De.tag){case 0:case 11:case 15:ga(8,De,m)}var Ne=De.child;if(Ne!==null)Ne.return=De,et=Ne;else for(;et!==null;){De=et;var Le=De.sibling,Ke=De.return;if(fm(De),De===pe){et=null;break}if(Le!==null){Le.return=Ke,et=Le;break}et=Ke}}}var nt=m.alternate;if(nt!==null){var ot=nt.child;if(ot!==null){nt.child=null;do{var tn=ot.sibling;ot.sibling=null,ot=tn}while(ot!==null)}}et=m}}if(m.subtreeFlags&2064&&T!==null)T.return=m,et=T;else e:for(;et!==null;){if(m=et,m.flags&2048)switch(m.tag){case 0:case 11:case 15:ga(9,m,m.return)}var ae=m.sibling;if(ae!==null){ae.return=m.return,et=ae;break e}et=m.return}}var Z=n.current;for(et=Z;et!==null;){T=et;var fe=T.child;if(T.subtreeFlags&2064&&fe!==null)fe.return=T,et=fe;else e:for(T=Z;et!==null;){if(k=et,k.flags&2048)try{switch(k.tag){case 0:case 11:case 15:Tl(9,k)}}catch(at){Qt(k,k.return,at)}if(k===T){et=null;break e}var Fe=k.sibling;if(Fe!==null){Fe.return=k.return,et=Fe;break e}et=k.return}}if(Rt=d,zr(),Ot&&typeof Ot.onPostCommitFiberRoot=="function")try{Ot.onPostCommitFiberRoot(It,n)}catch{}c=!0}return c}finally{wt=o,mi.transition=i}}return!1}function Cm(n,i,o){i=oo(o,i),i=jp(n,i,1),n=Hr(n,i,1),i=On(),n!==null&&(Gt(n,1,i),qn(n,i))}function Qt(n,i,o){if(n.tag===3)Cm(n,n,o);else for(;i!==null;){if(i.tag===3){Cm(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Gr===null||!Gr.has(c))){n=oo(o,n),n=Xp(i,n,1),i=Hr(i,n,1),n=On(),i!==null&&(Gt(i,1,n),qn(i,n));break}}i=i.return}}function l_(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=On(),n.pingedLanes|=n.suspendedLanes&o,_n===n&&(En&o)===o&&(fn===4||fn===3&&(En&130023424)===En&&500>ze()-rf?Ms(n,0):nf|=o),qn(n,i)}function Rm(n,i){i===0&&(n.mode&1?(i=Vt,Vt<<=1,!(Vt&130023424)&&(Vt=4194304)):i=1);var o=On();n=or(n,i),n!==null&&(Gt(n,i,o),qn(n,o))}function c_(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Rm(n,o)}function u_(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(o=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Rm(n,o)}var bm;bm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||jn.current)$n=!0;else{if(!(n.lanes&o)&&!(i.flags&128))return $n=!1,Zv(n,i,o);$n=!!(n.flags&131072)}else $n=!1,Yt&&i.flags&1048576&&lp(i,ll,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;El(n,i),n=i.pendingProps;var d=Qs(i,Rn.current);ro(i,o),d=Iu(null,i,c,n,d,o);var m=Uu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Xn(c)?(m=!0,sl(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Cu(i),d.updater=Sl,i.stateNode=d,d._reactInternals=i,Hu(i,c,n,o),i=ju(null,i,c,!0,m,o)):(i.tag=0,Yt&&m&&vu(i),Fn(null,i,d,o),i=i.child),i;case 16:c=i.elementType;e:{switch(El(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=d_(c),n=Ri(c,n),d){case 0:i=Wu(null,i,c,n,o);break e;case 1:i=tm(null,i,c,n,o);break e;case 11:i=Kp(null,i,c,n,o);break e;case 14:i=Zp(null,i,c,Ri(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),Wu(n,i,c,d,o);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),tm(n,i,c,d,o);case 3:e:{if(nm(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,vp(n,i),pl(i,c,null,o);var T=i.memoizedState;if(c=T.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=oo(Error(t(423)),i),i=im(n,i,c,o,d);break e}else if(c!==d){d=oo(Error(t(424)),i),i=im(n,i,c,o,d);break e}else for(si=Fr(i.stateNode.containerInfo.firstChild),ri=i,Yt=!0,Ci=null,o=mp(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(to(),c===d){i=lr(n,i,o);break e}Fn(n,i,c,o)}i=i.child}return i;case 5:return yp(i),n===null&&yu(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,T=d.children,fu(c,d)?T=null:m!==null&&fu(c,m)&&(i.flags|=32),em(n,i),Fn(n,i,T,o),i.child;case 6:return n===null&&yu(i),null;case 13:return rm(n,i,o);case 4:return Ru(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=no(i,null,c,o):Fn(n,i,c,o),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),Kp(n,i,c,d,o);case 7:return Fn(n,i,i.pendingProps,o),i.child;case 8:return Fn(n,i,i.pendingProps.children,o),i.child;case 12:return Fn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,T=d.value,zt(fl,c._currentValue),c._currentValue=T,m!==null)if(Ai(m.value,T)){if(m.children===d.children&&!jn.current){i=lr(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){T=m.child;for(var j=k.firstContext;j!==null;){if(j.context===c){if(m.tag===1){j=ar(-1,o&-o),j.tag=2;var pe=m.updateQueue;if(pe!==null){pe=pe.shared;var De=pe.pending;De===null?j.next=j:(j.next=De.next,De.next=j),pe.pending=j}}m.lanes|=o,j=m.alternate,j!==null&&(j.lanes|=o),Tu(m.return,o,i),k.lanes|=o;break}j=j.next}}else if(m.tag===10)T=m.type===i.type?null:m.child;else if(m.tag===18){if(T=m.return,T===null)throw Error(t(341));T.lanes|=o,k=T.alternate,k!==null&&(k.lanes|=o),Tu(T,o,i),T=m.sibling}else T=m.child;if(T!==null)T.return=m;else for(T=m;T!==null;){if(T===i){T=null;break}if(m=T.sibling,m!==null){m.return=T.return,T=m;break}T=T.return}m=T}Fn(n,i,d.children,o),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,ro(i,o),d=hi(d),c=c(d),i.flags|=1,Fn(n,i,c,o),i.child;case 14:return c=i.type,d=Ri(c,i.pendingProps),d=Ri(c.type,d),Zp(n,i,c,d,o);case 15:return Qp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),El(n,i),i.tag=1,Xn(c)?(n=!0,sl(i)):n=!1,ro(i,o),Gp(i,c,d),Hu(i,c,d,o),ju(null,i,c,!0,n,o);case 19:return om(n,i,o);case 22:return Jp(n,i,o)}throw Error(t(156,i.tag))};function Pm(n,i){return he(n,i)}function f_(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(n,i,o,c){return new f_(n,i,o,c)}function df(n){return n=n.prototype,!(!n||!n.isReactComponent)}function d_(n){if(typeof n=="function")return df(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===Se)return 14}return 2}function $r(n,i){var o=n.alternate;return o===null?(o=gi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Il(n,i,o,c,d,m){var T=2;if(c=n,typeof n=="function")df(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case I:return ws(o.children,d,m,i);case F:T=8,d|=8;break;case le:return n=gi(12,o,i,d|2),n.elementType=le,n.lanes=m,n;case ie:return n=gi(13,o,i,d),n.elementType=ie,n.lanes=m,n;case se:return n=gi(19,o,i,d),n.elementType=se,n.lanes=m,n;case _e:return Ul(o,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case w:T=10;break e;case A:T=9;break e;case te:T=11;break e;case Se:T=14;break e;case X:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=gi(T,o,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function ws(n,i,o,c){return n=gi(7,n,c,i),n.lanes=o,n}function Ul(n,i,o,c){return n=gi(22,n,c,i),n.elementType=_e,n.lanes=o,n.stateNode={isHidden:!1},n}function hf(n,i,o){return n=gi(6,n,null,i),n.lanes=o,n}function pf(n,i,o){return i=gi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function h_(n,i,o,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mt(0),this.expirationTimes=Mt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mt(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function mf(n,i,o,c,d,m,T,k,j){return n=new h_(n,i,o,k,j),i===1?(i=1,m===!0&&(i|=8)):i=0,m=gi(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cu(m),n}function p_(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Lm(n){if(!n)return kr;n=n._reactInternals;e:{if(on(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Xn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Xn(o))return sp(n,o,i)}return i}function Dm(n,i,o,c,d,m,T,k,j){return n=mf(o,c,!0,n,d,m,T,k,j),n.context=Lm(null),o=n.current,c=On(),d=jr(o),m=ar(c,d),m.callback=i??null,Hr(o,m,d),n.current.lanes=d,Gt(n,d,c),qn(n,c),n}function Fl(n,i,o,c){var d=i.current,m=On(),T=jr(d);return o=Lm(o),i.context===null?i.context=o:i.pendingContext=o,i=ar(m,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Hr(d,i,T),n!==null&&(Li(n,d,T,m),hl(n,d,T)),T}function Ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Nm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function gf(n,i){Nm(n,i),(n=n.alternate)&&Nm(n,i)}function m_(){return null}var Im=typeof reportError=="function"?reportError:function(n){console.error(n)};function vf(n){this._internalRoot=n}kl.prototype.render=vf.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Fl(n,i,null,null)},kl.prototype.unmount=vf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Ss(function(){Fl(null,n,null,null)}),i[nr]=null}};function kl(n){this._internalRoot=n}kl.prototype.unstable_scheduleHydration=function(n){if(n){var i=br();n={blockedOn:null,target:n,priority:i};for(var o=0;o<wi.length&&i!==0&&i<wi[o].priority;o++);wi.splice(o,0,n),o===0&&Lr(n)}};function _f(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function zl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Um(){}function g_(n,i,o,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var pe=Ol(T);m.call(pe)}}var T=Dm(i,c,n,0,null,!1,!1,"",Um);return n._reactRootContainer=T,n[nr]=T.current,ia(n.nodeType===8?n.parentNode:n),Ss(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var k=c;c=function(){var pe=Ol(j);k.call(pe)}}var j=mf(n,0,!1,null,null,!1,!1,"",Um);return n._reactRootContainer=j,n[nr]=j.current,ia(n.nodeType===8?n.parentNode:n),Ss(function(){Fl(i,j,o,c)}),j}function Bl(n,i,o,c,d){var m=o._reactRootContainer;if(m){var T=m;if(typeof d=="function"){var k=d;d=function(){var j=Ol(T);k.call(j)}}Fl(i,T,n,d)}else T=g_(o,i,n,d,c);return Ol(T)}Cr=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Ei(i.pendingLanes);o!==0&&(Ar(i,o|1),qn(i,ze()),!(Rt&6)&&(co=ze()+500,zr()))}break;case 13:Ss(function(){var c=or(n,1);if(c!==null){var d=On();Li(c,n,1,d)}}),gf(n,1)}},Hi=function(n){if(n.tag===13){var i=or(n,134217728);if(i!==null){var o=On();Li(i,n,134217728,o)}gf(n,134217728)}},Rr=function(n){if(n.tag===13){var i=jr(n),o=or(n,i);if(o!==null){var c=On();Li(o,n,i,c)}gf(n,i)}},br=function(){return wt},Vi=function(n,i){var o=wt;try{return wt=n,i()}finally{wt=o}},me=function(n,i,o){switch(i){case"input":if(Ze(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var d=il(c);if(!d)throw Error(t(90));qe(c),Ze(c,d)}}}break;case"textarea":Pe(n,o);break;case"select":i=o.value,i!=null&&R(n,!!o.multiple,i,!1)}},vt=cf,ht=Ss;var v_={usingClientEntryPoint:!1,Events:[oa,Ks,il,Qe,je,cf]},ya={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},__={bundleType:ya.bundleType,version:ya.version,rendererPackageName:ya.rendererPackageName,rendererConfig:ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Q(n),n===null?null:n.stateNode},findFiberByHostInstance:ya.findFiberByHostInstance||m_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{It=Hl.inject(__),Ot=Hl}catch{}}return Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=v_,Kn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_f(i))throw Error(t(200));return p_(n,i,null,o)},Kn.createRoot=function(n,i){if(!_f(n))throw Error(t(299));var o=!1,c="",d=Im;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=mf(n,1,!1,null,null,o,!1,c,d),n[nr]=i.current,ia(n.nodeType===8?n.parentNode:n),new vf(i)},Kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Q(i),n=n===null?null:n.stateNode,n},Kn.flushSync=function(n){return Ss(n)},Kn.hydrate=function(n,i,o){if(!zl(i))throw Error(t(200));return Bl(null,n,i,!0,o)},Kn.hydrateRoot=function(n,i,o){if(!_f(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,d=!1,m="",T=Im;if(o!=null&&(o.unstable_strictMode===!0&&(d=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=Dm(i,null,n,1,o??null,d,!1,m,T),n[nr]=i.current,ia(n),c)for(n=0;n<c.length;n++)o=c[n],d=o._getVersion,d=d(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,d]:i.mutableSourceEagerHydrationData.push(o,d);return new kl(i)},Kn.render=function(n,i,o){if(!zl(i))throw Error(t(200));return Bl(null,n,i,!1,o)},Kn.unmountComponentAtNode=function(n){if(!zl(n))throw Error(t(40));return n._reactRootContainer?(Ss(function(){Bl(null,null,n,!1,function(){n._reactRootContainer=null,n[nr]=null})}),!0):!1},Kn.unstable_batchedUpdates=cf,Kn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!zl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Bl(n,i,o,!1,c)},Kn.version="18.3.1-next-f1338f8080-20240426",Kn}var Gm;function A_(){if(Gm)return Sf.exports;Gm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Sf.exports=T_(),Sf.exports}var Wm;function C_(){if(Wm)return Vl;Wm=1;var s=A_();return Vl.createRoot=s.createRoot,Vl.hydrateRoot=s.hydrateRoot,Vl}var R_=C_();const b_=typeof import.meta<"u"&&"/neural-studio/"||"/",P_=b_.replace(/\/?$/,"/");function L_(s){const e=s.replace(/^\/+/,"");return`${P_}${e}`}function is(){if(typeof window>"u")return!1;try{return new URLSearchParams(window.location.search).get("embedded")==="dsh"||window.parent!==window}catch{return!1}}async function fd(s,e){if(is())return await new Promise(t=>{let r=!1;const a=l=>{l.origin===window.location.origin&&(!l.data||l.data.type!=="neural-studio:insert-ack"||r||(r=!0,window.removeEventListener("message",a),t({ok:!!l.data.ok,via:l.data.via||"dsh",message:String(l.data.message||"已填入 DeepSeek 对话输入框")})))};window.addEventListener("message",a),window.parent.postMessage({type:"neural-studio:insert-draft",prompt:s,title:e},window.location.origin),setTimeout(()=>{r||(r=!0,window.removeEventListener("message",a),t({ok:!0,via:"dsh",message:"已发送上下文到 DeepSeek Harness"}))},600)});try{return await navigator.clipboard.writeText(s),{ok:!0,via:"clipboard",message:"已复制带上下文的提示词，可粘贴到 DeepSeek 对话"}}catch{return{ok:!1,via:"none",message:"当前不在 DSH 内嵌环境且剪贴板不可用"}}}async function Zn(s,e){const t=await fetch(L_(s),e);if(!t.ok){const r=await t.text().catch(()=>"");throw new Error(`${s}: ${t.status} ${r}`)}return await t.json()}const mr={graph:()=>Zn("api/graph"),balance:(s=!1)=>Zn(`api/balance${s?"?refresh=1":""}`),item:s=>Zn(`api/item/${encodeURIComponent(s)}`),randomFocus:()=>Zn("api/focus/random",{method:"POST"}),setMode:s=>Zn("api/mode",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({mode:s})}),ask:(s,e)=>Zn("api/ask",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({query:s,itemId:e})}),createItem:s=>Zn("api/items",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s)}),reindex:()=>Zn("api/reindex",{method:"POST"}),workspaces:()=>Zn("api/workspaces"),sessionDetail:s=>Zn(`api/session/${encodeURIComponent(s)}`),bridge:(s,e)=>Zn("api/bridge",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionIds:s,question:e})}),chatSend:s=>Zn("api/chat/send",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s)}),chatState:s=>Zn(`api/chat/state?sessionId=${encodeURIComponent(s)}`),chatCancel:s=>Zn("api/chat/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:s})})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rh="169",D_=0,jm=1,N_=2,r0=1,I_=2,gr=3,ss=0,Qn=1,Zi=2,yr=0,Qi=1,Jn=2,Xm=3,$m=4,U_=5,Is=100,F_=101,O_=102,k_=103,z_=104,B_=200,H_=201,V_=202,G_=203,dd=204,hd=205,W_=206,j_=207,X_=208,$_=209,Y_=210,q_=211,K_=212,Z_=213,Q_=214,pd=0,md=1,gd=2,Fo=3,vd=4,_d=5,xd=6,yd=7,s0=0,J_=1,ex=2,rs=0,o0=1,a0=2,l0=3,sh=4,tx=5,c0=6,u0=7,f0=300,Oo=301,ko=302,Sd=303,Md=304,zc=306,Ed=1e3,Fs=1001,wd=1002,Si=1003,nx=1004,Gl=1005,Ui=1006,wf=1007,Os=1008,wr=1009,d0=1010,h0=1011,Ua=1012,oh=1013,ks=1014,_r=1015,Sr=1016,ah=1017,lh=1018,zo=1020,p0=35902,m0=1021,g0=1022,Oi=1023,v0=1024,_0=1025,No=1026,Bo=1027,x0=1028,ch=1029,y0=1030,uh=1031,fh=1033,Ec=33776,wc=33777,Tc=33778,Ac=33779,Td=35840,Ad=35841,Cd=35842,Rd=35843,bd=36196,Pd=37492,Ld=37496,Dd=37808,Nd=37809,Id=37810,Ud=37811,Fd=37812,Od=37813,kd=37814,zd=37815,Bd=37816,Hd=37817,Vd=37818,Gd=37819,Wd=37820,jd=37821,Cc=36492,Xd=36494,$d=36495,S0=36283,Yd=36284,qd=36285,Kd=36286,ix=3200,rx=3201,sx=0,ox=1,ns="",_i="srgb",os="srgb-linear",dh="display-p3",Bc="display-p3-linear",Pc="linear",Bt="srgb",Lc="rec709",Dc="p3",fo=7680,Ym=519,ax=512,lx=513,cx=514,M0=515,ux=516,fx=517,dx=518,hx=519,Zd=35044,qm="300 es",xr=2e3,Nc=2001;class Go{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Km=1234567;const Na=Math.PI/180,Fa=180/Math.PI;function Mr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function Tn(s,e,t){return Math.max(e,Math.min(t,s))}function hh(s,e){return(s%e+e)%e}function px(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function mx(s,e,t){return s!==e?(t-s)/(e-s):0}function Ia(s,e,t){return(1-t)*s+t*e}function gx(s,e,t,r){return Ia(s,e,1-Math.exp(-t*r))}function vx(s,e=1){return e-Math.abs(hh(s,e*2)-e)}function _x(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Sx(s,e){return s+Math.random()*(e-s)}function Mx(s){return s*(.5-Math.random())}function Ex(s){s!==void 0&&(Km=s);let e=Km+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wx(s){return s*Na}function Tx(s){return s*Fa}function Ax(s){return(s&s-1)===0&&s!==0}function Cx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bx(s,e,t,r,a){const l=Math.cos,u=Math.sin,f=l(t/2),h=u(t/2),p=l((e+r)/2),g=u((e+r)/2),_=l((e-r)/2),v=u((e-r)/2),S=l((r-e)/2),E=u((r-e)/2);switch(a){case"XYX":s.set(f*g,h*_,h*v,f*p);break;case"YZY":s.set(h*v,f*g,h*_,f*p);break;case"ZXZ":s.set(h*_,h*v,f*g,f*p);break;case"XZX":s.set(f*g,h*E,h*S,f*p);break;case"YXY":s.set(h*S,f*g,h*E,f*p);break;case"ZYZ":s.set(h*E,h*S,f*g,f*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Fi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ht={DEG2RAD:Na,RAD2DEG:Fa,generateUUID:Mr,clamp:Tn,euclideanModulo:hh,mapLinear:px,inverseLerp:mx,lerp:Ia,damp:gx,pingpong:vx,smoothstep:_x,smootherstep:xx,randInt:yx,randFloat:Sx,randFloatSpread:Mx,seededRandom:Ex,degToRad:wx,radToDeg:Tx,isPowerOfTwo:Ax,ceilPowerOfTwo:Cx,floorPowerOfTwo:Rx,setQuaternionFromProperEuler:bx,normalize:Ut,denormalize:Fi};class gt{constructor(e=0,t=0){gt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,r,a,l,u,f,h,p){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,f,h,p)}set(e,t,r,a,l,u,f,h,p){const g=this.elements;return g[0]=e,g[1]=a,g[2]=f,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],p=r[1],g=r[4],_=r[7],v=r[2],S=r[5],E=r[8],M=a[0],x=a[3],y=a[6],C=a[1],P=a[4],N=a[7],O=a[2],B=a[5],I=a[8];return l[0]=u*M+f*C+h*O,l[3]=u*x+f*P+h*B,l[6]=u*y+f*N+h*I,l[1]=p*M+g*C+_*O,l[4]=p*x+g*P+_*B,l[7]=p*y+g*N+_*I,l[2]=v*M+S*C+E*O,l[5]=v*x+S*P+E*B,l[8]=v*y+S*N+E*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8];return t*u*g-t*f*p-r*l*g+r*f*h+a*l*p-a*u*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],_=g*u-f*p,v=f*h-g*l,S=p*l-u*h,E=t*_+r*v+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(a*p-g*r)*M,e[2]=(f*r-a*u)*M,e[3]=v*M,e[4]=(g*t-a*h)*M,e[5]=(a*l-f*t)*M,e[6]=S*M,e[7]=(r*h-p*t)*M,e[8]=(u*t-r*l)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*f)+u+e,-a*p,a*h,-a*(-p*u+h*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(Tf.makeScale(e,t)),this}rotate(e){return this.premultiply(Tf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Tf=new yt;function E0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ic(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Px(){const s=Ic("canvas");return s.style.display="block",s}const Zm={};function Rc(s){s in Zm||(Zm[s]=!0,console.warn(s))}function Lx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Dx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qm=new yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jm=new yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ma={[os]:{transfer:Pc,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[_i]:{transfer:Bt,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Bc]:{transfer:Pc,primaries:Dc,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Jm),fromReference:s=>s.applyMatrix3(Qm)},[dh]:{transfer:Bt,primaries:Dc,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Jm),fromReference:s=>s.applyMatrix3(Qm).convertLinearToSRGB()}},Ix=new Set([os,Bc]),Dt={enabled:!0,_workingColorSpace:os,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ix.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=Ma[e].toReference,a=Ma[t].fromReference;return a(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ma[s].primaries},getTransfer:function(s){return s===ns?Pc:Ma[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(Ma[e].luminanceCoefficients)}};function Io(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Af(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ho;class Ux{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ho===void 0&&(ho=Ic("canvas")),ho.width=e.width,ho.height=e.height;const r=ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ho}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ic("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Io(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Io(t[r]/255)*255):t[r]=Io(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fx=0;class w0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,f=a.length;u<f;u++)a[u].isDataTexture?l.push(Cf(a[u].image)):l.push(Cf(a[u]))}else l=Cf(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Cf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ux.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ox=0;class Hn extends Go{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,r=Fs,a=Fs,l=Ui,u=Os,f=Oi,h=wr,p=Hn.DEFAULT_ANISOTROPY,g=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Mr(),this.name="",this.source=new w0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==f0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ed:e.x=e.x-Math.floor(e.x);break;case Fs:e.x=e.x<0?0:1;break;case wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ed:e.y=e.y-Math.floor(e.y);break;case Fs:e.y=e.y<0?0:1;break;case wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=f0;Hn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,t=0,r=0,a=1){nn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,p=h[0],g=h[4],_=h[8],v=h[1],S=h[5],E=h[9],M=h[2],x=h[6],y=h[10];if(Math.abs(g-v)<.01&&Math.abs(_-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+M)<.1&&Math.abs(E+x)<.1&&Math.abs(p+S+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,N=(S+1)/2,O=(y+1)/2,B=(g+v)/4,I=(_+M)/4,F=(E+x)/4;return P>N&&P>O?P<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(P),a=B/r,l=I/r):N>O?N<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(N),r=B/a,l=F/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=I/l,a=F/l),this.set(r,a,l,t),this}let C=Math.sqrt((x-E)*(x-E)+(_-M)*(_-M)+(v-g)*(v-g));return Math.abs(C)<.001&&(C=1),this.x=(x-E)/C,this.y=(_-M)/C,this.z=(v-g)/C,this.w=Math.acos((p+S+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kx extends Go{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Hn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new w0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends kx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class T0 extends Hn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Si,this.minFilter=Si,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zx extends Hn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Si,this.minFilter=Si,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ka{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,f){let h=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];const v=l[u+0],S=l[u+1],E=l[u+2],M=l[u+3];if(f===0){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f===1){e[t+0]=v,e[t+1]=S,e[t+2]=E,e[t+3]=M;return}if(_!==M||h!==v||p!==S||g!==E){let x=1-f;const y=h*v+p*S+g*E+_*M,C=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const O=Math.sqrt(P),B=Math.atan2(O,y*C);x=Math.sin(x*B)/O,f=Math.sin(f*B)/O}const N=f*C;if(h=h*x+v*N,p=p*x+S*N,g=g*x+E*N,_=_*x+M*N,x===1-f){const O=1/Math.sqrt(h*h+p*p+g*g+_*_);h*=O,p*=O,g*=O,_*=O}}e[t]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,u){const f=r[a],h=r[a+1],p=r[a+2],g=r[a+3],_=l[u],v=l[u+1],S=l[u+2],E=l[u+3];return e[t]=f*E+g*_+h*S-p*v,e[t+1]=h*E+g*v+p*_-f*S,e[t+2]=p*E+g*S+f*v-h*_,e[t+3]=g*E-f*_-h*v-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(r/2),g=f(a/2),_=f(l/2),v=h(r/2),S=h(a/2),E=h(l/2);switch(u){case"XYZ":this._x=v*g*_+p*S*E,this._y=p*S*_-v*g*E,this._z=p*g*E+v*S*_,this._w=p*g*_-v*S*E;break;case"YXZ":this._x=v*g*_+p*S*E,this._y=p*S*_-v*g*E,this._z=p*g*E-v*S*_,this._w=p*g*_+v*S*E;break;case"ZXY":this._x=v*g*_-p*S*E,this._y=p*S*_+v*g*E,this._z=p*g*E+v*S*_,this._w=p*g*_-v*S*E;break;case"ZYX":this._x=v*g*_-p*S*E,this._y=p*S*_+v*g*E,this._z=p*g*E-v*S*_,this._w=p*g*_+v*S*E;break;case"YZX":this._x=v*g*_+p*S*E,this._y=p*S*_+v*g*E,this._z=p*g*E-v*S*_,this._w=p*g*_-v*S*E;break;case"XZY":this._x=v*g*_-p*S*E,this._y=p*S*_-v*g*E,this._z=p*g*E+v*S*_,this._w=p*g*_+v*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],f=t[5],h=t[9],p=t[2],g=t[6],_=t[10],v=r+f+_;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(g-h)*S,this._y=(l-p)*S,this._z=(u-a)*S}else if(r>f&&r>_){const S=2*Math.sqrt(1+r-f-_);this._w=(g-h)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+p)/S}else if(f>_){const S=2*Math.sqrt(1+f-r-_);this._w=(l-p)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(h+g)/S}else{const S=2*Math.sqrt(1+_-r-f);this._w=(u-a)/S,this._x=(l+p)/S,this._y=(h+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,f=t._x,h=t._y,p=t._z,g=t._w;return this._x=r*g+u*f+a*p-l*h,this._y=a*g+u*h+l*f-r*p,this._z=l*g+u*p+r*h-a*f,this._w=u*g-r*f-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let f=u*e._w+r*e._x+a*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const h=1-f*f;if(h<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),g=Math.atan2(p,f),_=Math.sin((1-t)*g)/p,v=Math.sin(t*g)/p;return this._w=u*_+this._w*v,this._x=r*_+this._x*v,this._y=a*_+this._y*v,this._z=l*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,r=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*a-f*r),g=2*(f*t-l*a),_=2*(l*r-u*t);return this.x=t+h*p+u*_-f*g,this.y=r+h*g+f*p-l*_,this.z=a+h*_+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=a*h-l*f,this.y=l*u-r*h,this.z=r*f-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Rf.copy(this).projectOnVector(e),this.sub(Rf)}reflect(e){return this.sub(Rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rf=new $,eg=new ka;class za{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Di):Di.fromBufferAttribute(l,u),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Wl.copy(r.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),jl.subVectors(this.max,Ea),po.subVectors(e.a,Ea),mo.subVectors(e.b,Ea),go.subVectors(e.c,Ea),qr.subVectors(mo,po),Kr.subVectors(go,mo),Ts.subVectors(po,go);let t=[0,-qr.z,qr.y,0,-Kr.z,Kr.y,0,-Ts.z,Ts.y,qr.z,0,-qr.x,Kr.z,0,-Kr.x,Ts.z,0,-Ts.x,-qr.y,qr.x,0,-Kr.y,Kr.x,0,-Ts.y,Ts.x,0];return!bf(t,po,mo,go,jl)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,po,mo,go,jl))?!1:(Xl.crossVectors(qr,Kr),t=[Xl.x,Xl.y,Xl.z],bf(t,po,mo,go,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ur=[new $,new $,new $,new $,new $,new $,new $,new $],Di=new $,Wl=new za,po=new $,mo=new $,go=new $,qr=new $,Kr=new $,Ts=new $,Ea=new $,jl=new $,Xl=new $,As=new $;function bf(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){As.fromArray(s,l);const f=a.x*Math.abs(As.x)+a.y*Math.abs(As.y)+a.z*Math.abs(As.z),h=e.dot(As),p=t.dot(As),g=r.dot(As);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>f)return!1}return!0}const Bx=new za,wa=new $,Pf=new $;class Ba{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Bx.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(wa,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Pf)),this.expandByPoint(wa.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fr=new $,Lf=new $,$l=new $,Zr=new $,Df=new $,Yl=new $,Nf=new $;class Hc{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Lf.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Lf);const l=e.distanceTo(t)*.5,u=-this.direction.dot($l),f=Zr.dot(this.direction),h=-Zr.dot($l),p=Zr.lengthSq(),g=Math.abs(1-u*u);let _,v,S,E;if(g>0)if(_=u*h-f,v=u*f-h,E=l*g,_>=0)if(v>=-E)if(v<=E){const M=1/g;_*=M,v*=M,S=_*(_+u*v+2*f)+v*(u*_+v+2*h)+p}else v=l,_=Math.max(0,-(u*v+f)),S=-_*_+v*(v+2*h)+p;else v=-l,_=Math.max(0,-(u*v+f)),S=-_*_+v*(v+2*h)+p;else v<=-E?(_=Math.max(0,-(-u*l+f)),v=_>0?-l:Math.min(Math.max(-l,-h),l),S=-_*_+v*(v+2*h)+p):v<=E?(_=0,v=Math.min(Math.max(-l,-h),l),S=v*(v+2*h)+p):(_=Math.max(0,-(u*l+f)),v=_>0?l:Math.min(Math.max(-l,-h),l),S=-_*_+v*(v+2*h)+p);else v=u>0?-l:l,_=Math.max(0,-(u*v+f)),S=-_*_+v*(v+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(Lf).addScaledVector($l,v),S}intersectSphere(e,t){fr.subVectors(e.center,this.origin);const r=fr.dot(this.direction),a=fr.dot(fr)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,f,h;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,a=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,a=(e.min.x-v.x)*p),g>=0?(l=(e.min.y-v.y)*g,u=(e.max.y-v.y)*g):(l=(e.max.y-v.y)*g,u=(e.min.y-v.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),_>=0?(f=(e.min.z-v.z)*_,h=(e.max.z-v.z)*_):(f=(e.max.z-v.z)*_,h=(e.min.z-v.z)*_),r>h||f>a)||((f>r||r!==r)&&(r=f),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,r,a,l){Df.subVectors(t,e),Yl.subVectors(r,e),Nf.crossVectors(Df,Yl);let u=this.direction.dot(Nf),f;if(u>0){if(a)return null;f=1}else if(u<0)f=-1,u=-u;else return null;Zr.subVectors(this.origin,e);const h=f*this.direction.dot(Yl.crossVectors(Zr,Yl));if(h<0)return null;const p=f*this.direction.dot(Df.cross(Zr));if(p<0||h+p>u)return null;const g=-f*Zr.dot(Nf);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(e,t,r,a,l,u,f,h,p,g,_,v,S,E,M,x){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,f,h,p,g,_,v,S,E,M,x)}set(e,t,r,a,l,u,f,h,p,g,_,v,S,E,M,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=a,y[1]=l,y[5]=u,y[9]=f,y[13]=h,y[2]=p,y[6]=g,y[10]=_,y[14]=v,y[3]=S,y[7]=E,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/vo.setFromMatrixColumn(e,0).length(),l=1/vo.setFromMatrixColumn(e,1).length(),u=1/vo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(a),p=Math.sin(a),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const v=u*g,S=u*_,E=f*g,M=f*_;t[0]=h*g,t[4]=-h*_,t[8]=p,t[1]=S+E*p,t[5]=v-M*p,t[9]=-f*h,t[2]=M-v*p,t[6]=E+S*p,t[10]=u*h}else if(e.order==="YXZ"){const v=h*g,S=h*_,E=p*g,M=p*_;t[0]=v+M*f,t[4]=E*f-S,t[8]=u*p,t[1]=u*_,t[5]=u*g,t[9]=-f,t[2]=S*f-E,t[6]=M+v*f,t[10]=u*h}else if(e.order==="ZXY"){const v=h*g,S=h*_,E=p*g,M=p*_;t[0]=v-M*f,t[4]=-u*_,t[8]=E+S*f,t[1]=S+E*f,t[5]=u*g,t[9]=M-v*f,t[2]=-u*p,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const v=u*g,S=u*_,E=f*g,M=f*_;t[0]=h*g,t[4]=E*p-S,t[8]=v*p+M,t[1]=h*_,t[5]=M*p+v,t[9]=S*p-E,t[2]=-p,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,S=u*p,E=f*h,M=f*p;t[0]=h*g,t[4]=M-v*_,t[8]=E*_+S,t[1]=_,t[5]=u*g,t[9]=-f*g,t[2]=-p*g,t[6]=S*_+E,t[10]=v-M*_}else if(e.order==="XZY"){const v=u*h,S=u*p,E=f*h,M=f*p;t[0]=h*g,t[4]=-_,t[8]=p*g,t[1]=v*_+M,t[5]=u*g,t[9]=S*_-E,t[2]=E*_-S,t[6]=f*g,t[10]=M*_+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hx,e,Vx)}lookAt(e,t,r){const a=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Qr.crossVectors(r,ai),Qr.lengthSq()===0&&(Math.abs(r.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Qr.crossVectors(r,ai)),Qr.normalize(),ql.crossVectors(ai,Qr),a[0]=Qr.x,a[4]=ql.x,a[8]=ai.x,a[1]=Qr.y,a[5]=ql.y,a[9]=ai.y,a[2]=Qr.z,a[6]=ql.z,a[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],p=r[12],g=r[1],_=r[5],v=r[9],S=r[13],E=r[2],M=r[6],x=r[10],y=r[14],C=r[3],P=r[7],N=r[11],O=r[15],B=a[0],I=a[4],F=a[8],le=a[12],w=a[1],A=a[5],te=a[9],ie=a[13],se=a[2],Se=a[6],X=a[10],_e=a[14],H=a[3],ge=a[7],q=a[11],b=a[15];return l[0]=u*B+f*w+h*se+p*H,l[4]=u*I+f*A+h*Se+p*ge,l[8]=u*F+f*te+h*X+p*q,l[12]=u*le+f*ie+h*_e+p*b,l[1]=g*B+_*w+v*se+S*H,l[5]=g*I+_*A+v*Se+S*ge,l[9]=g*F+_*te+v*X+S*q,l[13]=g*le+_*ie+v*_e+S*b,l[2]=E*B+M*w+x*se+y*H,l[6]=E*I+M*A+x*Se+y*ge,l[10]=E*F+M*te+x*X+y*q,l[14]=E*le+M*ie+x*_e+y*b,l[3]=C*B+P*w+N*se+O*H,l[7]=C*I+P*A+N*Se+O*ge,l[11]=C*F+P*te+N*X+O*q,l[15]=C*le+P*ie+N*_e+O*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],f=e[5],h=e[9],p=e[13],g=e[2],_=e[6],v=e[10],S=e[14],E=e[3],M=e[7],x=e[11],y=e[15];return E*(+l*h*_-a*p*_-l*f*v+r*p*v+a*f*S-r*h*S)+M*(+t*h*S-t*p*v+l*u*v-a*u*S+a*p*g-l*h*g)+x*(+t*p*_-t*f*S-l*u*_+r*u*S+l*f*g-r*p*g)+y*(-a*f*g-t*h*_+t*f*v+a*u*_-r*u*v+r*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],_=e[9],v=e[10],S=e[11],E=e[12],M=e[13],x=e[14],y=e[15],C=_*x*p-M*v*p+M*h*S-f*x*S-_*h*y+f*v*y,P=E*v*p-g*x*p-E*h*S+u*x*S+g*h*y-u*v*y,N=g*M*p-E*_*p+E*f*S-u*M*S-g*f*y+u*_*y,O=E*_*h-g*M*h-E*f*v+u*M*v+g*f*x-u*_*x,B=t*C+r*P+a*N+l*O;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/B;return e[0]=C*I,e[1]=(M*v*l-_*x*l-M*a*S+r*x*S+_*a*y-r*v*y)*I,e[2]=(f*x*l-M*h*l+M*a*p-r*x*p-f*a*y+r*h*y)*I,e[3]=(_*h*l-f*v*l-_*a*p+r*v*p+f*a*S-r*h*S)*I,e[4]=P*I,e[5]=(g*x*l-E*v*l+E*a*S-t*x*S-g*a*y+t*v*y)*I,e[6]=(E*h*l-u*x*l-E*a*p+t*x*p+u*a*y-t*h*y)*I,e[7]=(u*v*l-g*h*l+g*a*p-t*v*p-u*a*S+t*h*S)*I,e[8]=N*I,e[9]=(E*_*l-g*M*l-E*r*S+t*M*S+g*r*y-t*_*y)*I,e[10]=(u*M*l-E*f*l+E*r*p-t*M*p-u*r*y+t*f*y)*I,e[11]=(g*f*l-u*_*l-g*r*p+t*_*p+u*r*S-t*f*S)*I,e[12]=O*I,e[13]=(g*M*a-E*_*a+E*r*v-t*M*v-g*r*x+t*_*x)*I,e[14]=(E*f*a-u*M*a-E*r*h+t*M*h+u*r*x-t*f*x)*I,e[15]=(u*_*a-g*f*a+g*r*h-t*_*h-u*r*v+t*f*v)*I,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,p=l*u,g=l*f;return this.set(p*u+r,p*f-a*h,p*h+a*f,0,p*f+a*h,g*f+r,g*h-a*u,0,p*h-a*f,g*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,p=l+l,g=u+u,_=f+f,v=l*p,S=l*g,E=l*_,M=u*g,x=u*_,y=f*_,C=h*p,P=h*g,N=h*_,O=r.x,B=r.y,I=r.z;return a[0]=(1-(M+y))*O,a[1]=(S+N)*O,a[2]=(E-P)*O,a[3]=0,a[4]=(S-N)*B,a[5]=(1-(v+y))*B,a[6]=(x+C)*B,a[7]=0,a[8]=(E+P)*I,a[9]=(x-C)*I,a[10]=(1-(v+M))*I,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=vo.set(a[0],a[1],a[2]).length();const u=vo.set(a[4],a[5],a[6]).length(),f=vo.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Ni.copy(this);const p=1/l,g=1/u,_=1/f;return Ni.elements[0]*=p,Ni.elements[1]*=p,Ni.elements[2]*=p,Ni.elements[4]*=g,Ni.elements[5]*=g,Ni.elements[6]*=g,Ni.elements[8]*=_,Ni.elements[9]*=_,Ni.elements[10]*=_,t.setFromRotationMatrix(Ni),r.x=l,r.y=u,r.z=f,this}makePerspective(e,t,r,a,l,u,f=xr){const h=this.elements,p=2*l/(t-e),g=2*l/(r-a),_=(t+e)/(t-e),v=(r+a)/(r-a);let S,E;if(f===xr)S=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(f===Nc)S=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=p,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=g,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,u,f=xr){const h=this.elements,p=1/(t-e),g=1/(r-a),_=1/(u-l),v=(t+e)*p,S=(r+a)*g;let E,M;if(f===xr)E=(u+l)*_,M=-2*_;else if(f===Nc)E=l*_,M=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=M,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const vo=new $,Ni=new $t,Hx=new $(0,0,0),Vx=new $(1,1,1),Qr=new $,ql=new $,ai=new $,tg=new $t,ng=new ka;class Tr{constructor(e=0,t=0,r=0,a=Tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],g=a[9],_=a[2],v=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Tn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-Tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ng.setFromEuler(this),this.setFromQuaternion(ng,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tr.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gx=0;const ig=new $,_o=new ka,dr=new $t,Kl=new $,Ta=new $,Wx=new $,jx=new ka,rg=new $(1,0,0),sg=new $(0,1,0),og=new $(0,0,1),ag={type:"added"},Xx={type:"removed"},xo={type:"childadded",child:null},If={type:"childremoved",child:null};class In extends Go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new $,t=new Tr,r=new ka,a=new $(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $t},normalMatrix:{value:new yt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(rg,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(og,e)}translateOnAxis(e,t){return ig.copy(e).applyQuaternion(this.quaternion),this.position.add(ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rg,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Kl.copy(e):Kl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Ta,Kl,this.up):dr.lookAt(Kl,Ta,this.up),this.quaternion.setFromRotationMatrix(dr),a&&(dr.extractRotation(a.matrixWorld),_o.setFromRotationMatrix(dr),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ag),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xx),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ag),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const _=h[p];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));a.material=f}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let f=0;f<this.children.length;f++)a.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];a.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),g=u(e.images),_=u(e.shapes),v=u(e.skeletons),S=u(e.animations),E=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(f){const h=[];for(const p in f){const g=f[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}In.DEFAULT_UP=new $(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new $,hr=new $,Uf=new $,pr=new $,yo=new $,So=new $,lg=new $,Ff=new $,Of=new $,kf=new $,zf=new nn,Bf=new nn,Hf=new nn;class yi{constructor(e=new $,t=new $,r=new $){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Ii.subVectors(e,t),a.cross(Ii);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Ii.subVectors(a,t),hr.subVectors(r,t),Uf.subVectors(e,t);const u=Ii.dot(Ii),f=Ii.dot(hr),h=Ii.dot(Uf),p=hr.dot(hr),g=hr.dot(Uf),_=u*p-f*f;if(_===0)return l.set(0,0,0),null;const v=1/_,S=(p*h-f*g)*v,E=(u*g-f*h)*v;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,r,a,l,u,f,h){return this.getBarycoord(e,t,r,a,pr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,pr.x),h.addScaledVector(u,pr.y),h.addScaledVector(f,pr.z),h)}static getInterpolatedAttribute(e,t,r,a,l,u){return zf.setScalar(0),Bf.setScalar(0),Hf.setScalar(0),zf.fromBufferAttribute(e,t),Bf.fromBufferAttribute(e,r),Hf.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(zf,l.x),u.addScaledVector(Bf,l.y),u.addScaledVector(Hf,l.z),u}static isFrontFacing(e,t,r,a){return Ii.subVectors(r,t),hr.subVectors(e,t),Ii.cross(hr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Ii.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return yi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,f;yo.subVectors(a,r),So.subVectors(l,r),Ff.subVectors(e,r);const h=yo.dot(Ff),p=So.dot(Ff);if(h<=0&&p<=0)return t.copy(r);Of.subVectors(e,a);const g=yo.dot(Of),_=So.dot(Of);if(g>=0&&_<=g)return t.copy(a);const v=h*_-g*p;if(v<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(yo,u);kf.subVectors(e,l);const S=yo.dot(kf),E=So.dot(kf);if(E>=0&&S<=E)return t.copy(l);const M=S*p-h*E;if(M<=0&&p>=0&&E<=0)return f=p/(p-E),t.copy(r).addScaledVector(So,f);const x=g*E-S*_;if(x<=0&&_-g>=0&&S-E>=0)return lg.subVectors(l,a),f=(_-g)/(_-g+(S-E)),t.copy(a).addScaledVector(lg,f);const y=1/(x+M+v);return u=M*y,f=v*y,t.copy(r).addScaledVector(yo,u).addScaledVector(So,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function Vf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ve{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Dt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Dt.workingColorSpace){if(e=hh(e,1),t=Tn(t,0,1),r=Tn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Vf(u,l,e+1/3),this.g=Vf(u,l,e),this.b=Vf(u,l,e-1/3)}return Dt.toWorkingColorSpace(this,a),this}setStyle(e,t=_i){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],f=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){const r=A0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}copyLinearToSRGB(e){return this.r=Af(e.r),this.g=Af(e.g),this.b=Af(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Dt.fromWorkingColorSpace(Nn.copy(this),e),Math.round(Tn(Nn.r*255,0,255))*65536+Math.round(Tn(Nn.g*255,0,255))*256+Math.round(Tn(Nn.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Nn.copy(this),t);const r=Nn.r,a=Nn.g,l=Nn.b,u=Math.max(r,a,l),f=Math.min(r,a,l);let h,p;const g=(f+u)/2;if(f===u)h=0,p=0;else{const _=u-f;switch(p=g<=.5?_/(u+f):_/(2-u-f),u){case r:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-r)/_+2;break;case l:h=(r-a)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=_i){Dt.fromWorkingColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,a=Nn.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(Zl);const r=Ia(Jr.h,Zl.h,t),a=Ia(Jr.s,Zl.s,t),l=Ia(Jr.l,Zl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Ve;Ve.NAMES=A0;let $x=0;class zs extends Go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Qi,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=hd,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(r.blending=this.blending),this.side!==ss&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dd&&(r.blendSrc=this.blendSrc),this.blendDst!==hd&&(r.blendDst=this.blendDst),this.blendEquation!==Is&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ym&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==fo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ha extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=s0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new $,Ql=new gt;class qt{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Zd,this.updateRanges=[],this.gpuType=_r,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Fi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ut(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array),a=Ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array),a=Ut(a,this.array),l=Ut(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zd&&(e.usage=this.usage),e}}class C0 extends qt{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class R0 extends qt{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Xt extends qt{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Yx=0;const vi=new $t,Gf=new In,Mo=new $,li=new za,Aa=new za,yn=new $;class cn extends Go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E0(e)?R0:C0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new yt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,r){return vi.makeTranslation(e,t,r),this.applyMatrix4(vi),this}scale(e,t,r){return vi.makeScale(e,t,r),this.applyMatrix4(vi),this}lookAt(e){return Gf.lookAt(e),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(e){const t=[];for(let r=0,a=e.length;r<a;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new Xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];li.setFromBufferAttribute(l),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const r=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Aa.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(li.min,Aa.min),li.expandByPoint(yn),yn.addVectors(li.max,Aa.max),li.expandByPoint(yn)):(li.expandByPoint(Aa.min),li.expandByPoint(Aa.max))}li.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)yn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(yn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)yn.fromBufferAttribute(f,p),h&&(Mo.fromBufferAttribute(e,p),yn.add(Mo)),a=Math.max(a,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),f=[],h=[];for(let F=0;F<r.count;F++)f[F]=new $,h[F]=new $;const p=new $,g=new $,_=new $,v=new gt,S=new gt,E=new gt,M=new $,x=new $;function y(F,le,w){p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,le),_.fromBufferAttribute(r,w),v.fromBufferAttribute(l,F),S.fromBufferAttribute(l,le),E.fromBufferAttribute(l,w),g.sub(p),_.sub(p),S.sub(v),E.sub(v);const A=1/(S.x*E.y-E.x*S.y);isFinite(A)&&(M.copy(g).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(A),x.copy(_).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(A),f[F].add(M),f[le].add(M),f[w].add(M),h[F].add(x),h[le].add(x),h[w].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,le=C.length;F<le;++F){const w=C[F],A=w.start,te=w.count;for(let ie=A,se=A+te;ie<se;ie+=3)y(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}const P=new $,N=new $,O=new $,B=new $;function I(F){O.fromBufferAttribute(a,F),B.copy(O);const le=f[F];P.copy(le),P.sub(O.multiplyScalar(O.dot(le))).normalize(),N.crossVectors(B,le);const A=N.dot(h[F])<0?-1:1;u.setXYZW(F,P.x,P.y,P.z,A)}for(let F=0,le=C.length;F<le;++F){const w=C[F],A=w.start,te=w.count;for(let ie=A,se=A+te;ie<se;ie+=3)I(e.getX(ie+0)),I(e.getX(ie+1)),I(e.getX(ie+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,S=r.count;v<S;v++)r.setXYZ(v,0,0,0);const a=new $,l=new $,u=new $,f=new $,h=new $,p=new $,g=new $,_=new $;if(e)for(let v=0,S=e.count;v<S;v+=3){const E=e.getX(v+0),M=e.getX(v+1),x=e.getX(v+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,M),u.fromBufferAttribute(t,x),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),f.fromBufferAttribute(r,E),h.fromBufferAttribute(r,M),p.fromBufferAttribute(r,x),f.add(g),h.add(g),p.add(g),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let v=0,S=t.count;v<S;v+=3)a.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(f,h){const p=f.array,g=f.itemSize,_=f.normalized,v=new p.constructor(h.length*g);let S=0,E=0;for(let M=0,x=h.length;M<x;M++){f.isInterleavedBufferAttribute?S=h[M]*f.data.stride+f.offset:S=h[M]*g;for(let y=0;y<g;y++)v[E++]=p[S++]}return new qt(v,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,r=this.index.array,a=this.attributes;for(const f in a){const h=a[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let g=0,_=p.length;g<_;g++){const v=p[g],S=e(v,r);h.push(S)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let _=0,v=p.length;_<v;_++){const S=p[_];g.push(S.toJSON(e.data))}g.length>0&&(a[h]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const g=a[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],_=l[p];for(let v=0,S=_.length;v<S;v++)g.push(_[v].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cg=new $t,Cs=new Hc,Jl=new Ba,ug=new $,ec=new $,tc=new $,nc=new $,Wf=new $,ic=new $,fg=new $,rc=new $;class Mi extends In{constructor(e=new cn,t=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const f=this.morphTargetInfluences;if(l&&f){ic.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const g=f[h],_=l[h];g!==0&&(Wf.fromBufferAttribute(_,e),u?ic.addScaledVector(Wf,g):ic.addScaledVector(Wf.sub(t),g))}t.add(ic)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Jl.copy(r.boundingSphere),Jl.applyMatrix4(l),Cs.copy(e.ray).recast(e.near),!(Jl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Jl,ug)===null||Cs.origin.distanceToSquared(ug)>(e.far-e.near)**2))&&(cg.copy(l).invert(),Cs.copy(e.ray).applyMatrix4(cg),!(r.boundingBox!==null&&Cs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,v=l.groups,S=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,M=v.length;E<M;E++){const x=v[E],y=u[x.materialIndex],C=Math.max(x.start,S.start),P=Math.min(f.count,Math.min(x.start+x.count,S.start+S.count));for(let N=C,O=P;N<O;N+=3){const B=f.getX(N),I=f.getX(N+1),F=f.getX(N+2);a=sc(this,y,e,r,p,g,_,B,I,F),a&&(a.faceIndex=Math.floor(N/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),M=Math.min(f.count,S.start+S.count);for(let x=E,y=M;x<y;x+=3){const C=f.getX(x),P=f.getX(x+1),N=f.getX(x+2);a=sc(this,u,e,r,p,g,_,C,P,N),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,M=v.length;E<M;E++){const x=v[E],y=u[x.materialIndex],C=Math.max(x.start,S.start),P=Math.min(h.count,Math.min(x.start+x.count,S.start+S.count));for(let N=C,O=P;N<O;N+=3){const B=N,I=N+1,F=N+2;a=sc(this,y,e,r,p,g,_,B,I,F),a&&(a.faceIndex=Math.floor(N/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),M=Math.min(h.count,S.start+S.count);for(let x=E,y=M;x<y;x+=3){const C=x,P=x+1,N=x+2;a=sc(this,u,e,r,p,g,_,C,P,N),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function qx(s,e,t,r,a,l,u,f){let h;if(e.side===Qn?h=r.intersectTriangle(u,l,a,!0,f):h=r.intersectTriangle(a,l,u,e.side===ss,f),h===null)return null;rc.copy(f),rc.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(rc);return p<t.near||p>t.far?null:{distance:p,point:rc.clone(),object:s}}function sc(s,e,t,r,a,l,u,f,h,p){s.getVertexPosition(f,ec),s.getVertexPosition(h,tc),s.getVertexPosition(p,nc);const g=qx(s,e,t,r,ec,tc,nc,fg);if(g){const _=new $;yi.getBarycoord(fg,ec,tc,nc,_),a&&(g.uv=yi.getInterpolatedAttribute(a,f,h,p,_,new gt)),l&&(g.uv1=yi.getInterpolatedAttribute(l,f,h,p,_,new gt)),u&&(g.normal=yi.getInterpolatedAttribute(u,f,h,p,_,new $),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:h,c:p,normal:new $,materialIndex:0};yi.getNormal(ec,tc,nc,v.normal),g.face=v,g.barycoord=_}return g}class Va extends cn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const f=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],g=[],_=[];let v=0,S=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(_,2));function E(M,x,y,C,P,N,O,B,I,F,le){const w=N/I,A=O/F,te=N/2,ie=O/2,se=B/2,Se=I+1,X=F+1;let _e=0,H=0;const ge=new $;for(let q=0;q<X;q++){const b=q*A-ie;for(let z=0;z<Se;z++){const oe=z*w-te;ge[M]=oe*C,ge[x]=b*P,ge[y]=se,p.push(ge.x,ge.y,ge.z),ge[M]=0,ge[x]=0,ge[y]=B>0?1:-1,g.push(ge.x,ge.y,ge.z),_.push(z/I),_.push(1-q/F),_e+=1}}for(let q=0;q<F;q++)for(let b=0;b<I;b++){const z=v+b+Se*q,oe=v+b+Se*(q+1),G=v+(b+1)+Se*(q+1),re=v+(b+1)+Se*q;h.push(z,oe,re),h.push(oe,G,re),H+=6}f.addGroup(S,H,le),S+=H,v+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ho(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function zn(s){const e={};for(let t=0;t<s.length;t++){const r=Ho(s[t]);for(const a in r)e[a]=r[a]}return e}function Kx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function b0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Oa={clone:Ho,merge:zn};var Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=Kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class P0 extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=xr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const es=new $,dg=new gt,hg=new gt;class xi extends P0{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,dg,hg),t.subVectors(hg,dg)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Na*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/h,t-=u.offsetY*r/p,a*=u.width/h,r*=u.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Eo=-90,wo=1;class Jx extends In{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new xi(Eo,wo,e,t);a.layers=this.layers,this.add(a);const l=new xi(Eo,wo,e,t);l.layers=this.layers,this.add(l);const u=new xi(Eo,wo,e,t);u.layers=this.layers,this.add(u);const f=new xi(Eo,wo,e,t);f.layers=this.layers,this.add(f);const h=new xi(Eo,wo,e,t);h.layers=this.layers,this.add(h);const p=new xi(Eo,wo,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,f,h]=t;for(const p of t)this.remove(p);if(e===xr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,p,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,f),e.setRenderTarget(r,3,a),e.render(t,h),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(_,v,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class L0 extends Hn{constructor(e,t,r,a,l,u,f,h,p,g){e=e!==void 0?e:[],t=t!==void 0?t:Oo,super(e,t,r,a,l,u,f,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ey extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new L0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Va(5,5,5),l=new An({name:"CubemapFromEquirect",uniforms:Ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Qn,blending:yr});l.uniforms.tEquirect.value=t;const u=new Mi(a,l),f=t.minFilter;return t.minFilter===Os&&(t.minFilter=Ui),new Jx(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const jf=new $,ty=new $,ny=new yt;class Ds{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=jf.subVectors(r,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(jf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||ny.getNormalMatrix(e),a=this.coplanarPoint(jf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new Ba,oc=new $;class D0{constructor(e=new Ds,t=new Ds,r=new Ds,a=new Ds,l=new Ds,u=new Ds){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(a),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=xr){const r=this.planes,a=e.elements,l=a[0],u=a[1],f=a[2],h=a[3],p=a[4],g=a[5],_=a[6],v=a[7],S=a[8],E=a[9],M=a[10],x=a[11],y=a[12],C=a[13],P=a[14],N=a[15];if(r[0].setComponents(h-l,v-p,x-S,N-y).normalize(),r[1].setComponents(h+l,v+p,x+S,N+y).normalize(),r[2].setComponents(h+u,v+g,x+E,N+C).normalize(),r[3].setComponents(h-u,v-g,x-E,N-C).normalize(),r[4].setComponents(h-f,v-_,x-M,N-P).normalize(),t===xr)r[5].setComponents(h+f,v+_,x+M,N+P).normalize();else if(t===Nc)r[5].setComponents(f,_,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(oc.x=a.normal.x>0?e.max.x:e.min.x,oc.y=a.normal.y>0?e.max.y:e.min.y,oc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function N0(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function iy(s){const e=new WeakMap;function t(f,h){const p=f.array,g=f.usage,_=p.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,p,g),f.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,h,p){const g=h.array,_=h.updateRanges;if(s.bindBuffer(p,f),_.length===0)s.bufferSubData(p,0,g);else{_.sort((S,E)=>S.start-E.start);let v=0;for(let S=1;S<_.length;S++){const E=_[v],M=_[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++v,_[v]=M)}_.length=v+1;for(let S=0,E=_.length;S<E;S++){const M=_[S];s.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=e.get(f);(!g||g.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,t(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,f,h),p.version=f.version}}return{get:a,remove:l,update:u}}class Vc extends cn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(a),p=f+1,g=h+1,_=e/f,v=t/h,S=[],E=[],M=[],x=[];for(let y=0;y<g;y++){const C=y*v-u;for(let P=0;P<p;P++){const N=P*_-l;E.push(N,-C,0),M.push(0,0,1),x.push(P/f),x.push(1-y/h)}}for(let y=0;y<h;y++)for(let C=0;C<f;C++){const P=C+p*y,N=C+p*(y+1),O=C+1+p*(y+1),B=C+1+p*y;S.push(P,N,B),S.push(N,O,B)}this.setIndex(S),this.setAttribute("position",new Xt(E,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.width,e.height,e.widthSegments,e.heightSegments)}}var ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,my=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_y=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ry=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,by=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ky=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ky=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,MS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ES=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,CS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,NS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,US=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,BS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,HS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,VS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,GS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,QS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,MM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,TM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,RM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,DM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,UM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,FM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:ry,alphahash_pars_fragment:sy,alphamap_fragment:oy,alphamap_pars_fragment:ay,alphatest_fragment:ly,alphatest_pars_fragment:cy,aomap_fragment:uy,aomap_pars_fragment:fy,batching_pars_vertex:dy,batching_vertex:hy,begin_vertex:py,beginnormal_vertex:my,bsdfs:gy,iridescence_fragment:vy,bumpmap_pars_fragment:_y,clipping_planes_fragment:xy,clipping_planes_pars_fragment:yy,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:My,color_fragment:Ey,color_pars_fragment:wy,color_pars_vertex:Ty,color_vertex:Ay,common:Cy,cube_uv_reflection_fragment:Ry,defaultnormal_vertex:by,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Dy,emissivemap_pars_fragment:Ny,colorspace_fragment:Iy,colorspace_pars_fragment:Uy,envmap_fragment:Fy,envmap_common_pars_fragment:Oy,envmap_pars_fragment:ky,envmap_pars_vertex:zy,envmap_physical_pars_fragment:Ky,envmap_vertex:By,fog_vertex:Hy,fog_pars_vertex:Vy,fog_fragment:Gy,fog_pars_fragment:Wy,gradientmap_pars_fragment:jy,lightmap_pars_fragment:Xy,lights_lambert_fragment:$y,lights_lambert_pars_fragment:Yy,lights_pars_begin:qy,lights_toon_fragment:Zy,lights_toon_pars_fragment:Qy,lights_phong_fragment:Jy,lights_phong_pars_fragment:eS,lights_physical_fragment:tS,lights_physical_pars_fragment:nS,lights_fragment_begin:iS,lights_fragment_maps:rS,lights_fragment_end:sS,logdepthbuf_fragment:oS,logdepthbuf_pars_fragment:aS,logdepthbuf_pars_vertex:lS,logdepthbuf_vertex:cS,map_fragment:uS,map_pars_fragment:fS,map_particle_fragment:dS,map_particle_pars_fragment:hS,metalnessmap_fragment:pS,metalnessmap_pars_fragment:mS,morphinstance_vertex:gS,morphcolor_vertex:vS,morphnormal_vertex:_S,morphtarget_pars_vertex:xS,morphtarget_vertex:yS,normal_fragment_begin:SS,normal_fragment_maps:MS,normal_pars_fragment:ES,normal_pars_vertex:wS,normal_vertex:TS,normalmap_pars_fragment:AS,clearcoat_normal_fragment_begin:CS,clearcoat_normal_fragment_maps:RS,clearcoat_pars_fragment:bS,iridescence_pars_fragment:PS,opaque_fragment:LS,packing:DS,premultiplied_alpha_fragment:NS,project_vertex:IS,dithering_fragment:US,dithering_pars_fragment:FS,roughnessmap_fragment:OS,roughnessmap_pars_fragment:kS,shadowmap_pars_fragment:zS,shadowmap_pars_vertex:BS,shadowmap_vertex:HS,shadowmask_pars_fragment:VS,skinbase_vertex:GS,skinning_pars_vertex:WS,skinning_vertex:jS,skinnormal_vertex:XS,specularmap_fragment:$S,specularmap_pars_fragment:YS,tonemapping_fragment:qS,tonemapping_pars_fragment:KS,transmission_fragment:ZS,transmission_pars_fragment:QS,uv_pars_fragment:JS,uv_pars_vertex:eM,uv_vertex:tM,worldpos_vertex:nM,background_vert:iM,background_frag:rM,backgroundCube_vert:sM,backgroundCube_frag:oM,cube_vert:aM,cube_frag:lM,depth_vert:cM,depth_frag:uM,distanceRGBA_vert:fM,distanceRGBA_frag:dM,equirect_vert:hM,equirect_frag:pM,linedashed_vert:mM,linedashed_frag:gM,meshbasic_vert:vM,meshbasic_frag:_M,meshlambert_vert:xM,meshlambert_frag:yM,meshmatcap_vert:SM,meshmatcap_frag:MM,meshnormal_vert:EM,meshnormal_frag:wM,meshphong_vert:TM,meshphong_frag:AM,meshphysical_vert:CM,meshphysical_frag:RM,meshtoon_vert:bM,meshtoon_frag:PM,points_vert:LM,points_frag:DM,shadow_vert:NM,shadow_frag:IM,sprite_vert:UM,sprite_frag:FM},We={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Ki={basic:{uniforms:zn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:zn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ve(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:zn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:zn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:zn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ve(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:zn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:zn([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:zn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:zn([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:zn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:zn([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:zn([We.common,We.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:zn([We.lights,We.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ki.physical={uniforms:zn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const ac={r:0,b:0,g:0},bs=new Tr,OM=new $t;function kM(s,e,t,r,a,l,u){const f=new Ve(0);let h=l===!0?0:1,p,g,_=null,v=0,S=null;function E(C){let P=C.isScene===!0?C.background:null;return P&&P.isTexture&&(P=(C.backgroundBlurriness>0?t:e).get(P)),P}function M(C){let P=!1;const N=E(C);N===null?y(f,h):N&&N.isColor&&(y(N,1),P=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(C,P){const N=E(P);N&&(N.isCubeTexture||N.mapping===zc)?(g===void 0&&(g=new Mi(new Va(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ho(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),bs.copy(P.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.material.uniforms.envMap.value=N,g.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(OM.makeRotationFromEuler(bs)),g.material.toneMapped=Dt.getTransfer(N.colorSpace)!==Bt,(_!==N||v!==N.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,_=N,v=N.version,S=s.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Mi(new Vc(2,2),new An({name:"BackgroundMaterial",uniforms:Ho(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Dt.getTransfer(N.colorSpace)!==Bt,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||v!==N.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,_=N,v=N.version,S=s.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function y(C,P){C.getRGB(ac,b0(s)),r.buffers.color.setClear(ac.r,ac.g,ac.b,P,u)}return{getClearColor:function(){return f},setClearColor:function(C,P=1){f.set(C),h=P,y(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,y(f,h)},render:M,addToRenderList:x}}function zM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=v(null);let l=a,u=!1;function f(w,A,te,ie,se){let Se=!1;const X=_(ie,te,A);l!==X&&(l=X,p(l.object)),Se=S(w,ie,te,se),Se&&E(w,ie,te,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(Se||u)&&(u=!1,N(w,A,te,ie),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function h(){return s.createVertexArray()}function p(w){return s.bindVertexArray(w)}function g(w){return s.deleteVertexArray(w)}function _(w,A,te){const ie=te.wireframe===!0;let se=r[w.id];se===void 0&&(se={},r[w.id]=se);let Se=se[A.id];Se===void 0&&(Se={},se[A.id]=Se);let X=Se[ie];return X===void 0&&(X=v(h()),Se[ie]=X),X}function v(w){const A=[],te=[],ie=[];for(let se=0;se<t;se++)A[se]=0,te[se]=0,ie[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:te,attributeDivisors:ie,object:w,attributes:{},index:null}}function S(w,A,te,ie){const se=l.attributes,Se=A.attributes;let X=0;const _e=te.getAttributes();for(const H in _e)if(_e[H].location>=0){const q=se[H];let b=Se[H];if(b===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(b=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(b=w.instanceColor)),q===void 0||q.attribute!==b||b&&q.data!==b.data)return!0;X++}return l.attributesNum!==X||l.index!==ie}function E(w,A,te,ie){const se={},Se=A.attributes;let X=0;const _e=te.getAttributes();for(const H in _e)if(_e[H].location>=0){let q=Se[H];q===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(q=w.instanceColor));const b={};b.attribute=q,q&&q.data&&(b.data=q.data),se[H]=b,X++}l.attributes=se,l.attributesNum=X,l.index=ie}function M(){const w=l.newAttributes;for(let A=0,te=w.length;A<te;A++)w[A]=0}function x(w){y(w,0)}function y(w,A){const te=l.newAttributes,ie=l.enabledAttributes,se=l.attributeDivisors;te[w]=1,ie[w]===0&&(s.enableVertexAttribArray(w),ie[w]=1),se[w]!==A&&(s.vertexAttribDivisor(w,A),se[w]=A)}function C(){const w=l.newAttributes,A=l.enabledAttributes;for(let te=0,ie=A.length;te<ie;te++)A[te]!==w[te]&&(s.disableVertexAttribArray(te),A[te]=0)}function P(w,A,te,ie,se,Se,X){X===!0?s.vertexAttribIPointer(w,A,te,se,Se):s.vertexAttribPointer(w,A,te,ie,se,Se)}function N(w,A,te,ie){M();const se=ie.attributes,Se=te.getAttributes(),X=A.defaultAttributeValues;for(const _e in Se){const H=Se[_e];if(H.location>=0){let ge=se[_e];if(ge===void 0&&(_e==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),_e==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),ge!==void 0){const q=ge.normalized,b=ge.itemSize,z=e.get(ge);if(z===void 0)continue;const oe=z.buffer,G=z.type,re=z.bytesPerElement,J=G===s.INT||G===s.UNSIGNED_INT||ge.gpuType===oh;if(ge.isInterleavedBufferAttribute){const de=ge.data,Te=de.stride,Ce=ge.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)y(H.location+Ie,de.meshPerAttribute);w.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)x(H.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Ie=0;Ie<H.locationSize;Ie++)P(H.location+Ie,b/H.locationSize,G,q,Te*re,(Ce+b/H.locationSize*Ie)*re,J)}else{if(ge.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)y(H.location+de,ge.meshPerAttribute);w.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let de=0;de<H.locationSize;de++)x(H.location+de);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let de=0;de<H.locationSize;de++)P(H.location+de,b/H.locationSize,G,q,b*re,b/H.locationSize*de*re,J)}}else if(X!==void 0){const q=X[_e];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(H.location,q);break;case 3:s.vertexAttrib3fv(H.location,q);break;case 4:s.vertexAttrib4fv(H.location,q);break;default:s.vertexAttrib1fv(H.location,q)}}}}C()}function O(){F();for(const w in r){const A=r[w];for(const te in A){const ie=A[te];for(const se in ie)g(ie[se].object),delete ie[se];delete A[te]}delete r[w]}}function B(w){if(r[w.id]===void 0)return;const A=r[w.id];for(const te in A){const ie=A[te];for(const se in ie)g(ie[se].object),delete ie[se];delete A[te]}delete r[w.id]}function I(w){for(const A in r){const te=r[A];if(te[w.id]===void 0)continue;const ie=te[w.id];for(const se in ie)g(ie[se].object),delete ie[se];delete te[w.id]}}function F(){le(),u=!0,l!==a&&(l=a,p(l.object))}function le(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:F,resetDefaultState:le,dispose:O,releaseStatesOfGeometry:B,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:x,disableUnusedAttributes:C}}function BM(s,e,t){let r;function a(p){r=p}function l(p,g){s.drawArrays(r,p,g),t.update(g,r,1)}function u(p,g,_){_!==0&&(s.drawArraysInstanced(r,p,g,_),t.update(g,r,_))}function f(p,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,_);let S=0;for(let E=0;E<_;E++)S+=g[E];t.update(S,r,1)}function h(p,g,_,v){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)u(p[E],g[E],v[E]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,g,0,v,0,_);let E=0;for(let M=0;M<_;M++)E+=g[M];for(let M=0;M<v.length;M++)t.update(E,r,v[M])}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function HM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(I){return!(I!==Oi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(I){const F=I===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==wr&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==_r&&!F)}function h(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(v===!0){const I=e.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=E>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:N,vertexTextures:O,maxSamples:B}}function VM(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Ds,f=new yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const S=_.length!==0||v||r!==0||a;return a=v,r=_.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,v){t=g(_,v,0)},this.setState=function(_,v,S){const E=_.clippingPlanes,M=_.clipIntersection,x=_.clipShadows,y=s.get(_);if(!a||E===null||E.length===0||l&&!x)l?g(null):p();else{const C=l?0:r,P=C*4;let N=y.clippingState||null;h.value=N,N=g(E,v,P,S);for(let O=0;O!==P;++O)N[O]=t[O];y.clippingState=N,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,v,S,E){const M=_!==null?_.length:0;let x=null;if(M!==0){if(x=h.value,E!==!0||x===null){const y=S+M*4,C=v.matrixWorldInverse;f.getNormalMatrix(C),(x===null||x.length<y)&&(x=new Float32Array(y));for(let P=0,N=S;P!==M;++P,N+=4)u.copy(_[P]).applyMatrix4(C,f),u.normal.toArray(x,N),x[N+3]=u.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function GM(s){let e=new WeakMap;function t(u,f){return f===Sd?u.mapping=Oo:f===Md&&(u.mapping=ko),u}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Sd||f===Md)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new ey(h.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const f=u.target;f.removeEventListener("dispose",a);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class I0 extends P0{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=g*this.view.offsetY,h=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Do=4,pg=[.125,.215,.35,.446,.526,.582],Us=20,Xf=new I0,mg=new Ve;let $f=null,Yf=0,qf=0,Kf=!1;const Ns=(1+Math.sqrt(5))/2,To=1/Ns,gg=[new $(-Ns,To,0),new $(Ns,To,0),new $(-To,0,Ns),new $(To,0,Ns),new $(0,Ns,-To),new $(0,Ns,To),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class vg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){$f=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),qf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($f,Yf,qf),this._renderer.xr.enabled=Kf,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oo||e.mapping===ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$f=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),qf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Sr,format:Oi,colorSpace:os,depthBuffer:!1},a=_g(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=WM(l)),this._blurMaterial=jM(l,e,t)}return a}_compileMaterial(e){const t=new Mi(this._lodPlanes[0],e);this._renderer.compile(t,Xf)}_sceneToCubeUV(e,t,r,a){const f=new xi(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,v=g.toneMapping;g.getClearColor(mg),g.toneMapping=rs,g.autoClear=!1;const S=new Ha({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),E=new Mi(new Va,S);let M=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,M=!0):(S.color.copy(mg),M=!0);for(let y=0;y<6;y++){const C=y%3;C===0?(f.up.set(0,h[y],0),f.lookAt(p[y],0,0)):C===1?(f.up.set(0,0,h[y]),f.lookAt(0,p[y],0)):(f.up.set(0,h[y],0),f.lookAt(0,0,p[y]));const P=this._cubeSize;lc(a,C*P,y>2?P:0,P,P),g.setRenderTarget(a),M&&g.render(E,f),g.render(e,f)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=v,g.autoClear=_,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Oo||e.mapping===ko;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xg());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Mi(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const h=this._cubeSize;lc(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,Xf)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=gg[(a-l-1)%gg.length];this._blur(e,l-1,l,u,f)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,f){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Mi(this._lodPlanes[a],p),v=p.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Us-1),M=l/E,x=isFinite(l)?1+Math.floor(g*M):Us;x>Us&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Us}`);const y=[];let C=0;for(let I=0;I<Us;++I){const F=I/M,le=Math.exp(-F*F/2);y.push(le),I===0?C+=le:I<x&&(C+=2*le)}for(let I=0;I<y.length;I++)y[I]=y[I]/C;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=y,v.latitudinal.value=u==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:P}=this;v.dTheta.value=E,v.mipInt.value=P-r;const N=this._sizeLods[a],O=3*N*(a>P-Do?a-P+Do:0),B=4*(this._cubeSize-N);lc(t,O,B,3*N,2*N),h.setRenderTarget(t),h.render(_,Xf)}}function WM(s){const e=[],t=[],r=[];let a=s;const l=s-Do+1+pg.length;for(let u=0;u<l;u++){const f=Math.pow(2,a);t.push(f);let h=1/f;u>s-Do?h=pg[u-s+Do-1]:u===0&&(h=0),r.push(h);const p=1/(f-2),g=-p,_=1+p,v=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,E=6,M=3,x=2,y=1,C=new Float32Array(M*E*S),P=new Float32Array(x*E*S),N=new Float32Array(y*E*S);for(let B=0;B<S;B++){const I=B%3*2/3-1,F=B>2?0:-1,le=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];C.set(le,M*E*B),P.set(v,x*E*B);const w=[B,B,B,B,B,B];N.set(w,y*E*B)}const O=new cn;O.setAttribute("position",new qt(C,M)),O.setAttribute("uv",new qt(P,x)),O.setAttribute("faceIndex",new qt(N,y)),e.push(O),a>Do&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function _g(s,e,t){const r=new zi(s,e,t);return r.texture.mapping=zc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function lc(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function jM(s,e,t){const r=new Float32Array(Us),a=new $(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function xg(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function yg(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function mh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function XM(s){let e=new WeakMap,t=null;function r(f){if(f&&f.isTexture){const h=f.mapping,p=h===Sd||h===Md,g=h===Oo||h===ko;if(p||g){let _=e.get(f);const v=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return t===null&&(t=new vg(s)),_=p?t.fromEquirectangular(f,_):t.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const S=f.image;return p&&S&&S.height>0||g&&S&&a(S)?(t===null&&(t=new vg(s)),_=p?t.fromEquirectangular(f):t.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",l),_.texture):null}}}return f}function a(f){let h=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&h++;return h===p}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function $M(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Rc("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function YM(s,e,t,r){const a={},l=new WeakMap;function u(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);for(const E in v.morphAttributes){const M=v.morphAttributes[E];for(let x=0,y=M.length;x<y;x++)e.remove(M[x])}v.removeEventListener("dispose",u),delete a[v.id];const S=l.get(v);S&&(e.remove(S),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function f(_,v){return a[v.id]===!0||(v.addEventListener("dispose",u),a[v.id]=!0,t.memory.geometries++),v}function h(_){const v=_.attributes;for(const E in v)e.update(v[E],s.ARRAY_BUFFER);const S=_.morphAttributes;for(const E in S){const M=S[E];for(let x=0,y=M.length;x<y;x++)e.update(M[x],s.ARRAY_BUFFER)}}function p(_){const v=[],S=_.index,E=_.attributes.position;let M=0;if(S!==null){const C=S.array;M=S.version;for(let P=0,N=C.length;P<N;P+=3){const O=C[P+0],B=C[P+1],I=C[P+2];v.push(O,B,B,I,I,O)}}else if(E!==void 0){const C=E.array;M=E.version;for(let P=0,N=C.length/3-1;P<N;P+=3){const O=P+0,B=P+1,I=P+2;v.push(O,B,B,I,I,O)}}else return;const x=new(E0(v)?R0:C0)(v,1);x.version=M;const y=l.get(_);y&&e.remove(y),l.set(_,x)}function g(_){const v=l.get(_);if(v){const S=_.index;S!==null&&v.version<S.version&&p(_)}else p(_);return l.get(_)}return{get:f,update:h,getWireframeAttribute:g}}function qM(s,e,t){let r;function a(v){r=v}let l,u;function f(v){l=v.type,u=v.bytesPerElement}function h(v,S){s.drawElements(r,S,l,v*u),t.update(S,r,1)}function p(v,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,v*u,E),t.update(S,r,E))}function g(v,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,v,0,E);let x=0;for(let y=0;y<E;y++)x+=S[y];t.update(x,r,1)}function _(v,S,E,M){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<v.length;y++)p(v[y]/u,S[y],M[y]);else{x.multiDrawElementsInstancedWEBGL(r,S,0,l,v,0,M,0,E);let y=0;for(let C=0;C<E;C++)y+=S[C];for(let C=0;C<M.length;C++)t.update(y,r,M[C])}}this.setMode=a,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function KM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function ZM(s,e,t){const r=new WeakMap,a=new nn;function l(u,f,h){const p=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let v=r.get(f);if(v===void 0||v.count!==_){let le=function(){I.dispose(),r.delete(f),f.removeEventListener("dispose",le)};v!==void 0&&v.texture.dispose();const S=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],y=f.morphAttributes.normal||[],C=f.morphAttributes.color||[];let P=0;S===!0&&(P=1),E===!0&&(P=2),M===!0&&(P=3);let N=f.attributes.position.count*P,O=1;N>e.maxTextureSize&&(O=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const B=new Float32Array(N*O*4*_),I=new T0(B,N,O,_);I.type=_r,I.needsUpdate=!0;const F=P*4;for(let w=0;w<_;w++){const A=x[w],te=y[w],ie=C[w],se=N*O*4*w;for(let Se=0;Se<A.count;Se++){const X=Se*F;S===!0&&(a.fromBufferAttribute(A,Se),B[se+X+0]=a.x,B[se+X+1]=a.y,B[se+X+2]=a.z,B[se+X+3]=0),E===!0&&(a.fromBufferAttribute(te,Se),B[se+X+4]=a.x,B[se+X+5]=a.y,B[se+X+6]=a.z,B[se+X+7]=0),M===!0&&(a.fromBufferAttribute(ie,Se),B[se+X+8]=a.x,B[se+X+9]=a.y,B[se+X+10]=a.z,B[se+X+11]=ie.itemSize===4?a.w:1)}}v={count:_,texture:I,size:new gt(N,O)},r.set(f,v),f.addEventListener("dispose",le)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let S=0;for(let M=0;M<p.length;M++)S+=p[M];const E=f.morphTargetsRelative?1:1-S;h.getUniforms().setValue(s,"morphTargetBaseInfluence",E),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function QM(s,e,t,r){let a=new WeakMap;function l(h){const p=r.render.frame,g=h.geometry,_=e.get(h,g);if(a.get(_)!==p&&(e.update(_),a.set(_,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),a.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,p))),h.isSkinnedMesh){const v=h.skeleton;a.get(v)!==p&&(v.update(),a.set(v,p))}return _}function u(){a=new WeakMap}function f(h){const p=h.target;p.removeEventListener("dispose",f),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class U0 extends Hn{constructor(e,t,r,a,l,u,f,h,p,g=No){if(g!==No&&g!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===No&&(r=ks),r===void 0&&g===Bo&&(r=zo),super(null,a,l,u,f,h,g,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:Si,this.minFilter=h!==void 0?h:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const F0=new Hn,Sg=new U0(1,1),O0=new T0,k0=new zx,z0=new L0,Mg=[],Eg=[],wg=new Float32Array(16),Tg=new Float32Array(9),Ag=new Float32Array(4);function Wo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Mg[a];if(l===void 0&&(l=new Float32Array(a),Mg[a]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Gc(s,e){let t=Eg[e];t===void 0&&(t=new Int32Array(e),Eg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function JM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function e1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function t1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function n1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function i1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Ag.set(r),s.uniformMatrix2fv(this.addr,!1,Ag),hn(t,r)}}function r1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Tg.set(r),s.uniformMatrix3fv(this.addr,!1,Tg),hn(t,r)}}function s1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;wg.set(r),s.uniformMatrix4fv(this.addr,!1,wg),hn(t,r)}}function o1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function a1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function l1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function c1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function u1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function f1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function d1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function h1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function p1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Sg.compareFunction=M0,l=Sg):l=F0,t.setTexture2D(e||l,a)}function m1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||k0,a)}function g1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||z0,a)}function v1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||O0,a)}function _1(s){switch(s){case 5126:return JM;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return r1;case 35676:return s1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return u1;case 36294:return f1;case 36295:return d1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}function x1(s,e){s.uniform1fv(this.addr,e)}function y1(s,e){const t=Wo(e,this.size,2);s.uniform2fv(this.addr,t)}function S1(s,e){const t=Wo(e,this.size,3);s.uniform3fv(this.addr,t)}function M1(s,e){const t=Wo(e,this.size,4);s.uniform4fv(this.addr,t)}function E1(s,e){const t=Wo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function w1(s,e){const t=Wo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function T1(s,e){const t=Wo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function A1(s,e){s.uniform1iv(this.addr,e)}function C1(s,e){s.uniform2iv(this.addr,e)}function R1(s,e){s.uniform3iv(this.addr,e)}function b1(s,e){s.uniform4iv(this.addr,e)}function P1(s,e){s.uniform1uiv(this.addr,e)}function L1(s,e){s.uniform2uiv(this.addr,e)}function D1(s,e){s.uniform3uiv(this.addr,e)}function N1(s,e){s.uniform4uiv(this.addr,e)}function I1(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||F0,l[u])}function U1(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||k0,l[u])}function F1(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||z0,l[u])}function O1(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||O0,l[u])}function k1(s){switch(s){case 5126:return x1;case 35664:return y1;case 35665:return S1;case 35666:return M1;case 35674:return E1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return b1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}class z1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=_1(t.type)}}class B1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k1(t.type)}}class H1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const f=a[l];f.setValue(e,t[f.id],r)}}}const Zf=/(\w+)(\])?(\[|\.)?/g;function Cg(s,e){s.seq.push(e),s.map[e.id]=e}function V1(s,e,t){const r=s.name,a=r.length;for(Zf.lastIndex=0;;){const l=Zf.exec(r),u=Zf.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===a){Cg(t,p===void 0?new z1(f,s,e):new B1(f,s,e));break}else{let _=t.map[f];_===void 0&&(_=new H1(f),Cg(t,_)),t=_}}}class bc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);V1(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function Rg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const G1=37297;let W1=0;function j1(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}function X1(s){const e=Dt.getPrimaries(Dt.workingColorSpace),t=Dt.getPrimaries(s);let r;switch(e===t?r="":e===Dc&&t===Lc?r="LinearDisplayP3ToLinearSRGB":e===Lc&&t===Dc&&(r="LinearSRGBToLinearDisplayP3"),s){case os:case Bc:return[r,"LinearTransferOETF"];case _i:case dh:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function bg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+j1(s.getShaderSource(e),u)}else return a}function $1(s,e){const t=X1(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Y1(s,e){let t;switch(e){case o0:t="Linear";break;case a0:t="Reinhard";break;case l0:t="Cineon";break;case sh:t="ACESFilmic";break;case c0:t="AgX";break;case u0:t="Neutral";break;case tx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cc=new $;function q1(){Dt.getLuminanceCoefficients(cc);const s=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Z1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Q1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function La(s){return s!==""}function Pg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(s){return s.replace(J1,tE)}const eE=new Map;function tE(s,e){let t=xt[e];if(t===void 0){const r=eE.get(e);if(r!==void 0)t=xt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Qd(t)}const nE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(s){return s.replace(nE,iE)}function iE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Ng(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===r0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===I_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gr&&(e="SHADOWMAP_TYPE_VSM"),e}function sE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oo:case ko:e="ENVMAP_TYPE_CUBE";break;case zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ko:e="ENVMAP_MODE_REFRACTION";break}return e}function aE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case s0:e="ENVMAP_BLENDING_MULTIPLY";break;case J_:e="ENVMAP_BLENDING_MIX";break;case ex:e="ENVMAP_BLENDING_ADD";break}return e}function lE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:r,maxMip:t}}function cE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=rE(t),p=sE(t),g=oE(t),_=aE(t),v=lE(t),S=K1(t),E=Z1(l),M=a.createProgram();let x,y,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(La).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(La).join(`
`),y.length>0&&(y+=`
`)):(x=[Ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),y=[Ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?xt.tonemapping_pars_fragment:"",t.toneMapping!==rs?Y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),u=Qd(u),u=Pg(u,t),u=Lg(u,t),f=Qd(f),f=Pg(f,t),f=Lg(f,t),u=Dg(u),f=Dg(f),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=C+x+u,N=C+y+f,O=Rg(a,a.VERTEX_SHADER,P),B=Rg(a,a.FRAGMENT_SHADER,N);a.attachShader(M,O),a.attachShader(M,B),t.index0AttributeName!==void 0?a.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function I(A){if(s.debug.checkShaderErrors){const te=a.getProgramInfoLog(M).trim(),ie=a.getShaderInfoLog(O).trim(),se=a.getShaderInfoLog(B).trim();let Se=!0,X=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(Se=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,M,O,B);else{const _e=bg(a,O,"vertex"),H=bg(a,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+te+`
`+_e+`
`+H)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(ie===""||se==="")&&(X=!1);X&&(A.diagnostics={runnable:Se,programLog:te,vertexShader:{log:ie,prefix:x},fragmentShader:{log:se,prefix:y}})}a.deleteShader(O),a.deleteShader(B),F=new bc(a,M),le=Q1(a,M)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let le;this.getAttributes=function(){return le===void 0&&I(this),le};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(M,G1)),w},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=B,this}let uE=0;class fE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new dE(e),t.set(e,r)),r}}class dE{constructor(e){this.id=uE++,this.code=e,this.usedTimes=0}}function hE(s,e,t,r,a,l,u){const f=new ph,h=new fE,p=new Set,g=[],_=a.logarithmicDepthBuffer,v=a.reverseDepthBuffer,S=a.vertexTextures;let E=a.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,A,te,ie,se){const Se=ie.fog,X=se.geometry,_e=w.isMeshStandardMaterial?ie.environment:null,H=(w.isMeshStandardMaterial?t:e).get(w.envMap||_e),ge=H&&H.mapping===zc?H.image.height:null,q=M[w.type];w.precision!==null&&(E=a.getMaxPrecision(w.precision),E!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",E,"instead."));const b=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,z=b!==void 0?b.length:0;let oe=0;X.morphAttributes.position!==void 0&&(oe=1),X.morphAttributes.normal!==void 0&&(oe=2),X.morphAttributes.color!==void 0&&(oe=3);let G,re,J,de;if(q){const Lt=Ki[q];G=Lt.vertexShader,re=Lt.fragmentShader}else G=w.vertexShader,re=w.fragmentShader,h.update(w),J=h.getVertexShaderID(w),de=h.getFragmentShaderID(w);const Te=s.getRenderTarget(),Ce=se.isInstancedMesh===!0,Ie=se.isBatchedMesh===!0,Ye=!!w.map,qe=!!w.matcap,V=!!H,St=!!w.aoMap,lt=!!w.lightMap,ct=!!w.bumpMap,Ze=!!w.normalMap,mt=!!w.displacementMap,st=!!w.emissiveMap,U=!!w.metalnessMap,R=!!w.roughnessMap,ne=w.anisotropy>0,xe=w.clearcoat>0,Pe=w.dispersion>0,Me=w.iridescence>0,Je=w.sheen>0,ye=w.transmission>0,Re=ne&&!!w.anisotropyMap,Ge=xe&&!!w.clearcoatMap,ce=xe&&!!w.clearcoatNormalMap,Ae=xe&&!!w.clearcoatRoughnessMap,Be=Me&&!!w.iridescenceMap,Ue=Me&&!!w.iridescenceThicknessMap,W=Je&&!!w.sheenColorMap,be=Je&&!!w.sheenRoughnessMap,we=!!w.specularMap,tt=!!w.specularColorMap,K=!!w.specularIntensityMap,ke=ye&&!!w.transmissionMap,me=ye&&!!w.thicknessMap,Y=!!w.gradientMap,ve=!!w.alphaMap,Ee=w.alphaTest>0,Qe=!!w.alphaHash,je=!!w.extensions;let vt=rs;w.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(vt=s.toneMapping);const ht={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:G,fragmentShader:re,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:E,batching:Ie,batchingColor:Ie&&se._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&se.instanceColor!==null,instancingMorph:Ce&&se.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:os,alphaToCoverage:!!w.alphaToCoverage,map:Ye,matcap:qe,envMap:V,envMapMode:V&&H.mapping,envMapCubeUVHeight:ge,aoMap:St,lightMap:lt,bumpMap:ct,normalMap:Ze,displacementMap:S&&mt,emissiveMap:st,normalMapObjectSpace:Ze&&w.normalMapType===ox,normalMapTangentSpace:Ze&&w.normalMapType===sx,metalnessMap:U,roughnessMap:R,anisotropy:ne,anisotropyMap:Re,clearcoat:xe,clearcoatMap:Ge,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:Pe,iridescence:Me,iridescenceMap:Be,iridescenceThicknessMap:Ue,sheen:Je,sheenColorMap:W,sheenRoughnessMap:be,specularMap:we,specularColorMap:tt,specularIntensityMap:K,transmission:ye,transmissionMap:ke,thicknessMap:me,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Qi&&w.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ee,alphaHash:Qe,combine:w.combine,mapUv:Ye&&x(w.map.channel),aoMapUv:St&&x(w.aoMap.channel),lightMapUv:lt&&x(w.lightMap.channel),bumpMapUv:ct&&x(w.bumpMap.channel),normalMapUv:Ze&&x(w.normalMap.channel),displacementMapUv:mt&&x(w.displacementMap.channel),emissiveMapUv:st&&x(w.emissiveMap.channel),metalnessMapUv:U&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:Re&&x(w.anisotropyMap.channel),clearcoatMapUv:Ge&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:W&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(w.sheenRoughnessMap.channel),specularMapUv:we&&x(w.specularMap.channel),specularColorMapUv:tt&&x(w.specularColorMap.channel),specularIntensityMapUv:K&&x(w.specularIntensityMap.channel),transmissionMapUv:ke&&x(w.transmissionMap.channel),thicknessMapUv:me&&x(w.thicknessMap.channel),alphaMapUv:ve&&x(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ze||ne),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!X.attributes.uv&&(Ye||ve),fog:!!Se,useFog:w.fog===!0,fogExp2:!!Se&&Se.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:v,skinning:se.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:oe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&te.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:Ye&&w.map.isVideoTexture===!0&&Dt.getTransfer(w.map.colorSpace)===Bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zi,flipSided:w.side===Qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:je&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&w.extensions.multiDraw===!0||Ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=p.has(1),ht.vertexUv2s=p.has(2),ht.vertexUv3s=p.has(3),p.clear(),ht}function C(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const te in w.defines)A.push(te),A.push(w.defines[te]);return w.isRawShaderMaterial===!1&&(P(A,w),N(A,w),A.push(s.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function P(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function N(w,A){f.disableAll(),A.supportsVertexTextures&&f.enable(0),A.instancing&&f.enable(1),A.instancingColor&&f.enable(2),A.instancingMorph&&f.enable(3),A.matcap&&f.enable(4),A.envMap&&f.enable(5),A.normalMapObjectSpace&&f.enable(6),A.normalMapTangentSpace&&f.enable(7),A.clearcoat&&f.enable(8),A.iridescence&&f.enable(9),A.alphaTest&&f.enable(10),A.vertexColors&&f.enable(11),A.vertexAlphas&&f.enable(12),A.vertexUv1s&&f.enable(13),A.vertexUv2s&&f.enable(14),A.vertexUv3s&&f.enable(15),A.vertexTangents&&f.enable(16),A.anisotropy&&f.enable(17),A.alphaHash&&f.enable(18),A.batching&&f.enable(19),A.dispersion&&f.enable(20),A.batchingColor&&f.enable(21),w.push(f.mask),f.disableAll(),A.fog&&f.enable(0),A.useFog&&f.enable(1),A.flatShading&&f.enable(2),A.logarithmicDepthBuffer&&f.enable(3),A.reverseDepthBuffer&&f.enable(4),A.skinning&&f.enable(5),A.morphTargets&&f.enable(6),A.morphNormals&&f.enable(7),A.morphColors&&f.enable(8),A.premultipliedAlpha&&f.enable(9),A.shadowMapEnabled&&f.enable(10),A.doubleSided&&f.enable(11),A.flipSided&&f.enable(12),A.useDepthPacking&&f.enable(13),A.dithering&&f.enable(14),A.transmission&&f.enable(15),A.sheen&&f.enable(16),A.opaque&&f.enable(17),A.pointsUvs&&f.enable(18),A.decodeVideoTexture&&f.enable(19),A.alphaToCoverage&&f.enable(20),w.push(f.mask)}function O(w){const A=M[w.type];let te;if(A){const ie=Ki[A];te=Oa.clone(ie.uniforms)}else te=w.uniforms;return te}function B(w,A){let te;for(let ie=0,se=g.length;ie<se;ie++){const Se=g[ie];if(Se.cacheKey===A){te=Se,++te.usedTimes;break}}return te===void 0&&(te=new cE(s,A,w,l),g.push(te)),te}function I(w){if(--w.usedTimes===0){const A=g.indexOf(w);g[A]=g[g.length-1],g.pop(),w.destroy()}}function F(w){h.remove(w)}function le(){h.dispose()}return{getParameters:y,getProgramCacheKey:C,getUniforms:O,acquireProgram:B,releaseProgram:I,releaseShaderCache:F,programs:g,dispose:le}}function pE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function a(u,f,h){s.get(u)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function mE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ig(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ug(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(_,v,S,E,M,x){let y=s[e];return y===void 0?(y={id:_.id,object:_,geometry:v,material:S,groupOrder:E,renderOrder:_.renderOrder,z:M,group:x},s[e]=y):(y.id=_.id,y.object=_,y.geometry=v,y.material=S,y.groupOrder=E,y.renderOrder=_.renderOrder,y.z=M,y.group=x),e++,y}function f(_,v,S,E,M,x){const y=u(_,v,S,E,M,x);S.transmission>0?r.push(y):S.transparent===!0?a.push(y):t.push(y)}function h(_,v,S,E,M,x){const y=u(_,v,S,E,M,x);S.transmission>0?r.unshift(y):S.transparent===!0?a.unshift(y):t.unshift(y)}function p(_,v){t.length>1&&t.sort(_||mE),r.length>1&&r.sort(v||Ig),a.length>1&&a.sort(v||Ig)}function g(){for(let _=e,v=s.length;_<v;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:f,unshift:h,finish:g,sort:p}}function gE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new Ug,s.set(r,[u])):a>=l.length?(u=new Ug,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function vE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Ve};break;case"SpotLight":t={position:new $,direction:new $,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new $,halfWidth:new $,halfHeight:new $};break}return s[e.id]=t,t}}}function _E(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let xE=0;function yE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function SE(s){const e=new vE,t=_E(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new $);const a=new $,l=new $t,u=new $t;function f(p){let g=0,_=0,v=0;for(let le=0;le<9;le++)r.probe[le].set(0,0,0);let S=0,E=0,M=0,x=0,y=0,C=0,P=0,N=0,O=0,B=0,I=0;p.sort(yE);for(let le=0,w=p.length;le<w;le++){const A=p[le],te=A.color,ie=A.intensity,se=A.distance,Se=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)g+=te.r*ie,_+=te.g*ie,v+=te.b*ie;else if(A.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(A.sh.coefficients[X],ie);I++}else if(A.isDirectionalLight){const X=e.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const _e=A.shadow,H=t.get(A);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,r.directionalShadow[S]=H,r.directionalShadowMap[S]=Se,r.directionalShadowMatrix[S]=A.shadow.matrix,C++}r.directional[S]=X,S++}else if(A.isSpotLight){const X=e.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(te).multiplyScalar(ie),X.distance=se,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,r.spot[M]=X;const _e=A.shadow;if(A.map&&(r.spotLightMap[O]=A.map,O++,_e.updateMatrices(A),A.castShadow&&B++),r.spotLightMatrix[M]=_e.matrix,A.castShadow){const H=t.get(A);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,r.spotShadow[M]=H,r.spotShadowMap[M]=Se,N++}M++}else if(A.isRectAreaLight){const X=e.get(A);X.color.copy(te).multiplyScalar(ie),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),r.rectArea[x]=X,x++}else if(A.isPointLight){const X=e.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){const _e=A.shadow,H=t.get(A);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,H.shadowCameraNear=_e.camera.near,H.shadowCameraFar=_e.camera.far,r.pointShadow[E]=H,r.pointShadowMap[E]=Se,r.pointShadowMatrix[E]=A.shadow.matrix,P++}r.point[E]=X,E++}else if(A.isHemisphereLight){const X=e.get(A);X.skyColor.copy(A.color).multiplyScalar(ie),X.groundColor.copy(A.groundColor).multiplyScalar(ie),r.hemi[y]=X,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=We.LTC_FLOAT_1,r.rectAreaLTC2=We.LTC_FLOAT_2):(r.rectAreaLTC1=We.LTC_HALF_1,r.rectAreaLTC2=We.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=v;const F=r.hash;(F.directionalLength!==S||F.pointLength!==E||F.spotLength!==M||F.rectAreaLength!==x||F.hemiLength!==y||F.numDirectionalShadows!==C||F.numPointShadows!==P||F.numSpotShadows!==N||F.numSpotMaps!==O||F.numLightProbes!==I)&&(r.directional.length=S,r.spot.length=M,r.rectArea.length=x,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=N+O-B,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=I,F.directionalLength=S,F.pointLength=E,F.spotLength=M,F.rectAreaLength=x,F.hemiLength=y,F.numDirectionalShadows=C,F.numPointShadows=P,F.numSpotShadows=N,F.numSpotMaps=O,F.numLightProbes=I,r.version=xE++)}function h(p,g){let _=0,v=0,S=0,E=0,M=0;const x=g.matrixWorldInverse;for(let y=0,C=p.length;y<C;y++){const P=p[y];if(P.isDirectionalLight){const N=r.directional[_];N.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(x),_++}else if(P.isSpotLight){const N=r.spot[S];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(x),N.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(x),S++}else if(P.isRectAreaLight){const N=r.rectArea[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(x),u.identity(),l.copy(P.matrixWorld),l.premultiply(x),u.extractRotation(l),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(u),N.halfHeight.applyMatrix4(u),E++}else if(P.isPointLight){const N=r.point[v];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(x),v++}else if(P.isHemisphereLight){const N=r.hemi[M];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(x),M++}}}return{setup:f,setupView:h,state:r}}function Fg(s){const e=new SE(s),t=[],r=[];function a(g){p.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function f(){e.setup(t)}function h(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:f,setupLightsView:h,pushLight:l,pushShadow:u}}function ME(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let f;return u===void 0?(f=new Fg(s),e.set(a,[f])):l>=u.length?(f=new Fg(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}class EE extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wE extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function CE(s,e,t){let r=new D0;const a=new gt,l=new gt,u=new nn,f=new EE({depthPacking:rx}),h=new wE,p={},g=t.maxTextureSize,_={[ss]:Qn,[Qn]:ss,[Zi]:Zi},v=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:TE,fragmentShader:AE}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const E=new cn;E.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Mi(E,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=r0;let y=this.type;this.render=function(B,I,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||B.length===0)return;const le=s.getRenderTarget(),w=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),te=s.state;te.setBlending(yr),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const ie=y!==gr&&this.type===gr,se=y===gr&&this.type!==gr;for(let Se=0,X=B.length;Se<X;Se++){const _e=B[Se],H=_e.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const ge=H.getFrameExtents();if(a.multiply(ge),l.copy(H.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ge.x),a.x=l.x*ge.x,H.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ge.y),a.y=l.y*ge.y,H.mapSize.y=l.y)),H.map===null||ie===!0||se===!0){const b=this.type!==gr?{minFilter:Si,magFilter:Si}:{};H.map!==null&&H.map.dispose(),H.map=new zi(a.x,a.y,b),H.map.texture.name=_e.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const q=H.getViewportCount();for(let b=0;b<q;b++){const z=H.getViewport(b);u.set(l.x*z.x,l.y*z.y,l.x*z.z,l.y*z.w),te.viewport(u),H.updateMatrices(_e,b),r=H.getFrustum(),N(I,F,H.camera,_e,this.type)}H.isPointLightShadow!==!0&&this.type===gr&&C(H,F),H.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(le,w,A)};function C(B,I){const F=e.update(M);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new zi(a.x,a.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(I,null,F,v,M,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(I,null,F,S,M,null)}function P(B,I,F,le){let w=null;const A=F.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(A!==void 0)w=A;else if(w=F.isPointLight===!0?h:f,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const te=w.uuid,ie=I.uuid;let se=p[te];se===void 0&&(se={},p[te]=se);let Se=se[ie];Se===void 0&&(Se=w.clone(),se[ie]=Se,I.addEventListener("dispose",O)),w=Se}if(w.visible=I.visible,w.wireframe=I.wireframe,le===gr?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:_[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const te=s.properties.get(w);te.light=F}return w}function N(B,I,F,le,w){if(B.visible===!1)return;if(B.layers.test(I.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===gr)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,B.matrixWorld);const ie=e.update(B),se=B.material;if(Array.isArray(se)){const Se=ie.groups;for(let X=0,_e=Se.length;X<_e;X++){const H=Se[X],ge=se[H.materialIndex];if(ge&&ge.visible){const q=P(B,ge,le,w);B.onBeforeShadow(s,B,I,F,ie,q,H),s.renderBufferDirect(F,null,ie,q,B,H),B.onAfterShadow(s,B,I,F,ie,q,H)}}}else if(se.visible){const Se=P(B,se,le,w);B.onBeforeShadow(s,B,I,F,ie,Se,null),s.renderBufferDirect(F,null,ie,Se,B,null),B.onAfterShadow(s,B,I,F,ie,Se,null)}}const te=B.children;for(let ie=0,se=te.length;ie<se;ie++)N(te[ie],I,F,le,w)}function O(B){B.target.removeEventListener("dispose",O);for(const F in p){const le=p[F],w=B.target.uuid;w in le&&(le[w].dispose(),delete le[w])}}}const RE={[pd]:md,[gd]:xd,[vd]:yd,[Fo]:_d,[md]:pd,[xd]:gd,[yd]:vd,[_d]:Fo};function bE(s){function e(){let K=!1;const ke=new nn;let me=null;const Y=new nn(0,0,0,0);return{setMask:function(ve){me!==ve&&!K&&(s.colorMask(ve,ve,ve,ve),me=ve)},setLocked:function(ve){K=ve},setClear:function(ve,Ee,Qe,je,vt){vt===!0&&(ve*=je,Ee*=je,Qe*=je),ke.set(ve,Ee,Qe,je),Y.equals(ke)===!1&&(s.clearColor(ve,Ee,Qe,je),Y.copy(ke))},reset:function(){K=!1,me=null,Y.set(-1,0,0,0)}}}function t(){let K=!1,ke=!1,me=null,Y=null,ve=null;return{setReversed:function(Ee){ke=Ee},setTest:function(Ee){Ee?J(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(Ee){me!==Ee&&!K&&(s.depthMask(Ee),me=Ee)},setFunc:function(Ee){if(ke&&(Ee=RE[Ee]),Y!==Ee){switch(Ee){case pd:s.depthFunc(s.NEVER);break;case md:s.depthFunc(s.ALWAYS);break;case gd:s.depthFunc(s.LESS);break;case Fo:s.depthFunc(s.LEQUAL);break;case vd:s.depthFunc(s.EQUAL);break;case _d:s.depthFunc(s.GEQUAL);break;case xd:s.depthFunc(s.GREATER);break;case yd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=Ee}},setLocked:function(Ee){K=Ee},setClear:function(Ee){ve!==Ee&&(s.clearDepth(Ee),ve=Ee)},reset:function(){K=!1,me=null,Y=null,ve=null}}}function r(){let K=!1,ke=null,me=null,Y=null,ve=null,Ee=null,Qe=null,je=null,vt=null;return{setTest:function(ht){K||(ht?J(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(ht){ke!==ht&&!K&&(s.stencilMask(ht),ke=ht)},setFunc:function(ht,Lt,Jt){(me!==ht||Y!==Lt||ve!==Jt)&&(s.stencilFunc(ht,Lt,Jt),me=ht,Y=Lt,ve=Jt)},setOp:function(ht,Lt,Jt){(Ee!==ht||Qe!==Lt||je!==Jt)&&(s.stencilOp(ht,Lt,Jt),Ee=ht,Qe=Lt,je=Jt)},setLocked:function(ht){K=ht},setClear:function(ht){vt!==ht&&(s.clearStencil(ht),vt=ht)},reset:function(){K=!1,ke=null,me=null,Y=null,ve=null,Ee=null,Qe=null,je=null,vt=null}}}const a=new e,l=new t,u=new r,f=new WeakMap,h=new WeakMap;let p={},g={},_=new WeakMap,v=[],S=null,E=!1,M=null,x=null,y=null,C=null,P=null,N=null,O=null,B=new Ve(0,0,0),I=0,F=!1,le=null,w=null,A=null,te=null,ie=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Se=!1,X=0;const _e=s.getParameter(s.VERSION);_e.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(_e)[1]),Se=X>=1):_e.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),Se=X>=2);let H=null,ge={};const q=s.getParameter(s.SCISSOR_BOX),b=s.getParameter(s.VIEWPORT),z=new nn().fromArray(q),oe=new nn().fromArray(b);function G(K,ke,me,Y){const ve=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(K,Ee),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<me;Qe++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(ke,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(ke+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Ee}const re={};re[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),re[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),re[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),u.setClear(0),J(s.DEPTH_TEST),l.setFunc(Fo),lt(!1),ct(jm),J(s.CULL_FACE),V(yr);function J(K){p[K]!==!0&&(s.enable(K),p[K]=!0)}function de(K){p[K]!==!1&&(s.disable(K),p[K]=!1)}function Te(K,ke){return g[K]!==ke?(s.bindFramebuffer(K,ke),g[K]=ke,K===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=ke),K===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=ke),!0):!1}function Ce(K,ke){let me=v,Y=!1;if(K){me=_.get(ke),me===void 0&&(me=[],_.set(ke,me));const ve=K.textures;if(me.length!==ve.length||me[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Qe=ve.length;Ee<Qe;Ee++)me[Ee]=s.COLOR_ATTACHMENT0+Ee;me.length=ve.length,Y=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Y=!0);Y&&s.drawBuffers(me)}function Ie(K){return S!==K?(s.useProgram(K),S=K,!0):!1}const Ye={[Is]:s.FUNC_ADD,[F_]:s.FUNC_SUBTRACT,[O_]:s.FUNC_REVERSE_SUBTRACT};Ye[k_]=s.MIN,Ye[z_]=s.MAX;const qe={[B_]:s.ZERO,[H_]:s.ONE,[V_]:s.SRC_COLOR,[dd]:s.SRC_ALPHA,[Y_]:s.SRC_ALPHA_SATURATE,[X_]:s.DST_COLOR,[W_]:s.DST_ALPHA,[G_]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[$_]:s.ONE_MINUS_DST_COLOR,[j_]:s.ONE_MINUS_DST_ALPHA,[q_]:s.CONSTANT_COLOR,[K_]:s.ONE_MINUS_CONSTANT_COLOR,[Z_]:s.CONSTANT_ALPHA,[Q_]:s.ONE_MINUS_CONSTANT_ALPHA};function V(K,ke,me,Y,ve,Ee,Qe,je,vt,ht){if(K===yr){E===!0&&(de(s.BLEND),E=!1);return}if(E===!1&&(J(s.BLEND),E=!0),K!==U_){if(K!==M||ht!==F){if((x!==Is||P!==Is)&&(s.blendEquation(s.FUNC_ADD),x=Is,P=Is),ht)switch(K){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.ONE,s.ONE);break;case Xm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}y=null,C=null,N=null,O=null,B.set(0,0,0),I=0,M=K,F=ht}return}ve=ve||ke,Ee=Ee||me,Qe=Qe||Y,(ke!==x||ve!==P)&&(s.blendEquationSeparate(Ye[ke],Ye[ve]),x=ke,P=ve),(me!==y||Y!==C||Ee!==N||Qe!==O)&&(s.blendFuncSeparate(qe[me],qe[Y],qe[Ee],qe[Qe]),y=me,C=Y,N=Ee,O=Qe),(je.equals(B)===!1||vt!==I)&&(s.blendColor(je.r,je.g,je.b,vt),B.copy(je),I=vt),M=K,F=!1}function St(K,ke){K.side===Zi?de(s.CULL_FACE):J(s.CULL_FACE);let me=K.side===Qn;ke&&(me=!me),lt(me),K.blending===Qi&&K.transparent===!1?V(yr):V(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),l.setFunc(K.depthFunc),l.setTest(K.depthTest),l.setMask(K.depthWrite),a.setMask(K.colorWrite);const Y=K.stencilWrite;u.setTest(Y),Y&&(u.setMask(K.stencilWriteMask),u.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),u.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),mt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(K){le!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),le=K)}function ct(K){K!==D_?(J(s.CULL_FACE),K!==w&&(K===jm?s.cullFace(s.BACK):K===N_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),w=K}function Ze(K){K!==A&&(Se&&s.lineWidth(K),A=K)}function mt(K,ke,me){K?(J(s.POLYGON_OFFSET_FILL),(te!==ke||ie!==me)&&(s.polygonOffset(ke,me),te=ke,ie=me)):de(s.POLYGON_OFFSET_FILL)}function st(K){K?J(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function U(K){K===void 0&&(K=s.TEXTURE0+se-1),H!==K&&(s.activeTexture(K),H=K)}function R(K,ke,me){me===void 0&&(H===null?me=s.TEXTURE0+se-1:me=H);let Y=ge[me];Y===void 0&&(Y={type:void 0,texture:void 0},ge[me]=Y),(Y.type!==K||Y.texture!==ke)&&(H!==me&&(s.activeTexture(me),H=me),s.bindTexture(K,ke||re[K]),Y.type=K,Y.texture=ke)}function ne(){const K=ge[H];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Me(){try{s.texSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ge(){try{s.texStorage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ce(){try{s.texStorage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ae(){try{s.texImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ue(K){z.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),z.copy(K))}function W(K){oe.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),oe.copy(K))}function be(K,ke){let me=h.get(ke);me===void 0&&(me=new WeakMap,h.set(ke,me));let Y=me.get(K);Y===void 0&&(Y=s.getUniformBlockIndex(ke,K.name),me.set(K,Y))}function we(K,ke){const Y=h.get(ke).get(K);f.get(ke)!==Y&&(s.uniformBlockBinding(ke,Y,K.__bindingPointIndex),f.set(ke,Y))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},H=null,ge={},g={},_=new WeakMap,v=[],S=null,E=!1,M=null,x=null,y=null,C=null,P=null,N=null,O=null,B=new Ve(0,0,0),I=0,F=!1,le=null,w=null,A=null,te=null,ie=null,z.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),u.reset()}return{buffers:{color:a,depth:l,stencil:u},enable:J,disable:de,bindFramebuffer:Te,drawBuffers:Ce,useProgram:Ie,setBlending:V,setMaterial:St,setFlipSided:lt,setCullFace:ct,setLineWidth:Ze,setPolygonOffset:mt,setScissorTest:st,activeTexture:U,bindTexture:R,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:Pe,texImage2D:Ae,texImage3D:Be,updateUBOMapping:be,uniformBlockBinding:we,texStorage2D:Ge,texStorage3D:ce,texSubImage2D:Me,texSubImage3D:Je,compressedTexSubImage2D:ye,compressedTexSubImage3D:Re,scissor:Ue,viewport:W,reset:tt}}function Og(s,e,t,r){const a=PE(r);switch(t){case m0:return s*e;case v0:return s*e;case _0:return s*e*2;case x0:return s*e/a.components*a.byteLength;case ch:return s*e/a.components*a.byteLength;case y0:return s*e*2/a.components*a.byteLength;case uh:return s*e*2/a.components*a.byteLength;case g0:return s*e*3/a.components*a.byteLength;case Oi:return s*e*4/a.components*a.byteLength;case fh:return s*e*4/a.components*a.byteLength;case Ec:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ad:case Rd:return Math.max(s,16)*Math.max(e,8)/4;case Td:case Cd:return Math.max(s,8)*Math.max(e,8)/2;case bd:case Pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Od:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Xd:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*16;case S0:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qd:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PE(s){switch(s){case wr:case d0:return{byteLength:1,components:1};case Ua:case h0:case Sr:return{byteLength:2,components:1};case ah:case lh:return{byteLength:2,components:4};case ks:case oh:case _r:return{byteLength:4,components:1};case p0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function LE(s,e,t,r,a,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,g=new WeakMap;let _;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,R){return S?new OffscreenCanvas(U,R):Ic("canvas")}function M(U,R,ne){let xe=1;const Pe=st(U);if((Pe.width>ne||Pe.height>ne)&&(xe=ne/Math.max(Pe.width,Pe.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Me=Math.floor(xe*Pe.width),Je=Math.floor(xe*Pe.height);_===void 0&&(_=E(Me,Je));const ye=R?E(Me,Je):_;return ye.width=Me,ye.height=Je,ye.getContext("2d").drawImage(U,0,0,Me,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+Me+"x"+Je+")."),ye}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),U;return U}function x(U){return U.generateMipmaps&&U.minFilter!==Si&&U.minFilter!==Ui}function y(U){s.generateMipmap(U)}function C(U,R,ne,xe,Pe=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Me=R;if(R===s.RED&&(ne===s.FLOAT&&(Me=s.R32F),ne===s.HALF_FLOAT&&(Me=s.R16F),ne===s.UNSIGNED_BYTE&&(Me=s.R8)),R===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.R8UI),ne===s.UNSIGNED_SHORT&&(Me=s.R16UI),ne===s.UNSIGNED_INT&&(Me=s.R32UI),ne===s.BYTE&&(Me=s.R8I),ne===s.SHORT&&(Me=s.R16I),ne===s.INT&&(Me=s.R32I)),R===s.RG&&(ne===s.FLOAT&&(Me=s.RG32F),ne===s.HALF_FLOAT&&(Me=s.RG16F),ne===s.UNSIGNED_BYTE&&(Me=s.RG8)),R===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RG8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RG16UI),ne===s.UNSIGNED_INT&&(Me=s.RG32UI),ne===s.BYTE&&(Me=s.RG8I),ne===s.SHORT&&(Me=s.RG16I),ne===s.INT&&(Me=s.RG32I)),R===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),ne===s.UNSIGNED_INT&&(Me=s.RGB32UI),ne===s.BYTE&&(Me=s.RGB8I),ne===s.SHORT&&(Me=s.RGB16I),ne===s.INT&&(Me=s.RGB32I)),R===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),ne===s.UNSIGNED_INT&&(Me=s.RGBA32UI),ne===s.BYTE&&(Me=s.RGBA8I),ne===s.SHORT&&(Me=s.RGBA16I),ne===s.INT&&(Me=s.RGBA32I)),R===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),R===s.RGBA){const Je=Pe?Pc:Dt.getTransfer(xe);ne===s.FLOAT&&(Me=s.RGBA32F),ne===s.HALF_FLOAT&&(Me=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(Me=Je===Bt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function P(U,R){let ne;return U?R===null||R===ks||R===zo?ne=s.DEPTH24_STENCIL8:R===_r?ne=s.DEPTH32F_STENCIL8:R===Ua&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ks||R===zo?ne=s.DEPTH_COMPONENT24:R===_r?ne=s.DEPTH_COMPONENT32F:R===Ua&&(ne=s.DEPTH_COMPONENT16),ne}function N(U,R){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Si&&U.minFilter!==Ui?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function O(U){const R=U.target;R.removeEventListener("dispose",O),I(R),R.isVideoTexture&&g.delete(R)}function B(U){const R=U.target;R.removeEventListener("dispose",B),le(R)}function I(U){const R=r.get(U);if(R.__webglInit===void 0)return;const ne=U.source,xe=v.get(ne);if(xe){const Pe=xe[R.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&F(U),Object.keys(xe).length===0&&v.delete(ne)}r.remove(U)}function F(U){const R=r.get(U);s.deleteTexture(R.__webglTexture);const ne=U.source,xe=v.get(ne);delete xe[R.__cacheKey],u.memory.textures--}function le(U){const R=r.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(R.__webglFramebuffer[xe]))for(let Pe=0;Pe<R.__webglFramebuffer[xe].length;Pe++)s.deleteFramebuffer(R.__webglFramebuffer[xe][Pe]);else s.deleteFramebuffer(R.__webglFramebuffer[xe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[xe])}else{if(Array.isArray(R.__webglFramebuffer))for(let xe=0;xe<R.__webglFramebuffer.length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[xe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xe=0;xe<R.__webglColorRenderbuffer.length;xe++)R.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[xe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ne=U.textures;for(let xe=0,Pe=ne.length;xe<Pe;xe++){const Me=r.get(ne[xe]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),u.memory.textures--),r.remove(ne[xe])}r.remove(U)}let w=0;function A(){w=0}function te(){const U=w;return U>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+a.maxTextures),w+=1,U}function ie(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function se(U,R){const ne=r.get(U);if(U.isVideoTexture&&Ze(U),U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){const xe=U.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ne,U,R);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+R)}function Se(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){oe(ne,U,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+R)}function X(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){oe(ne,U,R);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+R)}function _e(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){G(ne,U,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+R)}const H={[Ed]:s.REPEAT,[Fs]:s.CLAMP_TO_EDGE,[wd]:s.MIRRORED_REPEAT},ge={[Si]:s.NEAREST,[nx]:s.NEAREST_MIPMAP_NEAREST,[Gl]:s.NEAREST_MIPMAP_LINEAR,[Ui]:s.LINEAR,[wf]:s.LINEAR_MIPMAP_NEAREST,[Os]:s.LINEAR_MIPMAP_LINEAR},q={[ax]:s.NEVER,[hx]:s.ALWAYS,[lx]:s.LESS,[M0]:s.LEQUAL,[cx]:s.EQUAL,[dx]:s.GEQUAL,[ux]:s.GREATER,[fx]:s.NOTEQUAL};function b(U,R){if(R.type===_r&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ui||R.magFilter===wf||R.magFilter===Gl||R.magFilter===Os||R.minFilter===Ui||R.minFilter===wf||R.minFilter===Gl||R.minFilter===Os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,H[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,H[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,H[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ge[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ge[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Si||R.minFilter!==Gl&&R.minFilter!==Os||R.type===_r&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function z(U,R){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",O));const xe=R.source;let Pe=v.get(xe);Pe===void 0&&(Pe={},v.set(xe,Pe));const Me=ie(R);if(Me!==U.__cacheKey){Pe[Me]===void 0&&(Pe[Me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),Pe[Me].usedTimes++;const Je=Pe[U.__cacheKey];Je!==void 0&&(Pe[U.__cacheKey].usedTimes--,Je.usedTimes===0&&F(R)),U.__cacheKey=Me,U.__webglTexture=Pe[Me].texture}return ne}function oe(U,R,ne){let xe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=s.TEXTURE_3D);const Pe=z(U,R),Me=R.source;t.bindTexture(xe,U.__webglTexture,s.TEXTURE0+ne);const Je=r.get(Me);if(Me.version!==Je.__version||Pe===!0){t.activeTexture(s.TEXTURE0+ne);const ye=Dt.getPrimaries(Dt.workingColorSpace),Re=R.colorSpace===ns?null:Dt.getPrimaries(R.colorSpace),Ge=R.colorSpace===ns||ye===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ce=M(R.image,!1,a.maxTextureSize);ce=mt(R,ce);const Ae=l.convert(R.format,R.colorSpace),Be=l.convert(R.type);let Ue=C(R.internalFormat,Ae,Be,R.colorSpace,R.isVideoTexture);b(xe,R);let W;const be=R.mipmaps,we=R.isVideoTexture!==!0,tt=Je.__version===void 0||Pe===!0,K=Me.dataReady,ke=N(R,ce);if(R.isDepthTexture)Ue=P(R.format===Bo,R.type),tt&&(we?t.texStorage2D(s.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Ae,Be,null));else if(R.isDataTexture)if(be.length>0){we&&tt&&t.texStorage2D(s.TEXTURE_2D,ke,Ue,be[0].width,be[0].height);for(let me=0,Y=be.length;me<Y;me++)W=be[me],we?K&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,W.width,W.height,Ae,Be,W.data):t.texImage2D(s.TEXTURE_2D,me,Ue,W.width,W.height,0,Ae,Be,W.data);R.generateMipmaps=!1}else we?(tt&&t.texStorage2D(s.TEXTURE_2D,ke,Ue,ce.width,ce.height),K&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,Ae,Be,ce.data)):t.texImage2D(s.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Ae,Be,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,Ue,be[0].width,be[0].height,ce.depth);for(let me=0,Y=be.length;me<Y;me++)if(W=be[me],R.format!==Oi)if(Ae!==null)if(we){if(K)if(R.layerUpdates.size>0){const ve=Og(W.width,W.height,R.format,R.type);for(const Ee of R.layerUpdates){const Qe=W.data.subarray(Ee*ve/W.data.BYTES_PER_ELEMENT,(Ee+1)*ve/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ee,W.width,W.height,1,Ae,Qe,0,0)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,W.width,W.height,ce.depth,Ae,W.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,Ue,W.width,W.height,ce.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?K&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,W.width,W.height,ce.depth,Ae,Be,W.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,Ue,W.width,W.height,ce.depth,0,Ae,Be,W.data)}else{we&&tt&&t.texStorage2D(s.TEXTURE_2D,ke,Ue,be[0].width,be[0].height);for(let me=0,Y=be.length;me<Y;me++)W=be[me],R.format!==Oi?Ae!==null?we?K&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,W.width,W.height,Ae,W.data):t.compressedTexImage2D(s.TEXTURE_2D,me,Ue,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?K&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,W.width,W.height,Ae,Be,W.data):t.texImage2D(s.TEXTURE_2D,me,Ue,W.width,W.height,0,Ae,Be,W.data)}else if(R.isDataArrayTexture)if(we){if(tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,Ue,ce.width,ce.height,ce.depth),K)if(R.layerUpdates.size>0){const me=Og(ce.width,ce.height,R.format,R.type);for(const Y of R.layerUpdates){const ve=ce.data.subarray(Y*me/ce.data.BYTES_PER_ELEMENT,(Y+1)*me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,ce.width,ce.height,1,Ae,Be,ve)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Be,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,Ae,Be,ce.data);else if(R.isData3DTexture)we?(tt&&t.texStorage3D(s.TEXTURE_3D,ke,Ue,ce.width,ce.height,ce.depth),K&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Be,ce.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,Ae,Be,ce.data);else if(R.isFramebufferTexture){if(tt)if(we)t.texStorage2D(s.TEXTURE_2D,ke,Ue,ce.width,ce.height);else{let me=ce.width,Y=ce.height;for(let ve=0;ve<ke;ve++)t.texImage2D(s.TEXTURE_2D,ve,Ue,me,Y,0,Ae,Be,null),me>>=1,Y>>=1}}else if(be.length>0){if(we&&tt){const me=st(be[0]);t.texStorage2D(s.TEXTURE_2D,ke,Ue,me.width,me.height)}for(let me=0,Y=be.length;me<Y;me++)W=be[me],we?K&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae,Be,W):t.texImage2D(s.TEXTURE_2D,me,Ue,Ae,Be,W);R.generateMipmaps=!1}else if(we){if(tt){const me=st(ce);t.texStorage2D(s.TEXTURE_2D,ke,Ue,me.width,me.height)}K&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Be,ce)}else t.texImage2D(s.TEXTURE_2D,0,Ue,Ae,Be,ce);x(R)&&y(xe),Je.__version=Me.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function G(U,R,ne){if(R.image.length!==6)return;const xe=z(U,R),Pe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+ne);const Me=r.get(Pe);if(Pe.version!==Me.__version||xe===!0){t.activeTexture(s.TEXTURE0+ne);const Je=Dt.getPrimaries(Dt.workingColorSpace),ye=R.colorSpace===ns?null:Dt.getPrimaries(R.colorSpace),Re=R.colorSpace===ns||Je===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ge=R.isCompressedTexture||R.image[0].isCompressedTexture,ce=R.image[0]&&R.image[0].isDataTexture,Ae=[];for(let Y=0;Y<6;Y++)!Ge&&!ce?Ae[Y]=M(R.image[Y],!0,a.maxCubemapSize):Ae[Y]=ce?R.image[Y].image:R.image[Y],Ae[Y]=mt(R,Ae[Y]);const Be=Ae[0],Ue=l.convert(R.format,R.colorSpace),W=l.convert(R.type),be=C(R.internalFormat,Ue,W,R.colorSpace),we=R.isVideoTexture!==!0,tt=Me.__version===void 0||xe===!0,K=Pe.dataReady;let ke=N(R,Be);b(s.TEXTURE_CUBE_MAP,R);let me;if(Ge){we&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,be,Be.width,Be.height);for(let Y=0;Y<6;Y++){me=Ae[Y].mipmaps;for(let ve=0;ve<me.length;ve++){const Ee=me[ve];R.format!==Oi?Ue!==null?we?K&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,Ee.width,Ee.height,Ue,Ee.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,Ee.width,Ee.height,Ue,W,Ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,be,Ee.width,Ee.height,0,Ue,W,Ee.data)}}}else{if(me=R.mipmaps,we&&tt){me.length>0&&ke++;const Y=st(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,be,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ce){we?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ae[Y].width,Ae[Y].height,Ue,W,Ae[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,be,Ae[Y].width,Ae[Y].height,0,Ue,W,Ae[Y].data);for(let ve=0;ve<me.length;ve++){const Qe=me[ve].image[Y].image;we?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Qe.width,Qe.height,Ue,W,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,be,Qe.width,Qe.height,0,Ue,W,Qe.data)}}else{we?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ue,W,Ae[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,be,Ue,W,Ae[Y]);for(let ve=0;ve<me.length;ve++){const Ee=me[ve];we?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Ue,W,Ee.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,be,Ue,W,Ee.image[Y])}}}x(R)&&y(s.TEXTURE_CUBE_MAP),Me.__version=Pe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function re(U,R,ne,xe,Pe,Me){const Je=l.convert(ne.format,ne.colorSpace),ye=l.convert(ne.type),Re=C(ne.internalFormat,Je,ye,ne.colorSpace);if(!r.get(R).__hasExternalTextures){const ce=Math.max(1,R.width>>Me),Ae=Math.max(1,R.height>>Me);Pe===s.TEXTURE_3D||Pe===s.TEXTURE_2D_ARRAY?t.texImage3D(Pe,Me,Re,ce,Ae,R.depth,0,Je,ye,null):t.texImage2D(Pe,Me,Re,ce,Ae,0,Je,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ct(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,Pe,r.get(ne).__webglTexture,0,lt(R)):(Pe===s.TEXTURE_2D||Pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,Pe,r.get(ne).__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function J(U,R,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const xe=R.depthTexture,Pe=xe&&xe.isDepthTexture?xe.type:null,Me=P(R.stencilBuffer,Pe),Je=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=lt(R);ct(R)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,Me,R.width,R.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Me,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Me,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,U)}else{const xe=R.textures;for(let Pe=0;Pe<xe.length;Pe++){const Me=xe[Pe],Je=l.convert(Me.format,Me.colorSpace),ye=l.convert(Me.type),Re=C(Me.internalFormat,Je,ye,Me.colorSpace),Ge=lt(R);ne&&ct(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Re,R.width,R.height):ct(R)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge,Re,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Re,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),se(R.depthTexture,0);const xe=r.get(R.depthTexture).__webglTexture,Pe=lt(R);if(R.depthTexture.format===No)ct(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(R.depthTexture.format===Bo)ct(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Te(U){const R=r.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const xe=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){const Pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",Pe)};xe.addEventListener("dispose",Pe),R.__depthDisposeCallback=Pe}R.__boundDepthTexture=xe}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");de(R.__webglFramebuffer,U)}else if(ne){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=s.createRenderbuffer(),J(R.__webglDepthbuffer[xe],U,!1);else{const Pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,Me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),J(R.__webglDepthbuffer,U,!1);else{const xe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(U,R,ne){const xe=r.get(U);R!==void 0&&re(xe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Te(U)}function Ie(U){const R=U.texture,ne=r.get(U),xe=r.get(R);U.addEventListener("dispose",B);const Pe=U.textures,Me=U.isWebGLCubeRenderTarget===!0,Je=Pe.length>1;if(Je||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=R.version,u.memory.textures++),Me){ne.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer[ye]=[];for(let Re=0;Re<R.mipmaps.length;Re++)ne.__webglFramebuffer[ye][Re]=s.createFramebuffer()}else ne.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ye=0;ye<R.mipmaps.length;ye++)ne.__webglFramebuffer[ye]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Je)for(let ye=0,Re=Pe.length;ye<Re;ye++){const Ge=r.get(Pe[ye]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&ct(U)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ye=0;ye<Pe.length;ye++){const Re=Pe[ye];ne.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[ye]);const Ge=l.convert(Re.format,Re.colorSpace),ce=l.convert(Re.type),Ae=C(Re.internalFormat,Ge,ce,Re.colorSpace,U.isXRRenderTarget===!0),Be=lt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Ae,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),J(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),b(s.TEXTURE_CUBE_MAP,R);for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)re(ne.__webglFramebuffer[ye][Re],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else re(ne.__webglFramebuffer[ye],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);x(R)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let ye=0,Re=Pe.length;ye<Re;ye++){const Ge=Pe[ye],ce=r.get(Ge);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),b(s.TEXTURE_2D,Ge),re(ne.__webglFramebuffer,U,Ge,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),x(Ge)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ye=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,xe.__webglTexture),b(ye,R),R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)re(ne.__webglFramebuffer[Re],U,R,s.COLOR_ATTACHMENT0,ye,Re);else re(ne.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,ye,0);x(R)&&y(ye),t.unbindTexture()}U.depthBuffer&&Te(U)}function Ye(U){const R=U.textures;for(let ne=0,xe=R.length;ne<xe;ne++){const Pe=R[ne];if(x(Pe)){const Me=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Je=r.get(Pe).__webglTexture;t.bindTexture(Me,Je),y(Me),t.unbindTexture()}}}const qe=[],V=[];function St(U){if(U.samples>0){if(ct(U)===!1){const R=U.textures,ne=U.width,xe=U.height;let Pe=s.COLOR_BUFFER_BIT;const Me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=r.get(U),ye=R.length>1;if(ye)for(let Re=0;Re<R.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Re=0;Re<R.length;Re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Pe|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Pe|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Re]);const Ge=r.get(R[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,Pe,s.NEAREST),h===!0&&(qe.length=0,V.length=0,qe.push(s.COLOR_ATTACHMENT0+Re),U.depthBuffer&&U.resolveDepthBuffer===!1&&(qe.push(Me),V.push(Me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Re=0;Re<R.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Re]);const Ge=r.get(R[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&h){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function lt(U){return Math.min(a.maxSamples,U.samples)}function ct(U){const R=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ze(U){const R=u.render.frame;g.get(U)!==R&&(g.set(U,R),U.update())}function mt(U,R){const ne=U.colorSpace,xe=U.format,Pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==os&&ne!==ns&&(Dt.getTransfer(ne)===Bt?(xe!==Oi||Pe!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),R}function st(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=te,this.resetTextureUnits=A,this.setTexture2D=se,this.setTexture2DArray=Se,this.setTexture3D=X,this.setTextureCube=_e,this.rebindTextures=Ce,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ct}function DE(s,e){function t(r,a=ns){let l;const u=Dt.getTransfer(a);if(r===wr)return s.UNSIGNED_BYTE;if(r===ah)return s.UNSIGNED_SHORT_4_4_4_4;if(r===lh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===p0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===d0)return s.BYTE;if(r===h0)return s.SHORT;if(r===Ua)return s.UNSIGNED_SHORT;if(r===oh)return s.INT;if(r===ks)return s.UNSIGNED_INT;if(r===_r)return s.FLOAT;if(r===Sr)return s.HALF_FLOAT;if(r===m0)return s.ALPHA;if(r===g0)return s.RGB;if(r===Oi)return s.RGBA;if(r===v0)return s.LUMINANCE;if(r===_0)return s.LUMINANCE_ALPHA;if(r===No)return s.DEPTH_COMPONENT;if(r===Bo)return s.DEPTH_STENCIL;if(r===x0)return s.RED;if(r===ch)return s.RED_INTEGER;if(r===y0)return s.RG;if(r===uh)return s.RG_INTEGER;if(r===fh)return s.RGBA_INTEGER;if(r===Ec||r===wc||r===Tc||r===Ac)if(u===Bt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Ec)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Ec)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Td||r===Ad||r===Cd||r===Rd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Td)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ad)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bd||r===Pd||r===Ld)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===bd||r===Pd)return u===Bt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Ld)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dd||r===Nd||r===Id||r===Ud||r===Fd||r===Od||r===kd||r===zd||r===Bd||r===Hd||r===Vd||r===Gd||r===Wd||r===jd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Dd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Id)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ud)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Od)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===jd)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cc||r===Xd||r===$d)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Cc)return u===Bt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$d)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===S0||r===Yd||r===qd||r===Kd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Cc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Yd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class NE extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ki extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IE={type:"move"};class Qf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,r),y=this._getHandJoint(p,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=g.position.distanceTo(_.position),S=.02,E=.005;p.inputState.pinching&&v>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));f!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(IE)))}return f!==null&&(f.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ki;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const UE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class OE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Hn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new An({vertexShader:UE,fragmentShader:FE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mi(new Vc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kE extends Go{constructor(e,t){super();const r=this;let a=null,l=1,u=null,f="local-floor",h=1,p=null,g=null,_=null,v=null,S=null,E=null;const M=new OE,x=t.getContextAttributes();let y=null,C=null;const P=[],N=[],O=new gt;let B=null;const I=new xi;I.layers.enable(1),I.viewport=new nn;const F=new xi;F.layers.enable(2),F.viewport=new nn;const le=[I,F],w=new NE;w.layers.enable(1),w.layers.enable(2);let A=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let re=P[G];return re===void 0&&(re=new Qf,P[G]=re),re.getTargetRaySpace()},this.getControllerGrip=function(G){let re=P[G];return re===void 0&&(re=new Qf,P[G]=re),re.getGripSpace()},this.getHand=function(G){let re=P[G];return re===void 0&&(re=new Qf,P[G]=re),re.getHandSpace()};function ie(G){const re=N.indexOf(G.inputSource);if(re===-1)return;const J=P[re];J!==void 0&&(J.update(G.inputSource,G.frame,p||u),J.dispatchEvent({type:G.type,data:G.inputSource}))}function se(){a.removeEventListener("select",ie),a.removeEventListener("selectstart",ie),a.removeEventListener("selectend",ie),a.removeEventListener("squeeze",ie),a.removeEventListener("squeezestart",ie),a.removeEventListener("squeezeend",ie),a.removeEventListener("end",se),a.removeEventListener("inputsourceschange",Se);for(let G=0;G<P.length;G++){const re=N[G];re!==null&&(N[G]=null,P[G].disconnect(re))}A=null,te=null,M.reset(),e.setRenderTarget(y),S=null,v=null,_=null,a=null,C=null,oe.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){l=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){f=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(G){p=G},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",ie),a.addEventListener("selectstart",ie),a.addEventListener("selectend",ie),a.addEventListener("squeeze",ie),a.addEventListener("squeezestart",ie),a.addEventListener("squeezeend",ie),a.addEventListener("end",se),a.addEventListener("inputsourceschange",Se),x.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,re),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new zi(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let re=null,J=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Bo:No,J=x.stencil?zo:ks);const Te={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:l};_=new XRWebGLBinding(a,t),v=_.createProjectionLayer(Te),a.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),C=new zi(v.textureWidth,v.textureHeight,{format:Oi,type:wr,depthTexture:new U0(v.textureWidth,v.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await a.requestReferenceSpace(f),oe.setContext(a),oe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Se(G){for(let re=0;re<G.removed.length;re++){const J=G.removed[re],de=N.indexOf(J);de>=0&&(N[de]=null,P[de].disconnect(J))}for(let re=0;re<G.added.length;re++){const J=G.added[re];let de=N.indexOf(J);if(de===-1){for(let Ce=0;Ce<P.length;Ce++)if(Ce>=N.length){N.push(J),de=Ce;break}else if(N[Ce]===null){N[Ce]=J,de=Ce;break}if(de===-1)break}const Te=P[de];Te&&Te.connect(J)}}const X=new $,_e=new $;function H(G,re,J){X.setFromMatrixPosition(re.matrixWorld),_e.setFromMatrixPosition(J.matrixWorld);const de=X.distanceTo(_e),Te=re.projectionMatrix.elements,Ce=J.projectionMatrix.elements,Ie=Te[14]/(Te[10]-1),Ye=Te[14]/(Te[10]+1),qe=(Te[9]+1)/Te[5],V=(Te[9]-1)/Te[5],St=(Te[8]-1)/Te[0],lt=(Ce[8]+1)/Ce[0],ct=Ie*St,Ze=Ie*lt,mt=de/(-St+lt),st=mt*-St;if(re.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(st),G.translateZ(mt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const U=Ie+mt,R=Ye+mt,ne=ct-st,xe=Ze+(de-st),Pe=qe*Ye/R*U,Me=V*Ye/R*U;G.projectionMatrix.makePerspective(ne,xe,Pe,Me,U,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ge(G,re){re===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(re.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let re=G.near,J=G.far;M.texture!==null&&(M.depthNear>0&&(re=M.depthNear),M.depthFar>0&&(J=M.depthFar)),w.near=F.near=I.near=re,w.far=F.far=I.far=J,(A!==w.near||te!==w.far)&&(a.updateRenderState({depthNear:w.near,depthFar:w.far}),A=w.near,te=w.far);const de=G.parent,Te=w.cameras;ge(w,de);for(let Ce=0;Ce<Te.length;Ce++)ge(Te[Ce],de);Te.length===2?H(w,I,F):w.projectionMatrix.copy(I.projectionMatrix),q(G,w,de)};function q(G,re,J){J===null?G.matrix.copy(re.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(re.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&S===null))return h},this.setFoveation=function(G){h=G,v!==null&&(v.fixedFoveation=G),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=G)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let b=null;function z(G,re){if(g=re.getViewerPose(p||u),E=re,g!==null){const J=g.views;S!==null&&(e.setRenderTargetFramebuffer(C,S.framebuffer),e.setRenderTarget(C));let de=!1;J.length!==w.cameras.length&&(w.cameras.length=0,de=!0);for(let Ce=0;Ce<J.length;Ce++){const Ie=J[Ce];let Ye=null;if(S!==null)Ye=S.getViewport(Ie);else{const V=_.getViewSubImage(v,Ie);Ye=V.viewport,Ce===0&&(e.setRenderTargetTextures(C,V.colorTexture,v.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(C))}let qe=le[Ce];qe===void 0&&(qe=new xi,qe.layers.enable(Ce),qe.viewport=new nn,le[Ce]=qe),qe.matrix.fromArray(Ie.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ie.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ce===0&&(w.matrix.copy(qe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),de===!0&&w.cameras.push(qe)}const Te=a.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ce=_.getDepthInformation(J[0]);Ce&&Ce.isValid&&Ce.texture&&M.init(e,Ce,a.renderState)}}for(let J=0;J<P.length;J++){const de=N[J],Te=P[J];de!==null&&Te!==void 0&&Te.update(de,re,p||u)}b&&b(G,re),re.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:re}),E=null}const oe=new N0;oe.setAnimationLoop(z),this.setAnimationLoop=function(G){b=G},this.dispose=function(){}}}const Ps=new Tr,zE=new $t;function BE(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,b0(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function a(x,y,C,P,N){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(x,y):y.isMeshToonMaterial?(l(x,y),_(x,y)):y.isMeshPhongMaterial?(l(x,y),g(x,y)):y.isMeshStandardMaterial?(l(x,y),v(x,y),y.isMeshPhysicalMaterial&&S(x,y,N)):y.isMeshMatcapMaterial?(l(x,y),E(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),M(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(u(x,y),y.isLineDashedMaterial&&f(x,y)):y.isPointsMaterial?h(x,y,C,P):y.isSpriteMaterial?p(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Qn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Qn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const C=e.get(y),P=C.envMap,N=C.envMapRotation;P&&(x.envMap.value=P,Ps.copy(N),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),x.envMapRotation.value.setFromMatrix4(zE.makeRotationFromEuler(Ps)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function f(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function h(x,y,C,P){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*C,x.scale.value=P*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function _(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function S(x,y,C){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){const C=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function HE(s,e,t,r){let a={},l={},u=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,P){const N=P.program;r.uniformBlockBinding(C,N)}function p(C,P){let N=a[C.id];N===void 0&&(E(C),N=g(C),a[C.id]=N,C.addEventListener("dispose",x));const O=P.program;r.updateUBOMapping(C,O);const B=e.render.frame;l[C.id]!==B&&(v(C),l[C.id]=B)}function g(C){const P=_();C.__bindingPointIndex=P;const N=s.createBuffer(),O=C.__size,B=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,O,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,N),N}function _(){for(let C=0;C<f;C++)if(u.indexOf(C)===-1)return u.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const P=a[C.id],N=C.uniforms,O=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let B=0,I=N.length;B<I;B++){const F=Array.isArray(N[B])?N[B]:[N[B]];for(let le=0,w=F.length;le<w;le++){const A=F[le];if(S(A,B,le,O)===!0){const te=A.__offset,ie=Array.isArray(A.value)?A.value:[A.value];let se=0;for(let Se=0;Se<ie.length;Se++){const X=ie[Se],_e=M(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,te+se,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,se),se+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,te,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(C,P,N,O){const B=C.value,I=P+"_"+N;if(O[I]===void 0)return typeof B=="number"||typeof B=="boolean"?O[I]=B:O[I]=B.clone(),!0;{const F=O[I];if(typeof B=="number"||typeof B=="boolean"){if(F!==B)return O[I]=B,!0}else if(F.equals(B)===!1)return F.copy(B),!0}return!1}function E(C){const P=C.uniforms;let N=0;const O=16;for(let I=0,F=P.length;I<F;I++){const le=Array.isArray(P[I])?P[I]:[P[I]];for(let w=0,A=le.length;w<A;w++){const te=le[w],ie=Array.isArray(te.value)?te.value:[te.value];for(let se=0,Se=ie.length;se<Se;se++){const X=ie[se],_e=M(X),H=N%O,ge=H%_e.boundary,q=H+ge;N+=ge,q!==0&&O-q<_e.storage&&(N+=O-q),te.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=N,N+=_e.storage}}}const B=N%O;return B>0&&(N+=O-B),C.__size=N,C.__cache={},this}function M(C){const P={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(P.boundary=4,P.storage=4):C.isVector2?(P.boundary=8,P.storage=8):C.isVector3||C.isColor?(P.boundary=16,P.storage=12):C.isVector4?(P.boundary=16,P.storage=16):C.isMatrix3?(P.boundary=48,P.storage=48):C.isMatrix4?(P.boundary=64,P.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),P}function x(C){const P=C.target;P.removeEventListener("dispose",x);const N=u.indexOf(P.__bindingPointIndex);u.splice(N,1),s.deleteBuffer(a[P.id]),delete a[P.id],delete l[P.id]}function y(){for(const C in a)s.deleteBuffer(a[C]);u=[],a={},l={}}return{bind:h,update:p,dispose:y}}class VE{constructor(e={}){const{canvas:t=Px(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1}=e;this.isWebGLRenderer=!0;let v;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=r.getContextAttributes().alpha}else v=u;const S=new Uint32Array(4),E=new Int32Array(4);let M=null,x=null;const y=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_i,this.toneMapping=rs,this.toneMappingExposure=1;const P=this;let N=!1,O=0,B=0,I=null,F=-1,le=null;const w=new nn,A=new nn;let te=null;const ie=new Ve(0);let se=0,Se=t.width,X=t.height,_e=1,H=null,ge=null;const q=new nn(0,0,Se,X),b=new nn(0,0,Se,X);let z=!1;const oe=new D0;let G=!1,re=!1;const J=new $t,de=new $t,Te=new $,Ce=new nn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function qe(){return I===null?_e:1}let V=r;function St(D,Q){return t.getContext(D,Q)}try{const D={alpha:!0,depth:a,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rh}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),V===null){const Q="webgl2";if(V=St(Q,D),V===null)throw St(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let lt,ct,Ze,mt,st,U,R,ne,xe,Pe,Me,Je,ye,Re,Ge,ce,Ae,Be,Ue,W,be,we,tt,K;function ke(){lt=new $M(V),lt.init(),we=new DE(V,lt),ct=new HM(V,lt,e,we),Ze=new bE(V),ct.reverseDepthBuffer&&Ze.buffers.depth.setReversed(!0),mt=new KM(V),st=new pE,U=new LE(V,lt,Ze,st,ct,we,mt),R=new GM(P),ne=new XM(P),xe=new iy(V),tt=new zM(V,xe),Pe=new YM(V,xe,mt,tt),Me=new QM(V,Pe,xe,mt),Ue=new ZM(V,ct,U),ce=new VM(st),Je=new hE(P,R,ne,lt,ct,tt,ce),ye=new BE(P,st),Re=new gE,Ge=new ME(lt),Be=new kM(P,R,ne,Ze,Me,v,h),Ae=new CE(P,Me,ct),K=new HE(V,mt,ct,Ze),W=new BM(V,lt,mt),be=new qM(V,lt,mt),mt.programs=Je.programs,P.capabilities=ct,P.extensions=lt,P.properties=st,P.renderLists=Re,P.shadowMap=Ae,P.state=Ze,P.info=mt}ke();const me=new kE(P,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const D=lt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=lt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(D){D!==void 0&&(_e=D,this.setSize(Se,X,!1))},this.getSize=function(D){return D.set(Se,X)},this.setSize=function(D,Q,ue=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Se=D,X=Q,t.width=Math.floor(D*_e),t.height=Math.floor(Q*_e),ue===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(Se*_e,X*_e).floor()},this.setDrawingBufferSize=function(D,Q,ue){Se=D,X=Q,_e=ue,t.width=Math.floor(D*ue),t.height=Math.floor(Q*ue),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(w)},this.getViewport=function(D){return D.copy(q)},this.setViewport=function(D,Q,ue,he){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,Q,ue,he),Ze.viewport(w.copy(q).multiplyScalar(_e).round())},this.getScissor=function(D){return D.copy(b)},this.setScissor=function(D,Q,ue,he){D.isVector4?b.set(D.x,D.y,D.z,D.w):b.set(D,Q,ue,he),Ze.scissor(A.copy(b).multiplyScalar(_e).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(D){Ze.setScissorTest(z=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){ge=D},this.getClearColor=function(D){return D.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(D=!0,Q=!0,ue=!0){let he=0;if(D){let ee=!1;if(I!==null){const Oe=I.texture.format;ee=Oe===fh||Oe===uh||Oe===ch}if(ee){const Oe=I.texture.type,Xe=Oe===wr||Oe===ks||Oe===Ua||Oe===zo||Oe===ah||Oe===lh,ze=Be.getClearColor(),it=Be.getClearAlpha(),ut=ze.r,pt=ze.g,rt=ze.b;Xe?(S[0]=ut,S[1]=pt,S[2]=rt,S[3]=it,V.clearBufferuiv(V.COLOR,0,S)):(E[0]=ut,E[1]=pt,E[2]=rt,E[3]=it,V.clearBufferiv(V.COLOR,0,E))}else he|=V.COLOR_BUFFER_BIT}Q&&(he|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ue&&(he|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Re.dispose(),Ge.dispose(),st.dispose(),R.dispose(),ne.dispose(),Me.dispose(),tt.dispose(),K.dispose(),Je.dispose(),me.dispose(),me.removeEventListener("sessionstart",Sn),me.removeEventListener("sessionend",Un),en.stop()};function Y(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const D=mt.autoReset,Q=Ae.enabled,ue=Ae.autoUpdate,he=Ae.needsUpdate,ee=Ae.type;ke(),mt.autoReset=D,Ae.enabled=Q,Ae.autoUpdate=ue,Ae.needsUpdate=he,Ae.type=ee}function Ee(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Qe(D){const Q=D.target;Q.removeEventListener("dispose",Qe),je(Q)}function je(D){vt(D),st.remove(D)}function vt(D){const Q=st.get(D).programs;Q!==void 0&&(Q.forEach(function(ue){Je.releaseProgram(ue)}),D.isShaderMaterial&&Je.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ue,he,ee,Oe){Q===null&&(Q=Ie);const Xe=ee.isMesh&&ee.matrixWorld.determinant()<0,ze=on(D,Q,ue,he,ee);Ze.setMaterial(he,Xe);let it=ue.index,ut=1;if(he.wireframe===!0){if(it=Pe.getWireframeAttribute(ue),it===void 0)return;ut=2}const pt=ue.drawRange,rt=ue.attributes.position;let Ct=pt.start*ut,Nt=(pt.start+pt.count)*ut;Oe!==null&&(Ct=Math.max(Ct,Oe.start*ut),Nt=Math.min(Nt,(Oe.start+Oe.count)*ut)),it!==null?(Ct=Math.max(Ct,0),Nt=Math.min(Nt,it.count)):rt!=null&&(Ct=Math.max(Ct,0),Nt=Math.min(Nt,rt.count));const It=Nt-Ct;if(It<0||It===1/0)return;tt.setup(ee,he,ze,ue,it);let Ot,At=W;if(it!==null&&(Ot=xe.get(it),At=be,At.setIndex(Ot)),ee.isMesh)he.wireframe===!0?(Ze.setLineWidth(he.wireframeLinewidth*qe()),At.setMode(V.LINES)):At.setMode(V.TRIANGLES);else if(ee.isLine){let $e=he.linewidth;$e===void 0&&($e=1),Ze.setLineWidth($e*qe()),ee.isLineSegments?At.setMode(V.LINES):ee.isLineLoop?At.setMode(V.LINE_LOOP):At.setMode(V.LINE_STRIP)}else ee.isPoints?At.setMode(V.POINTS):ee.isSprite&&At.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)At.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))At.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const $e=ee._multiDrawStarts,kt=ee._multiDrawCounts,Tt=ee._multiDrawCount,Cn=it?xe.get(it).bytesPerElement:1,Wn=st.get(he).currentProgram.getUniforms();for(let Vt=0;Vt<Tt;Vt++)Wn.setValue(V,"_gl_DrawID",Vt),At.render($e[Vt]/Cn,kt[Vt])}else if(ee.isInstancedMesh)At.renderInstances(Ct,It,ee.count);else if(ue.isInstancedBufferGeometry){const $e=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,kt=Math.min(ue.instanceCount,$e);At.renderInstances(Ct,It,kt)}else At.render(Ct,It)};function ht(D,Q,ue){D.transparent===!0&&D.side===Zi&&D.forceSinglePass===!1?(D.side=Qn,D.needsUpdate=!0,ci(D,Q,ue),D.side=ss,D.needsUpdate=!0,ci(D,Q,ue),D.side=Zi):ci(D,Q,ue)}this.compile=function(D,Q,ue=null){ue===null&&(ue=D),x=Ge.get(ue),x.init(Q),C.push(x),ue.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),D!==ue&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),x.setupLights();const he=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let Xe=0;Xe<Oe.length;Xe++){const ze=Oe[Xe];ht(ze,ue,ee),he.add(ze)}else ht(Oe,ue,ee),he.add(Oe)}),C.pop(),x=null,he},this.compileAsync=function(D,Q,ue=null){const he=this.compile(D,Q,ue);return new Promise(ee=>{function Oe(){if(he.forEach(function(Xe){st.get(Xe).currentProgram.isReady()&&he.delete(Xe)}),he.size===0){ee(D);return}setTimeout(Oe,10)}lt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Lt=null;function Jt(D){Lt&&Lt(D)}function Sn(){en.stop()}function Un(){en.start()}const en=new N0;en.setAnimationLoop(Jt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(D){Lt=D,me.setAnimationLoop(D),D===null?en.stop():en.start()},me.addEventListener("sessionstart",Sn),me.addEventListener("sessionend",Un),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(Q),Q=me.getCamera()),D.isScene===!0&&D.onBeforeRender(P,D,Q,I),x=Ge.get(D,C.length),x.init(Q),C.push(x),de.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),oe.setFromProjectionMatrix(de),re=this.localClippingEnabled,G=ce.init(this.clippingPlanes,re),M=Re.get(D,y.length),M.init(),y.push(M),me.enabled===!0&&me.isPresenting===!0){const Oe=P.xr.getDepthSensingMesh();Oe!==null&&ei(Oe,Q,-1/0,P.sortObjects)}ei(D,Q,0,P.sortObjects),M.finish(),P.sortObjects===!0&&M.sort(H,ge),Ye=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ye&&Be.addToRenderList(M,D),this.info.render.frame++,G===!0&&ce.beginShadows();const ue=x.state.shadowsArray;Ae.render(ue,D,Q),G===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const he=M.opaque,ee=M.transmissive;if(x.setupLights(),Q.isArrayCamera){const Oe=Q.cameras;if(ee.length>0)for(let Xe=0,ze=Oe.length;Xe<ze;Xe++){const it=Oe[Xe];Gn(he,ee,D,it)}Ye&&Be.render(D);for(let Xe=0,ze=Oe.length;Xe<ze;Xe++){const it=Oe[Xe];Vn(M,D,it,it.viewport)}}else ee.length>0&&Gn(he,ee,D,Q),Ye&&Be.render(D),Vn(M,D,Q);I!==null&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(P,D,Q),tt.resetDefaultState(),F=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],G===!0&&ce.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,y.pop(),y.length>0?M=y[y.length-1]:M=null};function ei(D,Q,ue,he){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ue=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||oe.intersectsSprite(D)){he&&Ce.setFromMatrixPosition(D.matrixWorld).applyMatrix4(de);const Xe=Me.update(D),ze=D.material;ze.visible&&M.push(D,Xe,ze,ue,Ce.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||oe.intersectsObject(D))){const Xe=Me.update(D),ze=D.material;if(he&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ce.copy(D.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Ce.copy(Xe.boundingSphere.center)),Ce.applyMatrix4(D.matrixWorld).applyMatrix4(de)),Array.isArray(ze)){const it=Xe.groups;for(let ut=0,pt=it.length;ut<pt;ut++){const rt=it[ut],Ct=ze[rt.materialIndex];Ct&&Ct.visible&&M.push(D,Xe,Ct,ue,Ce.z,rt)}}else ze.visible&&M.push(D,Xe,ze,ue,Ce.z,null)}}const Oe=D.children;for(let Xe=0,ze=Oe.length;Xe<ze;Xe++)ei(Oe[Xe],Q,ue,he)}function Vn(D,Q,ue,he){const ee=D.opaque,Oe=D.transmissive,Xe=D.transparent;x.setupLightsView(ue),G===!0&&ce.setGlobalState(P.clippingPlanes,ue),he&&Ze.viewport(w.copy(he)),ee.length>0&&rn(ee,Q,ue),Oe.length>0&&rn(Oe,Q,ue),Xe.length>0&&rn(Xe,Q,ue),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Gn(D,Q,ue,he){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[he.id]===void 0&&(x.state.transmissionRenderTarget[he.id]=new zi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Sr:wr,minFilter:Os,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const Oe=x.state.transmissionRenderTarget[he.id],Xe=he.viewport||w;Oe.setSize(Xe.z,Xe.w);const ze=P.getRenderTarget();P.setRenderTarget(Oe),P.getClearColor(ie),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),Ye&&Be.render(ue);const it=P.toneMapping;P.toneMapping=rs;const ut=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),x.setupLightsView(he),G===!0&&ce.setGlobalState(P.clippingPlanes,he),rn(D,ue,he),U.updateMultisampleRenderTarget(Oe),U.updateRenderTargetMipmap(Oe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let rt=0,Ct=Q.length;rt<Ct;rt++){const Nt=Q[rt],It=Nt.object,Ot=Nt.geometry,At=Nt.material,$e=Nt.group;if(At.side===Zi&&It.layers.test(he.layers)){const kt=At.side;At.side=Qn,At.needsUpdate=!0,sn(It,ue,he,Ot,At,$e),At.side=kt,At.needsUpdate=!0,pt=!0}}pt===!0&&(U.updateMultisampleRenderTarget(Oe),U.updateRenderTargetMipmap(Oe))}P.setRenderTarget(ze),P.setClearColor(ie,se),ut!==void 0&&(he.viewport=ut),P.toneMapping=it}function rn(D,Q,ue){const he=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Oe=D.length;ee<Oe;ee++){const Xe=D[ee],ze=Xe.object,it=Xe.geometry,ut=he===null?Xe.material:he,pt=Xe.group;ze.layers.test(ue.layers)&&sn(ze,Q,ue,it,ut,pt)}}function sn(D,Q,ue,he,ee,Oe){D.onBeforeRender(P,Q,ue,he,ee,Oe),D.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(P,Q,ue,he,D,Oe),ee.transparent===!0&&ee.side===Zi&&ee.forceSinglePass===!1?(ee.side=Qn,ee.needsUpdate=!0,P.renderBufferDirect(ue,Q,he,ee,D,Oe),ee.side=ss,ee.needsUpdate=!0,P.renderBufferDirect(ue,Q,he,ee,D,Oe),ee.side=Zi):P.renderBufferDirect(ue,Q,he,ee,D,Oe),D.onAfterRender(P,Q,ue,he,ee,Oe)}function ci(D,Q,ue){Q.isScene!==!0&&(Q=Ie);const he=st.get(D),ee=x.state.lights,Oe=x.state.shadowsArray,Xe=ee.state.version,ze=Je.getParameters(D,ee.state,Oe,Q,ue),it=Je.getProgramCacheKey(ze);let ut=he.programs;he.environment=D.isMeshStandardMaterial?Q.environment:null,he.fog=Q.fog,he.envMap=(D.isMeshStandardMaterial?ne:R).get(D.envMap||he.environment),he.envMapRotation=he.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,ut===void 0&&(D.addEventListener("dispose",Qe),ut=new Map,he.programs=ut);let pt=ut.get(it);if(pt!==void 0){if(he.currentProgram===pt&&he.lightsStateVersion===Xe)return pn(D,ze),pt}else ze.uniforms=Je.getUniforms(D),D.onBeforeCompile(ze,P),pt=Je.acquireProgram(ze,it),ut.set(it,pt),he.uniforms=ze.uniforms;const rt=he.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(rt.clippingPlanes=ce.uniform),pn(D,ze),he.needsLights=ti(D),he.lightsStateVersion=Xe,he.needsLights&&(rt.ambientLightColor.value=ee.state.ambient,rt.lightProbe.value=ee.state.probe,rt.directionalLights.value=ee.state.directional,rt.directionalLightShadows.value=ee.state.directionalShadow,rt.spotLights.value=ee.state.spot,rt.spotLightShadows.value=ee.state.spotShadow,rt.rectAreaLights.value=ee.state.rectArea,rt.ltc_1.value=ee.state.rectAreaLTC1,rt.ltc_2.value=ee.state.rectAreaLTC2,rt.pointLights.value=ee.state.point,rt.pointLightShadows.value=ee.state.pointShadow,rt.hemisphereLights.value=ee.state.hemi,rt.directionalShadowMap.value=ee.state.directionalShadowMap,rt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,rt.spotShadowMap.value=ee.state.spotShadowMap,rt.spotLightMatrix.value=ee.state.spotLightMatrix,rt.spotLightMap.value=ee.state.spotLightMap,rt.pointShadowMap.value=ee.state.pointShadowMap,rt.pointShadowMatrix.value=ee.state.pointShadowMatrix),he.currentProgram=pt,he.uniformsList=null,pt}function Ji(D){if(D.uniformsList===null){const Q=D.currentProgram.getUniforms();D.uniformsList=bc.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function pn(D,Q){const ue=st.get(D);ue.outputColorSpace=Q.outputColorSpace,ue.batching=Q.batching,ue.batchingColor=Q.batchingColor,ue.instancing=Q.instancing,ue.instancingColor=Q.instancingColor,ue.instancingMorph=Q.instancingMorph,ue.skinning=Q.skinning,ue.morphTargets=Q.morphTargets,ue.morphNormals=Q.morphNormals,ue.morphColors=Q.morphColors,ue.morphTargetsCount=Q.morphTargetsCount,ue.numClippingPlanes=Q.numClippingPlanes,ue.numIntersection=Q.numClipIntersection,ue.vertexAlphas=Q.vertexAlphas,ue.vertexTangents=Q.vertexTangents,ue.toneMapping=Q.toneMapping}function on(D,Q,ue,he,ee){Q.isScene!==!0&&(Q=Ie),U.resetTextureUnits();const Oe=Q.fog,Xe=he.isMeshStandardMaterial?Q.environment:null,ze=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:os,it=(he.isMeshStandardMaterial?ne:R).get(he.envMap||Xe),ut=he.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pt=!!ue.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),rt=!!ue.morphAttributes.position,Ct=!!ue.morphAttributes.normal,Nt=!!ue.morphAttributes.color;let It=rs;he.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=P.toneMapping);const Ot=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,At=Ot!==void 0?Ot.length:0,$e=st.get(he),kt=x.state.lights;if(G===!0&&(re===!0||D!==le)){const gn=D===le&&he.id===F;ce.setState(he,D,gn)}let Tt=!1;he.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==kt.state.version||$e.outputColorSpace!==ze||ee.isBatchedMesh&&$e.batching===!1||!ee.isBatchedMesh&&$e.batching===!0||ee.isBatchedMesh&&$e.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&$e.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&$e.instancing===!1||!ee.isInstancedMesh&&$e.instancing===!0||ee.isSkinnedMesh&&$e.skinning===!1||!ee.isSkinnedMesh&&$e.skinning===!0||ee.isInstancedMesh&&$e.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&$e.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&$e.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&$e.instancingMorph===!1&&ee.morphTexture!==null||$e.envMap!==it||he.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ce.numPlanes||$e.numIntersection!==ce.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==pt||$e.morphTargets!==rt||$e.morphNormals!==Ct||$e.morphColors!==Nt||$e.toneMapping!==It||$e.morphTargetsCount!==At)&&(Tt=!0):(Tt=!0,$e.__version=he.version);let Cn=$e.currentProgram;Tt===!0&&(Cn=ci(he,Q,ee));let Wn=!1,Vt=!1,Ei=!1;const Ft=Cn.getUniforms(),ni=$e.uniforms;if(Ze.useProgram(Cn.program)&&(Wn=!0,Vt=!0,Ei=!0),he.id!==F&&(F=he.id,Vt=!0),Wn||le!==D){ct.reverseDepthBuffer?(J.copy(D.projectionMatrix),Dx(J),Nx(J),Ft.setValue(V,"projectionMatrix",J)):Ft.setValue(V,"projectionMatrix",D.projectionMatrix),Ft.setValue(V,"viewMatrix",D.matrixWorldInverse);const gn=Ft.map.cameraPosition;gn!==void 0&&gn.setValue(V,Te.setFromMatrixPosition(D.matrixWorld)),ct.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),le!==D&&(le=D,Vt=!0,Ei=!0)}if(ee.isSkinnedMesh){Ft.setOptional(V,ee,"bindMatrix"),Ft.setOptional(V,ee,"bindMatrixInverse");const gn=ee.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ft.setValue(V,"boneTexture",gn.boneTexture,U))}ee.isBatchedMesh&&(Ft.setOptional(V,ee,"batchingTexture"),Ft.setValue(V,"batchingTexture",ee._matricesTexture,U),Ft.setOptional(V,ee,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",ee._indirectTexture,U),Ft.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",ee._colorsTexture,U));const as=ue.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Ue.update(ee,ue,Cn),(Vt||$e.receiveShadow!==ee.receiveShadow)&&($e.receiveShadow=ee.receiveShadow,Ft.setValue(V,"receiveShadow",ee.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(ni.envMap.value=it,ni.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&Q.environment!==null&&(ni.envMapIntensity.value=Q.environmentIntensity),Vt&&(Ft.setValue(V,"toneMappingExposure",P.toneMappingExposure),$e.needsLights&&mn(ni,Ei),Oe&&he.fog===!0&&ye.refreshFogUniforms(ni,Oe),ye.refreshMaterialUniforms(ni,he,_e,X,x.state.transmissionRenderTarget[D.id]),bc.upload(V,Ji($e),ni,U)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(bc.upload(V,Ji($e),ni,U),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Ft.setValue(V,"center",ee.center),Ft.setValue(V,"modelViewMatrix",ee.modelViewMatrix),Ft.setValue(V,"normalMatrix",ee.normalMatrix),Ft.setValue(V,"modelMatrix",ee.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){const gn=he.uniformsGroups;for(let Bi=0,Mt=gn.length;Bi<Mt;Bi++){const Gt=gn[Bi];K.update(Gt,Cn),K.bind(Gt,Cn)}}return Cn}function mn(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function ti(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,Q,ue){st.get(D.texture).__webglTexture=Q,st.get(D.depthTexture).__webglTexture=ue;const he=st.get(D);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ue===void 0,he.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){const ue=st.get(D);ue.__webglFramebuffer=Q,ue.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,ue=0){I=D,O=Q,B=ue;let he=!0,ee=null,Oe=!1,Xe=!1;if(D){const it=st.get(D);if(it.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(V.FRAMEBUFFER,null),he=!1;else if(it.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(it.__hasExternalTextures)U.rebindTextures(D,st.get(D.texture).__webglTexture,st.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const rt=D.depthTexture;if(it.__boundDepthTexture!==rt){if(rt!==null&&st.has(rt)&&(D.width!==rt.image.width||D.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const ut=D.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Xe=!0);const pt=st.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(pt[Q])?ee=pt[Q][ue]:ee=pt[Q],Oe=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?ee=st.get(D).__webglMultisampledFramebuffer:Array.isArray(pt)?ee=pt[ue]:ee=pt,w.copy(D.viewport),A.copy(D.scissor),te=D.scissorTest}else w.copy(q).multiplyScalar(_e).floor(),A.copy(b).multiplyScalar(_e).floor(),te=z;if(Ze.bindFramebuffer(V.FRAMEBUFFER,ee)&&he&&Ze.drawBuffers(D,ee),Ze.viewport(w),Ze.scissor(A),Ze.setScissorTest(te),Oe){const it=st.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it.__webglTexture,ue)}else if(Xe){const it=st.get(D.texture),ut=Q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.__webglTexture,ue||0,ut)}F=-1},this.readRenderTargetPixels=function(D,Q,ue,he,ee,Oe,Xe){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=st.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),ze){Ze.bindFramebuffer(V.FRAMEBUFFER,ze);try{const it=D.texture,ut=it.format,pt=it.type;if(!ct.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-he&&ue>=0&&ue<=D.height-ee&&V.readPixels(Q,ue,he,ee,we.convert(ut),we.convert(pt),Oe)}finally{const it=I!==null?st.get(I).__webglFramebuffer:null;Ze.bindFramebuffer(V.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ue,he,ee,Oe,Xe){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=st.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),ze){const it=D.texture,ut=it.format,pt=it.type;if(!ct.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-he&&ue>=0&&ue<=D.height-ee){Ze.bindFramebuffer(V.FRAMEBUFFER,ze);const rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.bufferData(V.PIXEL_PACK_BUFFER,Oe.byteLength,V.STREAM_READ),V.readPixels(Q,ue,he,ee,we.convert(ut),we.convert(pt),0);const Ct=I!==null?st.get(I).__webglFramebuffer:null;Ze.bindFramebuffer(V.FRAMEBUFFER,Ct);const Nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Lx(V,Nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Oe),V.deleteBuffer(rt),V.deleteSync(Nt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ue=0){D.isTexture!==!0&&(Rc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);const he=Math.pow(2,-ue),ee=Math.floor(D.image.width*he),Oe=Math.floor(D.image.height*he),Xe=Q!==null?Q.x:0,ze=Q!==null?Q.y:0;U.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,ue,0,0,Xe,ze,ee,Oe),Ze.unbindTexture()},this.copyTextureToTexture=function(D,Q,ue=null,he=null,ee=0){D.isTexture!==!0&&(Rc("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,D=arguments[1],Q=arguments[2],ee=arguments[3]||0,ue=null);let Oe,Xe,ze,it,ut,pt;ue!==null?(Oe=ue.max.x-ue.min.x,Xe=ue.max.y-ue.min.y,ze=ue.min.x,it=ue.min.y):(Oe=D.image.width,Xe=D.image.height,ze=0,it=0),he!==null?(ut=he.x,pt=he.y):(ut=0,pt=0);const rt=we.convert(Q.format),Ct=we.convert(Q.type);U.setTexture2D(Q,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);const Nt=V.getParameter(V.UNPACK_ROW_LENGTH),It=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ot=V.getParameter(V.UNPACK_SKIP_PIXELS),At=V.getParameter(V.UNPACK_SKIP_ROWS),$e=V.getParameter(V.UNPACK_SKIP_IMAGES),kt=D.isCompressedTexture?D.mipmaps[ee]:D.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,kt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ee,ut,pt,Oe,Xe,rt,Ct,kt.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ee,ut,pt,kt.width,kt.height,rt,kt.data):V.texSubImage2D(V.TEXTURE_2D,ee,ut,pt,Oe,Xe,rt,Ct,kt),V.pixelStorei(V.UNPACK_ROW_LENGTH,Nt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ot),V.pixelStorei(V.UNPACK_SKIP_ROWS,At),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$e),ee===0&&Q.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Ze.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ue=null,he=null,ee=0){D.isTexture!==!0&&(Rc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,he=arguments[1]||null,D=arguments[2],Q=arguments[3],ee=arguments[4]||0);let Oe,Xe,ze,it,ut,pt,rt,Ct,Nt;const It=D.isCompressedTexture?D.mipmaps[ee]:D.image;ue!==null?(Oe=ue.max.x-ue.min.x,Xe=ue.max.y-ue.min.y,ze=ue.max.z-ue.min.z,it=ue.min.x,ut=ue.min.y,pt=ue.min.z):(Oe=It.width,Xe=It.height,ze=It.depth,it=0,ut=0,pt=0),he!==null?(rt=he.x,Ct=he.y,Nt=he.z):(rt=0,Ct=0,Nt=0);const Ot=we.convert(Q.format),At=we.convert(Q.type);let $e;if(Q.isData3DTexture)U.setTexture3D(Q,0),$e=V.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)U.setTexture2DArray(Q,0),$e=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);const kt=V.getParameter(V.UNPACK_ROW_LENGTH),Tt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Cn=V.getParameter(V.UNPACK_SKIP_PIXELS),Wn=V.getParameter(V.UNPACK_SKIP_ROWS),Vt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,It.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,it),V.pixelStorei(V.UNPACK_SKIP_ROWS,ut),V.pixelStorei(V.UNPACK_SKIP_IMAGES,pt),D.isDataTexture||D.isData3DTexture?V.texSubImage3D($e,ee,rt,Ct,Nt,Oe,Xe,ze,Ot,At,It.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D($e,ee,rt,Ct,Nt,Oe,Xe,ze,Ot,It.data):V.texSubImage3D($e,ee,rt,Ct,Nt,Oe,Xe,ze,Ot,At,It),V.pixelStorei(V.UNPACK_ROW_LENGTH,kt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Cn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Wn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Vt),ee===0&&Q.generateMipmaps&&V.generateMipmap($e),Ze.unbindTexture()},this.initRenderTarget=function(D){st.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),Ze.unbindTexture()},this.resetState=function(){O=0,B=0,I=null,Ze.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===dh?"display-p3":"srgb",t.unpackColorSpace=Dt.workingColorSpace===Bc?"display-p3":"srgb"}}class gh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new gh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GE extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class WE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new $;class Uc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Fi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ut(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array),a=Ut(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),r=Ut(r,this.array),a=Ut(a,this.array),l=Ut(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wc extends zs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ao;const Ca=new $,Co=new $,Ro=new $,bo=new gt,Ra=new gt,B0=new $t,uc=new $,ba=new $,fc=new $,kg=new gt,Jf=new gt,zg=new gt;class vh extends In{constructor(e=new Wc){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new cn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new WE(t,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Uc(r,3,0,!1)),Ao.setAttribute("uv",new Uc(r,2,3,!1))}this.geometry=Ao,this.material=e,this.center=new gt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Co.setFromMatrixScale(this.matrixWorld),B0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Ro.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const u=this.center;dc(uc.set(-.5,-.5,0),Ro,u,Co,a,l),dc(ba.set(.5,-.5,0),Ro,u,Co,a,l),dc(fc.set(.5,.5,0),Ro,u,Co,a,l),kg.set(0,0),Jf.set(1,0),zg.set(1,1);let f=e.ray.intersectTriangle(uc,ba,fc,!1,Ca);if(f===null&&(dc(ba.set(-.5,.5,0),Ro,u,Co,a,l),Jf.set(0,1),f=e.ray.intersectTriangle(uc,fc,ba,!1,Ca),f===null))return;const h=e.ray.origin.distanceTo(Ca);h<e.near||h>e.far||t.push({distance:h,point:Ca.clone(),uv:yi.getInterpolation(Ca,uc,ba,fc,kg,Jf,zg,new gt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function dc(s,e,t,r,a,l){bo.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Ra.x=l*bo.x-a*bo.y,Ra.y=a*bo.x+l*bo.y):Ra.copy(bo),s.copy(e),s.x+=Ra.x,s.y+=Ra.y,s.applyMatrix4(B0)}class Uo extends zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fc=new $,Oc=new $,Bg=new $t,Pa=new Hc,hc=new Ba,ed=new $,Hg=new $;class kc extends In{constructor(e=new cn,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)Fc.fromBufferAttribute(t,a-1),Oc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Fc.distanceTo(Oc);e.setAttribute("lineDistance",new Xt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(a),hc.radius+=l,e.ray.intersectsSphere(hc)===!1)return;Bg.copy(a).invert(),Pa.copy(e.ray).applyMatrix4(Bg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=this.isLineSegments?2:1,g=r.index,v=r.attributes.position;if(g!==null){const S=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let M=S,x=E-1;M<x;M+=p){const y=g.getX(M),C=g.getX(M+1),P=pc(this,e,Pa,h,y,C);P&&t.push(P)}if(this.isLineLoop){const M=g.getX(E-1),x=g.getX(S),y=pc(this,e,Pa,h,M,x);y&&t.push(y)}}else{const S=Math.max(0,u.start),E=Math.min(v.count,u.start+u.count);for(let M=S,x=E-1;M<x;M+=p){const y=pc(this,e,Pa,h,M,M+1);y&&t.push(y)}if(this.isLineLoop){const M=pc(this,e,Pa,h,E-1,S);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function pc(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(Fc.fromBufferAttribute(u,a),Oc.fromBufferAttribute(u,l),t.distanceSqToSegment(Fc,Oc,ed,Hg)>r)return;ed.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ed);if(!(h<e.near||h>e.far))return{distance:h,point:Hg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Vg=new $,Gg=new $;class _h extends kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Vg.fromBufferAttribute(t,a),Gg.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Vg.distanceTo(Gg);e.setAttribute("lineDistance",new Xt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jE extends kc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class XE extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wg=new $t,Jd=new Hc,mc=new Ba,gc=new $;class $E extends In{constructor(e=new cn,t=new XE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),mc.copy(r.boundingSphere),mc.applyMatrix4(a),mc.radius+=l,e.ray.intersectsSphere(mc)===!1)return;Wg.copy(a).invert(),Jd.copy(e.ray).applyMatrix4(Wg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=r.index,_=r.attributes.position;if(p!==null){const v=Math.max(0,u.start),S=Math.min(p.count,u.start+u.count);for(let E=v,M=S;E<M;E++){const x=p.getX(E);gc.fromBufferAttribute(_,x),jg(gc,x,h,a,e,t,this)}}else{const v=Math.max(0,u.start),S=Math.min(_.count,u.start+u.count);for(let E=v,M=S;E<M;E++)gc.fromBufferAttribute(_,E),jg(gc,E,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function jg(s,e,t,r,a,l,u){const f=Jd.distanceSqToPoint(s);if(f<t){const h=new $;Jd.closestPointToPoint(s,h),h.applyMatrix4(r);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class H0 extends Hn{constructor(e,t,r,a,l,u,f,h,p){super(e,t,r,a,l,u,f,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class V0{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let f=0,h=l-1,p;for(;f<=h;)if(a=Math.floor(f+(h-f)/2),p=r[a]-u,p<0)f=a+1;else if(p>0)h=a-1;else{h=a;break}if(a=h,r[a]===u)return a/(l-1);const g=r[a],v=r[a+1]-g,S=(u-g)/v;return(a+S)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),f=this.getPoint(l),h=t||(u.isVector2?new gt:new $);return h.copy(f).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new $,a=[],l=[],u=[],f=new $,h=new $t;for(let S=0;S<=e;S++){const E=S/e;a[S]=this.getTangentAt(E,new $)}l[0]=new $,u[0]=new $;let p=Number.MAX_VALUE;const g=Math.abs(a[0].x),_=Math.abs(a[0].y),v=Math.abs(a[0].z);g<=p&&(p=g,r.set(1,0,0)),_<=p&&(p=_,r.set(0,1,0)),v<=p&&r.set(0,0,1),f.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],f),u[0].crossVectors(a[0],l[0]);for(let S=1;S<=e;S++){if(l[S]=l[S-1].clone(),u[S]=u[S-1].clone(),f.crossVectors(a[S-1],a[S]),f.length()>Number.EPSILON){f.normalize();const E=Math.acos(Tn(a[S-1].dot(a[S]),-1,1));l[S].applyMatrix4(h.makeRotationAxis(f,E))}u[S].crossVectors(a[S],l[S])}if(t===!0){let S=Math.acos(Tn(l[0].dot(l[e]),-1,1));S/=e,a[0].dot(f.crossVectors(l[0],l[e]))>0&&(S=-S);for(let E=1;E<=e;E++)l[E].applyMatrix4(h.makeRotationAxis(a[E],S*E)),u[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function xh(){let s=0,e=0,t=0,r=0;function a(l,u,f,h){s=l,e=f,t=-3*l+3*u-2*f-h,r=2*l-2*u+f+h}return{initCatmullRom:function(l,u,f,h,p){a(u,f,p*(f-l),p*(h-u))},initNonuniformCatmullRom:function(l,u,f,h,p,g,_){let v=(u-l)/p-(f-l)/(p+g)+(f-u)/g,S=(f-u)/g-(h-u)/(g+_)+(h-f)/_;v*=g,S*=g,a(u,f,v,S)},calc:function(l){const u=l*l,f=u*l;return s+e*l+t*u+r*f}}}const vc=new $,td=new xh,nd=new xh,id=new xh;class vr extends V0{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new $){const r=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let f=Math.floor(u),h=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:h===0&&f===l-1&&(f=l-2,h=1);let p,g;this.closed||f>0?p=a[(f-1)%l]:(vc.subVectors(a[0],a[1]).add(a[0]),p=vc);const _=a[f%l],v=a[(f+1)%l];if(this.closed||f+2<l?g=a[(f+2)%l]:(vc.subVectors(a[l-1],a[l-2]).add(a[l-1]),g=vc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(_),S),M=Math.pow(_.distanceToSquared(v),S),x=Math.pow(v.distanceToSquared(g),S);M<1e-4&&(M=1),E<1e-4&&(E=M),x<1e-4&&(x=M),td.initNonuniformCatmullRom(p.x,_.x,v.x,g.x,E,M,x),nd.initNonuniformCatmullRom(p.y,_.y,v.y,g.y,E,M,x),id.initNonuniformCatmullRom(p.z,_.z,v.z,g.z,E,M,x)}else this.curveType==="catmullrom"&&(td.initCatmullRom(p.x,_.x,v.x,g.x,this.tension),nd.initCatmullRom(p.y,_.y,v.y,g.y,this.tension),id.initCatmullRom(p.z,_.z,v.z,g.z,this.tension));return r.set(td.calc(h),nd.calc(h),id.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new $().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function YE(s,e){const t=1-s;return t*t*t*e}function qE(s,e){const t=1-s;return 3*t*t*s*e}function KE(s,e){return 3*(1-s)*s*s*e}function ZE(s,e){return s*s*s*e}function rd(s,e,t,r,a){return YE(s,e)+qE(s,t)+KE(s,r)+ZE(s,a)}class Xg extends V0{constructor(e=new $,t=new $,r=new $,a=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new $){const r=t,a=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(rd(e,a.x,l.x,u.x,f.x),rd(e,a.y,l.y,u.y,f.y),rd(e,a.z,l.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yh extends cn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let p=0;const g=[],_=new $,v=new $,S=[],E=[],M=[],x=[];for(let y=0;y<=r;y++){const C=[],P=y/r;let N=0;y===0&&u===0?N=.5/t:y===r&&h===Math.PI&&(N=-.5/t);for(let O=0;O<=t;O++){const B=O/t;_.x=-e*Math.cos(a+B*l)*Math.sin(u+P*f),_.y=e*Math.cos(u+P*f),_.z=e*Math.sin(a+B*l)*Math.sin(u+P*f),E.push(_.x,_.y,_.z),v.copy(_).normalize(),M.push(v.x,v.y,v.z),x.push(B+N,1-P),C.push(p++)}g.push(C)}for(let y=0;y<r;y++)for(let C=0;C<t;C++){const P=g[y][C+1],N=g[y][C],O=g[y+1][C],B=g[y+1][C+1];(y!==0||u>0)&&S.push(P,N,B),(y!==r-1||h<Math.PI)&&S.push(N,O,B)}this.setIndex(S),this.setAttribute("position",new Xt(E,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class QE extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class JE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$g(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=$g();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function $g(){return performance.now()}const Yg=new $t;class ew{constructor(e,t,r=0,a=1/0){this.ray=new Hc(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yg),this}intersectObject(e,t=!0,r=[]){return eh(e,this,r,t),r.sort(qg),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)eh(e[a],this,r,t);return r.sort(qg),r}}function qg(s,e){return s.distance-e.distance}function eh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,f=l.length;u<f;u++)eh(l[u],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);const G0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tw=new I0(-1,1,1,-1,0,1);class nw extends cn{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const iw=new nw;class Sh{constructor(e){this._mesh=new Mi(iw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class W0 extends jo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof An?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oa.clone(e.uniforms),this.material=new An({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sh(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kg extends jo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const a=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let u,f;this.inverse?(u=0,f=1):(u=1,f=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),l.buffers.stencil.setFunc(a.ALWAYS,u,4294967295),l.buffers.stencil.setClear(f),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(a.EQUAL,1,4294967295),l.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),l.buffers.stencil.setLocked(!0)}}class rw extends jo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sw{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new gt);this._width=r.width,this._height=r.height,t=new zi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new W0(G0),this.copyPass.material.blending=yr,this.clock=new JE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let a=0,l=this.passes.length;a<l;a++){const u=this.passes[a];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),u.needsSwap){if(r){const f=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}Kg!==void 0&&(u instanceof Kg?r=!0:u instanceof rw&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ow extends jo{constructor(e,t,r=null,a=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(e,t,r){const a=e.autoClear;e.autoClear=!1;let l,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=a}}const aw={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Vo extends jo{constructor(e,t,r,a){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=a,this.resolution=e!==void 0?new gt(e.x,e.y):new gt(256,256),this.clearColor=new Ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new zi(l,u,{type:Sr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const v=new zi(l,u,{type:Sr});v.texture.name="UnrealBloomPass.h"+_,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const S=new zi(l,u,{type:Sr});S.texture.name="UnrealBloomPass.v"+_,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),l=Math.round(l/2),u=Math.round(u/2)}const f=aw;this.highPassUniforms=Oa.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new gt(1/l,1/u),l=Math.round(l/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const g=G0;this.copyUniforms=Oa.clone(g.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ve,this.oldClearAlpha=1,this.basic=new Ha,this.fsQuad=new Sh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(r,a);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,a),this.renderTargetsVertical[l].setSize(r,a),this.separableBlurMaterials[l].uniforms.invSize.value=new gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(e,t,r,a,l){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let f=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[h].uniforms.direction.value=Vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this.fsQuad.render(e),f=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=u}getSeperableBlurMaterial(e){const t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new An({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new An({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Vo.BlurDirectionX=new gt(1,0);Vo.BlurDirectionY=new gt(0,1);const lw={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cw extends jo{constructor(){super();const e=lw;this.uniforms=Oa.clone(e.uniforms),this.material=new QE({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===o0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===a0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===l0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===c0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===u0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function ts(s,e,t){let r=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177);return r=(r^r>>>13)>>>0,r=Math.imul(r,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}function sd(s){return s*s*s*(s*(s*6-15)+10)}function Ls(s,e,t){return s+(e-s)*t}function wn(s,e,t){const r=Math.floor(s),a=Math.floor(e),l=Math.floor(t),u=s-r,f=e-a,h=t-l,p=sd(u),g=sd(f),_=sd(h),v=ts(r,a,l)*2-1,S=ts(r+1,a,l)*2-1,E=ts(r,a+1,l)*2-1,M=ts(r+1,a+1,l)*2-1,x=ts(r,a,l+1)*2-1,y=ts(r+1,a,l+1)*2-1,C=ts(r,a+1,l+1)*2-1,P=ts(r+1,a+1,l+1)*2-1;return Ls(Ls(Ls(v,S,p),Ls(E,M,p),g),Ls(Ls(x,y,p),Ls(C,P,p),g),_)}function Bn(s,e,t,r=4){let a=0,l=.5,u=1,f=0;for(let h=0;h<r;h++)a+=wn(s*u,e*u,t*u)*l,f+=l,l*=.5,u*=2.04;return a/Math.max(1e-6,f)}function th(s,e,t){const a=(S,E,M)=>Bn(S,E,M,3),l=(S,E,M)=>Bn(S+31.4,E+17.2,M-9.7,3),u=(S,E,M)=>Bn(S-19.8,E+43.1,M+22.5,3),f=(u(s,e+.015,t)-u(s,e-.015,t))/.03,h=(l(s,e,t+.015)-l(s,e,t-.015))/(2*.015),p=(a(s,e,t+.015)-a(s,e,t-.015))/(2*.015),g=(u(s+.015,e,t)-u(s-.015,e,t))/(2*.015),_=(l(s+.015,e,t)-l(s-.015,e,t))/(2*.015),v=(a(s,e+.015,t)-a(s,e-.015,t))/(2*.015);return[f-h,p-g,_-v]}function Da(s,e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const r=t.getContext("2d"),a=r.createImageData(e,e),l=a.data,u=s*13.37%97,f=s*7.91%83,h=s*3.17%41;for(let g=0;g<e;g++){const _=g/(e-1)*2-1;for(let v=0;v<e;v++){const S=v/(e-1)*2-1,E=Math.hypot(S,_),M=(g*e+v)*4;if(E>=1){l[M]=255,l[M+1]=255,l[M+2]=255,l[M+3]=0;continue}const x=Math.max(0,Math.min(1,(1-E)/.55)),y=x*x*(3-2*x),C=Math.exp(-E*E*3.1)*y,P=S*2.4+u,N=_*2.4+f,O=Bn(P,N,h,3)*.75,B=Bn(P+5.2,N-3.7,h+1.9,3)*.75,I=Bn(P+O,N+B,h+4.3,5)*.5+.5,F=Math.max(0,Math.min(1,Math.pow(I,1.35)*C*1.45)),le=Math.round(215+40*I);l[M]=le,l[M+1]=le,l[M+2]=le,l[M+3]=Math.round(F*255)}}r.putImageData(a,0,0);const p=new H0(t);return p.colorSpace=_i,p.needsUpdate=!0,p}const j0=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`,uw=`
attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;
attribute float aPhase;
attribute vec3 aFlowDir;
attribute float aFlowRange;
attribute float aFlowRate;
attribute float aFlowOffset;

varying vec3 vColor;
varying float vAlpha;
varying float vCoc;
varying float vFlowFade;

uniform float uPixelRatio;
uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseFreq;
uniform float uFocusDist;
uniform float uDofStrength;
uniform float uDepthFade;
uniform vec3 uFlowAxis;
uniform float uFlowSpeed;

${j0}

void main() {
  vColor = aColor;

  vec3 pos = position;
  if (uNoiseAmp > 0.0001) {
    vec3 sampleP = pos * uNoiseFreq + vec3(aPhase * 1.7, aPhase * 0.9, uTime * 0.22);
    vec3 disp = vec3(
      snoise(sampleP),
      snoise(sampleP + vec3(19.3, 7.1, 13.7)),
      snoise(sampleP + vec3(37.9, 23.4, 5.3))
    );
    pos += disp * uNoiseAmp;
  }

  // Directional advection: each particle rides its own current tangent, wrapping
  // softly at the ends of its travel segment instead of standing still.
  if (uFlowSpeed > 0.00001 && aFlowRange > 0.001) {
    float cyc = fract(uTime * uFlowSpeed * aFlowRate + aFlowOffset);
    pos += aFlowDir * ((cyc - 0.5) * aFlowRange);
    float endFade = smoothstep(0.0, 0.14, cyc) * (1.0 - smoothstep(0.86, 1.0, cyc));
    vFlowFade = endFade;
  } else {
    vFlowFade = 1.0;
  }

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.0, -mv.z);

  float depthFactor = 1.0;
  float depthScale = 1.0;
  if (uDepthFade > 0.5) {
    depthFactor = exp(-max(0.0, dist - 780.0) * 0.0018);
    depthScale = clamp(900.0 / dist, 0.55, 1.25);
  }

  float coc = 0.0;
  if (uDofStrength > 0.001) {
    coc = clamp((abs(dist - uFocusDist) - 70.0) / 320.0, 0.0, 1.0) * uDofStrength;
  }
  vCoc = coc;
  vAlpha = aAlpha * depthFactor * vFlowFade / (1.0 + coc * 1.85);

  float ptSize = aSize * depthScale * (1.0 + coc * 1.35);
  gl_PointSize = ptSize * uPixelRatio * (900.0 / dist);
  gl_Position = projectionMatrix * mv;
}
`,fw=`
varying vec3 vColor;
varying float vAlpha;
varying float vCoc;

uniform float uOpacity;
uniform float uCoreBoost;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.0, d);
  float expPow = mix(1.9, 1.15, vCoc);
  float a = pow(core, expPow) * vAlpha * uOpacity;
  gl_FragColor = vec4(vColor * (0.55 + core * uCoreBoost), a);
}
`;function Er(s,e=Math.min(window.devicePixelRatio||1,1.75),t=Jn){const r=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s),u=new Float32Array(s),f=new Float32Array(s),h=new Float32Array(s*3),p=new Float32Array(s),g=new Float32Array(s),_=new Float32Array(s);u.fill(1);for(let M=0;M<s;M++)f[M]=(M*2654435761>>>0)/4294967296*Math.PI*2;const v=new cn;v.setAttribute("position",new qt(r,3)),v.setAttribute("aColor",new qt(a,3)),v.setAttribute("aSize",new qt(l,1)),v.setAttribute("aAlpha",new qt(u,1)),v.setAttribute("aPhase",new qt(f,1)),v.setAttribute("aFlowDir",new qt(h,3)),v.setAttribute("aFlowRange",new qt(p,1)),v.setAttribute("aFlowRate",new qt(g,1)),v.setAttribute("aFlowOffset",new qt(_,1));const S=new An({vertexShader:uw,fragmentShader:fw,uniforms:{uOpacity:{value:1},uPixelRatio:{value:e},uTime:{value:0},uNoiseAmp:{value:0},uNoiseFreq:{value:.015},uFocusDist:{value:900},uDofStrength:{value:1},uDepthFade:{value:1},uCoreBoost:{value:1.35},uFlowAxis:{value:new $},uFlowSpeed:{value:0}},transparent:!0,depthWrite:!1,blending:t});return{points:new $E(v,S),positions:r,colors:a,sizes:l,alphas:u,phases:f,flowDirs:h,flowRanges:p,flowRates:g,flowOffsets:_,material:S}}const dw=`
attribute vec3 aColor;
attribute float aT;
attribute float aPhase;
attribute float aSpeed;
attribute float aAlpha;
attribute float aMotion;

uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseFreq;

varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vSpeed;
varying float vAlpha;

${j0}

void main() {
  float t = uTime * (0.075 + aSpeed * 0.025);
  vec3 sampleP = position * uNoiseFreq + vec3(aPhase * 1.71, aPhase * 0.93, aPhase * 0.37);
  vec3 drift = vec3(
    snoise(sampleP + vec3(0.0, t, 0.0)),
    snoise(sampleP + vec3(17.3, 5.1, t + 9.2)),
    snoise(sampleP + vec3(3.7, t + 21.9, 11.4))
  );

  vec3 pos = position + drift * uNoiseAmp * aMotion;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float depth = clamp(900.0 / max(500.0, -mv.z), 0.72, 1.08);

  vColor = aColor;
  vT = aT;
  vPhase = aPhase;
  vSpeed = aSpeed;
  vAlpha = aAlpha * depth;
  gl_Position = projectionMatrix * mv;
}
`,hw=`
uniform float uTime;
uniform float uOpacity;

varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vSpeed;
varying float vAlpha;

void main() {
  float head = fract(uTime * (0.042 + vSpeed * 0.018) + vPhase);
  float d = vT - head;
  float pulse = exp(-d * d * 105.0);
  float wake = exp(-(d + 0.075) * (d + 0.075) * 70.0) * 0.24;
  float endFade = smoothstep(0.0, 0.09, vT) * (1.0 - smoothstep(0.88, 1.0, vT));
  float alpha = vAlpha * uOpacity * endFade * (0.34 + pulse * 0.66 + wake);
  vec3 color = vColor * (0.68 + pulse * 1.85 + wake * 0.45);
  gl_FragColor = vec4(color, alpha);
}
`;function Mh(s,e={}){const t=[],r=[],a=[],l=[],u=[],f=[],h=[];s.forEach((M,x)=>{if(M.points.length<2)return;const y=M.phase??x*.61803398875%1,C=M.speed??1,P=M.alpha??.4;for(let N=0;N<M.points.length-1;N++){const O=N/(M.points.length-1),B=(N+1)/(M.points.length-1),I=M.points[N],F=M.points[N+1],le=M.freeTip?Math.pow(O,1.35):Math.pow(Math.sin(Math.PI*O),.72),w=M.freeTip?Math.pow(B,1.35):Math.pow(Math.sin(Math.PI*B),.72);t.push(I.x,I.y,I.z,F.x,F.y,F.z),r.push(M.color.r,M.color.g,M.color.b,M.color.r,M.color.g,M.color.b),a.push(O,B),l.push(y,y),u.push(C,C),f.push(P,P),h.push(le,w)}});const p=new cn;p.setAttribute("position",new Xt(t,3)),p.setAttribute("aColor",new Xt(r,3)),p.setAttribute("aT",new Xt(a,1)),p.setAttribute("aPhase",new Xt(l,1)),p.setAttribute("aSpeed",new Xt(u,1)),p.setAttribute("aAlpha",new Xt(f,1)),p.setAttribute("aMotion",new Xt(h,1));const g=e.opacity??1,_=new An({vertexShader:dw,fragmentShader:hw,uniforms:{uTime:{value:0},uNoiseAmp:{value:e.noiseAmp??.06},uNoiseFreq:{value:e.noiseFreq??1.5},uOpacity:{value:g}},transparent:!0,depthWrite:!1,blending:Jn}),v=new _h(p,_);v.frustumCulled=!1;let S=1,E=1;return{lines:v,material:_,setHighlight(M){S=Ht.clamp(M,.05,1.5)},tick(M){E+=(S-E)*.09,_.uniforms.uTime.value=M,_.uniforms.uOpacity.value=g*E}}}function pw(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Po(s){const e=s()*2-1,t=s()*Math.PI*2,r=Math.sqrt(Math.max(0,1-e*e));return new $(r*Math.cos(t),r*Math.sin(t),e)}function od(s,e){let t=s.x*1,r=s.y*.78,a=s.z*.74;const u=1+Bn(t*1.85+e,r*1.85-e*.7,a*1.85+e*.4,3)*.14+.05*Math.sin(9*t+3*r)*Math.sin(7*a+2*r);return t*=u,r*=u,a*=u,r<-.45&&(r=-.45+(r+.45)*.55),Math.abs(a)<.08&&(t*=.88,r*=.88,a*=.88),new $(t,r,a)}function mw(s,e,t=1,r=1){const a=pw(e),l=new ki,u=r*.55;l.rotation.y=u;const f=e%100*.37,h=new Mi(new yh(1.2,12,10),new Ha({visible:!1}));l.add(h);const p=[];let g=0;for(;p.length<1350&&g<9e3;){g++;const b=od(Po(a),f);Bn(b.x*2.5+f*1.3,b.y*2.5,b.z*2.5,3)*.5+.5<.27&&a()<.82||p.push(b)}const _=p.length;for(let b=0;b<220;b++){const z=Po(a),oe=.82+a()*.18;p.push(new $(-.55+z.x*.3*oe,-.5+z.y*.2*oe,z.z*.32*oe))}const v=[];for(let b=0;b<360;b++){const z=od(Po(a),f);z.multiplyScalar(.32+a()*.52),v.push(z)}const S=.25,E=new Map,M=(b,z,oe)=>`${b},${z},${oe}`;for(let b=0;b<p.length;b++){const z=p[b],oe=M(Math.floor(z.x/S),Math.floor(z.y/S),Math.floor(z.z/S));let G=E.get(oe);G||(G=[],E.set(oe,G)),G.push(b)}const x=[],y=[],C=new Set,P=new Ve("#8e929e");for(let b=0;b<p.length;b++){const z=p[b],oe=Math.floor(z.x/S),G=Math.floor(z.y/S),re=Math.floor(z.z/S),J=[];for(let de=-1;de<=1;de++)for(let Te=-1;Te<=1;Te++)for(let Ce=-1;Ce<=1;Ce++){const Ie=E.get(M(oe+de,G+Te,re+Ce));if(Ie)for(const Ye of Ie)Ye!==b&&J.push({j:Ye,d:z.distanceToSquared(p[Ye])})}if(J.length<2)for(let de=0;de<p.length;de++)de!==b&&J.push({j:de,d:z.distanceToSquared(p[de])});J.sort((de,Te)=>de.d-Te.d);for(let de=0;de<Math.min(2,J.length);de++){const Te=J[de].j,Ce=b<Te?`${b}-${Te}`:`${Te}-${b}`;if(C.has(Ce))continue;C.add(Ce);const Ie=p[Te],Ye=Ht.clamp(((z.z+Ie.z)*.5+.8)/1.6,.35,1),qe=(.18+a()*.32)*Ye;x.push(z.x,z.y,z.z,Ie.x,Ie.y,Ie.z),y.push(P.r*qe,P.g*qe,P.b*qe,P.r*qe,P.g*qe,P.b*qe)}}const N=new cn;N.setAttribute("position",new Xt(x,3)),N.setAttribute("color",new Xt(y,3));const O=new Uo({vertexColors:!0,transparent:!0,opacity:.11,blending:Jn,depthWrite:!1});l.add(new _h(N,O));const B=p.length+v.length,I=Er(B),F=new Ve("#767984");for(let b=0;b<p.length;b++){const z=p[b],oe=Ht.clamp((z.z+.85)/1.7,0,1);I.positions[b*3]=z.x,I.positions[b*3+1]=z.y,I.positions[b*3+2]=z.z,I.colors[b*3]=F.r,I.colors[b*3+1]=F.g,I.colors[b*3+2]=F.b,I.sizes[b]=(.85+a()*.85)*(.75+.25*oe),I.alphas[b]=.45+.55*oe}for(let b=0;b<v.length;b++){const z=p.length+b,oe=v[b],G=Ht.clamp((oe.z+.85)/1.7,0,1);I.positions[z*3]=oe.x,I.positions[z*3+1]=oe.y,I.positions[z*3+2]=oe.z,I.colors[z*3]=F.r*.45,I.colors[z*3+1]=F.g*.45,I.colors[z*3+2]=F.b*.45,I.sizes[z]=.8+a()*.7,I.alphas[z]=.35+.45*G}I.material.uniforms.uOpacity.value=.34,I.material.uniforms.uNoiseAmp.value=.045,I.material.uniforms.uNoiseFreq.value=2.1,l.add(I.points);const le=5,w=12,A=Er(le*w),te=new Ve(s.fibre).lerp(new Ve("#ffffff"),.18).multiplyScalar(1.45);for(let b=0;b<le;b++){const z=p[Math.floor(a()*_)],oe=b*w;A.positions[oe*3]=z.x*.82,A.positions[oe*3+1]=z.y*.82,A.positions[oe*3+2]=z.z*.82,A.colors[oe*3]=te.r,A.colors[oe*3+1]=te.g,A.colors[oe*3+2]=te.b,A.sizes[oe]=9.5,A.alphas[oe]=.95;for(let G=1;G<w;G++){const re=oe+G,J=Po(a).multiplyScalar(.03+a()*.1);A.positions[re*3]=z.x*.82+J.x,A.positions[re*3+1]=z.y*.82+J.y,A.positions[re*3+2]=z.z*.82+J.z,A.colors[re*3]=te.r*.85,A.colors[re*3+1]=te.g*.85,A.colors[re*3+2]=te.b*.85,A.sizes[re]=2.2+a()*2.8,A.alphas[re]=.65}}A.material.uniforms.uOpacity.value=.88,A.material.uniforms.uNoiseAmp.value=.04,A.material.uniforms.uNoiseFreq.value=2.1,l.add(A.points);const ie=[],se=new Ve("#f5d7a0").multiplyScalar(1.22),Se=new Ve(s.line).lerp(new Ve(s.fibre),.38);for(let b=0;b<42;b++){const z=.38+a()*.52;let oe=od(Po(a),f).normalize().multiplyScalar(z),G=Po(a).cross(oe.clone().normalize()).normalize();G.lengthSq()<1e-5&&(G=new $(1,0,0));const re=[oe.clone()],J=5+Math.floor(a()*3);for(let Te=1;Te<=J;Te++){const Ce=new $(Bn(oe.x*2.2+b,oe.y*2.2,oe.z*2.2+f,2),Bn(oe.x*2.2+7.1,oe.y*2.2+b,oe.z*2.2,2),Bn(oe.x*2.2,oe.y*2.2+11.3,oe.z*2.2+b,2)).multiplyScalar(.58);G.add(Ce).projectOnPlane(oe.clone().normalize()).normalize(),oe=oe.clone().addScaledVector(G,.13+a()*.075),oe.setLength(z+Math.sin(Te*.85+b)*.045),re.push(oe.clone())}const de=b%5===0;ie.push({points:new vr(re).getPoints(28),color:de?se:Se,alpha:de?.48+a()*.18:.22+a()*.16,phase:a(),speed:.68+a()*.72})}for(let b=0;b<10;b++){const z=(a()*2-1)*.38,oe=-.4-a()*.12,G=(a()*2-1)*.3,re=.72+a()*.82,J=(a()-.5)*.72,de=a()*Math.PI*2,Te=[];for(let Ie=0;Ie<=6;Ie++){const Ye=Ie/6;Te.push(new $(z+J*Ye*Ye+Math.sin(Ye*4.2+de)*.1*Ye,oe-re*Ye,G+Math.cos(Ye*3.4+de)*.13*Ye))}const Ce=b===2||b===7;ie.push({points:new vr(Te).getPoints(34),color:Ce?se:Se,alpha:Ce?.38:.2+a()*.12,phase:a(),speed:.62+a()*.55,freeTip:!0})}const X=Mh(ie,{noiseAmp:.075,noiseFreq:1.65,opacity:1.05});l.add(X.lines),l.scale.setScalar(t);let _e=.65,H=.65;return{group:l,hitMesh:h,baseRotY:u,setHighlight:b=>{_e=Ht.clamp(b,.08,1.35)},tick:b=>{H+=(_e-H)*.14;const z=H;O.opacity=Math.min(.28,.11*z),I.material.uniforms.uOpacity.value=Math.min(.68,.34*z),I.material.uniforms.uTime.value=b,A.material.uniforms.uOpacity.value=Math.min(1.25,.88*Math.max(.55,z)),A.material.uniforms.uTime.value=b,X.setHighlight(z),X.tick(b)}}}function gw(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Zg(s,e,t){const r=Ht.clamp((t-s)/(e-s),0,1);return r*r*(3-2*r)}function _c(s,e,t,r,a,l){const u=document.createElement("canvas");u.width=256,u.height=256;const f=u.getContext("2d"),h=f.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,s),h.addColorStop(.38,e),h.addColorStop(1,t),f.fillStyle=h,f.fillRect(0,0,256,256);const p=new H0(u);p.colorSpace=_i;const g=new Wc({map:p,transparent:!0,opacity:a,blending:Jn,depthWrite:!1});l&&g.color.copy(l);const _=new vh(g);return _.scale.set(r,r,1),_}function xc(s){const e=s()*2-1,t=s()*Math.PI*2,r=Math.sqrt(Math.max(0,1-e*e));return new $(r*Math.cos(t),r*Math.sin(t),e)}function vw(s){const e=Math.max(1e-6,s()),t=s();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function _w(s=100){const e=new ki,t=gw(7717),r=new ki;e.add(r);const a=_c("rgba(176,158,148,0.34)","rgba(96,82,82,0.13)","rgba(10,10,12,0)",s*5.2,.68);a.position.set(0,0,-90),a.renderOrder=0,e.add(a);const l=[Da(11,256),Da(29,256),Da(47,256),Da(73,256)],u=[new Ve("#171419"),new Ve("#1a1512"),new Ve("#12151d"),new Ve("#18131d")],f=new $(.04*s,-.08*s,.25*s),h=[];for(let ye=0;ye<16;ye++){const Re=xc(t),Ge=s*(.18+t()*1.17),ce=Re.multiplyScalar(Ge);ce.distanceTo(f)<.42*s&&ce.z>0&&(ce.x+=(ce.x-f.x)*1.4,ce.y+=(ce.y-f.y)*1.4);const Ae=new Wc({map:l[ye%l.length],color:u[ye%u.length],transparent:!0,opacity:.035+t()*.045,blending:Qi,depthWrite:!1}),Be=t()*Math.PI*2;Ae.rotation=Be;const Ue=new vh(Ae),W=s*(1.35+t()*1.75);Ue.position.copy(ce),Ue.scale.set(W,W*(.78+t()*.4),1),Ue.renderOrder=0,r.add(Ue),h.push({sprite:Ue,baseRot:Be,spin:(t()-.5)*.035,baseOp:Ae.opacity})}const p=12e3,g=Math.round(p*.8),_=p-g,v=Er(g,void 0,Qi);v.material.uniforms.uCoreBoost.value=.42,v.material.uniforms.uOpacity.value=.74,v.material.uniforms.uNoiseAmp.value=s*.065,v.material.uniforms.uNoiseFreq.value=.014,v.points.renderOrder=2;const S=Er(_,void 0,Jn);S.material.uniforms.uCoreBoost.value=1.35,S.material.uniforms.uOpacity.value=.74,S.material.uniforms.uNoiseAmp.value=s*.065,S.material.uniforms.uNoiseFreq.value=.014,S.points.renderOrder=2;const E=[new Ve("#57505a"),new Ve("#645248"),new Ve("#434b5c")],M=new Ve("#835235"),x=new Ve("#8b8692"),y=new Ve("#9488c8"),C=new Ve("#74afa6"),P=new Ve("#bf7c40"),N=new Ve("#ffe09e").multiplyScalar(1.55),O=new Ve("#dcd0ff").multiplyScalar(1.42),B=new Ve("#aff8e8").multiplyScalar(1.42),I=new Ve("#f5f5ff").multiplyScalar(1.38);let F=0,le=0,w=0;for(;(F<g||le<_)&&w<14e4;){w++;const ye=xc(t),Re=s*(.18+Math.pow(t(),.78)*1.37),Ge=ye.x*Re,ce=ye.y*Re,Ae=ye.z*Re,Be=Ge*.022,Ue=ce*.022,W=Ae*.022,be=Bn(Be,Ue,W,4)*.5+.5,we=1-Math.abs(Bn(Be*1.65+7.4,Ue*1.65-3.1,W*1.65+5.2,3)),tt=1-Zg(.55*s,1.55*s,Re)*.55,K=Math.min(1,(be*.65+Math.pow(we,2.2)*.85)*tt);if(t()>K)continue;const ke=Math.hypot(Ge-.03*s,ce+.07*s);if(Ae>.25*s&&ke<.24*s&&t()<.72)continue;const me=Ht.clamp(Ae/(1.4*s)*.5+.5,0,1),Y=.5+.5*me,ve=.8+.2*me;if(F<g&&(le>=_||t()<.8)){const Qe=Re<.5*s&&t()<.55?M.clone():E[F%E.length].clone(),je=.65+.35*me;v.positions[F*3]=Ge,v.positions[F*3+1]=ce,v.positions[F*3+2]=Ae,v.colors[F*3]=Qe.r*je,v.colors[F*3+1]=Qe.g*je,v.colors[F*3+2]=Qe.b*je,v.sizes[F]=(.9+t()*1.1)*ve,v.alphas[F]=(.16+t()*.18)*Y,F++}else if(le<_){const Qe=t()<.25;let je;Qe?(Re<.48*s?je=N.clone():Ge<-.25*s?je=O.clone():Ge>.25*s?je=B.clone():je=I.clone(),S.sizes[le]=(4.5+t()*3.5)*ve,S.alphas[le]=(.72+t()*.23)*Y):(Re<.5*s?je=P.clone():Ge<-.2*s?je=y.clone():Ge>.2*s?je=C.clone():je=x.clone(),S.sizes[le]=(2.6+t()*2.8)*ve,S.alphas[le]=(.18+t()*.16)*Y);const vt=.6+.4*me;S.positions[le*3]=Ge,S.positions[le*3+1]=ce,S.positions[le*3+2]=Ae,S.colors[le*3]=je.r*vt,S.colors[le*3+1]=je.g*vt,S.colors[le*3+2]=je.b*vt,le++}}r.add(v.points),r.add(S.points);const A=[],te=new Ve("#f5d7a0").multiplyScalar(1.18),ie=new Ve("#8b8792").multiplyScalar(.52);for(let ye=0;ye<220;ye++){const Re=xc(t),Ge=s*(.22+Math.pow(t(),1.55)*1.08);let ce=Re.multiplyScalar(Ge);const Ae=8+Math.floor(t()*8),Be=.04*s,Ue=Ge<.48*s,W=[ce.clone()];for(let be=0;be<Ae;be++){const[we,tt,K]=th(ce.x*.022,ce.y*.022,ce.z*.022),ke=new $(we,tt,K);if(ke.lengthSq()<1e-6)break;ke.normalize().multiplyScalar(Be),ce=ce.clone().add(ke),W.push(ce)}W.length<3||A.push({points:new vr(W).getPoints(28),color:Ue?te:ie,alpha:Ue?.42+t()*.24:.16+t()*.16,phase:t(),speed:.72+t()*.62})}const se=Mh(A,{noiseAmp:s*.048,noiseFreq:.018,opacity:.92});se.lines.renderOrder=2,r.add(se.lines);const Se=new ki;Se.position.set(.03*s,-.07*s,.1*s);const X=_c("rgba(220,105,24,0.45)","rgba(155,55,10,0.16)","rgba(80,20,0,0)",s*.95,.3),_e=_c("rgba(255,188,82,0.75)","rgba(225,130,36,0.28)","rgba(140,60,10,0)",s*.52,.48),H=_c("rgba(255,250,235,1)","rgba(255,215,140,0.55)","rgba(255,165,65,0)",s*.22,.95,new Ve(1.5,1.35,1.05));Se.add(X,_e,H),Se.renderOrder=4,e.add(Se);const ge=[],q=[],b=new $,z=new $,oe=new $;for(let ye=0;ye<150;ye++){const Re=xc(t),Ge=s*(.92+t()*.7),ce=Re.clone().multiplyScalar(Ge),Ae=s*(.025+t()*.065);oe.set(t()-.5,t()-.5,t()-.5).normalize(),Math.abs(oe.dot(Re))>.92&&oe.set(1,0,0),b.crossVectors(Re,oe).normalize(),z.crossVectors(Re,b).normalize();const Be=t()*Math.PI*2,Ue=.08+t()*.12;for(let W=0;W<3;W++){const be=Be+W*Math.PI*2/3+(t()-.5)*.4,we=Ae*(.5+t()*.5),tt=ce.clone().addScaledVector(b,Math.cos(be)*we).addScaledVector(z,Math.sin(be)*we);ge.push(tt.x,tt.y,tt.z),q.push(Ue*1.05,Ue*.92,Ue*.88)}}const G=new cn;G.setAttribute("position",new Xt(ge,3)),G.setAttribute("color",new Xt(q,3));const re=new Mi(G,new Ha({vertexColors:!0,transparent:!0,opacity:.11,blending:Qi,side:Zi,depthWrite:!1}));e.add(re);const J=new ki,de=170,Ce=de+18,Ie=Er(Ce);Ie.material.uniforms.uNoiseAmp.value=s*.06,Ie.material.uniforms.uNoiseFreq.value=.012;const Ye=[],qe=new Ve("#b9a8ff"),V=new Ve("#ffffff"),St=new Ve("#8ef0d8"),lt=new Ve("#7ee8fa"),ct=new Ve("#ffcf7a"),Ze=new Ve("#f2f2ff"),mt=[];for(let ye=0;ye<Ce;ye++){let Re,Ge,ce,Ae;ye<de?(Re=(t()<.5?-1:1)*s*(1.05+Math.pow(t(),.85)*2.85),Ge=vw(t)*.36*s+.38*s*Math.pow(t(),3),ce=(t()*2-1)*.8*s,Re<0?Ae=qe.clone().lerp(V,t()*.3):Ge<-.25*s&&t()<.35?Ae=ct.clone():Ae=t()<.5?St.clone():lt.clone()):(Re=(t()*2-1)*1.15*s,Ge=s*(.95+t()*.95),ce=(t()*2-1)*.6*s,Ae=Ze.clone());const Be=t();let Ue,W;Be<.7?(Ue=4+t()*4.5,W=.68):Be<.92?(Ue=10+t()*6,W=.58):(Ue=18+t()*10,W=.34,Ae=Ae.clone().multiplyScalar(.55)),Ye.push(new $(Re,Ge,ce)),mt.push(Ae),Ie.positions[ye*3]=Re,Ie.positions[ye*3+1]=Ge,Ie.positions[ye*3+2]=ce,Ie.colors[ye*3]=Ae.r,Ie.colors[ye*3+1]=Ae.g,Ie.colors[ye*3+2]=Ae.b,Ie.sizes[ye]=Ue,Ie.alphas[ye]=W}J.add(Ie.points);const st=[],U=new Set,R=(1.12*s)**2;for(let ye=0;ye<Ce;ye++){const Re=Ye[ye],Ge=Ye.map((ce,Ae)=>({j:Ae,d:Re.distanceToSquared(ce)})).filter(ce=>ce.j!==ye&&ce.d<R).sort((ce,Ae)=>ce.d-Ae.d).slice(0,2);for(const ce of Ge){const Ae=ye<ce.j?`${ye}-${ce.j}`:`${ce.j}-${ye}`;if(U.has(Ae))continue;U.add(Ae);const Be=Ye[ce.j],Ue=Re.clone().add(Be).multiplyScalar(.5),[W,be,we]=th(Ue.x*.015,Ue.y*.015,Ue.z*.015);Ue.add(new $(W,be,we).multiplyScalar(.14*s)),st.push([ye,ce.j,Ue])}}const ne=new Float32Array(st.length*12),xe=new Float32Array(st.length*12);st.forEach(([ye,Re,Ge],ce)=>{const Ae=Ye[ye],Be=Ye[Re],Ue=mt[ye],W=mt[Re],be=Ue.clone().lerp(W,.5).multiplyScalar(.55),we=ce*12;ne[we]=Ae.x,ne[we+1]=Ae.y,ne[we+2]=Ae.z,ne[we+3]=Ge.x,ne[we+4]=Ge.y,ne[we+5]=Ge.z,ne[we+6]=Ge.x,ne[we+7]=Ge.y,ne[we+8]=Ge.z,ne[we+9]=Be.x,ne[we+10]=Be.y,ne[we+11]=Be.z,xe[we]=Ue.r*.25,xe[we+1]=Ue.g*.25,xe[we+2]=Ue.b*.25,xe[we+3]=be.r,xe[we+4]=be.g,xe[we+5]=be.b,xe[we+6]=be.r,xe[we+7]=be.g,xe[we+8]=be.b,xe[we+9]=W.r*.25,xe[we+10]=W.g*.25,xe[we+11]=W.b*.25});const Pe=new cn;Pe.setAttribute("position",new qt(ne,3)),Pe.setAttribute("color",new qt(xe,3));const Me=new Uo({vertexColors:!0,transparent:!0,opacity:.09,blending:Jn,depthWrite:!1});return J.add(new _h(Pe,Me)),e.add(J),{group:e,tick:(ye,Re,Ge,ce)=>{r.rotation.y=wn(ye*.06,0,0)*.18+ye*.012,r.rotation.x=wn(0,ye*.05,0)*.09,re.rotation.y=-ye*.018;for(const W of h)W.sprite.material.rotation=W.baseRot+ye*W.spin;v.material.uniforms.uTime.value=ye,S.material.uniforms.uTime.value=ye,Ie.material.uniforms.uTime.value=ye,se.tick(ye);const Ae=.95+(Math.sin(ye*1.25)*.5+.5)*.1;Se.scale.setScalar(Ae);const Be=Zg(.15,.9,Re),Ue=Be*(ce?1:0)*(1-.8*Ge);J.visible=Ue>=.01,J.visible&&(J.scale.setScalar(.35+.65*Be),Ie.material.uniforms.uOpacity.value=Ue*.65,Me.opacity=.1*Ue)}}}function xw(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ad(s,e,t){const r=Ht.clamp((t-s)/(e-s),0,1);return r*r*(3-2*r)}function Qg(s){const e=s()*2-1,t=s()*Math.PI*2,r=Math.sqrt(Math.max(0,1-e*e));return new $(r*Math.cos(t),r*Math.sin(t),e)}function yw(s=195){const e=new ki,t=new ki;e.add(t);const r=xw(9319),a=(F,le,w)=>new $(F*s,le*s,w),l=[new vr([a(-2.2,.68,-95),a(-1.38,.34,25),a(-.54,.48,70),a(.34,.04,-20),a(1.1,-.28,45),a(2.04,-.64,-55)]),new vr([a(-1.86,-.88,35),a(-1.02,-.48,-65),a(-.2,-.66,45),a(.58,-.42,80),a(1.22,.02,-35),a(1.92,.34,20)]),new vr([a(-.92,1.04,-120),a(-.18,.72,-35),a(.46,.88,30),a(1.04,.64,-45),a(1.78,.82,-90)]),new vr([a(-1.96,.02,-100),a(-1.12,-.12,25),a(-.38,.18,70),a(.36,.12,-15),a(1.06,.36,45),a(1.82,.06,-55)]),new vr([a(-1.72,-1.18,-85),a(-.92,-.96,15),a(-.15,-1.08,65),a(.62,-.86,-30),a(1.28,-1.02,25),a(1.94,-.72,-70)])],u=[[.2,.51,.82],[.16,.46,.76],[.24,.62,.86],[.18,.5,.82],[.22,.56,.84]],f=[["#654b38","#4c3d5b","#5c4638"],["#304f48","#41385c","#454337"],["#453b64","#583c5c","#34494b"],["#513d61","#5f4938","#384c60"],["#304b43","#594338","#453a60"]].map(F=>F.map(le=>new Ve(le))),h=[["#ffd18a","#d6b0ff","#fff0c7"],["#7fffd8","#b5fff0","#c0a4ff"],["#c1a0ff","#ffd38f","#8fe8ff"],["#e3a8ff","#ffc38a","#9fd8ff"],["#80f2d0","#ffd08a","#c0a7ff"]].map(F=>F.map(le=>new Ve(le))),p=[new Ve("#ffd79a"),new Ve("#a8ffe7"),new Ve("#d0b2ff"),new Ve("#e4b8ff"),new Ve("#c2ffe6")],g=[101,233,389,557].map(F=>Da(F,192)),_=[];l.forEach((F,le)=>{u[le].forEach((w,A)=>{const te=F.getPoint(w),ie=F.getTangent(w),se=Math.atan2(ie.y,ie.x),X=(le===2?.16:le===4?.18:.22)*(.58+A*.2),_e=new Wc({map:g[(le+A)%g.length],color:h[le][A%h[le].length].clone().multiplyScalar(1.18),transparent:!0,opacity:X,blending:Jn,depthWrite:!1,rotation:se}),H=new vh(_e);H.position.copy(te),H.position.z-=45,H.scale.set(s*(.85+r()*.35),s*(.42+r()*.22),1),H.renderOrder=0,t.add(H),_.push({sprite:H,baseOp:X,baseRot:se,spin:(r()-.5)*.018})})});const v=7800,S=4200,E=Er(v,void 0,Qi),M=Er(S,void 0,Jn);E.material.uniforms.uCoreBoost.value=.45,E.material.uniforms.uNoiseAmp.value=s*.02,E.material.uniforms.uNoiseFreq.value=.013,E.material.uniforms.uDepthFade.value=0,E.material.uniforms.uFocusDist.value=1100,E.material.uniforms.uDofStrength.value=.42,E.points.renderOrder=1,M.material.uniforms.uCoreBoost.value=1.35,M.material.uniforms.uNoiseAmp.value=s*.024,M.material.uniforms.uNoiseFreq.value=.013,M.material.uniforms.uDepthFade.value=0,M.material.uniforms.uFocusDist.value=1100,M.material.uniforms.uDofStrength.value=.36,M.points.renderOrder=1,E.material.uniforms.uFlowSpeed.value=.03,M.material.uniforms.uFlowSpeed.value=.04;const x=()=>{const F=r();return F<.23?0:F<.47?1:F<.61?2:F<.83?3:4},y=F=>{if(r()<.7){const le=u[F],w=le[Math.floor(r()*le.length)],A=(r()+r()-1)*.115;return Ht.clamp(w+A,.015,.985)}return .02+r()*.96};let C=0,P=0,N=0;for(;(C<v||P<S)&&N<11e4;){N++;const F=x(),le=l[F],w=y(F),A=Math.min(...u[F].map(ct=>Math.abs(w-ct))),ie=1+ad(.055,.17,A)*.85,se=le.getPoint(w),Se=le.getTangent(w),X=Se.clone().normalize(),_e=s*(.3+r()*.24),H=.55+r()*.9,ge=r(),q=s*(.035+Math.pow(r(),1.65)*.19),b=Qg(r).multiplyScalar(q);b.z*=1.45;const z=se.clone().add(b).addScaledVector(Se,(r()+r()-1)*s*.12),oe=z.x*.018+F*5.3,G=z.y*.018-F*2.7,re=z.z*.018+7.1,J=Bn(oe,G,re,4)*.5+.5,de=1-Math.abs(Bn(oe*1.7+4.2,G*1.7-1.8,re*1.7,3)),Te=Math.min(1,J*.56+Math.pow(de,2)*.72);if(r()>Te)continue;const Ce=.32+.68*ad(-1.35*s,.95*s,z.x),Ie=.58+.42*(1-ad(-.7*s,1.05*s,z.y)),Ye=Ce*Ie,qe=Ht.clamp(z.z/(s*1.2)*.5+.5,0,1),V=.58+.42*qe,St=.76+.34*qe;if(C<v&&(P>=S||r()<.72)){const ct=f[F],Ze=ct[Math.floor(r()*ct.length)],mt=(.72+r()*.28)*(.76+qe*.24);E.positions[C*3]=z.x,E.positions[C*3+1]=z.y,E.positions[C*3+2]=z.z,E.colors[C*3]=Ze.r*mt,E.colors[C*3+1]=Ze.g*mt,E.colors[C*3+2]=Ze.b*mt,E.sizes[C]=(1.05+r()*1.35)*St,E.alphas[C]=(.24+r()*.24)*Ye*V*ie,E.flowDirs[C*3]=X.x,E.flowDirs[C*3+1]=X.y,E.flowDirs[C*3+2]=X.z*.35,E.flowRanges[C]=_e,E.flowRates[C]=H,E.flowOffsets[C]=ge,C++}else if(P<S){const ct=h[F],Ze=ct[Math.floor(r()*ct.length)].clone(),mt=r()<.16;mt&&Ze.multiplyScalar(1.1);const st=.66+qe*.3;M.positions[P*3]=z.x,M.positions[P*3+1]=z.y,M.positions[P*3+2]=z.z,M.colors[P*3]=Ze.r*st,M.colors[P*3+1]=Ze.g*st,M.colors[P*3+2]=Ze.b*st,M.sizes[P]=(mt?4.8+r()*2.8:2.3+r()*2.6)*St,M.alphas[P]=(mt?.55+r()*.3:.28+r()*.24)*Ye*V*ie,M.flowDirs[P*3]=X.x,M.flowDirs[P*3+1]=X.y,M.flowDirs[P*3+2]=X.z*.35,M.flowRanges[P]=_e,M.flowRates[P]=H,M.flowOffsets[P]=ge,P++}}t.add(E.points),t.add(M.points);const O=[];for(let F=0;F<l.length;F++){const le=l[F],w=F===2?15:F===4?18:23;for(let A=0;A<w;A++){const te=A<6,ie=te?.025:.025+r()*.79,se=.075+r()*.16,Se=te?.985:Math.min(.985,ie+se),X=Qg(r).multiplyScalar(s*(te?.012+r()*.035:.018+r()*.1)),_e=[],H=te?40:9;for(let q=0;q<=H;q++){const b=q/H,z=Ht.lerp(ie,Se,b),oe=le.getPoint(z),G=.35+Math.sin(Math.PI*b)*.65;oe.addScaledVector(X,G);const[re,J,de]=th(oe.x*.014+F*3.7,oe.y*.014-1.4,oe.z*.014+A*.31);oe.add(new $(re,J,de).multiplyScalar(s*(te?.01:.018)*G)),_e.push(oe)}const ge=!te&&A%7===0;O.push({points:new vr(_e).getPoints(te?84:24),color:p[F],alpha:te?.22+r()*.12:(ge?.25:.11)+r()*(ge?.12:.13),phase:r(),speed:te?.34+r()*.24:.48+r()*.48})}}const B=Mh(O,{noiseAmp:s*.022,noiseFreq:.013,opacity:.72});return B.lines.renderOrder=1,t.add(B.lines),{group:e,tick:(F,le,w)=>{const A=Ht.clamp(le,0,1);if(e.visible=A>.01,!e.visible)return;t.rotation.y=wn(F*.035,3.1,0)*.035,t.rotation.x=wn(0,F*.03,2.2)*.02,t.rotation.z=wn(4.7,F*.026,0)*.012,t.position.y=wn(0,F*.045,8.1)*s*.022;const te=1+w*.14;E.material.uniforms.uTime.value=F*.72,M.material.uniforms.uTime.value=F*.78,E.material.uniforms.uOpacity.value=.92*A,M.material.uniforms.uOpacity.value=.94*A*te,B.material.uniforms.uOpacity.value=.72*A*te,B.tick(F*.74);for(const ie of _){const se=ie.sprite.material;se.opacity=ie.baseOp*A*(1+w*.08),se.rotation=ie.baseRot+F*ie.spin}}}}const Sw={uniforms:{tDiffuse:{value:null},uTime:{value:0},uModeFactor:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uModeFactor;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec2 indigoDelta = (vUv - vec2(0.74, 0.44)) * vec2(1.1, 1.35);
      float indigoPool = exp(-dot(indigoDelta, indigoDelta) * 3.6);
      vec2 tealDelta = (vUv - vec2(0.56, 0.76)) * vec2(1.15, 1.45);
      float tealPool = exp(-dot(tealDelta, tealDelta) * 4.2);
      float modeGain = 0.7 + uModeFactor * 0.5;
      vec3 nebula =
        vec3(0.022, 0.024, 0.052) * indigoPool * modeGain +
        vec3(0.012, 0.028, 0.038) * tealPool * modeGain;

      vec2 centered = (vUv - 0.5) * vec2(1.4, 1.0);
      float dist = length(centered);
      float vignette = 1.0 - smoothstep(0.35, 0.95, dist) * 0.10;
      float grain = (hash12(vUv * 1200.0 + fract(uTime * 17.3) * 100.0) - 0.5) * 0.018;
      vec3 col = (texel.rgb + nebula * (1.0 - uModeFactor * 0.82)) * vignette + grain;
      gl_FragColor = vec4(max(col, 0.0), texel.a);
    }
  `},X0=40,nh=900,yc=100,Jg=46,e0=657931,Lo=64,Mw={concepts:{mx:.54,my:.17},works:{mx:.175,my:.49},drafts:{mx:.26,my:.64},methods:{mx:.89,my:.49},ideas:{mx:.825,my:.66}},t0={1:[{mx:.24,my:.44}],2:[{mx:.2,my:.48},{mx:.82,my:.48}],3:[{mx:.54,my:.19},{mx:.2,my:.55},{mx:.82,my:.55}],4:[{mx:.22,my:.27},{mx:.8,my:.27},{mx:.22,my:.63},{mx:.8,my:.63}],5:[{mx:.54,my:.17},{mx:.175,my:.49},{mx:.89,my:.49},{mx:.26,my:.64},{mx:.825,my:.66}],6:[{mx:.5,my:.16},{mx:.18,my:.34},{mx:.84,my:.34},{mx:.18,my:.63},{mx:.84,my:.63},{mx:.54,my:.72}],7:[{mx:.5,my:.15},{mx:.21,my:.25},{mx:.81,my:.25},{mx:.15,my:.52},{mx:.87,my:.52},{mx:.26,my:.71},{mx:.78,my:.71}],8:[{mx:.5,my:.14},{mx:.22,my:.23},{mx:.79,my:.23},{mx:.14,my:.45},{mx:.87,my:.45},{mx:.23,my:.64},{mx:.78,my:.64},{mx:.5,my:.68}]};function n0(s,e,t){const r=Mw[s];if(r)return r;const a=Math.max(1,Math.min(8,t)),l=t0[a]??t0[8];return l[e%l.length]??{mx:.5,my:.5}}const Ew=["concepts","methods","works","ideas","drafts"],ld={concepts:{line:"#dcdce6",fibre:"#f2f2ff"},works:{line:"#dcdce6",fibre:"#c6b8ff"},drafts:{line:"#dcdce6",fibre:"#9fd0ff"},methods:{line:"#dcdce6",fibre:"#8ef0d8"},ideas:{line:"#dcdce6",fibre:"#ffc66b"}},Sc=[{line:"#dcdce6",fibre:"#c6b8ff"},{line:"#dcdce6",fibre:"#8ef0d8"},{line:"#dcdce6",fibre:"#9fd0ff"},{line:"#dcdce6",fibre:"#ffc66b"},{line:"#dcdce6",fibre:"#f2f2ff"},{line:"#dcdce6",fibre:"#ff9ec7"},{line:"#dcdce6",fibre:"#a8f08e"},{line:"#dcdce6",fibre:"#7cc7ff"}],cd={line:"#dcdce6",fibre:"#c0c8d8"};function ud(s,e,t,r){const l=r/2/Math.tan(X0*Math.PI/180/2)/nh;return new $((s-t/2)/l,-(e-r/2)/l,0)}function ww(s,e,t,r){const a=s.clone().project(e);return{x:(a.x*.5+.5)*t,y:(-a.y*.5+.5)*r}}function Tw({nodes:s,layoutMode:e,activeModuleId:t,hoveredModuleId:r,bridgedBranchIds:a,resonancePhase:l="idle",completionPulseKey:u=0,drawerWidth:f,showNebula:h,introKey:p,onLayout:g,onSelectModule:_,onHoverModule:v}){const S=He.useRef(null),E=s.map(C=>`${C.id}:${C.color}`).join("|"),M=He.useRef({layoutMode:e,activeModuleId:t,hoveredModuleId:r,bridgedBranchIds:a??[],resonancePhase:l,drawerWidth:f,showNebula:h,onLayout:g,onSelectModule:_,onHoverModule:v});M.current={layoutMode:e,activeModuleId:t,hoveredModuleId:r,bridgedBranchIds:a??[],resonancePhase:l,drawerWidth:f,showNebula:h,onLayout:g,onSelectModule:_,onHoverModule:v};const x=He.useRef(performance.now());He.useEffect(()=>{x.current=performance.now()},[p]);const y=He.useRef(0);return He.useEffect(()=>{u>0&&(y.current=performance.now())},[u]),He.useEffect(()=>{const C=S.current;if(!C)return;const P=()=>{const Y=C.parentElement,ve=Math.max(1,Y?.clientWidth||window.innerWidth),Ee=Math.max(1,Y?.clientHeight||window.innerHeight);return{w:ve,h:Ee}},N=P(),O=new VE({canvas:C,antialias:!0,alpha:!1,powerPreference:"high-performance"}),B=Math.min(window.devicePixelRatio||1,1.75);O.setPixelRatio(B),O.setSize(N.w,N.h,!1),O.setClearColor(e0,1),O.toneMapping=sh,O.toneMappingExposure=1.02;const I=new GE;I.background=new Ve(e0),I.fog=new gh(657675,45e-5);const F=new xi(X0,N.w/N.h,1,5e3);F.position.set(0,0,nh),F.lookAt(0,0,0);const le=_w(yc);I.add(le.group);const w=s.map((Y,ve)=>{const Ee=ld[Y.id]??(Y.color?{line:"#dcdce6",fibre:Y.color}:Sc[ve%Sc.length])??cd,je=n0(Y.id,ve,s.length).mx<.505?1:-1,vt=mw(Ee,1e3+ve*97,Jg,je);return vt.hitMesh.userData.moduleId=Y.id,I.add(vt.group),{id:Y.id,handle:vt,pos:new $(0,0,0),scale:.01,phase:ve*1.37}}),A=s.map((Y,ve)=>{const Ee=ld[Y.id]??(Y.color?{fibre:Y.color}:Sc[ve%Sc.length])??cd,Qe=new Ve(Ee.fibre).multiplyScalar(1.35),je=new Float32Array((Lo+1)*3),vt=new cn;vt.setAttribute("position",new qt(je,3));const ht=new Uo({color:Qe,transparent:!0,opacity:.72,blending:Jn,depthWrite:!1}),Lt=new kc(vt,ht);I.add(Lt);const Jt=[-1,1].map(()=>{const Sn=new Float32Array((Lo+1)*3),Un=new cn;Un.setAttribute("position",new qt(Sn,3));const en=new Uo({color:new Ve(Ee.fibre),transparent:!0,opacity:.18,blending:Jn,depthWrite:!1}),ei=new kc(Un,en);return I.add(ei),{line:ei,pos:Sn,mat:en}});return{mainLine:Lt,mainPos:je,mainMat:ht,subLines:Jt,curve:new Xg(new $,new $,new $,new $)}}),te=11,ie=Math.max(1,s.length)*te,se=Er(ie,B),Se=[],X=new Ve("#ffffff");let _e=3131;const H=()=>(_e=_e*1664525+1013904223>>>0,_e/4294967296);s.forEach((Y,ve)=>{const Ee=ld[Y.id]??cd,Qe=new Ve(Ee.fibre).lerp(X,.4).multiplyScalar(1.25);for(let je=0;je<te;je++){const vt=ve*te+je;se.colors[vt*3]=Qe.r,se.colors[vt*3+1]=Qe.g,se.colors[vt*3+2]=Qe.b,se.sizes[vt]=3.8+H()*2.6,se.alphas[vt]=0,Se.push({speed:.08+H()*.14,pos:(je/te+H()*.18)%1})}}),I.add(se.points);const ge=[],q=72;for(let Y=0;Y<q;Y++){const ve=Y/q*Math.PI*2;ge.push(new $(Math.cos(ve)*yc,Math.sin(ve)*yc,0))}const b=new cn().setFromPoints(ge),z=new Uo({color:"#e9ddff",transparent:!0,opacity:0,blending:Jn,depthWrite:!1}),oe=new jE(b,z);oe.visible=!1,I.add(oe);const G=760,re=Er(G,B);let J=4242;const de=()=>(J=J*1664525+1013904223>>>0,J/4294967296),Te=["#cfd6ea","#9bc2f0","#b8a8ec","#9bd6c8","#e5cfa8"].map(Y=>new Ve(Y));for(let Y=0;Y<G;Y++){const ve=(de()-.5)*2*1060,Ee=(de()-.5)*2*560,Qe=-120-de()*580,je=.52+.48*Math.max(0,1-Math.hypot(ve/1180,Ee/640)),vt=Te[Y%Te.length];re.positions[Y*3]=ve,re.positions[Y*3+1]=Ee,re.positions[Y*3+2]=Qe,re.colors[Y*3]=vt.r,re.colors[Y*3+1]=vt.g,re.colors[Y*3+2]=vt.b,re.sizes[Y]=1+de()*1.9,re.alphas[Y]=(.24+de()*.34)*je}re.material.uniforms.uOpacity.value=.55,I.add(re.points);const Ce=yw(195);I.add(Ce.group);const Ie=new sw(O);Ie.addPass(new ow(I,F));const Ye=new Vo(new gt(N.w,N.h),.65,.65,.68);Ie.addPass(Ye),Ie.addPass(new cw);const qe=new W0(Sw);Ie.addPass(qe);const V=new gt(0,0),St=new gt(0,0),lt=new gt(0,0),Ze=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.35:1,mt=new ew,st=w.map(Y=>Y.handle.hitMesh),U=(Y,ve)=>{const Ee=C.getBoundingClientRect();return Ee.width<=0||Ee.height<=0?!1:(V.x=(Y-Ee.left)/Ee.width*2-1,V.y=-((ve-Ee.top)/Ee.height)*2+1,!0)},R=(Y,ve)=>{if(!U(Y,ve))return;if(M.current.layoutMode==="graph"){M.current.onHoverModule(null);return}mt.setFromCamera(V,F);const Qe=mt.intersectObjects(st,!1)[0]?.object.userData.moduleId??null;M.current.onHoverModule(Qe),C.style.cursor=Qe?"pointer":"default"},ne=Y=>{R(Y.clientX,Y.clientY)},xe=Y=>{if(Y.button!==0||M.current.layoutMode==="graph"||!U(Y.clientX,Y.clientY))return;mt.setFromCamera(V,F);const Ee=mt.intersectObjects(st,!1)[0]?.object.userData.moduleId;Ee&&M.current.onSelectModule(Ee)},Pe=Y=>{const ve=C.getBoundingClientRect();if(ve.width<=0||ve.height<=0)return;const Ee=(Y.clientX-ve.left)/ve.width*2-1,Qe=-((Y.clientY-ve.top)/ve.height)*2+1;St.set(Ht.clamp(Ee,-1,1),Ht.clamp(Qe,-1,1))},Me=()=>St.set(0,0);C.addEventListener("pointermove",ne),C.addEventListener("pointerdown",xe),window.addEventListener("pointermove",Pe,{passive:!0}),document.documentElement.addEventListener("pointerleave",Me),window.addEventListener("blur",Me);const Je=()=>{const{w:Y,h:ve}=P();O.setSize(Y,ve,!1),Ie.setSize(Y,ve),Ye.setSize(Y,ve),F.aspect=Y/ve,F.updateProjectionMatrix()};window.addEventListener("resize",Je);const ye=typeof ResizeObserver<"u"&&C.parentElement?new ResizeObserver(Je):null;ye&&C.parentElement&&ye.observe(C.parentElement);const Re=new $(0,0,0);let Ge=1,ce=0,Ae=1,Be=0;const Ue=[],W=(Y,ve,Ee,Qe,je,vt)=>{const ht=A[Y];if(!ht)return;const Lt=Ee.clone().sub(ve),Jt=Math.max(1,Lt.length()),Sn=Lt.clone().divideScalar(Jt),Un=new $(-Sn.y,Sn.x,0).normalize(),en=(34+Y%2*14)*Qe,ei=wn(vt*.11,Y*2.7,0)*20,Vn=ve.clone().lerp(Ee,.33).addScaledVector(Un,en+ei),Gn=ve.clone().lerp(Ee,.66).addScaledVector(Un,en*.72-ei*.55),rn=new $(ve.x+Jt*.45,ve.y+Lt.y*.14,0),sn=new $(Ee.x-Jt*.35,Ee.y,0),ci=Vn.lerp(rn,je),Ji=Gn.lerp(sn,je);ht.curve.v0.copy(ve),ht.curve.v1.copy(ci),ht.curve.v2.copy(Ji),ht.curve.v3.copy(Ee);for(let pn=0;pn<=Lo;pn++){const on=pn/Lo,mn=ht.curve.getPoint(on),ti=Math.sin(Math.PI*on),D=wn(vt*.24+Y*5.1,on*2.4,4.2)*4.2*ti;mn.addScaledVector(Un,D),mn.z+=wn(on*2,vt*.18+Y,8.3)*8*ti,ht.mainPos[pn*3]=mn.x,ht.mainPos[pn*3+1]=mn.y,ht.mainPos[pn*3+2]=mn.z}ht.mainLine.geometry.attributes.position.needsUpdate=!0,ht.subLines.forEach((pn,on)=>{const mn=on===0?-1:1,ti=Ht.lerp(2,5,je),D=new Xg(ve,ci.clone().add(new $(0,mn*ti,mn*2)),Ji.clone().add(new $(0,-mn*ti,mn*2)),Ee);for(let Q=0;Q<=Lo;Q++){const ue=D.getPoint(Q/Lo);pn.pos[Q*3]=ue.x,pn.pos[Q*3+1]=ue.y,pn.pos[Q*3+2]=ue.z}pn.line.geometry.attributes.position.needsUpdate=!0})};let be=0,we=!0,tt=performance.now();const K=tt,ke=Y=>{if(!we)return;be=requestAnimationFrame(ke);const ve=Ht.clamp((Y-tt)/1e3,.001,.15);tt=Y;const Ee=(Y-K)/1e3,Qe=Ht.clamp((Y-x.current)/2200,0,1),{layoutMode:je,activeModuleId:vt,hoveredModuleId:ht,resonancePhase:Lt,drawerWidth:Jt,showNebula:Sn}=M.current,Un=Lt==="thinking"?1:Lt==="streaming"?.72:0,en=1-Math.exp(-ve*4.2);Be+=(Un-Be)*en;const ei=y.current>0?(Y-y.current)/1150:2,Vn=Ht.clamp(ei,0,1),Gn=Vn<1?1-Vn:0,{w:rn,h:sn}=P(),ci=Math.max(520,rn-Jt),Ji=je==="expanded"?1:0,pn=je==="graph"?.14:1,on=1-Math.exp(-ve*1.75),mn=1-Math.exp(-ve*2.5),ti=1-Math.exp(-ve*3);ce+=(Ji-ce)*ti,Ae+=(pn-Ae)*ti,lt.lerp(St,1-Math.exp(-ve*3.2));const D=wn(0,Ee*.04,0)*14*(1-ce),Q=wn(0,0,Ee*.04)*9*(1-ce),ue=nh+wn(Ee*.05,0,0)*24*(1-ce),he=je==="overview"&&Qe<1?Ht.lerp(560,ue,1-Math.pow(1-Qe,3)):ue,ee=(1-ce)*(je==="graph"?0:1)*Ze,Oe=D+lt.x*78*ee,Xe=Q+lt.y*46*ee;F.position.x+=(Oe-F.position.x)*on,F.position.y+=(Xe-F.position.y)*on,F.position.z+=(he-F.position.z)*(Qe<1?1-Math.exp(-ve*5.2):on),F.lookAt(0,0,0);const ze=ci*.505,it=sn*.47,ut=Math.max(46,Math.min(76,rn*.042)),pt=sn*.5,rt=Ht.lerp(ze,ut,ce),Ct=Ht.lerp(it,pt,ce),Nt=ud(rt,Ct,rn,sn),It=Ht.lerp(1,.42,ce)*(je==="graph"?.35:1);Re.lerp(Nt,mn),Ge+=(It-Ge)*mn;const Ot=1+Be*(.045+Math.sin(Ee*4.4)*.032)+Gn*.06;if(le.group.position.copy(Re),le.group.rotation.x=-lt.y*.12*ee,le.group.rotation.y+=ve*Be*.52,le.group.scale.setScalar(Ge*Ot),le.tick(Ee,Qe,ce,Sn&&je!=="graph"),Ye.strength=.65+Be*.34+Gn*.28,Gn>.005){oe.visible=!0;const Mt=Ge*(.95+(1-Math.pow(1-Vn,3))*2.15);oe.position.copy(Re),oe.scale.setScalar(Mt),z.opacity=Math.pow(Gn,1.35)*.72*Ae}else oe.visible=!1;const At=Ht.clamp((Qe-.32)/.55,0,1),$e=1-Math.pow(1-At,3),kt=[],Tt=new Set(M.current.bridgedBranchIds);w.forEach((Mt,Gt)=>{const ui=n0(Mt.id,Gt,w.length),Ar=ci*ui.mx,wt=sn*ui.my,er=Ew.indexOf(Mt.id),Cr=er>=0?er:Gt,Hi=w.length>1?Cr/(w.length-1):.5,Rr=Math.sin(Hi*Math.PI)*12,br=Math.max(122,Math.min(182,rn*.102))+Rr,Vi=w.length>6?sn*(.145+Hi*.71):w.length>5?sn*(.165+Hi*.67):sn*(.24+Hi*.53),tr=Ht.lerp(Ar,br,ce),Bs=Ht.lerp(wt,Vi,ce),Gi=ud(tr,Bs,rn,sn),Wi=Re.clone().lerp(Gi,$e),ji=w.length>6?.28:w.length>5?.31:.38,ls=w.length>6?.88:1,cs=Ht.lerp(ls,ji,ce)*(.15+.85*$e)*(je==="graph"?.3:1),wi=1-Math.exp(-ve*(3.3+Gt*.15));Mt.pos.lerp(Wi,wi),Mt.scale+=(cs-Mt.scale)*wi;const Hs=.16+Gt*.037,us=Gt*11.7,Pr=3.2-ce*1.6;Mt.handle.group.position.copy(Mt.pos),Mt.handle.group.position.x+=wn(Ee*Hs+us,1.3,0)*Pr*.55,Mt.handle.group.position.y+=wn(0,Ee*Hs+us,2.7)*Pr,Mt.handle.group.rotation.y=Mt.handle.baseRotY+wn(Ee*Hs*.7,us,4.1)*.1,Mt.handle.group.rotation.z=wn(4.9,Ee*Hs*.6,us)*.045,Mt.handle.group.scale.setScalar(Jg*Mt.scale);const Ga=vt===Mt.id,Lr=ht===Mt.id,Ti=Tt.has(Mt.id),Vs=Ti&&Be>.01?Be*(.28+Math.sin(Ee*5.2+Gt)*.14):0,jc=(je==="graph"?.08:je==="expanded"?Ga?1.25:Ti?.98:Lr?.9:.28:Lr?1.2:Ti?1.15:.62)+Vs;Mt.handle.setHighlight(jc),Mt.handle.tick(Ee);const Dr=Mt.handle.group.position.clone(),Nr=Dr.clone().sub(Re),Gs=Nr.length()>1?Re.clone().addScaledVector(Nr.normalize(),yc*Ge*.92):Re.clone();W(Gt,Gs,Dr,Gt%2===0?1:-1,ce,Ee);const Xo=A[Gt];if(Xo){const $o=je==="graph"?.04:je==="expanded"?Ga?.88:Ti?.72:Lr?.55:.1:(Lr?.92:Ti?.9:.68)*$e,ds=Math.min(1,$o*(1+Vs));Xo.mainMat.opacity=ds;const Yo=(je==="expanded"?ds*.22:(Lr||Ti?.32:.18)*$e*(je==="graph"?.1:1))*(1+Vs*.6);Xo.subLines.forEach(ja=>{ja.mat.opacity=Math.min(.65,Yo)})}const Wa=ww(Mt.handle.group.position,F,rn,sn);kt.push({id:Mt.id,x:Wa.x,y:Wa.y,scale:Mt.scale})});const Cn=se.points.geometry.attributes.position,Wn=se.points.geometry.attributes.aAlpha;A.forEach((Mt,Gt)=>{const ui=s[Gt]?.id,Ar=vt===ui,wt=ui?Tt.has(ui):!1;let er=je==="expanded"&&Ar||wt?1.8:1,Cr=1;Lt==="thinking"&&wt?(Cr=-1,er=3.4):Lt==="streaming"&&(wt||Ar)&&(Cr=1,er=2.4);const Hi=wt&&Lt!=="idle"?1.2:1;for(let Rr=0;Rr<te;Rr++){const br=Gt*te+Rr,Vi=Se[br];Vi.pos=(Vi.pos+ve*Vi.speed*er*Cr+10)%1;const tr=Mt.curve.getPoint(Vi.pos);Cn.setXYZ(br,tr.x,tr.y,tr.z),Wn.setX(br,Math.min(1,Math.pow(Math.sin(Math.PI*Vi.pos),1.35)*Hi))}}),Cn.needsUpdate=!0,Wn.needsUpdate=!0,se.material.uniforms.uOpacity.value=(.88+Be*.18)*$e*Ae;const Vt=(je==="graph"?0:1)*Ze;re.points.position.x=-lt.x*52*Vt,re.points.position.y=-lt.y*30*Vt,re.points.rotation.y+=ve*.01,re.material.uniforms.uOpacity.value=(.55+ce*.12)*Ae;const Ei=rn*.66,Ft=sn*.56,ni=ud(Ei,Ft,rn,sn);Ce.group.position.set(ni.x-lt.x*30*Vt,ni.y-lt.y*18*Vt,-240),Ce.group.rotation.x=-lt.y*.1*Vt,Ce.group.rotation.y=lt.x*.14*Vt,Ce.group.scale.set(1.52,1.14,1.08);const as=Jt>80?.34:1,gn=ce*as*Ae*(Sn?1:0);Ce.tick(Ee,gn,Be);let Bi=kt.length!==Ue.length;if(!Bi)for(let Mt=0;Mt<kt.length;Mt++){const Gt=kt[Mt],ui=Ue[Mt];if(Math.abs(Gt.x-ui.x)>=.5||Math.abs(Gt.y-ui.y)>=.5||Math.abs(Gt.scale-ui.scale)>=.01){Bi=!0;break}}Bi&&(Ue.length=0,Ue.push(...kt),M.current.onLayout(kt)),qe.uniforms.uTime.value=Ee,qe.uniforms.uModeFactor.value=ce,Ie.render()};be=requestAnimationFrame(ke);const me=()=>{document.hidden?(we=!1,cancelAnimationFrame(be)):we||(we=!0,tt=performance.now(),be=requestAnimationFrame(ke))};return document.addEventListener("visibilitychange",me),()=>{we=!1,cancelAnimationFrame(be),C.removeEventListener("pointermove",ne),C.removeEventListener("pointerdown",xe),window.removeEventListener("pointermove",Pe),document.documentElement.removeEventListener("pointerleave",Me),window.removeEventListener("blur",Me),window.removeEventListener("resize",Je),ye?.disconnect(),document.removeEventListener("visibilitychange",me),Ie.dispose(),O.dispose(),I.traverse(Y=>{const ve=Y;ve.geometry&&ve.geometry.dispose();const Ee=ve.material,Qe=je=>{const vt=je.map;vt&&vt.dispose(),je.dispose()};Array.isArray(Ee)?Ee.forEach(Qe):Ee&&Qe(Ee)})}},[E]),L.jsx("canvas",{className:"scene",ref:S})}function Aw({size:s=18,className:e}){const t=He.useId().replace(/[:]/g,""),r=`nm-gold-${t}`,a=`nm-violet-${t}`,l=`nm-mint-${t}`,u=`nm-core-${t}`,f=`nm-halo-${t}`;return L.jsxs("svg",{width:s,height:s,viewBox:"0 0 32 32",fill:"none",className:e,"aria-hidden":"true",focusable:"false",children:[L.jsxs("defs",{children:[L.jsxs("linearGradient",{id:r,x1:"16",y1:"13",x2:"14",y2:"5.6",gradientUnits:"userSpaceOnUse",children:[L.jsx("stop",{offset:"0%",stopColor:"#fff0c8"}),L.jsx("stop",{offset:"100%",stopColor:"#ffc978"})]}),L.jsxs("linearGradient",{id:a,x1:"13",y1:"18",x2:"7",y2:"23",gradientUnits:"userSpaceOnUse",children:[L.jsx("stop",{offset:"0%",stopColor:"#efe4ff"}),L.jsx("stop",{offset:"100%",stopColor:"#b9a2ff"})]}),L.jsxs("linearGradient",{id:l,x1:"19",y1:"18",x2:"25",y2:"23",gradientUnits:"userSpaceOnUse",children:[L.jsx("stop",{offset:"0%",stopColor:"#e6fff8"}),L.jsx("stop",{offset:"100%",stopColor:"#6fe9c3"})]}),L.jsxs("radialGradient",{id:u,cx:"50%",cy:"50%",r:"50%",children:[L.jsx("stop",{offset:"0%",stopColor:"#fffdf4"}),L.jsx("stop",{offset:"45%",stopColor:"#ffe2a6"}),L.jsx("stop",{offset:"100%",stopColor:"#ffbc5e"})]}),L.jsxs("radialGradient",{id:f,cx:"50%",cy:"50%",r:"50%",children:[L.jsx("stop",{offset:"0%",stopColor:"#ffd08a",stopOpacity:"0.5"}),L.jsx("stop",{offset:"55%",stopColor:"#ffd08a",stopOpacity:"0.14"}),L.jsx("stop",{offset:"100%",stopColor:"#ffd08a",stopOpacity:"0"})]})]}),L.jsx("circle",{cx:"16",cy:"16",r:"12.3",stroke:"#ffd08a",strokeOpacity:"0.2",strokeWidth:"0.8"}),L.jsx("circle",{cx:"16",cy:"16",r:"12.3",stroke:"#c9b8ff",strokeOpacity:"0.14",strokeWidth:"0.8",strokeDasharray:"1.4 3.6"}),L.jsx("circle",{cx:"16",cy:"16",r:"9",fill:`url(#${f})`}),L.jsx("path",{d:"M16 12.5C15.7 9.6 15.2 7.8 14.3 6.1",stroke:`url(#${r})`,strokeWidth:"1.55",strokeLinecap:"round"}),L.jsx("path",{d:"M12.9 18.3C11 20 9.1 21.4 7.4 22.5",stroke:`url(#${a})`,strokeWidth:"1.45",strokeLinecap:"round"}),L.jsx("path",{d:"M19.1 18.3C21 20 22.9 21.4 24.6 22.5",stroke:`url(#${l})`,strokeWidth:"1.45",strokeLinecap:"round"}),L.jsx("path",{d:"M15.5 9.1C17.2 8.2 18.3 7.7 19.5 7.3",stroke:"#d7c6ff",strokeWidth:"0.85",strokeOpacity:"0.7",strokeLinecap:"round"}),L.jsx("path",{d:"M12.5 20.6C12.1 22.2 11.8 23.4 11.5 24.5",stroke:"#ffd79a",strokeWidth:"0.75",strokeOpacity:"0.55",strokeLinecap:"round"}),L.jsx("path",{d:"M20.3 20.2C20.8 21.8 21.1 23 21.4 24.2",stroke:"#9df3da",strokeWidth:"0.75",strokeOpacity:"0.55",strokeLinecap:"round"}),L.jsx("circle",{cx:"14.3",cy:"6.1",r:"1.45",fill:"#ffd79a"}),L.jsx("circle",{cx:"14.3",cy:"6.1",r:"2.7",fill:"#ffd79a",fillOpacity:"0.14"}),L.jsx("circle",{cx:"7.4",cy:"22.5",r:"1.35",fill:"#d9c9ff"}),L.jsx("circle",{cx:"7.4",cy:"22.5",r:"2.5",fill:"#c9b8ff",fillOpacity:"0.14"}),L.jsx("circle",{cx:"24.6",cy:"22.5",r:"1.3",fill:"#8df2d4"}),L.jsx("circle",{cx:"24.6",cy:"22.5",r:"2.4",fill:"#7ef0c4",fillOpacity:"0.14"}),L.jsx("circle",{cx:"19.5",cy:"7.3",r:"0.75",fill:"#e8dcff",fillOpacity:"0.85"}),L.jsx("circle",{cx:"11.5",cy:"24.5",r:"0.65",fill:"#ffe3b0",fillOpacity:"0.72"}),L.jsx("circle",{cx:"21.4",cy:"24.2",r:"0.7",fill:"#a8f4de",fillOpacity:"0.72"}),L.jsx("circle",{cx:"16",cy:"16",r:"3.25",fill:`url(#${u})`}),L.jsx("circle",{cx:"16",cy:"16",r:"1.2",fill:"#fffdf7"})]})}const Cw=[{id:"workspace",cn:"工作台",en:"WORKSPACE"},{id:"works",cn:"作品库",en:"WORKS"},{id:"drafts",cn:"创作台",en:"DRAFTS"},{id:"ideas",cn:"选题池",en:"IDEAS"}],Rw={CNY:"¥",USD:"$",EUR:"€"};function Mc(s){return s==null||!Number.isFinite(s)?"—":s>=100?s.toFixed(1):s.toFixed(2)}function bw({isExpanded:s,activeModule:e,lens:t,dataMode:r,legendOpen:a,balance:l,balanceLoading:u,onRefreshBalance:f,onBackToOverview:h,onSelectViewTab:p,onChangeLens:g,onChangeMode:_,onToggleLegend:v,onOpenCreate:S}){const E=s&&e?e.id:"workspace",M=!!l?.ok,x=M?l?.total??null:null,y=M&&x!==null&&x<2,C=Rw[String(l?.currency||"CNY")]??"",P=l?.updatedAt?new Date(l.updatedAt).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"}):"",N=M?[`DeepSeek 余额 ${C}${Mc(x)}`,`赠送 ${C}${Mc(l?.granted)} · 充值 ${C}${Mc(l?.toppedUp)}`,`更新于 ${P} · 点击刷新`].join(`
`):l?.error?`${l.error}${l.hint?`
${l.hint}`:""}`:"正在读取 DeepSeek 余额";return L.jsxs("header",{className:"topbar",children:[s&&e?L.jsxs("div",{className:"crumb-bar",children:[L.jsxs("button",{className:"back-btn",onClick:h,children:[L.jsx("span",{children:"←"}),L.jsx("span",{children:"返回总览"})]}),L.jsxs("div",{className:"crumb-trail",children:[L.jsx("span",{children:"工作台"}),L.jsx("span",{children:"/"}),L.jsx("b",{style:{color:e.accent},children:e.cn}),L.jsx("span",{style:{opacity:.45},children:e.en})]})]}):L.jsxs("div",{className:"brand",children:[L.jsx("span",{className:"brand-mark",children:L.jsx(Aw,{size:22})}),L.jsxs("div",{children:[L.jsx("div",{className:"brand-cn",children:"神经 · 创作台"}),L.jsx("div",{className:"brand-en",children:"XUAN NEURAL STUDIO"})]})]}),L.jsx("nav",{className:"views",children:Cw.map(O=>L.jsxs("button",{className:"view-tab","data-active":t==="overview"&&E===O.id,onClick:()=>p(O.id),children:[O.cn,L.jsx("em",{children:O.en})]},O.id))}),L.jsxs("div",{className:"top-right",children:[L.jsx("div",{className:"seg",title:"视图透镜",children:[["overview","总览"],["list","列表"],["graph","关系图"]].map(([O,B])=>L.jsx("button",{"data-active":t===O,onClick:()=>g(O),children:B},O))}),L.jsxs("div",{className:"seg",title:"数据源切换",children:[L.jsx("button",{"data-active":r==="real",onClick:()=>_("real"),children:"真实"}),L.jsx("button",{"data-active":r==="mock",onClick:()=>_("mock"),children:"演示"})]}),L.jsxs("button",{className:"balance-chip","data-state":M?y?"low":"ok":l?.error?"error":"loading","data-loading":u,title:N,onClick:f,children:[L.jsx("span",{className:"balance-dot"}),L.jsx("span",{className:"balance-label",children:"余额"}),L.jsx("b",{className:"balance-value",children:M?`${C}${Mc(x)}`:l?.error?"未连接":"···"})]}),L.jsx("button",{className:"ghost","data-active":a,onClick:v,children:"图例"}),L.jsx("button",{className:"primary",onClick:S,children:"+ 新建内容"})]})]})}function Pw({modules:s,mutualCount:e,showNebula:t,showLabels:r,onToggleNebula:a,onToggleLabels:l,onReplayIntro:u,onSelectModule:f,onClose:h}){return L.jsxs("aside",{className:"legend-panel",children:[L.jsxs("div",{className:"legend-head",children:[L.jsx("span",{children:"显示与图例 · LEGEND"}),L.jsx("button",{style:{background:"none",border:"none",color:"var(--faint)",cursor:"pointer",fontSize:12},onClick:h,title:"收起图例",children:"✕"})]}),L.jsxs("div",{className:"legend-toggles",children:[L.jsx("button",{className:"legend-pill","data-on":t,onClick:a,children:"星云网络"}),L.jsx("button",{className:"legend-pill","data-on":r,onClick:l,children:"模块标签"}),L.jsx("button",{className:"legend-pill","data-on":!1,onClick:u,children:"⟳ 重播开场"})]}),L.jsxs("div",{className:"legend-list",children:[s.map(p=>L.jsxs("button",{className:"legend-row",onClick:()=>f(p.id),children:[L.jsx("span",{className:"legend-dot",style:{background:p.accent,boxShadow:`0 0 8px ${p.accent}`}}),L.jsx("span",{children:p.cn}),L.jsx("span",{style:{fontSize:9.5,color:"var(--faint)"},children:p.en}),L.jsx("span",{className:"legend-val num",children:p.count})]},p.id)),L.jsxs("div",{className:"legend-row",style:{cursor:"default",opacity:.85},children:[L.jsx("span",{className:"legend-dot",style:{background:"#7ee8fa",boxShadow:"0 0 8px #7ee8fa"}}),L.jsx("span",{children:"双向共振"}),L.jsx("span",{style:{fontSize:9.5,color:"var(--faint)"},children:"MUTUAL"}),L.jsx("span",{className:"legend-val num",children:e})]})]})]})}function Lw(s){const e=new Date(s),t=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${r}`}function Dw({activeModule:s,items:e,concepts:t,selectedItemId:r,drawerWidth:a,containerWidth:l,plateElement:u,onSelectItem:f,onSelectConcept:h}){const p=He.useRef(null),g=He.useRef(new Map),[_,v]=He.useState(null),[S,E]=He.useState([]),M=s.id==="concepts",x=He.useMemo(()=>M?t.map(O=>({id:O.id,title:`#${O.label}`,meta:`${O.count} 次提及 · 关联 ${O.items.length} 条内容`,concept:O,item:null})):e.map(O=>({id:O.id,title:O.title,meta:`${O.subtitle} · ${O.concepts.length} 概念 · ${Lw(O.updatedAt)}`,concept:null,item:O})),[M,t,e]),y=He.useCallback(()=>{const O=u??document.querySelector('.plate[data-focus="true"]'),I=(p.current?.closest(".ns-studio-root")??O?.closest(".ns-studio-root")??null)?.getBoundingClientRect(),F=I?.left??0,le=I?.top??0,w=I?.width||window.innerWidth,A=I?.height||window.innerHeight,te=O?.getBoundingClientRect(),ie=te?te.right-F:Math.max(335,w*.145+148),se=te?te.top-le+te.height/2:A*.45,Se=[];x.forEach((X,_e)=>{const H=g.current.get(X.id);if(!H)return;const ge=H.getBoundingClientRect(),q=ge.top-le;if(ge.bottom-le<56||q>A-40)return;const z=ge.left-F+ge.width/2,oe=q+ge.height/2,G=Math.max(80,z-ie),re=ie+G*.52,J=z-G*.46,de=`M ${ie.toFixed(1)} ${se.toFixed(1)} C ${re.toFixed(1)} ${se.toFixed(1)}, ${J.toFixed(1)} ${oe.toFixed(1)}, ${z.toFixed(1)} ${oe.toFixed(1)}`,Te=r===X.id||_===X.id;Se.push({id:X.id,path:de,active:Te,delayMs:Math.min(_e*50,550)})}),E(Se)},[u,x,r,_]);He.useLayoutEffect(()=>{y()},[y,a]),He.useEffect(()=>{let O=0;const B=performance.now(),I=F=>{y(),F-B<1100&&(O=requestAnimationFrame(I))};return O=requestAnimationFrame(I),()=>cancelAnimationFrame(O)},[s.id,a,u,y]),He.useEffect(()=>{const O=()=>y();window.addEventListener("resize",O);const B=typeof ResizeObserver<"u"?new ResizeObserver(y):null;return B&&p.current&&B.observe(p.current),B&&u&&B.observe(u),()=>{window.removeEventListener("resize",O),B?.disconnect()}},[y,u]);const C=l&&l>0?l:window.innerWidth,P=Math.max(350,Math.min(410,Math.round(C*.275))),N=a>0?a+16:36;return L.jsxs(L.Fragment,{children:[L.jsxs("svg",{className:"tree-svg","aria-hidden":"true",children:[L.jsx("defs",{children:L.jsxs("filter",{id:"axonGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[L.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),L.jsxs("feMerge",{children:[L.jsx("feMergeNode",{in:"blur"}),L.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),S.filter(O=>!O.active).map(O=>L.jsx("path",{d:O.path,className:"tree-path",style:{animationDelay:`${O.delayMs}ms`}},O.id)),S.filter(O=>O.active).map(O=>L.jsxs("g",{children:[L.jsx("path",{d:O.path,className:"tree-path","data-active":"true",style:{stroke:s.accent,filter:"url(#axonGlow)",animationDelay:"0ms"}}),L.jsx("circle",{r:"3.2",fill:"#ffffff",filter:"url(#axonGlow)",children:L.jsx("animateMotion",{dur:"1.35s",repeatCount:"indefinite",path:O.path})})]},`act-${O.id}`))]}),L.jsxs("div",{ref:p,className:"tree-list-wrap",style:{left:P,right:N,"--row-accent":s.accent},onScroll:y,children:[L.jsxs("div",{className:"tree-header",children:[L.jsxs("div",{className:"tree-header-title",children:[L.jsx("b",{style:{color:s.accent},children:s.cn}),L.jsxs("span",{children:[s.en," · ",x.length," 项"]})]}),L.jsx("span",{style:{fontSize:10.5,color:"var(--faint)"},children:"点击任意节点展开右侧详情"})]}),L.jsxs("div",{className:"tree-items",children:[x.map((O,B)=>{const I=r===O.id;return L.jsxs("button",{className:"tree-row","data-active":I,style:{animationDelay:`${Math.min(B*50,550)}ms`},onMouseEnter:()=>v(O.id),onMouseLeave:()=>v(F=>F===O.id?null:F),onClick:()=>{O.concept?h(O.concept):f(O.id)},children:[L.jsx("span",{className:"tree-dot",ref:F=>{F?g.current.set(O.id,F):g.current.delete(O.id)}}),L.jsxs("div",{className:"tree-text",children:[L.jsx("div",{className:"tree-title",children:O.title}),L.jsx("div",{className:"tree-meta",children:O.meta})]})]},O.id)}),x.length===0&&L.jsx("div",{style:{padding:"28px 14px",color:"var(--faint)",fontSize:12},children:"当前模块暂无条目；你可以点击右上角「+ 新建内容」创建一条。"})]})]})]})}const Nw={concepts:"#c9b8ff",works:"#e9d9c3",methods:"#a8e6c9",ideas:"#ffd08a",drafts:"#9fd0ff"};function Iw({result:s,dshNotice:e,onSendToDsh:t,onPickItem:r,onPickConcept:a,onClose:l}){const u=is();return L.jsxs("div",{className:"analysis-overlay",children:[L.jsxs("div",{className:"analysis-head",children:[L.jsxs("div",{className:"analysis-head-title",children:[L.jsx("i",{children:"✦"}),L.jsxs("span",{children:["图谱分析 · ",s.heading]})]}),L.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[t&&L.jsx("button",{onClick:t,style:{background:"rgba(255, 208, 138, 0.14)",border:"1px solid rgba(255, 208, 138, 0.36)",borderRadius:7,padding:"2px 9px",height:22,color:"#ffd08a",fontSize:10.5,cursor:"pointer"},children:u?"发送到 DeepSeek":"复制上下文提示词"}),L.jsx("button",{onClick:l,style:{background:"rgba(255,255,255,0.06)",border:"1px solid var(--border)",borderRadius:7,width:22,height:22,color:"var(--muted)",cursor:"pointer"},children:"✕"})]})]}),L.jsx("div",{className:"analysis-sub",children:s.subheading}),L.jsx("div",{className:"analysis-summary",children:s.summary}),e&&L.jsx("div",{style:{marginBottom:10,padding:"6px 10px",borderRadius:8,background:"rgba(168, 230, 201, 0.10)",border:"1px solid rgba(168, 230, 201, 0.30)",color:"#b8f0d4",fontSize:11},children:e}),s.items.length>0&&L.jsx("div",{className:"analysis-grid",children:s.items.map(f=>{const h=Nw[f.module]??"#e9d9c3";return L.jsxs("button",{className:"analysis-card",onClick:()=>r(f.id,f.module),title:f.subtitle,children:[L.jsx("span",{className:"legend-dot",style:{background:h,boxShadow:`0 0 8px ${h}`}}),L.jsx("span",{className:"analysis-card-title",children:f.title}),L.jsx("span",{className:"analysis-card-deg num",children:f.degree})]},f.id)})}),s.concepts.length>0&&L.jsxs("div",{children:[L.jsx("div",{className:"analysis-concepts-label",children:"最常被提及的概念 · TOP CONCEPTS"}),L.jsx("div",{className:"analysis-concepts",children:s.concepts.map(f=>L.jsxs("button",{className:"tag",onClick:()=>a(f.label),children:["#",f.label," ",L.jsxs("span",{className:"num",style:{opacity:.65,marginLeft:3},children:["(",f.count,")"]})]},f.id))})]})]})}const Uw=["我的图谱","表现最好的内容","最核心的内容","下一步做什么","未被连接的笔记"];function Fw({stats:s,centerX:e,widthPx:t,activeChip:r,analysisResult:a,dshNotice:l,asking:u,onAsk:f,onSendToDsh:h,onPickItem:p,onCloseAnalysis:g}){const[_,v]=He.useState(""),S=()=>{const E=_.trim();!E||u||f(E,null)};return L.jsxs("div",{className:"dock-stack",style:{left:e,width:t},children:[a&&L.jsx(Iw,{result:a,dshNotice:l,onSendToDsh:h,onPickItem:p,onPickConcept:E=>{v(E),f(E,null)},onClose:g}),L.jsxs("div",{className:"dock",children:[L.jsxs("div",{className:"dock-stats",children:[L.jsxs("div",{className:"dock-stat",children:[L.jsx("b",{className:"num",children:s?.nodes??0}),L.jsxs("span",{children:["内容节点 ",L.jsx("i",{children:"NODES"})]})]}),L.jsxs("div",{className:"dock-stat",children:[L.jsx("b",{className:"num",children:s?.links??0}),L.jsxs("span",{children:["连接 ",L.jsx("i",{children:"LINKS"})]})]}),L.jsxs("div",{className:"dock-stat",children:[L.jsx("b",{className:"num",children:s?.mutual??0}),L.jsxs("span",{children:["双向共振 ",L.jsx("i",{children:"MUTUAL"})]})]}),L.jsxs("div",{className:"dock-stat",children:[L.jsx("b",{className:"num",children:s?.unexplored??0}),L.jsxs("span",{children:["未探索 ",L.jsx("i",{children:"UNEXPLORED"})]})]})]}),L.jsxs("div",{className:"dock-ask",children:[L.jsx("input",{value:_,onChange:E=>v(E.target.value),onKeyDown:E=>{E.key==="Enter"&&S()},placeholder:"询问你的知识图谱 · Ask your graph…"}),L.jsx("button",{className:"dock-send",title:"发送",onClick:S,children:u?"…":"→"})]}),L.jsx("div",{className:"dock-chips",children:Uw.map(E=>L.jsx("button",{className:"chip","data-active":r===E,onClick:()=>f(E,E),children:E},E))})]})]})}const i0={concepts:"#c9b8ff",works:"#e9d9c3",methods:"#a8e6c9",ideas:"#ffd08a",drafts:"#9fd0ff"};function Pt(s,e=""){return s==null||Number.isNaN(s)?"—":e==="ms"?s<1e3?`${Math.round(s)} ms`:s<6e4?`${(s/1e3).toFixed(1)} s`:`${Math.round(s/6e4)} min`:s>=1e5?`${(s/1e3).toFixed(0)}k`:s>=1e4?`${(s/1e3).toFixed(1)}k`:String(Math.round(s))}function Ow(s){const e=new Date(s),t=r=>String(r).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())} ${t(e.getHours())}:${t(e.getMinutes())}`}function kw({detail:s,modules:e,onPickRelated:t,onPickConcept:r,onClose:a}){const[l,u]=He.useState(!1),[f,h]=He.useState(""),[p,g]=He.useState(!1),[_,v]=He.useState(null),[S,E]=He.useState(null);He.useEffect(()=>{v(null),h(""),u(!1),E(null)},[s.id]);const M=i0[s.module]??"#ffd08a",x=e.find(X=>X.id===s.module),y=s.kind==="session",C=s.metrics,P=C.contextTokens&&C.contextWindow?Math.min(1,C.contextTokens/C.contextWindow):0,N=Pt(y?C.turns:C.chars),O=y?"轮":"字",B=y?"轮次 Turns":"字数 Characters",I=y?`${Pt(C.steps)} 步 · ${Pt(C.toolCalls)} 次工具`:`${Pt(C.headings)} 标题 · ${Pt(C.links)} 链接`,F=y?P:Math.min(1,(C.chars??0)/4e3),le=y?[{label:"步骤 Steps",value:Pt(C.steps)},{label:"工具耗时 Tool",value:Pt(C.toolMs,"ms")},{label:"输出 Token",value:Pt(C.outputTokens)},{label:"缓存读取 Cache",value:Pt(C.cacheReadTokens)}]:[{label:"行数 Lines",value:Pt(C.lines)},{label:"标题 Headings",value:Pt(C.headings)},{label:"出链 Links",value:Pt(C.links)},{label:"入链 Backlinks",value:Pt(C.backlinks)}],w=y?[["输入 Token",Pt(C.inputTokens)],["输出 Token",Pt(C.outputTokens)],["缓存读取",Pt(C.cacheReadTokens)],["解码 Token",Pt(C.decodeTokens)],["模型耗时",Pt(C.llmMs,"ms")],["工具耗时",Pt(C.toolMs,"ms")]]:[["字符数",Pt(C.chars)],["词数",Pt(C.words)],["行数",Pt(C.lines)],["标题数",Pt(C.headings)],["出链",Pt(C.links)],["入链",Pt(C.backlinks)]],A=C.llmMs&&C.toolMs?Math.round(C.toolMs/(C.llmMs+C.toolMs)*100):0,te=Math.round(P*100),ie=X=>{const _e=s.conceptNodes.map(q=>`#${q.label}`).slice(0,10).join(" ")||s.concepts.join("、")||"暂无",H=s.related.slice(0,4).map(q=>q.title).join(" / ")||"暂无",ge=(s.body||s.excerpt||"").slice(0,500);return["[神经创作台 · 节点上下文]",`标题: ${s.title}`,`归属: ${x?.cn??s.module} (${y?"会话":"笔记"}) · 关联度 ${s.degree}`,`核心概念: ${_e}`,`相关节点: ${H}`,ge?`内容摘要:
${ge}`:"",X?`
我的提问: ${X}`:`
请基于以上节点上下文与我一起复盘、提炼要点或继续创作。`].filter(Boolean).join(`
`)},se=async X=>{const _e=await fd(ie(X),s.title);E(_e.message)},Se=async()=>{const X=f.trim();if(!(!X||p)){g(!0);try{const _e=await mr.ask(X,s.id);v(_e),is()&&await se(X)}finally{g(!1)}}};return L.jsxs("aside",{className:"inspector",children:[L.jsxs("header",{className:"insp-head",children:[L.jsxs("div",{className:"insp-crumb",children:[L.jsx("span",{style:{color:M},children:x?.cn??s.module}),L.jsx("span",{children:"/"}),L.jsx("b",{children:x?.en??s.module.toUpperCase()}),L.jsx("button",{onClick:()=>{se()},title:is()?"带节点上下文填入 DeepSeek 对话输入框":"复制节点上下文提示词",style:{marginLeft:"auto",marginRight:6,height:22,padding:"0 8px",borderRadius:6,border:"1px solid rgba(255, 208, 138, 0.34)",background:"rgba(255, 208, 138, 0.12)",color:"#ffd08a",fontSize:10,cursor:"pointer"},children:is()?"填入 DeepSeek 对话":"复制节点上下文"}),L.jsx("button",{className:"insp-close",onClick:a,title:"关闭详情",children:"✕"})]}),L.jsx("div",{className:"insp-title",children:s.title}),L.jsxs("div",{className:"insp-meta",children:[L.jsx("span",{className:"num",children:Ow(s.updatedAt)}),s.workspace&&L.jsxs("span",{children:["· ",s.workspace]}),L.jsxs("span",{children:["· ",y?"会话 Session":"笔记 Note"]}),L.jsxs("span",{children:["· 关联 ",s.degree]})]})]}),L.jsxs("div",{className:"insp-body",children:[L.jsxs("div",{className:"hero-metric",children:[L.jsxs("div",{className:"big",style:{color:M},children:[N,L.jsx("small",{children:O})]}),L.jsx("div",{className:"lane",children:L.jsx("i",{style:{width:`${Math.max(8,F*100)}%`,background:M,boxShadow:`0 0 12px ${M}`}})}),L.jsxs("div",{className:"cap",children:[L.jsx("span",{children:B}),L.jsx("span",{children:y?`上下文 ${te}%`:I})]})]}),L.jsx("div",{className:"card",children:L.jsx("div",{className:"grid2",children:le.map(X=>L.jsxs("div",{className:"tile",children:[L.jsx("b",{className:"num",children:X.value}),L.jsx("span",{children:X.label})]},X.label))})}),L.jsxs("div",{className:"card",children:[L.jsxs("div",{className:"card-head",children:[L.jsx("b",{children:"全部指标"}),L.jsx("em",{children:"ALL METRICS"}),L.jsx("span",{className:"spacer"})]}),L.jsx("div",{className:"rows",children:w.map(([X,_e])=>L.jsxs("div",{className:"row",children:[L.jsx("span",{children:X}),L.jsx("b",{children:_e})]},X))})]}),L.jsxs("div",{className:"card retro",children:[L.jsxs("div",{className:"card-head",children:[L.jsx("b",{children:"复盘与分析"}),L.jsx("em",{children:"REVIEW"}),L.jsx("span",{className:"spacer"}),(s.body||s.excerpt)&&L.jsx("button",{onClick:()=>u(X=>!X),style:{background:"rgba(255,255,255,0.05)",border:"1px solid var(--border)",borderRadius:6,padding:"2px 7px",color:"var(--muted)",fontSize:10,cursor:"pointer"},children:l?"收起正文":"展开全文"})]}),L.jsxs("p",{children:[L.jsx("span",{className:"k",children:"亮点"})," — ",y?`这条会话沉淀了 ${Pt(C.turns)} 轮、${Pt(C.chars)} 字的可复用过程，涉及 ${s.concepts.length} 个概念。`:`这条笔记 ${Pt(C.chars)} 字、${Pt(C.headings)} 个小标题，结构完整，可以直接被引用。`]}),L.jsxs("p",{children:[L.jsx("span",{className:"k",children:"可改进"})," — ",y?`工具耗时占总时长 ${A}%，上下文已用 ${te}%；下一步可以把重复的读取动作合并成一次。`:`出链 ${Pt(C.links)}、入链 ${Pt(C.backlinks)}，关联度 ${s.degree}；补充 [[双链]] 可建立更强共振。`]}),l&&L.jsx("div",{className:"body-preview",children:s.body||s.excerpt})]}),L.jsxs("div",{className:"card",children:[L.jsxs("div",{className:"card-head",children:[L.jsx("b",{children:"关联概念"}),L.jsx("em",{children:"CONCEPTS"}),L.jsx("span",{className:"spacer"})]}),L.jsxs("div",{className:"tagrow",children:[s.conceptNodes.slice(0,12).map(X=>L.jsxs("button",{className:"tag",onClick:()=>r(X.label),children:["#",X.label]},X.id)),s.conceptNodes.length===0&&L.jsx("span",{style:{color:"var(--faint)",fontSize:11},children:"暂无概念"})]})]}),L.jsxs("div",{className:"card",children:[L.jsxs("div",{className:"card-head",children:[L.jsx("b",{children:"相关内容"}),L.jsx("em",{children:"RELATED"}),L.jsx("span",{className:"spacer"})]}),L.jsxs("div",{className:"related",children:[s.related.map(X=>L.jsxs("button",{onClick:()=>t(X.id),children:[L.jsx("span",{className:"dot",style:{background:i0[X.module]??"#fff"}}),L.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:X.title}),L.jsx("em",{children:X.shared.length})]},X.id)),s.related.length===0&&L.jsx("span",{style:{color:"var(--faint)",fontSize:11},children:"还没有共振条目"})]})]})]}),_&&L.jsxs("div",{className:"insp-answer",children:[L.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4,fontWeight:600,color:"#ffd08a"},children:[L.jsxs("span",{children:["✦ ",_.subheading]}),L.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[L.jsx("button",{onClick:()=>{se(f.trim()||void 0)},style:{background:"rgba(255, 208, 138, 0.15)",border:"1px solid rgba(255, 208, 138, 0.35)",borderRadius:5,padding:"1px 6px",color:"#ffd08a",fontSize:10,cursor:"pointer"},children:is()?"发给 DeepSeek":"复制"}),L.jsx("button",{onClick:()=>{v(null),E(null)},style:{background:"none",border:"none",color:"var(--muted)",cursor:"pointer"},children:"✕"})]})]}),L.jsx("div",{children:_.summary}),S&&L.jsxs("div",{style:{marginTop:6,fontSize:10,color:"#a8e6c9"},children:["✓ ",S]})]}),!_&&S&&L.jsxs("div",{className:"insp-answer",style:{borderColor:"rgba(168,230,201,0.3)",background:"rgba(168,230,201,0.08)",color:"#b8f0d4"},children:["✓ ",S]}),L.jsxs("div",{className:"insp-foot",children:[L.jsx("input",{value:f,onChange:X=>h(X.target.value),onKeyDown:X=>{X.key==="Enter"&&Se()},placeholder:"针对这条内容提问 · Ask about this item…"}),L.jsx("button",{title:"发送提问",onClick:()=>void Se(),children:p?"…":"↵"})]})]})}function zw(s){const e=new Date(s);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Bw({items:s,edges:e,modules:t,selectedItemId:r,drawerRightOffset:a,onSelectItem:l}){const[u,f]=He.useState("all"),[h,p]=He.useState(""),[g,_]=He.useState("updated"),v=He.useMemo(()=>{const M=new Map;for(const x of e)M.set(x.from,(M.get(x.from)??0)+x.weight),M.set(x.to,(M.get(x.to)??0)+x.weight);return M},[e]),S=He.useMemo(()=>new Map(t.map(M=>[M.id,M])),[t]),E=He.useMemo(()=>{const M=h.trim().toLowerCase();return[...s.filter(y=>u!=="all"&&y.module!==u?!1:M?y.title.toLowerCase().includes(M)||y.subtitle.toLowerCase().includes(M)||y.tags.some(C=>C.toLowerCase().includes(M))||y.concepts.some(C=>C.toLowerCase().includes(M)):!0)].sort((y,C)=>g==="degree"?(v.get(C.id)??0)-(v.get(y.id)??0):g==="chars"?(C.metrics.chars??0)-(y.metrics.chars??0):C.updatedAt-y.updatedAt)},[s,u,h,g,v]);return L.jsxs("section",{className:"view-canvas-overlay",style:{right:a},children:[L.jsxs("div",{className:"list-toolbar",children:[L.jsxs("div",{className:"seg",children:[L.jsxs("button",{"data-active":u==="all",onClick:()=>f("all"),children:["全部 (",s.length,")"]}),t.filter(M=>M.id!=="concepts").map(M=>L.jsxs("button",{"data-active":u===M.id,onClick:()=>f(M.id),children:[M.cn," (",M.count,")"]},M.id))]}),L.jsx("input",{className:"list-search",value:h,onChange:M=>p(M.target.value),placeholder:"搜索标题、标签、概念…"}),L.jsx("div",{className:"seg",children:[["updated","最新"],["degree","共振"],["chars","字数"]].map(([M,x])=>L.jsx("button",{"data-active":g===M,onClick:()=>_(M),children:x},M))})]}),L.jsxs("div",{className:"list-table",children:[E.map(M=>{const x=S.get(M.module),y=v.get(M.id)??0;return L.jsxs("div",{className:"list-row","data-active":r===M.id,onClick:()=>l(M.id),children:[L.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,color:x?.accent??"#fff"},children:[L.jsx("span",{className:"legend-dot",style:{background:x?.accent??"#fff"}}),L.jsx("span",{children:x?.cn??M.module})]}),L.jsx("span",{style:{fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:M.title}),L.jsx("span",{style:{color:"var(--faint)",fontSize:10.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:M.concepts.slice(0,3).map(C=>`#${C}`).join(" ")}),L.jsxs("span",{className:"num",style:{textAlign:"right",color:"var(--muted)"},children:["关联 ",y]}),L.jsx("span",{className:"num",style:{textAlign:"right",color:"var(--faint)"},children:zw(M.updatedAt)})]},M.id)}),E.length===0&&L.jsx("div",{style:{padding:36,textAlign:"center",color:"var(--faint)"},children:"没有匹配的知识节点"})]})]})}function Hw({items:s,concepts:e,edges:t,modules:r,selectedItemId:a,drawerRightOffset:l,onSelectItem:u}){const f=He.useRef(null),h=He.useRef(a);h.current=a;const p=He.useRef(u);return p.current=u,He.useEffect(()=>{const g=f.current;if(!g)return;const _=g.getContext("2d");if(!_)return;const v=new Map(r.map(q=>[q.id,q.accent])),S=[],E=new Map,M=s.length+e.length;s.forEach((q,b)=>{const z=b/Math.max(1,M)*Math.PI*2,oe=130+b%5*38,G={id:q.id,label:q.title,kind:"item",color:v.get(q.module)??"#e9d9c3",radius:6.5,x:Math.cos(z)*oe,y:Math.sin(z)*oe,vx:0,vy:0};S.push(G),E.set(G.id,G)}),e.forEach((q,b)=>{const z=(s.length+b)/Math.max(1,M)*Math.PI*2,oe=80+b%4*34,G={id:q.id,label:`#${q.label}`,kind:"concept",color:"#c9b8ff",radius:Math.min(9.5,4+q.count*.45),x:Math.cos(z)*oe,y:Math.sin(z)*oe,vx:0,vy:0};S.push(G),E.set(G.id,G)});const x=t.map(q=>({a:E.get(q.from),b:E.get(q.to),kind:q.kind,weight:q.weight})).filter(q=>!!(q.a&&q.b));let y=0,C=0,P=1,N=null,O=null,B=!1,I=0,F=0,le=!1;const w=()=>{const q=g.getBoundingClientRect(),b=Math.min(window.devicePixelRatio||1,2);g.width=Math.max(1,Math.floor(q.width*b)),g.height=Math.max(1,Math.floor(q.height*b))};w();const A=typeof ResizeObserver<"u"?new ResizeObserver(w):null;A?.observe(g);const te=(q,b)=>{const z=g.getBoundingClientRect(),oe=z.width/2,G=z.height/2;return{wx:(q-z.left-oe-y)/P,wy:(b-z.top-G-C)/P}},ie=(q,b)=>{let z=null,oe=18/P;for(const G of S){const re=Math.hypot(G.x-q,G.y-b);re<G.radius+oe*.6&&(z=G,oe=re)}return z},se=q=>{I=q.clientX,F=q.clientY,le=!1;const{wx:b,wy:z}=te(q.clientX,q.clientY),oe=ie(b,z);oe?O=oe:B=!0,g.setPointerCapture(q.pointerId)},Se=q=>{Math.hypot(q.clientX-I,q.clientY-F)>4&&(le=!0);const{wx:b,wy:z}=te(q.clientX,q.clientY);O?(O.x=b,O.y=z,O.vx=0,O.vy=0):B?(y+=q.movementX,C+=q.movementY):(N=ie(b,z),g.style.cursor=N?"pointer":"grab")},X=q=>{if(!le&&O&&O.kind==="item")p.current(O.id);else if(!le&&O&&O.kind==="concept"){const b=x.find(oe=>oe.a===O||oe.b===O),z=b?b.a===O?b.b:b.a:null;z&&z.kind==="item"&&p.current(z.id)}O=null,B=!1;try{g.releasePointerCapture(q.pointerId)}catch{}},_e=q=>{q.preventDefault();const b=q.deltaY<0?1.1:.91;P=Math.min(2.6,Math.max(.35,P*b))};g.addEventListener("pointerdown",se),g.addEventListener("pointermove",Se),g.addEventListener("pointerup",X),g.addEventListener("wheel",_e,{passive:!1});let H=0;const ge=()=>{H=requestAnimationFrame(ge);const q=S.length;for(let J=0;J<q;J++){const de=S[J];de.vx+=-de.x*.0028,de.vy+=-de.y*.0028;for(let Te=J+1;Te<q;Te++){const Ce=S[Te],Ie=Ce.x-de.x,Ye=Ce.y-de.y,qe=Math.max(64,Ie*Ie+Ye*Ye),V=540/qe,St=Math.sqrt(qe),lt=Ie/St*V,ct=Ye/St*V;de.vx-=lt,de.vy-=ct,Ce.vx+=lt,Ce.vy+=ct}}for(const J of x){const de=J.b.x-J.a.x,Te=J.b.y-J.a.y,Ce=Math.max(1,Math.hypot(de,Te)),Ie=J.kind==="item-item"?115:88,Ye=(Ce-Ie)*.014,qe=de/Ce*Ye,V=Te/Ce*Ye;J.a.vx+=qe,J.a.vy+=V,J.b.vx-=qe,J.b.vy-=V}for(const J of S)J!==O&&(J.vx*=.85,J.vy*=.85,J.x+=J.vx,J.y+=J.vy);const b=Math.min(window.devicePixelRatio||1,2),z=g.width/b,oe=g.height/b;_.save(),_.scale(b,b),_.clearRect(0,0,z,oe),_.translate(z/2+y,oe/2+C),_.scale(P,P);const G=N?.id??h.current,re=new Set;if(G){re.add(G);for(const J of x)J.a.id===G&&re.add(J.b.id),J.b.id===G&&re.add(J.a.id)}for(const J of x){const de=G?J.a.id===G||J.b.id===G:!1;_.beginPath(),_.moveTo(J.a.x,J.a.y),_.lineTo(J.b.x,J.b.y),_.strokeStyle=de?"rgba(255, 208, 138, 0.7)":J.kind==="item-item"?"rgba(126, 232, 250, 0.20)":"rgba(200, 210, 235, 0.11)",_.lineWidth=de?1.6:.85,_.stroke()}for(const J of S){const de=G!==null&&!re.has(J.id),Te=J.id===h.current||J===N;if(_.globalAlpha=de?.22:1,_.beginPath(),_.arc(J.x,J.y,Te?J.radius*1.45:J.radius,0,Math.PI*2),_.fillStyle=J.kind==="concept"?"rgba(201, 184, 255, 0.26)":J.color,_.fill(),(J.kind==="concept"||Te)&&(_.lineWidth=Te?2:1.1,_.strokeStyle=Te?"#ffffff":J.color,_.stroke()),Te||J.kind==="concept"&&!de||P>1.25){_.font=J.kind==="concept"?"10.5px sans-serif":"11px sans-serif",_.fillStyle="#eef1f7";const Ce=J.label.length>22?`${J.label.slice(0,22)}…`:J.label;_.fillText(Ce,J.x+J.radius+5,J.y+3.5)}}_.restore()};return H=requestAnimationFrame(ge),()=>{cancelAnimationFrame(H),A?.disconnect(),g.removeEventListener("pointerdown",se),g.removeEventListener("pointermove",Se),g.removeEventListener("pointerup",X),g.removeEventListener("wheel",_e)}},[s,e,t,r]),L.jsxs("section",{className:"view-canvas-overlay",style:{right:l},children:[L.jsx("div",{style:{position:"absolute",top:12,left:16,fontSize:11,color:"var(--muted)",pointerEvents:"none"},children:"力导向全景图 · 滚轮缩放 · 拖拽节点或空白画布 · 点击节点查看详情"}),L.jsx("canvas",{ref:f,className:"force-canvas"})]})}function Vw({saving:s,onSubmit:e,onClose:t}){const[r,a]=He.useState(""),[l,u]=He.useState("drafts"),[f,h]=He.useState(""),[p,g]=He.useState(""),_=v=>{v.preventDefault();const S=r.trim();if(!S||s)return;const E=f.split(/[,，\s]+/).map(M=>M.trim().replace(/^#/,"")).filter(Boolean);e({title:S,module:l,tags:E,body:p})};return L.jsx("div",{className:"modal-backdrop",onClick:t,children:L.jsxs("form",{className:"modal-card",onClick:v=>v.stopPropagation(),onSubmit:_,children:[L.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[L.jsx("b",{style:{fontSize:14},children:"✦ 新建知识节点"}),L.jsx("button",{type:"button",onClick:t,style:{background:"none",border:"none",color:"var(--muted)",cursor:"pointer",fontSize:14},children:"✕"})]}),L.jsxs("div",{className:"modal-field",children:[L.jsx("label",{children:"标题 Title"}),L.jsx("input",{autoFocus:!0,value:r,onChange:v=>a(v.target.value),placeholder:"例如：把神经面板改造成创作工作流中枢"})]}),L.jsxs("div",{className:"modal-field",children:[L.jsx("label",{children:"归属模块 Module"}),L.jsxs("select",{value:l,onChange:v=>u(v.target.value),children:[L.jsx("option",{value:"drafts",children:"创作台 DRAFTS"}),L.jsx("option",{value:"ideas",children:"选题池 IDEAS"}),L.jsx("option",{value:"works",children:"作品库 WORKS"}),L.jsx("option",{value:"methods",children:"方法库 METHODS"})]})]}),L.jsxs("div",{className:"modal-field",children:[L.jsx("label",{children:"概念标签 Tags（逗号或空格分隔）"}),L.jsx("input",{value:f,onChange:v=>h(v.target.value),placeholder:"设计系统, 图谱, Agent"})]}),L.jsxs("div",{className:"modal-field",children:[L.jsx("label",{children:"正文内容 Markdown"}),L.jsx("textarea",{value:p,onChange:v=>g(v.target.value),placeholder:"支持 Markdown、#标签 与 [[双链]]…"})]}),L.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,marginTop:4},children:[L.jsx("button",{type:"button",className:"ghost",onClick:t,children:"取消"}),L.jsx("button",{type:"submit",className:"primary",disabled:s||!r.trim(),children:s?"写入中…":"写入图谱"})]})]})})}const Gw={concepts:"✳",works:"▣",methods:"▤",ideas:"◌",drafts:"✎"},Ww={concepts:"Concepts",works:"Works",methods:"Methods",ideas:"Ideas",drafts:"Drafts"},jw={works:{dx:-70,dy:58},drafts:{dx:-62,dy:60},concepts:{dx:-34,dy:34},methods:{dx:-40,dy:52},ideas:{dx:-44,dy:58}},Xw=[[-78,-8],[-88,12],[44,-18],[58,6],[-66,30]];function $w(){const[s,e]=He.useState(null),[t,r]=He.useState("overview"),[a,l]=He.useState(null),[u,f]=He.useState(null),[h,p]=He.useState(null),[g,_]=He.useState(null),[v,S]=He.useState(!1),[E,M]=He.useState([]),x=He.useRef(new Map),[y,C]=He.useState(!1),[P,N]=He.useState(!0),[O,B]=He.useState(!0),[I,F]=He.useState(0),[le,w]=He.useState(null),[A,te]=He.useState(null),[ie,se]=He.useState(null),[Se,X]=He.useState(!1),[_e,H]=He.useState(!1),[ge,q]=He.useState(!1),[b,z]=He.useState(null),[oe,G]=He.useState(null),[re,J]=He.useState(!1),de=He.useCallback(async(W=!1)=>{J(!0);try{G(await mr.balance(W))}catch(be){G({ok:!1,error:String(be?.message||be),updatedAt:Date.now()})}finally{J(!1)}},[]);He.useEffect(()=>{let W=!0;const be=async()=>{W&&await de(!1)};be();const we=window.setInterval(()=>{be()},6e4);return()=>{W=!1,window.clearInterval(we)}},[de]);const Te=He.useRef(null),[Ce,Ie]=He.useState(()=>({w:window.innerWidth,h:window.innerHeight}));He.useEffect(()=>{const W=()=>{const we=Te.current;we&&we.clientWidth>0&&we.clientHeight>0?Ie({w:we.clientWidth,h:we.clientHeight}):Ie({w:window.innerWidth,h:window.innerHeight})};W(),window.addEventListener("resize",W);const be=typeof ResizeObserver<"u"?new ResizeObserver(W):null;return be&&Te.current&&be.observe(Te.current),()=>{window.removeEventListener("resize",W),be?.disconnect()}},[]);const Ye=He.useRef(!1);He.useEffect(()=>{let W=!0;const be=new URLSearchParams(window.location.search),we=be.get("mode"),tt=be.get("module");if((async()=>{try{(we==="mock"||we==="real")&&!Ye.current&&await mr.setMode(we);const Y=await mr.graph();if(!W)return;e(Y),Ye.current||(Ye.current=!0,tt&&["concepts","works","methods","ideas","drafts"].includes(tt)&&(r("overview"),l(tt),C(!1)))}catch(Y){W&&z(String(Y))}})(),is())return()=>{W=!1};const ke=window.location.protocol==="https:"?"wss:":"ws:",me=new WebSocket(`${ke}//${window.location.host}/ws`);return me.onmessage=Y=>{try{const ve=JSON.parse(String(Y.data));ve.type==="graph"&&ve.graph&&e(ve.graph)}catch{}},()=>{W=!1;try{me.close()}catch{}}},[]);const qe=He.useCallback(async W=>{try{const be=await mr.item(W);_(be),p(W),S(!0)}catch(be){z(String(be))}},[]),V=t==="graph"?"graph":a!==null&&t==="overview"?"expanded":"overview",St=V==="expanded",lt=Math.round(Math.min(410,Math.max(340,Ce.w*.29))),ct=v?lt+16:0,Ze=He.useCallback(W=>{r("overview"),l(W),te(null),w(null),C(!1)},[]),mt=He.useCallback(()=>{r("overview"),l(null),S(!1),p(null),_(null)},[]),st=He.useCallback(W=>{W==="workspace"?mt():Ze(W)},[mt,Ze]),U=He.useCallback(W=>{r(W),W!=="overview"&&(C(!1),te(null))},[]),R=He.useCallback(async W=>{try{await mr.setMode(W);const be=await mr.graph();e(be),te(null),w(null),S(!1),_(null),p(null),z(null)}catch(be){z(String(be))}},[]),ne=He.useCallback(W=>{const be=W.items.slice(0,6).map(tt=>`- ${tt.title} (${tt.module}, 关联 ${tt.degree})`).join(`
`)||"- 暂无直接匹配条目",we=W.concepts.slice(0,10).map(tt=>`#${tt.label}(${tt.count})`).join(" ")||"暂无";return["[神经串接 · 知识图谱上下文]",`图谱统计: ${s?.stats.nodes??0} 节点 / ${s?.stats.concepts??0} 概念 / ${s?.stats.links??0} 连接 / ${s?.stats.mutual??0} 共振`,`本地检索摘要: ${W.summary}`,`相关节点:
${be}`,`高频概念: ${we}`,`
我的提问: ${W.query}`].join(`
`)},[s]),xe=He.useCallback(async(W,be)=>{X(!0),w(be??null),se(null);try{const we=await mr.ask(W);if(te(we),!be&&is()){const tt=await fd(ne(we),we.heading);se(tt.message)}}catch(we){z(String(we))}finally{X(!1)}},[ne]),Pe=He.useCallback(async()=>{if(!A)return;const W=await fd(ne(A),A.heading);se(W.message)},[A,ne]),Me=He.useCallback(async(W,be)=>{r("overview"),l(be),te(null),C(!1),await qe(W)},[qe]),Je=He.useCallback(async W=>{const be=W.items[0];be&&await qe(be)},[qe]),ye=He.useCallback(async W=>{q(!0);try{const be=await mr.createItem(W);e(be.graph),H(!1),r("overview"),l(W.module),C(!1);const we=be.graph.items.find(tt=>tt.title===W.title);we&&await qe(we.id)}catch(be){z(String(be))}finally{q(!1)}},[qe]),Re=He.useMemo(()=>(s?.modules??[]).find(W=>W.id===a)??null,[s,a]),Ge=He.useMemo(()=>(s?.items??[]).filter(W=>W.module===a),[s,a]),ce=He.useMemo(()=>(s?.modules??[]).map(W=>({id:W.id,color:W.accent})),[s?.modules]),Ae=He.useCallback(W=>M(W),[]),Be=Ce.w-ct,Ue=t==="overview"&&(O||St);return L.jsxs("div",{className:"ns-studio-root",ref:Te,children:[L.jsx("div",{className:"stage"}),L.jsx(Tw,{nodes:ce,layoutMode:V,activeModuleId:a,hoveredModuleId:u,drawerWidth:ct,showNebula:P,introKey:I,onLayout:Ae,onSelectModule:Ze,onHoverModule:f}),L.jsx("div",{className:"grain"}),L.jsx(bw,{isExpanded:St,activeModule:Re,lens:t,dataMode:s?.mode??"real",legendOpen:y,balance:oe,balanceLoading:re,onRefreshBalance:()=>{de(!0)},onBackToOverview:mt,onSelectViewTab:st,onChangeLens:U,onChangeMode:W=>{R(W)},onToggleLegend:()=>C(W=>!W),onOpenCreate:()=>H(!0)}),y&&s&&L.jsx(Pw,{modules:s.modules,mutualCount:s.stats.mutual,showNebula:P,showLabels:O,onToggleNebula:()=>N(W=>!W),onToggleLabels:()=>B(W=>!W),onReplayIntro:()=>F(W=>W+1),onSelectModule:Ze,onClose:()=>C(!1)}),Ue&&(s?.modules??[]).map((W,be)=>{const we=E.find(Y=>Y.id===W.id);if(!we)return null;let tt=we.x,K=we.y;if(St)tt=Math.min(we.x+34,Math.max(184,Ce.w*.132+34)),K=Math.min(Math.max(we.y,108),Ce.h-76);else{const Y=jw[W.id]??{dx:-44,dy:52};tt=Math.min(Math.max(we.x+Y.dx,12),Be-160),K=Math.min(Math.max(we.y+Y.dy,70),Ce.h-90)}const ke=Ww[W.id]??W.en,me=()=>W.id==="concepts"?L.jsxs(L.Fragment,{children:[L.jsx("b",{children:Math.round(W.degree*W.count)})," 提及 ",L.jsx("i",{children:"mentions"})]}):W.id==="works"||W.id==="drafts"?L.jsxs(L.Fragment,{children:[L.jsx("b",{children:W.chars.toLocaleString()})," 字 ",L.jsx("i",{children:"chars"})]}):W.id==="methods"?L.jsxs(L.Fragment,{children:[L.jsx("b",{children:W.degree.toFixed(1)})," 关联 ",L.jsx("i",{children:"links"})]}):L.jsxs(L.Fragment,{children:[L.jsx("b",{children:W.count})," 待写 ",L.jsx("i",{children:"to write"})]});return L.jsxs("div",{ref:Y=>{Y?x.current.set(W.id,Y):x.current.delete(W.id)},className:"plate","data-mode":St?"expanded":"overview","data-focus":a===W.id,style:{left:tt,top:K,transitionDelay:`${be*45}ms`,"--plate-accent":W.accent},onMouseEnter:()=>f(W.id),onMouseLeave:()=>f(Y=>Y===W.id?null:Y),onClick:()=>Ze(W.id),children:[L.jsxs("div",{className:"plate-top",children:[L.jsx("span",{className:"plate-ico",children:Gw[W.id]??"•"}),L.jsx("span",{className:"plate-num num",children:W.count})]}),L.jsxs("div",{className:"plate-name",children:[L.jsx("span",{className:"plate-cn",children:W.cn}),L.jsx("span",{className:"plate-en",children:ke})]}),!St&&L.jsx("div",{className:"plate-sub",children:me()})]},W.id)}),t==="overview"&&!St&&O&&(()=>{const W=E.find(be=>be.id==="concepts");return!W||!s?null:s.topConcepts.slice(0,5).map((be,we)=>{const[tt,K]=Xw[we]??[0,0];return L.jsxs("span",{className:"float-word",style:{left:W.x+tt,top:W.y+K},children:["• ",be.label]},be.id)})})(),St&&Re&&s&&L.jsx(Dw,{activeModule:Re,items:Ge,concepts:s.concepts,selectedItemId:h,drawerWidth:ct,containerWidth:Ce.w,plateElement:x.current.get(Re.id)??null,onSelectItem:W=>{qe(W)},onSelectConcept:W=>{Je(W)}}),t==="overview"&&!St&&L.jsx(Fw,{stats:s?.stats,centerX:Be/2,widthPx:`min(720px, ${Math.max(420,Be-48)}px)`,activeChip:le,analysisResult:A,dshNotice:ie,asking:Se,onAsk:(W,be)=>{xe(W,be)},onSendToDsh:()=>{Pe()},onPickItem:(W,be)=>{Me(W,be)},onCloseAnalysis:()=>{te(null),w(null),se(null)}}),St&&L.jsx("div",{className:"expanded-hint-pill",style:{left:Be/2},children:"选择一条节点查看详情 · Select a node to inspect"}),t==="list"&&s&&L.jsx(Bw,{items:s.items,edges:s.edges,modules:s.modules,selectedItemId:h,drawerRightOffset:v?lt+30:22,onSelectItem:W=>{qe(W)}}),t==="graph"&&s&&L.jsx(Hw,{items:s.items,concepts:s.concepts,edges:s.edges,modules:s.modules,selectedItemId:h,drawerRightOffset:v?lt+30:22,onSelectItem:W=>{qe(W)}}),v&&g&&L.jsx(kw,{detail:g,modules:s?.modules??[],onPickRelated:W=>{qe(W)},onPickConcept:W=>{r("overview"),l(null),S(!1),xe(W,null)},onClose:()=>S(!1)}),_e&&L.jsx(Vw,{saving:ge,onSubmit:W=>{ye(W)},onClose:()=>H(!1)}),L.jsxs("div",{className:"watermark",children:["XUAN",L.jsx("br",{}),"NEURAL"]}),L.jsxs("div",{className:"hint",children:[L.jsx("b",{children:s?.mode==="real"?`真实数据 · ${s.stats.nodes} 个节点`:`演示数据 · ${s?.stats.nodes??0} 个节点`})," ","｜ 构建 ",s?.elapsedMs??0," ms"]}),b&&L.jsx("div",{onClick:()=>z(null),style:{position:"absolute",left:22,top:68,zIndex:50,padding:"6px 12px",borderRadius:8,background:"rgba(60, 18, 22, 0.88)",border:"1px solid rgba(255, 130, 130, 0.35)",color:"#ffb4b4",fontSize:11,cursor:"pointer"},children:b})]})}R_.createRoot(document.getElementById("root")).render(L.jsx(He.StrictMode,{children:L.jsx($w,{})}));
