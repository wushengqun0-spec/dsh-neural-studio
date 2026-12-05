(() => {
  try {
    /* 神经 · 创作台 (dsh-neural-studio) DeepSeek Harness 原生客户端挂载模块 */
    window.__ModuleLoader__.load({
      id: "dsh-neural-studio",
      factory: (require) => {
        var module = { exports: {} };
        var exports = module.exports;
        Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
"use strict";var pd=Object.create;var Gr=Object.defineProperty;var md=Object.getOwnPropertyDescriptor;var gd=Object.getOwnPropertyNames;var vd=Object.getPrototypeOf,xd=Object.prototype.hasOwnProperty;var _d=(i,e)=>{for(var t in e)Gr(i,t,{get:e[t],enumerable:!0})},lh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of gd(e))!xd.call(i,s)&&s!==t&&Gr(i,s,{get:()=>e[s],enumerable:!(n=md(e,s))||n.enumerable});return i};var ch=(i,e,t)=>(t=i!=null?pd(vd(i)):{},lh(e||!i||!i.__esModule?Gr(t,"default",{value:i,enumerable:!0}):t,i)),yd=i=>lh(Gr({},"__esModule",{value:!0}),i);var gx={};_d(gx,{NeuralBadge:()=>fd,NeuralStudioFrame:()=>ah,__test:()=>mx,apply:()=>px,dispatchToSession:()=>ya,inject:()=>fx,insertIntoComposer:()=>oh,name:()=>dx,openDshHostSession:()=>ba});module.exports=yd(gx);var wn=ch(require("react"),1);var me=require("react");var hh={},bd=typeof hh<"u"&&hh.env?.BASE_URL||"/",Md=bd.replace(/\/?$/,"/"),Ta=null,Sd=!1,wd=null,Aa=null,Ed=null,Td=null;function uh(i){i.apiBase!==void 0&&(Ta=i.apiBase.replace(/\/?$/,"/")),i.embedded!==void 0&&(Sd=i.embedded),i.sendPrompt!==void 0&&(wd=i.sendPrompt),i.openSession!==void 0&&(Aa=i.openSession),i.dispatchToSession!==void 0&&(Ed=i.dispatchToSession),i.getActiveSessionId!==void 0&&(Td=i.getActiveSessionId)}async function Ca(i){return Aa?await Aa(i):{ok:!1,message:"\u4EC5\u53EF\u5728 DeepSeek Harness \u5185\u8DF3\u8F6C\u539F\u4F1A\u8BDD"}}function Ad(i){let e=i.replace(/^\/+/,""),n=`${Ta??Md}${e}`;if(typeof window<"u"&&Ta)try{let s=window.location.origin;if(s&&s!=="null")return new URL(n.replace(/^\/+/,""),`${s.replace(/\/?$/,"")}/`).toString()}catch{}return n}async function An(i,e){let t=await fetch(Ad(i),e);if(!t.ok){let n=await t.text().catch(()=>"");throw new Error(`${i}: ${t.status} ${n}`)}return await t.json()}var Ni={graph:()=>An("api/graph"),balance:(i=!1)=>An(`api/balance${i?"?refresh=1":""}`),item:i=>An(`api/item/${encodeURIComponent(i)}`),randomFocus:()=>An("api/focus/random",{method:"POST"}),setMode:i=>An("api/mode",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({mode:i})}),ask:(i,e)=>An("api/ask",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({query:i,itemId:e})}),createItem:i=>An("api/items",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),reindex:()=>An("api/reindex",{method:"POST"}),workspaces:()=>An("api/workspaces"),sessionDetail:i=>An(`api/session/${encodeURIComponent(i)}`),bridge:(i,e)=>An("api/bridge",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionIds:i,question:e})}),chatSend:i=>An("api/chat/send",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),chatState:i=>An(`api/chat/state?sessionId=${encodeURIComponent(i)}`),chatCancel:i=>An("api/chat/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:i})})};var Ei=require("react");var Ac="169";var Cd=0,dh=1,Rd=2;var xu=1,Id=2,vi=3,Vi=0,Rn=1,Qn=2,oi=0,Xn=1,Jt=2,fh=3,ph=4,Pd=5,cs=100,Nd=101,Ld=102,Dd=103,Ud=104,Fd=200,Od=201,Bd=202,kd=203,hl=204,ul=205,zd=206,Hd=207,Vd=208,Gd=209,Wd=210,Xd=211,qd=212,$d=213,Yd=214,dl=0,fl=1,pl=2,Ys=3,ml=4,gl=5,vl=6,xl=7,_u=0,Zd=1,Jd=2,Hi=0,Cc=1,Rc=2,Ic=3,Nr=4,Kd=5,Pc=6,Nc=7;var yu=300,Zs=301,Js=302,_l=303,yl=304,ia=306,bl=1e3,us=1001,Ml=1002,Wn=1003,Qd=1004;var Wr=1005;var jn=1006,Ra=1007;var ds=1008;var Mi=1009,bu=1010,Mu=1011,Tr=1012,Lc=1013,fs=1014,_i=1015,si=1016,Dc=1017,Uc=1018,Ks=1020,Su=35902,wu=1021,Eu=1022,ti=1023,Tu=1024,Au=1025,Xs=1026,Qs=1027,Cu=1028,Fc=1029,Ru=1030,Oc=1031;var Bc=1033,bo=33776,Mo=33777,So=33778,wo=33779,Sl=35840,wl=35841,El=35842,Tl=35843,Al=36196,Cl=37492,Rl=37496,Il=37808,Pl=37809,Nl=37810,Ll=37811,Dl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Hl=37819,Vl=37820,Gl=37821,Eo=36492,Wl=36494,Xl=36495,Iu=36283,ql=36284,$l=36285,Yl=36286;var Ao=2300,Zl=2301,Ia=2302,mh=2400,gh=2401,vh=2402;var jd=3200,ef=3201;var tf=0,nf=1,ki="",Cn="srgb",$i="srgb-linear",kc="display-p3",sa="display-p3-linear",Co="linear",Ot="srgb",Ro="rec709",Io="p3";var Ts=7680;var xh=519,sf=512,rf=513,of=514,Pu=515,af=516,lf=517,cf=518,hf=519,Jl=35044;var _h="300 es",yi=2e3,Po=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,Sr=Math.PI/180,Ar=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function fn(i,e,t){return Math.max(e,Math.min(t,i))}function zc(i,e){return(i%e+e)%e}function uf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function df(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function ff(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function pf(i,e=1){return e-Math.abs(zc(i,e*2)-e)}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xf(i,e){return i+Math.random()*(e-i)}function _f(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(yh=i);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bf(i){return i*Sr}function Mf(i){return i*Ar}function Sf(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Sr,RAD2DEG:Ar,generateUUID:bi,clamp:fn,euclideanModulo:zc,mapLinear:uf,inverseLerp:df,lerp:wr,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:vf,randFloat:xf,randFloatSpread:_f,seededRandom:yf,degToRad:bf,radToDeg:Mf,isPowerOfTwo:Sf,ceilPowerOfTwo:wf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Tf,normalize:Lt,denormalize:ei},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],v=n[8],g=s[0],p=s[3],m=s[6],w=s[1],S=s[4],E=s[7],k=s[2],P=s[5],C=s[8];return r[0]=o*g+a*w+l*k,r[3]=o*p+a*S+l*P,r[6]=o*m+a*E+l*C,r[1]=c*g+h*w+f*k,r[4]=c*p+h*S+f*P,r[7]=c*m+h*E+f*C,r[2]=d*g+u*w+v*k,r[5]=d*p+u*S+v*P,r[8]=d*m+u*E+v*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,v=t*f+n*d+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=f*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=u*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new pt;function Nu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){let i=No("canvas");return i.style.display="block",i}var bh={};function To(i){i in bh||(bh[i]=!0,console.warn(i))}function Cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function If(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Mh=new pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sh=new pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[$i]:{transfer:Co,primaries:Ro,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Cn]:{transfer:Ot,primaries:Ro,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[sa]:{transfer:Co,primaries:Io,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Sh),fromReference:i=>i.applyMatrix3(Mh)},[kc]:{transfer:Ot,primaries:Io,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Sh),fromReference:i=>i.applyMatrix3(Mh).convertLinearToSRGB()}},Pf=new Set([$i,sa]),Ct={enabled:!0,_workingColorSpace:$i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Pf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=fr[e].toReference,s=fr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return fr[i].primaries},getTransfer:function(i){return i===ki?Co:fr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(fr[e].luminanceCoefficients)}};function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Kl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=No("canvas")),As.width=e.width,As.height=e.height;let n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nf=0,Lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,On=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=us,s=us,r=jn,o=ds,a=ti,l=Mi,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=bi(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bl:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bl:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=yu;On.DEFAULT_ANISOTROPY=1;var Zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],v=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,E=(u+1)/2,k=(m+1)/2,P=(h+d)/4,C=(f+g)/4,R=(v+p)/4;return S>E&&S>k?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=C/n):E>k?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=P/s,r=R/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=C/r,s=R/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-v)*(p-v)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-v)/w,this.y=(f-g)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new On(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],v=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=v,e[t+3]=g;return}if(f!==g||l!==d||c!==u||h!==v){let p=1-a,m=l*d+c*u+h*v+f*g,w=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let k=Math.sqrt(S),P=Math.atan2(k,m*w);p=Math.sin(p*P)/k,a=Math.sin(a*P)/k}let E=a*w;if(l=l*p+d*E,c=c*p+u*E,h=h*p+v*E,f=f*p+g*E,p===1-a){let k=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=k,c*=k,h*=k,f*=k}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],v=r[o+3];return e[t]=a*v+h*f+l*u-c*d,e[t+1]=l*v+h*d+c*f-a*u,e[t+2]=c*v+h*u+a*d-l*f,e[t+3]=h*v-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*v,this._y=c*u*f-d*h*v,this._z=c*h*v+d*u*f,this._w=c*h*f-d*u*v;break;case"YXZ":this._x=d*h*f+c*u*v,this._y=c*u*f-d*h*v,this._z=c*h*v-d*u*f,this._w=c*h*f+d*u*v;break;case"ZXY":this._x=d*h*f-c*u*v,this._y=c*u*f+d*h*v,this._z=c*h*v+d*u*f,this._w=c*h*f-d*u*v;break;case"ZYX":this._x=d*h*f-c*u*v,this._y=c*u*f+d*h*v,this._z=c*h*v-d*u*f,this._w=c*h*f+d*u*v;break;case"YZX":this._x=d*h*f+c*u*v,this._y=c*u*f+d*h*v,this._z=c*h*v-d*u*f,this._w=c*h*f-d*u*v;break;case"XZY":this._x=d*h*f-c*u*v,this._y=c*u*f-d*h*v,this._z=c*h*v+d*u*f,this._w=c*h*f+d*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new D,wh=new Wi,ps=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),qr.subVectors(this.max,pr),Cs.subVectors(e.a,pr),Rs.subVectors(e.b,pr),Is.subVectors(e.c,pr),Li.subVectors(Rs,Cs),Di.subVectors(Is,Rs),ns.subVectors(Cs,Is);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ns.z,ns.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ns.z,0,-ns.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ns.y,ns.x,0];return!Ua(t,Cs,Rs,Is,qr)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,Cs,Rs,Is,qr))?!1:($r.crossVectors(Li,Di),t=[$r.x,$r.y,$r.z],Ua(t,Cs,Rs,Is,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new D,new D,new D,new D,new D,new D,new D,new D],Zn=new D,Xr=new ps,Cs=new D,Rs=new D,Is=new D,Li=new D,Di=new D,ns=new D,pr=new D,qr=new D,$r=new D,is=new D;function Ua(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Df=new ps,mr=new D,Fa=new D,ms=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Fa)),this.expandByPoint(mr.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new D,Oa=new D,Yr=new D,Ui=new D,Ba=new D,Zr=new D,ka=new D,js=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oa.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yr),a=Ui.dot(this.direction),l=-Ui.dot(Yr),c=Ui.lengthSq(),h=Math.abs(1-o*o),f,d,u,v;if(h>0)if(f=o*l-a,d=o*a-l,v=r*h,f>=0)if(d>=-v)if(d<=v){let g=1/h;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oa).addScaledVector(Yr,d),u}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){Ba.subVectors(t,e),Zr.subVectors(n,e),ka.crossVectors(Ba,Zr);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);let l=a*this.direction.dot(Zr.crossVectors(Ui,Zr));if(l<0)return null;let c=a*this.direction.dot(Ba.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(ka);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,d,u,v,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,u,v,g,p)}set(e,t,n,s,r,o,a,l,c,h,f,d,u,v,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,v=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+v*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=v+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,v=c*h,g=c*f;t[0]=d+g*a,t[4]=v*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-v,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,v=c*h,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=v+u*a,t[1]=u+v*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,v=a*h,g=a*f;t[0]=l*h,t[4]=v*c-u,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=u*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,v=a*l,g=a*c;t[0]=l*h,t[4]=g-d*f,t[8]=v*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+v,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*l,u=o*c,v=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+g,t[5]=o*h,t[9]=u*f-v,t[2]=v*f-u,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Ff)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Fi.crossVectors(n,Un),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Fi.crossVectors(n,Un)),Fi.normalize(),Jr.crossVectors(Un,Fi),s[0]=Fi.x,s[4]=Jr.x,s[8]=Un.x,s[1]=Fi.y,s[5]=Jr.y,s[9]=Un.y,s[2]=Fi.z,s[6]=Jr.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],v=n[2],g=n[6],p=n[10],m=n[14],w=n[3],S=n[7],E=n[11],k=n[15],P=s[0],C=s[4],R=s[8],J=s[12],x=s[1],M=s[5],z=s[9],q=s[13],Z=s[2],fe=s[6],G=s[10],pe=s[14],W=s[3],Ae=s[7],Re=s[11],j=s[15];return r[0]=o*P+a*x+l*Z+c*W,r[4]=o*C+a*M+l*fe+c*Ae,r[8]=o*R+a*z+l*G+c*Re,r[12]=o*J+a*q+l*pe+c*j,r[1]=h*P+f*x+d*Z+u*W,r[5]=h*C+f*M+d*fe+u*Ae,r[9]=h*R+f*z+d*G+u*Re,r[13]=h*J+f*q+d*pe+u*j,r[2]=v*P+g*x+p*Z+m*W,r[6]=v*C+g*M+p*fe+m*Ae,r[10]=v*R+g*z+p*G+m*Re,r[14]=v*J+g*q+p*pe+m*j,r[3]=w*P+S*x+E*Z+k*W,r[7]=w*C+S*M+E*fe+k*Ae,r[11]=w*R+S*z+E*G+k*Re,r[15]=w*J+S*q+E*pe+k*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],v=e[3],g=e[7],p=e[11],m=e[15];return v*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*u-n*l*u)+g*(+t*l*u-t*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+p*(+t*c*f-t*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+m*(-s*a*h-t*l*f+t*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],v=e[12],g=e[13],p=e[14],m=e[15],w=f*p*c-g*d*c+g*l*u-a*p*u-f*l*m+a*d*m,S=v*d*c-h*p*c-v*l*u+o*p*u+h*l*m-o*d*m,E=h*g*c-v*f*c+v*a*u-o*g*u-h*a*m+o*f*m,k=v*f*l-h*g*l-v*a*d+o*g*d+h*a*p-o*f*p,P=t*w+n*S+s*E+r*k;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=w*C,e[1]=(g*d*r-f*p*r-g*s*u+n*p*u+f*s*m-n*d*m)*C,e[2]=(a*p*r-g*l*r+g*s*c-n*p*c-a*s*m+n*l*m)*C,e[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*u-n*l*u)*C,e[4]=S*C,e[5]=(h*p*r-v*d*r+v*s*u-t*p*u-h*s*m+t*d*m)*C,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*m-t*l*m)*C,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*u+t*l*u)*C,e[8]=E*C,e[9]=(v*f*r-h*g*r-v*n*u+t*g*u+h*n*m-t*f*m)*C,e[10]=(o*g*r-v*a*r+v*n*c-t*g*c-o*n*m+t*a*m)*C,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*u-t*a*u)*C,e[12]=k*C,e[13]=(h*g*s-v*f*s+v*n*d-t*g*d-h*n*p+t*f*p)*C,e[14]=(v*a*s-o*g*s-v*n*l+t*g*l+o*n*p-t*a*p)*C,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,v=r*f,g=o*h,p=o*f,m=a*f,w=l*c,S=l*h,E=l*f,k=n.x,P=n.y,C=n.z;return s[0]=(1-(g+m))*k,s[1]=(u+E)*k,s[2]=(v-S)*k,s[3]=0,s[4]=(u-E)*P,s[5]=(1-(d+m))*P,s[6]=(p+w)*P,s[7]=0,s[8]=(v+S)*C,s[9]=(p-w)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let c=1/r,h=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,v;if(a===yi)u=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Po)u=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),d=(t+e)*c,u=(n+s)*h,v,g;if(a===yi)v=(o+r)*f,g=-2*f;else if(a===Po)v=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new D,Jn=new Ht,Uf=new D(0,0,0),Ff=new D(1,1,1),Fi=new D,Jr=new D,Un=new D,Eh=new Ht,Th=new Wi,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,Ah=new D,Ns=new Wi,pi=new Ht,Kr=new D,gr=new D,Bf=new D,kf=new Wi,Ch=new D(1,0,0),Rh=new D(0,1,0),Ih=new D(0,0,1),Ph={type:"added"},zf={type:"removed"},Ls={type:"childadded",child:null},za={type:"childremoved",child:null},In=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Si,n=new Wi,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new pt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(gr,Kr,this.up):pi.lookAt(Kr,gr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(pi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ph),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ph),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};In.DEFAULT_UP=new D(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new D,mi=new D,Ha=new D,gi=new D,Ds=new D,Us=new D,Nh=new D,Va=new D,Ga=new D,Wa=new D,Xa=new Zt,qa=new Zt,$a=new Zt,zi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),mi.subVectors(n,t),Ha.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(mi),l=Kn.dot(Ha),c=mi.dot(mi),h=mi.dot(Ha),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-u-v,v,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xa.setScalar(0),qa.setScalar(0),$a.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),mi.subVectors(e,t),Kn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Kn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),Va.subVectors(e,n);let l=Ds.dot(Va),c=Us.dot(Va);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);let h=Ds.dot(Ga),f=Us.dot(Ga);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ds,o);Wa.subVectors(e,r);let u=Ds.dot(Wa),v=Us.dot(Wa);if(v>=0&&u<=v)return t.copy(r);let g=u*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Us,a);let p=h*v-u*f;if(p<=0&&f-h>=0&&u-v>=0)return Nh.subVectors(r,s),a=(f-h)/(f-h+(u-v)),t.copy(s).addScaledVector(Nh,a);let m=1/(p+g+d);return o=g*m,a=d*m,t.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=zc(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ya(o,r,e+1/3),this.g=Ya(o,r,e),this.b=Ya(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Ct.fromWorkingColorSpace(xn.copy(this),e),Math.round(fn(xn.r*255,0,255))*65536+Math.round(fn(xn.g*255,0,255))*256+Math.round(fn(xn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Cn){Ct.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Qr);let n=wr(Oi.h,Qr.h,t),s=wr(Oi.s,Qr.s,t),r=wr(Oi.l,Qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ee;Ee.NAMES=Lu;var Hf=0,wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Xn,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new D,jr=new tt,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}};var Uo=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vf=0,Gn=new Ht,Za=new In,Fs=new D,Fn=new ps,vr=new ps,an=new D,kt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nu(e)?Fo:Uo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Fn.min,vr.min),Fn.expandByPoint(an),an.addVectors(Fn.max,vr.max),Fn.expandByPoint(an)):(Fn.expandByPoint(vr.min),Fn.expandByPoint(vr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(e,c),an.add(Fs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,f=new D,d=new tt,u=new tt,v=new tt,g=new D,p=new D;function m(R,J,x){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,J),f.fromBufferAttribute(n,x),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,J),v.fromBufferAttribute(r,x),h.sub(c),f.sub(c),u.sub(d),v.sub(d);let M=1/(u.x*v.y-v.x*u.y);isFinite(M)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-u.y).multiplyScalar(M),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(M),a[R].add(g),a[J].add(g),a[x].add(g),l[R].add(p),l[J].add(p),l[x].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,J=w.length;R<J;++R){let x=w[R],M=x.start,z=x.count;for(let q=M,Z=M+z;q<Z;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let S=new D,E=new D,k=new D,P=new D;function C(R){k.fromBufferAttribute(s,R),P.copy(k);let J=a[R];S.copy(J),S.sub(k.multiplyScalar(k.dot(J))).normalize(),E.crossVectors(P,J);let M=E.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,M)}for(let R=0,J=w.length;R<J;++R){let x=w[R],M=x.start,z=x.count;for(let q=M,Z=M+z;q<Z;q+=3)C(e.getX(q+0)),C(e.getX(q+1)),C(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let v=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,v=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let m=0;m<h;m++)d[v++]=c[u++]}return new Dt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new Ht,ss=new js,eo=new ms,Dh=new D,to=new D,no=new D,io=new D,Ja=new D,so=new D,Uh=new D,ro=new D,pn=class extends In{constructor(e=new kt,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ja.fromBufferAttribute(f,e),o?so.addScaledVector(Ja,h):so.addScaledVector(Ja.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(eo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(eo,Dh)===null||ss.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let p=d[v],m=o[p.materialIndex],w=Math.max(p.start,u.start),S=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=w,k=S;E<k;E+=3){let P=a.getX(E),C=a.getX(E+1),R=a.getX(E+2);s=oo(this,m,e,n,c,h,f,P,C,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=v,m=g;p<m;p+=3){let w=a.getX(p),S=a.getX(p+1),E=a.getX(p+2);s=oo(this,o,e,n,c,h,f,w,S,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let p=d[v],m=o[p.materialIndex],w=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let E=w,k=S;E<k;E+=3){let P=E,C=E+1,R=E+2;s=oo(this,m,e,n,c,h,f,P,C,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let p=v,m=g;p<m;p+=3){let w=p,S=p+1,E=p+2;s=oo(this,o,e,n,c,h,f,w,S,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Gf(i,e,t,n,s,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;ro.copy(a),ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:i}}function oo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,to),i.getVertexPosition(l,no),i.getVertexPosition(c,io);let h=Gf(i,e,t,n,to,no,io,Uh);if(h){let f=new D;zi.getBarycoord(Uh,to,no,io,f),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,f,new tt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,f,new tt)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};zi.getNormal(to,no,io,d.normal),h.face=d,h.barycoord=f}return h}var Rr=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function v(g,p,m,w,S,E,k,P,C,R,J){let x=E/C,M=k/R,z=E/2,q=k/2,Z=P/2,fe=C+1,G=R+1,pe=0,W=0,Ae=new D;for(let Re=0;Re<G;Re++){let j=Re*M-q;for(let ne=0;ne<fe;ne++){let Y=ne*x-z;Ae[g]=Y*w,Ae[p]=j*S,Ae[m]=Z,c.push(Ae.x,Ae.y,Ae.z),Ae[g]=0,Ae[p]=0,Ae[m]=P>0?1:-1,h.push(Ae.x,Ae.y,Ae.z),f.push(ne/C),f.push(1-Re/R),pe+=1}}for(let Re=0;Re<R;Re++)for(let j=0;j<C;j++){let ne=d+j+fe*Re,Y=d+j+fe*(Re+1),N=d+(j+1)+fe*(Re+1),K=d+(j+1)+fe*Re;l.push(ne,Y,K),l.push(Y,N,K),W+=6}a.addGroup(u,W,J),u+=W,d+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Wf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Du(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Yi={clone:er,merge:bn},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new D,Fh=new tt,Oh=new tt,Mn=class extends Oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Fh,Oh),t.subVectors(Oh,Fh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Bs=1,ec=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Os,Bs,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Os,Bs,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Os,Bs,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Os,Bs,e,t);a.layers=this.layers,this.add(a);let l=new Mn(Os,Bs,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Os,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Bo=class extends On{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rr(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:oi});r.uniforms.tEquirect.value=t;let o=new pn(s,r),a=t.minFilter;return t.minFilter===ds&&(t.minFilter=jn),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ka=new D,$f=new D,Yf=new pt,xi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ka.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ms,ao=new D,ko=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],v=s[9],g=s[10],p=s[11],m=s[12],w=s[13],S=s[14],E=s[15];if(n[0].setComponents(l-r,d-c,p-u,E-m).normalize(),n[1].setComponents(l+r,d+c,p+u,E+m).normalize(),n[2].setComponents(l+o,d+h,p+v,E+w).normalize(),n[3].setComponents(l-o,d-h,p-v,E-w).normalize(),n[4].setComponents(l-a,d-f,p-g,E-S).normalize(),t===yi)n[5].setComponents(l+a,d+f,p+g,E+S).normalize();else if(t===Po)n[5].setComponents(a,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zf(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,v)=>u.start-v.start);let d=0;for(let u=1;u<f.length;u++){let v=f[d],g=f[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,v=f.length;u<v;u++){let g=f[u];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zo=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,u=[],v=[],g=[],p=[];for(let m=0;m<h;m++){let w=m*d-o;for(let S=0;S<c;S++){let E=S*f-r;v.push(E,-w,0),g.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let S=w+c*m,E=w+c*(m+1),k=w+1+c*(m+1),P=w+1+c*m;u.push(S,E,P),u.push(E,k,P)}this.setIndex(u),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`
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
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Jf,alphahash_pars_fragment:Kf,alphamap_fragment:Qf,alphamap_pars_fragment:jf,alphatest_fragment:ep,alphatest_pars_fragment:tp,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Sp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ep,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Ip,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Vp,envmap_vertex:Np,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:zp,lights_pars_begin:Hp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:$p,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:Kp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:wm,premultiplied_alpha_fragment:Em,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Fm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:km,specularmap_pars_fragment:zm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:$m,worldpos_vertex:Ym,background_vert:Zm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:jm,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:vg,meshphong_frag:xg,meshphysical_vert:_g,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:Sg,points_frag:wg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Cg},Fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ri={basic:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:bn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:bn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:bn([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:bn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:bn([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:bn([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:bn([Fe.common,Fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:bn([Fe.lights,Fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ri.physical={uniforms:bn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var lo={r:0,b:0,g:0},os=new Si,Rg=new Ht;function Ig(i,e,t,n,s,r,o){let a=new Ee(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function v(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function g(w){let S=!1,E=v(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),S=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,S){let E=v(S);E&&(E.isCubeTexture||E.mapping===ia)?(h===void 0&&(h=new pn(new Rr(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:er(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(S.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(os)),h.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Ot,(f!==E||d!==E.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new pn(new zo(2,2),new Vt({name:"BackgroundMaterial",uniforms:er(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(E.colorSpace)!==Ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,S){w.getRGB(lo,Du(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:g,addToRenderList:p}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,M,z,q,Z){let fe=!1,G=f(q,z,M);r!==G&&(r=G,c(r.object)),fe=u(x,q,z,Z),fe&&v(x,q,z,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(fe||o)&&(o=!1,E(x,M,z,q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,M,z){let q=z.wireframe===!0,Z=n[x.id];Z===void 0&&(Z={},n[x.id]=Z);let fe=Z[M.id];fe===void 0&&(fe={},Z[M.id]=fe);let G=fe[q];return G===void 0&&(G=d(l()),fe[q]=G),G}function d(x){let M=[],z=[],q=[];for(let Z=0;Z<t;Z++)M[Z]=0,z[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:z,attributeDivisors:q,object:x,attributes:{},index:null}}function u(x,M,z,q){let Z=r.attributes,fe=M.attributes,G=0,pe=z.getAttributes();for(let W in pe)if(pe[W].location>=0){let Re=Z[W],j=fe[W];if(j===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),Re===void 0||Re.attribute!==j||j&&Re.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==q}function v(x,M,z,q){let Z={},fe=M.attributes,G=0,pe=z.getAttributes();for(let W in pe)if(pe[W].location>=0){let Re=fe[W];Re===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Re=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Re=x.instanceColor));let j={};j.attribute=Re,Re&&Re.data&&(j.data=Re.data),Z[W]=j,G++}r.attributes=Z,r.attributesNum=G,r.index=q}function g(){let x=r.newAttributes;for(let M=0,z=x.length;M<z;M++)x[M]=0}function p(x){m(x,0)}function m(x,M){let z=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;z[x]=1,q[x]===0&&(i.enableVertexAttribArray(x),q[x]=1),Z[x]!==M&&(i.vertexAttribDivisor(x,M),Z[x]=M)}function w(){let x=r.newAttributes,M=r.enabledAttributes;for(let z=0,q=M.length;z<q;z++)M[z]!==x[z]&&(i.disableVertexAttribArray(z),M[z]=0)}function S(x,M,z,q,Z,fe,G){G===!0?i.vertexAttribIPointer(x,M,z,Z,fe):i.vertexAttribPointer(x,M,z,q,Z,fe)}function E(x,M,z,q){g();let Z=q.attributes,fe=z.getAttributes(),G=M.defaultAttributeValues;for(let pe in fe){let W=fe[pe];if(W.location>=0){let Ae=Z[pe];if(Ae===void 0&&(pe==="instanceMatrix"&&x.instanceMatrix&&(Ae=x.instanceMatrix),pe==="instanceColor"&&x.instanceColor&&(Ae=x.instanceColor)),Ae!==void 0){let Re=Ae.normalized,j=Ae.itemSize,ne=e.get(Ae);if(ne===void 0)continue;let Y=ne.buffer,N=ne.type,K=ne.bytesPerElement,ce=N===i.INT||N===i.UNSIGNED_INT||Ae.gpuType===Lc;if(Ae.isInterleavedBufferAttribute){let le=Ae.data,we=le.stride,be=Ae.offset;if(le.isInstancedInterleavedBuffer){for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye,le.meshPerAttribute);x.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ye=0;ye<W.locationSize;ye++)S(W.location+ye,j/W.locationSize,N,Re,we*K,(be+j/W.locationSize*ye)*K,ce)}else{if(Ae.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)m(W.location+le,Ae.meshPerAttribute);x.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let le=0;le<W.locationSize;le++)p(W.location+le);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let le=0;le<W.locationSize;le++)S(W.location+le,j/W.locationSize,N,Re,j*K,j/W.locationSize*le*K,ce)}}else if(G!==void 0){let Re=G[pe];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(W.location,Re);break;case 3:i.vertexAttrib3fv(W.location,Re);break;case 4:i.vertexAttrib4fv(W.location,Re);break;default:i.vertexAttrib1fv(W.location,Re)}}}}w()}function k(){R();for(let x in n){let M=n[x];for(let z in M){let q=M[z];for(let Z in q)h(q[Z].object),delete q[Z];delete M[z]}delete n[x]}}function P(x){if(n[x.id]===void 0)return;let M=n[x.id];for(let z in M){let q=M[z];for(let Z in q)h(q[Z].object),delete q[Z];delete M[z]}delete n[x.id]}function C(x){for(let M in n){let z=n[M];if(z[x.id]===void 0)continue;let q=z[x.id];for(let Z in q)h(q[Z].object),delete q[Z];delete z[x.id]}}function R(){J(),o=!0,r!==s&&(r=s,c(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:J,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:w}}function Ng(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let v=0;v<f;v++)u+=h[v];t.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];for(let g=0;g<d.length;g++)t.update(v,n,d[g])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==_i&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=v>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:E,vertexTextures:k,maxSamples:P}}function Dg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let v=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,S=w*4,E=m.clippingState||null;l.value=E,E=h(v,d,S,u);for(let k=0;k!==S;++k)E[k]=t[k];m.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,v){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,v!==!0||p===null){let m=u+g*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,E=u;S!==g;++S,E+=4)o.copy(f[S]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Ug(i){let e=new WeakMap;function t(o,a){return a===_l?o.mapping=Zs:a===yl&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_l||a===yl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ir=class extends Oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ws=4,Bh=[.125,.215,.35,.446,.526,.582],hs=20,Qa=new Ir,kh=new Ee,ja=null,el=0,tl=0,nl=!1,ls=(1+Math.sqrt(5))/2,ks=1/ls,zh=[new D(-ls,ks,0),new D(ls,ks,0),new D(-ks,0,ls),new D(ks,0,ls),new D(0,ls,-ks),new D(0,ls,ks),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ja=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ja,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ja=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:si,format:ti,colorSpace:$i,depthBuffer:!1},s=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Og(r,e,t)}return s}_compileMaterial(e){let t=new pn(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,s){let a=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(kh),h.toneMapping=Hi,h.autoClear=!1;let u=new ai({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),v=new pn(new Rr,u),g=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,g=!0):(u.color.copy(kh),g=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let S=this._cubeSize;co(s,w*S,m>2?S:0,S,S),h.setRenderTarget(s),g&&h.render(v,a),h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zs||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zh[(s-r-1)%zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pn(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*hs-1),g=r/v,p=isFinite(r)?1+Math.floor(h*g):hs;p>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hs}`);let m=[],w=0;for(let C=0;C<hs;++C){let R=C/g,J=Math.exp(-R*R/2);m.push(J),C===0?w+=J:C<p&&(w+=2*J)}for(let C=0;C<m.length;C++)m[C]=m[C]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=v,d.mipInt.value=S-n;let E=this._sizeLods[s],k=3*E*(s>S-Ws?s-S+Ws:0),P=4*(this._cubeSize-E);co(t,k,P,3*E,2*E),l.setRenderTarget(t),l.render(f,Qa)}};function Fg(i){let e=[],t=[],n=[],s=i,r=i-Ws+1+Bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ws?l=Bh[o-i+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,v=6,g=3,p=2,m=1,w=new Float32Array(g*v*u),S=new Float32Array(p*v*u),E=new Float32Array(m*v*u);for(let P=0;P<u;P++){let C=P%3*2/3-1,R=P>2?0:-1,J=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];w.set(J,g*v*P),S.set(d,p*v*P);let x=[P,P,P,P,P,P];E.set(x,m*v*P)}let k=new kt;k.setAttribute("position",new Dt(w,g)),k.setAttribute("uv",new Dt(S,p)),k.setAttribute("faceIndex",new Dt(E,m)),e.push(k),s>Ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){let n=new Sn(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Og(i,e,t){let n=new Float32Array(hs),s=new D(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Vh(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Gh(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function Bg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_l||l===yl,h=l===Zs||l===Js;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ho(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Ho(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&To("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);for(let v in d.morphAttributes){let g=d.morphAttributes[v];for(let p=0,m=g.length;p<m;p++)e.remove(g[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)e.update(d[v],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let v in u){let g=u[v];for(let p=0,m=g.length;p<m;p++)e.update(g[p],i.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,v=f.attributes.position,g=0;if(u!==null){let w=u.array;g=u.version;for(let S=0,E=w.length;S<E;S+=3){let k=w[S+0],P=w[S+1],C=w[S+2];d.push(k,P,P,C,C,k)}}else if(v!==void 0){let w=v.array;g=v.version;for(let S=0,E=w.length/3-1;S<E;S+=3){let k=S+0,P=S+1,C=S+2;d.push(k,P,P,C,C,k)}}else return;let p=new(Nu(d)?Fo:Uo)(d,1);p.version=g;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Hg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,v){v!==0&&(i.drawElementsInstanced(n,u,r,d*o,v),t.update(u,n,v))}function h(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,v);let p=0;for(let m=0;m<v;m++)p+=u[m];t.update(p,n,1)}function f(d,u,v,g){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,u[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,g,0,v);let m=0;for(let w=0;w<v;w++)m+=u[w];for(let w=0;w<g.length;w++)t.update(m,n,g[w])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,e,t){let n=new WeakMap,s=new Zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let J=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",J)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;u===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let E=a.attributes.position.count*S,k=1;E>e.maxTextureSize&&(k=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let P=new Float32Array(E*k*4*f),C=new Do(P,E,k,f);C.type=_i,C.needsUpdate=!0;let R=S*4;for(let x=0;x<f;x++){let M=p[x],z=m[x],q=w[x],Z=E*k*4*x;for(let fe=0;fe<M.count;fe++){let G=fe*R;u===!0&&(s.fromBufferAttribute(M,fe),P[Z+G+0]=s.x,P[Z+G+1]=s.y,P[Z+G+2]=s.z,P[Z+G+3]=0),v===!0&&(s.fromBufferAttribute(z,fe),P[Z+G+4]=s.x,P[Z+G+5]=s.y,P[Z+G+6]=s.z,P[Z+G+7]=0),g===!0&&(s.fromBufferAttribute(q,fe),P[Z+G+8]=s.x,P[Z+G+9]=s.y,P[Z+G+10]=s.z,P[Z+G+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new tt(E,k)},n.set(a,d),a.addEventListener("dispose",J)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let v=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Vo=class extends On{constructor(e,t,n,s,r,o,a,l,c,h=Xs){if(h!==Xs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=fs),n===void 0&&h===Qs&&(n=Ks),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fu=new On,Wh=new Vo(1,1),Ou=new Do,Bu=new jl,ku=new Bo,Xh=[],qh=[],$h=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ra(i,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),rn(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),rn(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),rn(t,n)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wh.compareFunction=Pu,r=Wh):r=Fu,t.setTexture2D(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bu,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ku,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ou,s)}function h0(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return $g;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,e){i.uniform1fv(this.addr,e)}function d0(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function f0(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function p0(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function m0(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g0(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v0(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x0(i,e){i.uniform1iv(this.addr,e)}function _0(i,e){i.uniform2iv(this.addr,e)}function y0(i,e){i.uniform3iv(this.addr,e)}function b0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function w0(i,e){i.uniform3uiv(this.addr,e)}function E0(i,e){i.uniform4uiv(this.addr,e)}function T0(i,e,t){let n=this.cache,s=e.length,r=ra(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fu,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=ra(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bu,r[o])}function C0(i,e,t){let n=this.cache,s=e.length,r=ra(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ku,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=ra(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ou,r[o])}function I0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return v0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return y0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return S0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h0(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function Jh(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),o=il.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(t,c===void 0?new nc(a,i,e):new ic(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new sc(a),Jh(t,f)),t=f}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);P0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N0=37297,L0=0;function D0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function U0(i){let e=Ct.getPrimaries(Ct.workingColorSpace),t=Ct.getPrimaries(i),n;switch(e===t?n="":e===Io&&t===Ro?n="LinearDisplayP3ToLinearSRGB":e===Ro&&t===Io&&(n="LinearSRGBToLinearDisplayP3"),i){case $i:case sa:return[n,"LinearTransferOETF"];case Cn:case kc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Qh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+D0(i.getShaderSource(e),o)}else return s}function F0(i,e){let t=U0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function O0(i,e){let t;switch(e){case Cc:t="Linear";break;case Rc:t="Reinhard";break;case Ic:t="Cineon";break;case Nr:t="ACESFilmic";break;case Pc:t="AgX";break;case Nc:t="Neutral";break;case Kd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new D;function B0(){Ct.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function z0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(V0,W0)}var G0=new Map;function W0(i,e){let t=ft[e];if(t===void 0){let n=G0.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(X0,q0)}function q0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Y0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Js:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function J0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case Zd:e="ENVMAP_BLENDING_MIX";break;case Jd:e="ENVMAP_BLENDING_ADD";break}return e}function K0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Q0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$0(t),c=Y0(t),h=Z0(t),f=J0(t),d=K0(t),u=k0(t),v=z0(r),g=s.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Mr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(p=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Hi?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),B0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),o=rc(o),o=jh(o,t),o=eu(o,t),a=rc(a),a=jh(a,t),a=eu(a,t),o=tu(o),a=tu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=w+p+o,E=w+m+a,k=Kh(s,s.VERTEX_SHADER,S),P=Kh(s,s.FRAGMENT_SHADER,E);s.attachShader(g,k),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(M){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g).trim(),q=s.getShaderInfoLog(k).trim(),Z=s.getShaderInfoLog(P).trim(),fe=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(fe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,k,P);else{let pe=Qh(s,k,"vertex"),W=Qh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+z+`
`+pe+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(q===""||Z==="")&&(G=!1);G&&(M.diagnostics={runnable:fe,programLog:z,vertexShader:{log:q,prefix:p},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(k),s.deleteShader(P),R=new $s(s,g),J=H0(s,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let J;this.getAttributes=function(){return J===void 0&&C(this),J};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,N0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=k,this.fragmentShader=P,this}var j0=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}};function ev(i,e,t,n,s,r,o){let a=new Cr,l=new oc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,u=s.vertexTextures,v=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,z,q,Z){let fe=q.fog,G=Z.geometry,pe=x.isMeshStandardMaterial?q.environment:null,W=(x.isMeshStandardMaterial?t:e).get(x.envMap||pe),Ae=W&&W.mapping===ia?W.image.height:null,Re=g[x.type];x.precision!==null&&(v=s.getMaxPrecision(x.precision),v!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",v,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=j!==void 0?j.length:0,Y=0;G.morphAttributes.position!==void 0&&(Y=1),G.morphAttributes.normal!==void 0&&(Y=2),G.morphAttributes.color!==void 0&&(Y=3);let N,K,ce,le;if(Re){let yt=ri[Re];N=yt.vertexShader,K=yt.fragmentShader}else N=x.vertexShader,K=x.fragmentShader,l.update(x),ce=l.getVertexShaderID(x),le=l.getFragmentShaderID(x);let we=i.getRenderTarget(),be=Z.isInstancedMesh===!0,ye=Z.isBatchedMesh===!0,Be=!!x.map,Je=!!x.matcap,L=!!W,wt=!!x.aoMap,Ke=!!x.lightMap,Ve=!!x.bumpMap,Xe=!!x.normalMap,st=!!x.displacementMap,Ye=!!x.emissiveMap,T=!!x.metalnessMap,b=!!x.roughnessMap,H=x.anisotropy>0,se=x.clearcoat>0,ue=x.dispersion>0,te=x.iridescence>0,qe=x.sheen>0,re=x.transmission>0,ve=H&&!!x.anisotropyMap,Ue=se&&!!x.clearcoatMap,$=se&&!!x.clearcoatNormalMap,de=se&&!!x.clearcoatRoughnessMap,Ne=te&&!!x.iridescenceMap,Te=te&&!!x.iridescenceThicknessMap,_e=qe&&!!x.sheenColorMap,Ze=qe&&!!x.sheenRoughnessMap,Me=!!x.specularMap,lt=!!x.specularColorMap,F=!!x.specularIntensityMap,Pe=re&&!!x.transmissionMap,ee=re&&!!x.thicknessMap,B=!!x.gradientMap,Q=!!x.alphaMap,ae=x.alphaTest>0,ke=!!x.alphaHash,ze=!!x.extensions,rt=Hi;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(rt=i.toneMapping);let it={shaderID:Re,shaderType:x.type,shaderName:x.name,vertexShader:N,fragmentShader:K,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:v,batching:ye,batchingColor:ye&&Z._colorsTexture!==null,instancing:be,instancingColor:be&&Z.instanceColor!==null,instancingMorph:be&&Z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:$i,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Je,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:Ae,aoMap:wt,lightMap:Ke,bumpMap:Ve,normalMap:Xe,displacementMap:u&&st,emissiveMap:Ye,normalMapObjectSpace:Xe&&x.normalMapType===nf,normalMapTangentSpace:Xe&&x.normalMapType===tf,metalnessMap:T,roughnessMap:b,anisotropy:H,anisotropyMap:ve,clearcoat:se,clearcoatMap:Ue,clearcoatNormalMap:$,clearcoatRoughnessMap:de,dispersion:ue,iridescence:te,iridescenceMap:Ne,iridescenceThicknessMap:Te,sheen:qe,sheenColorMap:_e,sheenRoughnessMap:Ze,specularMap:Me,specularColorMap:lt,specularIntensityMap:F,transmission:re,transmissionMap:Pe,thicknessMap:ee,gradientMap:B,opaque:x.transparent===!1&&x.blending===Xn&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:ae,alphaHash:ke,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:wt&&p(x.aoMap.channel),lightMapUv:Ke&&p(x.lightMap.channel),bumpMapUv:Ve&&p(x.bumpMap.channel),normalMapUv:Xe&&p(x.normalMap.channel),displacementMapUv:st&&p(x.displacementMap.channel),emissiveMapUv:Ye&&p(x.emissiveMap.channel),metalnessMapUv:T&&p(x.metalnessMap.channel),roughnessMapUv:b&&p(x.roughnessMap.channel),anisotropyMapUv:ve&&p(x.anisotropyMap.channel),clearcoatMapUv:Ue&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:$&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&p(x.sheenRoughnessMap.channel),specularMapUv:Me&&p(x.specularMap.channel),specularColorMapUv:lt&&p(x.specularColorMap.channel),specularIntensityMapUv:F&&p(x.specularIntensityMap.channel),transmissionMapUv:Pe&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:Q&&p(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Xe||H),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!G.attributes.uv&&(Be||Q),fog:!!fe,useFog:x.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:Z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Y,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qn,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function w(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)M.push(z),M.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(S(M,x),E(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function S(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function E(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),x.push(a.mask)}function k(x){let M=g[x.type],z;if(M){let q=ri[M];z=Yi.clone(q.uniforms)}else z=x.uniforms;return z}function P(x,M){let z;for(let q=0,Z=h.length;q<Z;q++){let fe=h[q];if(fe.cacheKey===M){z=fe,++z.usedTimes;break}}return z===void 0&&(z=new Q0(i,M,x,r),h.push(z)),z}function C(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function J(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:k,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:J}}function tv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function su(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,u,v,g,p){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=g,m.group=p),e++,m}function a(f,d,u,v,g,p){let m=o(f,d,u,v,g,p);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):t.push(m)}function l(f,d,u,v,g,p){let m=o(f,d,u,v,g,p);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||nv),n.length>1&&n.sort(d||iu),s.length>1&&s.sort(d||iu)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function iv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new su,i.set(n,[o])):s>=r.length?(o=new su,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ee};break;case"SpotLight":t={position:new D,direction:new D,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ov=0;function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lv(i){let e=new sv,t=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ht,o=new Ht;function a(c){let h=0,f=0,d=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let u=0,v=0,g=0,p=0,m=0,w=0,S=0,E=0,k=0,P=0,C=0;c.sort(av);for(let J=0,x=c.length;J<x;J++){let M=c[J],z=M.color,q=M.intensity,Z=M.distance,fe=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=z.r*q,f+=z.g*q,d+=z.b*q;else if(M.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(M.sh.coefficients[G],q);C++}else if(M.isDirectionalLight){let G=e.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let pe=M.shadow,W=t.get(M);W.shadowIntensity=pe.intensity,W.shadowBias=pe.bias,W.shadowNormalBias=pe.normalBias,W.shadowRadius=pe.radius,W.shadowMapSize=pe.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=fe,n.directionalShadowMatrix[u]=M.shadow.matrix,w++}n.directional[u]=G,u++}else if(M.isSpotLight){let G=e.get(M);G.position.setFromMatrixPosition(M.matrixWorld),G.color.copy(z).multiplyScalar(q),G.distance=Z,G.coneCos=Math.cos(M.angle),G.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),G.decay=M.decay,n.spot[g]=G;let pe=M.shadow;if(M.map&&(n.spotLightMap[k]=M.map,k++,pe.updateMatrices(M),M.castShadow&&P++),n.spotLightMatrix[g]=pe.matrix,M.castShadow){let W=t.get(M);W.shadowIntensity=pe.intensity,W.shadowBias=pe.bias,W.shadowNormalBias=pe.normalBias,W.shadowRadius=pe.radius,W.shadowMapSize=pe.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=fe,E++}g++}else if(M.isRectAreaLight){let G=e.get(M);G.color.copy(z).multiplyScalar(q),G.halfWidth.set(M.width*.5,0,0),G.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=G,p++}else if(M.isPointLight){let G=e.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),G.distance=M.distance,G.decay=M.decay,M.castShadow){let pe=M.shadow,W=t.get(M);W.shadowIntensity=pe.intensity,W.shadowBias=pe.bias,W.shadowNormalBias=pe.normalBias,W.shadowRadius=pe.radius,W.shadowMapSize=pe.mapSize,W.shadowCameraNear=pe.camera.near,W.shadowCameraFar=pe.camera.far,n.pointShadow[v]=W,n.pointShadowMap[v]=fe,n.pointShadowMatrix[v]=M.shadow.matrix,S++}n.point[v]=G,v++}else if(M.isHemisphereLight){let G=e.get(M);G.skyColor.copy(M.color).multiplyScalar(q),G.groundColor.copy(M.groundColor).multiplyScalar(q),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==u||R.pointLength!==v||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==E||R.numSpotMaps!==k||R.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+k-P,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,R.directionalLength=u,R.pointLength=v,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=E,R.numSpotMaps=k,R.numLightProbes=C,n.version=ov++)}function l(c,h){let f=0,d=0,u=0,v=0,g=0,p=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let S=c[m];if(S.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(S.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function ru(i){let e=new lv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ru(i),e.set(s,[a])):r>=o.length?(a=new ru(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lc=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,e,t){let n=new ko,s=new tt,r=new tt,o=new Zt,a=new lc({depthPacking:ef}),l=new cc,c={},h=t.maxTextureSize,f={[Vi]:Rn,[Rn]:Vi,[Qn]:Qn},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let v=new kt;v.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pn(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let m=this.type;this.render=function(P,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let J=i.getRenderTarget(),x=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),z=i.state;z.setBlending(oi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=m!==vi&&this.type===vi,Z=m===vi&&this.type!==vi;for(let fe=0,G=P.length;fe<G;fe++){let pe=P[fe],W=pe.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Ae=W.getFrameExtents();if(s.multiply(Ae),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ae.x),s.x=r.x*Ae.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ae.y),s.y=r.y*Ae.y,W.mapSize.y=r.y)),W.map===null||q===!0||Z===!0){let j=this.type!==vi?{minFilter:Wn,magFilter:Wn}:{};W.map!==null&&W.map.dispose(),W.map=new Sn(s.x,s.y,j),W.map.texture.name=pe.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Re=W.getViewportCount();for(let j=0;j<Re;j++){let ne=W.getViewport(j);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),z.viewport(o),W.updateMatrices(pe,j),n=W.getFrustum(),E(C,R,W.camera,pe,this.type)}W.isPointLightShadow!==!0&&this.type===vi&&w(W,R),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(J,x,M)};function w(P,C){let R=e.update(g);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,g,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(C,null,R,u,g,null)}function S(P,C,R,J){let x=null,M=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(M!==void 0)x=M;else if(x=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=x.uuid,q=C.uuid,Z=c[z];Z===void 0&&(Z={},c[z]=Z);let fe=Z[q];fe===void 0&&(fe=x.clone(),Z[q]=fe,C.addEventListener("dispose",k)),x=fe}if(x.visible=C.visible,x.wireframe=C.wireframe,J===vi?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:f[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=i.properties.get(x);z.light=R}return x}function E(P,C,R,J,x){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===vi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let q=e.update(P),Z=P.material;if(Array.isArray(Z)){let fe=q.groups;for(let G=0,pe=fe.length;G<pe;G++){let W=fe[G],Ae=Z[W.materialIndex];if(Ae&&Ae.visible){let Re=S(P,Ae,J,x);P.onBeforeShadow(i,P,C,R,q,Re,W),i.renderBufferDirect(R,null,q,Re,P,W),P.onAfterShadow(i,P,C,R,q,Re,W)}}}else if(Z.visible){let fe=S(P,Z,J,x);P.onBeforeShadow(i,P,C,R,q,fe,null),i.renderBufferDirect(R,null,q,fe,P,null),P.onAfterShadow(i,P,C,R,q,fe,null)}}let z=P.children;for(let q=0,Z=z.length;q<Z;q++)E(z[q],C,R,J,x)}function k(P){P.target.removeEventListener("dispose",k);for(let R in c){let J=c[R],x=P.target.uuid;x in J&&(J[x].dispose(),delete J[x])}}}var fv={[dl]:fl,[pl]:vl,[ml]:xl,[Ys]:gl,[fl]:dl,[vl]:pl,[xl]:ml,[gl]:Ys};function pv(i){function e(){let F=!1,Pe=new Zt,ee=null,B=new Zt(0,0,0,0);return{setMask:function(Q){ee!==Q&&!F&&(i.colorMask(Q,Q,Q,Q),ee=Q)},setLocked:function(Q){F=Q},setClear:function(Q,ae,ke,ze,rt){rt===!0&&(Q*=ze,ae*=ze,ke*=ze),Pe.set(Q,ae,ke,ze),B.equals(Pe)===!1&&(i.clearColor(Q,ae,ke,ze),B.copy(Pe))},reset:function(){F=!1,ee=null,B.set(-1,0,0,0)}}}function t(){let F=!1,Pe=!1,ee=null,B=null,Q=null;return{setReversed:function(ae){Pe=ae},setTest:function(ae){ae?ce(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ae){ee!==ae&&!F&&(i.depthMask(ae),ee=ae)},setFunc:function(ae){if(Pe&&(ae=fv[ae]),B!==ae){switch(ae){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=ae}},setLocked:function(ae){F=ae},setClear:function(ae){Q!==ae&&(i.clearDepth(ae),Q=ae)},reset:function(){F=!1,ee=null,B=null,Q=null}}}function n(){let F=!1,Pe=null,ee=null,B=null,Q=null,ae=null,ke=null,ze=null,rt=null;return{setTest:function(it){F||(it?ce(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(it){Pe!==it&&!F&&(i.stencilMask(it),Pe=it)},setFunc:function(it,yt,Xt){(ee!==it||B!==yt||Q!==Xt)&&(i.stencilFunc(it,yt,Xt),ee=it,B=yt,Q=Xt)},setOp:function(it,yt,Xt){(ae!==it||ke!==yt||ze!==Xt)&&(i.stencilOp(it,yt,Xt),ae=it,ke=yt,ze=Xt)},setLocked:function(it){F=it},setClear:function(it){rt!==it&&(i.clearStencil(it),rt=it)},reset:function(){F=!1,Pe=null,ee=null,B=null,Q=null,ae=null,ke=null,ze=null,rt=null}}}let s=new e,r=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,d=[],u=null,v=!1,g=null,p=null,m=null,w=null,S=null,E=null,k=null,P=new Ee(0,0,0),C=0,R=!1,J=null,x=null,M=null,z=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),fe=!1,G=0,pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(pe)[1]),fe=G>=1):pe.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),fe=G>=2);let W=null,Ae={},Re=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),ne=new Zt().fromArray(Re),Y=new Zt().fromArray(j);function N(F,Pe,ee,B){let Q=new Uint8Array(4),ae=i.createTexture();i.bindTexture(F,ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ee;ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(Pe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return ae}let K={};K[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),r.setFunc(Ys),Ke(!1),Ve(dh),ce(i.CULL_FACE),L(oi);function ce(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function le(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function we(F,Pe){return h[F]!==Pe?(i.bindFramebuffer(F,Pe),h[F]=Pe,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function be(F,Pe){let ee=d,B=!1;if(F){ee=f.get(Pe),ee===void 0&&(ee=[],f.set(Pe,ee));let Q=F.textures;if(ee.length!==Q.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,ke=Q.length;ae<ke;ae++)ee[ae]=i.COLOR_ATTACHMENT0+ae;ee.length=Q.length,B=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,B=!0);B&&i.drawBuffers(ee)}function ye(F){return u!==F?(i.useProgram(F),u=F,!0):!1}let Be={[cs]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};Be[Dd]=i.MIN,Be[Ud]=i.MAX;let Je={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,Pe,ee,B,Q,ae,ke,ze,rt,it){if(F===oi){v===!0&&(le(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),F!==Pd){if(F!==g||it!==R){if((p!==cs||S!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,S=cs),it)switch(F){case Xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,w=null,E=null,k=null,P.set(0,0,0),C=0,g=F,R=it}return}Q=Q||Pe,ae=ae||ee,ke=ke||B,(Pe!==p||Q!==S)&&(i.blendEquationSeparate(Be[Pe],Be[Q]),p=Pe,S=Q),(ee!==m||B!==w||ae!==E||ke!==k)&&(i.blendFuncSeparate(Je[ee],Je[B],Je[ae],Je[ke]),m=ee,w=B,E=ae,k=ke),(ze.equals(P)===!1||rt!==C)&&(i.blendColor(ze.r,ze.g,ze.b,rt),P.copy(ze),C=rt),g=F,R=!1}function wt(F,Pe){F.side===Qn?le(i.CULL_FACE):ce(i.CULL_FACE);let ee=F.side===Rn;Pe&&(ee=!ee),Ke(ee),F.blending===Xn&&F.transparent===!1?L(oi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let B=F.stencilWrite;o.setTest(B),B&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),st(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(F){J!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),J=F)}function Ve(F){F!==Cd?(ce(i.CULL_FACE),F!==x&&(F===dh?i.cullFace(i.BACK):F===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),x=F}function Xe(F){F!==M&&(fe&&i.lineWidth(F),M=F)}function st(F,Pe,ee){F?(ce(i.POLYGON_OFFSET_FILL),(z!==Pe||q!==ee)&&(i.polygonOffset(Pe,ee),z=Pe,q=ee)):le(i.POLYGON_OFFSET_FILL)}function Ye(F){F?ce(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+Z-1),W!==F&&(i.activeTexture(F),W=F)}function b(F,Pe,ee){ee===void 0&&(W===null?ee=i.TEXTURE0+Z-1:ee=W);let B=Ae[ee];B===void 0&&(B={type:void 0,texture:void 0},Ae[ee]=B),(B.type!==F||B.texture!==Pe)&&(W!==ee&&(i.activeTexture(ee),W=ee),i.bindTexture(F,Pe||K[F]),B.type=F,B.texture=Pe)}function H(){let F=Ae[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qe(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(F){ne.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function _e(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Ze(F,Pe){let ee=l.get(Pe);ee===void 0&&(ee=new WeakMap,l.set(Pe,ee));let B=ee.get(F);B===void 0&&(B=i.getUniformBlockIndex(Pe,F.name),ee.set(F,B))}function Me(F,Pe){let B=l.get(Pe).get(F);a.get(Pe)!==B&&(i.uniformBlockBinding(Pe,B,F.__bindingPointIndex),a.set(Pe,B))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},W=null,Ae={},h={},f=new WeakMap,d=[],u=null,v=!1,g=null,p=null,m=null,w=null,S=null,E=null,k=null,P=new Ee(0,0,0),C=0,R=!1,J=null,x=null,M=null,z=null,q=null,ne.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ce,disable:le,bindFramebuffer:we,drawBuffers:be,useProgram:ye,setBlending:L,setMaterial:wt,setFlipSided:Ke,setCullFace:Ve,setLineWidth:Xe,setPolygonOffset:st,setScissorTest:Ye,activeTexture:T,bindTexture:b,unbindTexture:H,compressedTexImage2D:se,compressedTexImage3D:ue,texImage2D:de,texImage3D:Ne,updateUBOMapping:Ze,uniformBlockBinding:Me,texStorage2D:Ue,texStorage3D:$,texSubImage2D:te,texSubImage3D:qe,compressedTexSubImage2D:re,compressedTexSubImage3D:ve,scissor:Te,viewport:_e,reset:lt}}function ou(i,e,t,n){let s=mv(n);switch(t){case wu:return i*e;case Tu:return i*e;case Au:return i*e*2;case Cu:return i*e/s.components*s.byteLength;case Fc:return i*e/s.components*s.byteLength;case Ru:return i*e*2/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case Bc:return i*e*4/s.components*s.byteLength;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Al:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eo:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Iu:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(i){switch(i){case Mi:case bu:return{byteLength:1,components:1};case Tr:case Mu:case si:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case fs:case Lc:case _i:return{byteLength:4,components:1};case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,b){return u?new OffscreenCanvas(T,b):No("canvas")}function g(T,b,H){let se=1,ue=Ye(T);if((ue.width>H||ue.height>H)&&(se=H/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let te=Math.floor(se*ue.width),qe=Math.floor(se*ue.height);f===void 0&&(f=v(te,qe));let re=b?v(te,qe):f;return re.width=te,re.height=qe,re.getContext("2d").drawImage(T,0,0,te,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+qe+")."),re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),T;return T}function p(T){return T.generateMipmaps&&T.minFilter!==Wn&&T.minFilter!==jn}function m(T){i.generateMipmap(T)}function w(T,b,H,se,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te=b;if(b===i.RED&&(H===i.FLOAT&&(te=i.R32F),H===i.HALF_FLOAT&&(te=i.R16F),H===i.UNSIGNED_BYTE&&(te=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.R8UI),H===i.UNSIGNED_SHORT&&(te=i.R16UI),H===i.UNSIGNED_INT&&(te=i.R32UI),H===i.BYTE&&(te=i.R8I),H===i.SHORT&&(te=i.R16I),H===i.INT&&(te=i.R32I)),b===i.RG&&(H===i.FLOAT&&(te=i.RG32F),H===i.HALF_FLOAT&&(te=i.RG16F),H===i.UNSIGNED_BYTE&&(te=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RG8UI),H===i.UNSIGNED_SHORT&&(te=i.RG16UI),H===i.UNSIGNED_INT&&(te=i.RG32UI),H===i.BYTE&&(te=i.RG8I),H===i.SHORT&&(te=i.RG16I),H===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGB8UI),H===i.UNSIGNED_SHORT&&(te=i.RGB16UI),H===i.UNSIGNED_INT&&(te=i.RGB32UI),H===i.BYTE&&(te=i.RGB8I),H===i.SHORT&&(te=i.RGB16I),H===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),H===i.UNSIGNED_INT&&(te=i.RGBA32UI),H===i.BYTE&&(te=i.RGBA8I),H===i.SHORT&&(te=i.RGBA16I),H===i.INT&&(te=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),b===i.RGBA){let qe=ue?Co:Ct.getTransfer(se);H===i.FLOAT&&(te=i.RGBA32F),H===i.HALF_FLOAT&&(te=i.RGBA16F),H===i.UNSIGNED_BYTE&&(te=qe===Ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function S(T,b){let H;return T?b===null||b===fs||b===Ks?H=i.DEPTH24_STENCIL8:b===_i?H=i.DEPTH32F_STENCIL8:b===Tr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fs||b===Ks?H=i.DEPTH_COMPONENT24:b===_i?H=i.DEPTH_COMPONENT32F:b===Tr&&(H=i.DEPTH_COMPONENT16),H}function E(T,b){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Wn&&T.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function k(T){let b=T.target;b.removeEventListener("dispose",k),C(b),b.isVideoTexture&&h.delete(b)}function P(T){let b=T.target;b.removeEventListener("dispose",P),J(b)}function C(T){let b=n.get(T);if(b.__webglInit===void 0)return;let H=T.source,se=d.get(H);if(se){let ue=se[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&R(T),Object.keys(se).length===0&&d.delete(H)}n.remove(T)}function R(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let H=T.source,se=d.get(H);delete se[b.__cacheKey],o.memory.textures--}function J(T){let b=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ue=0;ue<b.__webglFramebuffer[se].length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[se][ue]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=T.textures;for(let se=0,ue=H.length;se<ue;se++){let te=n.get(H[se]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(H[se])}n.remove(T)}let x=0;function M(){x=0}function z(){let T=x;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),x+=1,T}function q(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function Z(T,b){let H=n.get(T);if(T.isVideoTexture&&Xe(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let se=T.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,T,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function fe(T,b){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Y(H,T,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function G(T,b){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Y(H,T,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function pe(T,b){let H=n.get(T);if(T.version>0&&H.__version!==T.version){N(H,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let W={[bl]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},Ae={[Wn]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Re={[sf]:i.NEVER,[hf]:i.ALWAYS,[rf]:i.LESS,[Pu]:i.LEQUAL,[of]:i.EQUAL,[cf]:i.GEQUAL,[af]:i.GREATER,[lf]:i.NOTEQUAL};function j(T,b){if(b.type===_i&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===jn||b.magFilter===Ra||b.magFilter===Wr||b.magFilter===ds||b.minFilter===jn||b.minFilter===Ra||b.minFilter===Wr||b.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,W[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==Wr&&b.minFilter!==ds||b.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(T,b){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",k));let se=b.source,ue=d.get(se);ue===void 0&&(ue={},d.set(se,ue));let te=q(b);if(te!==T.__cacheKey){ue[te]===void 0&&(ue[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ue[te].usedTimes++;let qe=ue[T.__cacheKey];qe!==void 0&&(ue[T.__cacheKey].usedTimes--,qe.usedTimes===0&&R(b)),T.__cacheKey=te,T.__webglTexture=ue[te].texture}return H}function Y(T,b,H){let se=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=i.TEXTURE_3D);let ue=ne(T,b),te=b.source;t.bindTexture(se,T.__webglTexture,i.TEXTURE0+H);let qe=n.get(te);if(te.version!==qe.__version||ue===!0){t.activeTexture(i.TEXTURE0+H);let re=Ct.getPrimaries(Ct.workingColorSpace),ve=b.colorSpace===ki?null:Ct.getPrimaries(b.colorSpace),Ue=b.colorSpace===ki||re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let $=g(b.image,!1,s.maxTextureSize);$=st(b,$);let de=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),Te=w(b.internalFormat,de,Ne,b.colorSpace,b.isVideoTexture);j(se,b);let _e,Ze=b.mipmaps,Me=b.isVideoTexture!==!0,lt=qe.__version===void 0||ue===!0,F=te.dataReady,Pe=E(b,$);if(b.isDepthTexture)Te=S(b.format===Qs,b.type),lt&&(Me?t.texStorage2D(i.TEXTURE_2D,1,Te,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,Te,$.width,$.height,0,de,Ne,null));else if(b.isDataTexture)if(Ze.length>0){Me&&lt&&t.texStorage2D(i.TEXTURE_2D,Pe,Te,Ze[0].width,Ze[0].height);for(let ee=0,B=Ze.length;ee<B;ee++)_e=Ze[ee],Me?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,_e.width,_e.height,de,Ne,_e.data):t.texImage2D(i.TEXTURE_2D,ee,Te,_e.width,_e.height,0,de,Ne,_e.data);b.generateMipmaps=!1}else Me?(lt&&t.texStorage2D(i.TEXTURE_2D,Pe,Te,$.width,$.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,de,Ne,$.data)):t.texImage2D(i.TEXTURE_2D,0,Te,$.width,$.height,0,de,Ne,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Te,Ze[0].width,Ze[0].height,$.depth);for(let ee=0,B=Ze.length;ee<B;ee++)if(_e=Ze[ee],b.format!==ti)if(de!==null)if(Me){if(F)if(b.layerUpdates.size>0){let Q=ou(_e.width,_e.height,b.format,b.type);for(let ae of b.layerUpdates){let ke=_e.data.subarray(ae*Q/_e.data.BYTES_PER_ELEMENT,(ae+1)*Q/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ae,_e.width,_e.height,1,de,ke,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,_e.width,_e.height,$.depth,de,_e.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Te,_e.width,_e.height,$.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,_e.width,_e.height,$.depth,de,Ne,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Te,_e.width,_e.height,$.depth,0,de,Ne,_e.data)}else{Me&&lt&&t.texStorage2D(i.TEXTURE_2D,Pe,Te,Ze[0].width,Ze[0].height);for(let ee=0,B=Ze.length;ee<B;ee++)_e=Ze[ee],b.format!==ti?de!==null?Me?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,_e.width,_e.height,de,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Te,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,_e.width,_e.height,de,Ne,_e.data):t.texImage2D(i.TEXTURE_2D,ee,Te,_e.width,_e.height,0,de,Ne,_e.data)}else if(b.isDataArrayTexture)if(Me){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Te,$.width,$.height,$.depth),F)if(b.layerUpdates.size>0){let ee=ou($.width,$.height,b.format,b.type);for(let B of b.layerUpdates){let Q=$.data.subarray(B*ee/$.data.BYTES_PER_ELEMENT,(B+1)*ee/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,$.width,$.height,1,de,Ne,Q)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,Ne,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,$.width,$.height,$.depth,0,de,Ne,$.data);else if(b.isData3DTexture)Me?(lt&&t.texStorage3D(i.TEXTURE_3D,Pe,Te,$.width,$.height,$.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,Ne,$.data)):t.texImage3D(i.TEXTURE_3D,0,Te,$.width,$.height,$.depth,0,de,Ne,$.data);else if(b.isFramebufferTexture){if(lt)if(Me)t.texStorage2D(i.TEXTURE_2D,Pe,Te,$.width,$.height);else{let ee=$.width,B=$.height;for(let Q=0;Q<Pe;Q++)t.texImage2D(i.TEXTURE_2D,Q,Te,ee,B,0,de,Ne,null),ee>>=1,B>>=1}}else if(Ze.length>0){if(Me&&lt){let ee=Ye(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Te,ee.width,ee.height)}for(let ee=0,B=Ze.length;ee<B;ee++)_e=Ze[ee],Me?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de,Ne,_e):t.texImage2D(i.TEXTURE_2D,ee,Te,de,Ne,_e);b.generateMipmaps=!1}else if(Me){if(lt){let ee=Ye($);t.texStorage2D(i.TEXTURE_2D,Pe,Te,ee.width,ee.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ne,$)}else t.texImage2D(i.TEXTURE_2D,0,Te,de,Ne,$);p(b)&&m(se),qe.__version=te.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function N(T,b,H){if(b.image.length!==6)return;let se=ne(T,b),ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let te=n.get(ue);if(ue.version!==te.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let qe=Ct.getPrimaries(Ct.workingColorSpace),re=b.colorSpace===ki?null:Ct.getPrimaries(b.colorSpace),ve=b.colorSpace===ki||qe===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ue=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,de=[];for(let B=0;B<6;B++)!Ue&&!$?de[B]=g(b.image[B],!0,s.maxCubemapSize):de[B]=$?b.image[B].image:b.image[B],de[B]=st(b,de[B]);let Ne=de[0],Te=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),Ze=w(b.internalFormat,Te,_e,b.colorSpace),Me=b.isVideoTexture!==!0,lt=te.__version===void 0||se===!0,F=ue.dataReady,Pe=E(b,Ne);j(i.TEXTURE_CUBE_MAP,b);let ee;if(Ue){Me&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ze,Ne.width,Ne.height);for(let B=0;B<6;B++){ee=de[B].mipmaps;for(let Q=0;Q<ee.length;Q++){let ae=ee[Q];b.format!==ti?Te!==null?Me?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q,0,0,ae.width,ae.height,Te,ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q,Ze,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q,0,0,ae.width,ae.height,Te,_e,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q,Ze,ae.width,ae.height,0,Te,_e,ae.data)}}}else{if(ee=b.mipmaps,Me&&lt){ee.length>0&&Pe++;let B=Ye(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ze,B.width,B.height)}for(let B=0;B<6;B++)if($){Me?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,de[B].width,de[B].height,Te,_e,de[B].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ze,de[B].width,de[B].height,0,Te,_e,de[B].data);for(let Q=0;Q<ee.length;Q++){let ke=ee[Q].image[B].image;Me?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q+1,0,0,ke.width,ke.height,Te,_e,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q+1,Ze,ke.width,ke.height,0,Te,_e,ke.data)}}else{Me?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Te,_e,de[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ze,Te,_e,de[B]);for(let Q=0;Q<ee.length;Q++){let ae=ee[Q];Me?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q+1,0,0,Te,_e,ae.image[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q+1,Ze,Te,_e,ae.image[B])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),te.__version=ue.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function K(T,b,H,se,ue,te){let qe=r.convert(H.format,H.colorSpace),re=r.convert(H.type),ve=w(H.internalFormat,qe,re,H.colorSpace);if(!n.get(b).__hasExternalTextures){let $=Math.max(1,b.width>>te),de=Math.max(1,b.height>>te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,ve,$,de,b.depth,0,qe,re,null):t.texImage2D(ue,te,ve,$,de,0,qe,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ue,n.get(H).__webglTexture,0,Ke(b)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ue,n.get(H).__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let se=b.depthTexture,ue=se&&se.isDepthTexture?se.type:null,te=S(b.stencilBuffer,ue),qe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Ke(b);Ve(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,te,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,T)}else{let se=b.textures;for(let ue=0;ue<se.length;ue++){let te=se[ue],qe=r.convert(te.format,te.colorSpace),re=r.convert(te.type),ve=w(te.internalFormat,qe,re,te.colorSpace),Ue=Ke(b);H&&Ve(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ve,b.width,b.height):Ve(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let se=n.get(b.depthTexture).__webglTexture,ue=Ke(b);if(b.depthTexture.format===Xs)Ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(b.depthTexture.format===Qs)Ve(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function we(T){let b=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let se=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=se}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");le(b.__webglFramebuffer,T)}else if(H){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[se],T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(T,b,H){let se=n.get(T);b!==void 0&&K(se.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&we(T)}function ye(T){let b=T.texture,H=n.get(T),se=n.get(b);T.addEventListener("dispose",P);let ue=T.textures,te=T.isWebGLCubeRenderTarget===!0,qe=ue.length>1;if(qe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=b.version,o.memory.textures++),te){H.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[re]=[];for(let ve=0;ve<b.mipmaps.length;ve++)H.__webglFramebuffer[re][ve]=i.createFramebuffer()}else H.__webglFramebuffer[re]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)H.__webglFramebuffer[re]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(qe)for(let re=0,ve=ue.length;re<ve;re++){let Ue=n.get(ue[re]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ve(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){let ve=ue[re];H.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[re]);let Ue=r.convert(ve.format,ve.colorSpace),$=r.convert(ve.type),de=w(ve.internalFormat,Ue,$,ve.colorSpace,T.isXRRenderTarget===!0),Ne=Ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,H.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),j(i.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)K(H.__webglFramebuffer[re][ve],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else K(H.__webglFramebuffer[re],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);p(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let re=0,ve=ue.length;re<ve;re++){let Ue=ue[re],$=n.get(Ue);t.bindTexture(i.TEXTURE_2D,$.__webglTexture),j(i.TEXTURE_2D,Ue),K(H.__webglFramebuffer,T,Ue,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),p(Ue)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,se.__webglTexture),j(re,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)K(H.__webglFramebuffer[ve],T,b,i.COLOR_ATTACHMENT0,re,ve);else K(H.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,re,0);p(b)&&m(re),t.unbindTexture()}T.depthBuffer&&we(T)}function Be(T){let b=T.textures;for(let H=0,se=b.length;H<se;H++){let ue=b[H];if(p(ue)){let te=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,qe=n.get(ue).__webglTexture;t.bindTexture(te,qe),m(te),t.unbindTexture()}}}let Je=[],L=[];function wt(T){if(T.samples>0){if(Ve(T)===!1){let b=T.textures,H=T.width,se=T.height,ue=i.COLOR_BUFFER_BIT,te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(T),re=b.length>1;if(re)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[ve]);let Ue=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,ue,i.NEAREST),l===!0&&(Je.length=0,L.length=0,Je.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Je.push(te),L.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,qe.__webglColorRenderbuffer[ve]);let Ue=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ke(T){return Math.min(s.maxSamples,T.samples)}function Ve(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xe(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function st(T,b){let H=T.colorSpace,se=T.format,ue=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==$i&&H!==ki&&(Ct.getTransfer(H)===Ot?(se!==ti||ue!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=M,this.setTexture2D=Z,this.setTexture2DArray=fe,this.setTexture3D=G,this.setTextureCube=pe,this.rebindTextures=be,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ve}function vv(i,e){function t(n,s=ki){let r,o=Ct.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===ti)return i.RGBA;if(n===Tu)return i.LUMINANCE;if(n===Au)return i.LUMINANCE_ALPHA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===Ru)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===bo||n===Mo||n===So||n===wo)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===wl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Cl)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Pl||n===Nl||n===Ll||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===ql||n===$l||n===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_n=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,v=.005;c.inputState.pinching&&d>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new On,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new zo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,v=null,g=new uc,p=t.getContextAttributes(),m=null,w=null,S=[],E=[],k=new tt,P=null,C=new Mn;C.layers.enable(1),C.viewport=new Zt;let R=new Mn;R.layers.enable(2),R.viewport=new Zt;let J=[C,R],x=new hc;x.layers.enable(1),x.layers.enable(2);let M=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=S[N];return K===void 0&&(K=new Er,S[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=S[N];return K===void 0&&(K=new Er,S[N]=K),K.getGripSpace()},this.getHand=function(N){let K=S[N];return K===void 0&&(K=new Er,S[N]=K),K.getHandSpace()};function q(N){let K=E.indexOf(N.inputSource);if(K===-1)return;let ce=S[K];ce!==void 0&&(ce.update(N.inputSource,N.frame,c||o),ce.dispatchEvent({type:N.type,data:N.inputSource}))}function Z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",fe);for(let N=0;N<S.length;N++){let K=E[N];K!==null&&(E[N]=null,S[N].disconnect(K))}M=null,z=null,g.reset(),e.setRenderTarget(m),u=null,d=null,f=null,s=null,w=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",fe),p.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Sn(u.framebufferWidth,u.framebufferHeight,{format:ti,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,ce=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?Qs:Xs,ce=p.stencil?Ks:fs);let we={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Sn(d.textureWidth,d.textureHeight,{format:ti,type:Mi,depthTexture:new Vo(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function fe(N){for(let K=0;K<N.removed.length;K++){let ce=N.removed[K],le=E.indexOf(ce);le>=0&&(E[le]=null,S[le].disconnect(ce))}for(let K=0;K<N.added.length;K++){let ce=N.added[K],le=E.indexOf(ce);if(le===-1){for(let be=0;be<S.length;be++)if(be>=E.length){E.push(ce),le=be;break}else if(E[be]===null){E[be]=ce,le=be;break}if(le===-1)break}let we=S[le];we&&we.connect(ce)}}let G=new D,pe=new D;function W(N,K,ce){G.setFromMatrixPosition(K.matrixWorld),pe.setFromMatrixPosition(ce.matrixWorld);let le=G.distanceTo(pe),we=K.projectionMatrix.elements,be=ce.projectionMatrix.elements,ye=we[14]/(we[10]-1),Be=we[14]/(we[10]+1),Je=(we[9]+1)/we[5],L=(we[9]-1)/we[5],wt=(we[8]-1)/we[0],Ke=(be[8]+1)/be[0],Ve=ye*wt,Xe=ye*Ke,st=le/(-wt+Ke),Ye=st*-wt;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ye),N.translateZ(st),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),we[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let T=ye+st,b=Be+st,H=Ve-Ye,se=Xe+(le-Ye),ue=Je*Be/b*T,te=L*Be/b*T;N.projectionMatrix.makePerspective(H,se,ue,te,T,b),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Ae(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,ce=N.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),x.near=R.near=C.near=K,x.far=R.far=C.far=ce,(M!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),M=x.near,z=x.far);let le=N.parent,we=x.cameras;Ae(x,le);for(let be=0;be<we.length;be++)Ae(we[be],le);we.length===2?W(x,C,R):x.projectionMatrix.copy(C.projectionMatrix),Re(N,x,le)};function Re(N,K,ce){ce===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(ce.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ar*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let j=null;function ne(N,K){if(h=K.getViewerPose(c||o),v=K,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let le=!1;ce.length!==x.cameras.length&&(x.cameras.length=0,le=!0);for(let be=0;be<ce.length;be++){let ye=ce[be],Be=null;if(u!==null)Be=u.getViewport(ye);else{let L=f.getViewSubImage(d,ye);Be=L.viewport,be===0&&(e.setRenderTargetTextures(w,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(w))}let Je=J[be];Je===void 0&&(Je=new Mn,Je.layers.enable(be),Je.viewport=new Zt,J[be]=Je),Je.matrix.fromArray(ye.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ye.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Be.x,Be.y,Be.width,Be.height),be===0&&(x.matrix.copy(Je.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),le===!0&&x.cameras.push(Je)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let be=f.getDepthInformation(ce[0]);be&&be.isValid&&be.texture&&g.init(e,be,s.renderState)}}for(let ce=0;ce<S.length;ce++){let le=E[ce],we=S[ce];le!==null&&we!==void 0&&we.update(le,K,c||o)}j&&j(N,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let Y=new Uu;Y.setAnimationLoop(ne),this.setAnimationLoop=function(N){j=N},this.dispose=function(){}}},as=new Si,bv=new Ht;function Mv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Du(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,S,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),S=w.envMap,E=w.envMapRotation;S&&(p.envMap.value=S,as.copy(E),as.x*=-1,as.y*=-1,as.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),p.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(as)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let E=S.program;n.uniformBlockBinding(w,E)}function c(w,S){let E=s[w.id];E===void 0&&(v(w),E=h(w),s[w.id]=E,w.addEventListener("dispose",p));let k=S.program;n.updateUBOMapping(w,k);let P=e.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let S=f();w.__bindingPointIndex=S;let E=i.createBuffer(),k=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,k,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],E=w.uniforms,k=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,C=E.length;P<C;P++){let R=Array.isArray(E[P])?E[P]:[E[P]];for(let J=0,x=R.length;J<x;J++){let M=R[J];if(u(M,P,J,k)===!0){let z=M.__offset,q=Array.isArray(M.value)?M.value:[M.value],Z=0;for(let fe=0;fe<q.length;fe++){let G=q[fe],pe=g(G);typeof G=="number"||typeof G=="boolean"?(M.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+Z,M.__data)):G.isMatrix3?(M.__data[0]=G.elements[0],M.__data[1]=G.elements[1],M.__data[2]=G.elements[2],M.__data[3]=0,M.__data[4]=G.elements[3],M.__data[5]=G.elements[4],M.__data[6]=G.elements[5],M.__data[7]=0,M.__data[8]=G.elements[6],M.__data[9]=G.elements[7],M.__data[10]=G.elements[8],M.__data[11]=0):(G.toArray(M.__data,Z),Z+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,S,E,k){let P=w.value,C=S+"_"+E;if(k[C]===void 0)return typeof P=="number"||typeof P=="boolean"?k[C]=P:k[C]=P.clone(),!0;{let R=k[C];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return k[C]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function v(w){let S=w.uniforms,E=0,k=16;for(let C=0,R=S.length;C<R;C++){let J=Array.isArray(S[C])?S[C]:[S[C]];for(let x=0,M=J.length;x<M;x++){let z=J[x],q=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,fe=q.length;Z<fe;Z++){let G=q[Z],pe=g(G),W=E%k,Ae=W%pe.boundary,Re=W+Ae;E+=Ae,Re!==0&&k-Re<pe.storage&&(E+=k-Re),z.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=pe.storage}}}let P=E%k;return P>0&&(E+=k-P),w.__size=E,w.__cache={},this}function g(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function p(w){let S=w.target;S.removeEventListener("dispose",p);let E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Go=class{constructor(e={}){let{canvas:t=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let u=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Hi,this.toneMappingExposure=1;let S=this,E=!1,k=0,P=0,C=null,R=-1,J=null,x=new Zt,M=new Zt,z=null,q=new Ee(0),Z=0,fe=t.width,G=t.height,pe=1,W=null,Ae=null,Re=new Zt(0,0,fe,G),j=new Zt(0,0,fe,G),ne=!1,Y=new ko,N=!1,K=!1,ce=new Ht,le=new Ht,we=new D,be=new Zt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Je(){return C===null?pe:1}let L=n;function wt(y,I){return t.getContext(y,I)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ac}`),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){let I="webgl2";if(L=wt(I,y),L===null)throw wt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ke,Ve,Xe,st,Ye,T,b,H,se,ue,te,qe,re,ve,Ue,$,de,Ne,Te,_e,Ze,Me,lt,F;function Pe(){Ke=new kg(L),Ke.init(),Me=new vv(L,Ke),Ve=new Lg(L,Ke,e,Me),Xe=new pv(L),Ve.reverseDepthBuffer&&Xe.buffers.depth.setReversed(!0),st=new Vg(L),Ye=new tv,T=new gv(L,Ke,Xe,Ye,Ve,Me,st),b=new Ug(S),H=new Bg(S),se=new Zf(L),lt=new Pg(L,se),ue=new zg(L,se,st,lt),te=new Wg(L,ue,se,st),Te=new Gg(L,Ve,T),$=new Dg(Ye),qe=new ev(S,b,H,Ke,Ve,lt,$),re=new Mv(S,Ye),ve=new iv,Ue=new cv(Ke),Ne=new Ig(S,b,H,Xe,te,d,l),de=new dv(S,te,Ve),F=new Sv(L,st,Ve,Xe),_e=new Ng(L,Ke,st),Ze=new Hg(L,Ke,st),st.programs=qe.programs,S.capabilities=Ve,S.extensions=Ke,S.properties=Ye,S.renderLists=ve,S.shadowMap=de,S.state=Xe,S.info=st}Pe();let ee=new dc(S,L);this.xr=ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=Ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(y){y!==void 0&&(pe=y,this.setSize(fe,G,!1))},this.getSize=function(y){return y.set(fe,G)},this.setSize=function(y,I,V=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}fe=y,G=I,t.width=Math.floor(y*pe),t.height=Math.floor(I*pe),V===!0&&(t.style.width=y+"px",t.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(fe*pe,G*pe).floor()},this.setDrawingBufferSize=function(y,I,V){fe=y,G=I,pe=V,t.width=Math.floor(y*V),t.height=Math.floor(I*V),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(x)},this.getViewport=function(y){return y.copy(Re)},this.setViewport=function(y,I,V,X){y.isVector4?Re.set(y.x,y.y,y.z,y.w):Re.set(y,I,V,X),Xe.viewport(x.copy(Re).multiplyScalar(pe).round())},this.getScissor=function(y){return y.copy(j)},this.setScissor=function(y,I,V,X){y.isVector4?j.set(y.x,y.y,y.z,y.w):j.set(y,I,V,X),Xe.scissor(M.copy(j).multiplyScalar(pe).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){Xe.setScissorTest(ne=y)},this.setOpaqueSort=function(y){W=y},this.setTransparentSort=function(y){Ae=y},this.getClearColor=function(y){return y.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(y=!0,I=!0,V=!0){let X=0;if(y){let O=!1;if(C!==null){let he=C.texture.format;O=he===Bc||he===Oc||he===Fc}if(O){let he=C.texture.type,Se=he===Mi||he===fs||he===Tr||he===Ks||he===Dc||he===Uc,Ie=Ne.getClearColor(),De=Ne.getClearAlpha(),Ge=Ie.r,Qe=Ie.g,He=Ie.b;Se?(u[0]=Ge,u[1]=Qe,u[2]=He,u[3]=De,L.clearBufferuiv(L.COLOR,0,u)):(v[0]=Ge,v[1]=Qe,v[2]=He,v[3]=De,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}I&&(X|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),ve.dispose(),Ue.dispose(),Ye.dispose(),b.dispose(),H.dispose(),te.dispose(),lt.dispose(),F.dispose(),qe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",on),ee.removeEventListener("sessionend",mn),en.stop()};function B(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=st.autoReset,I=de.enabled,V=de.autoUpdate,X=de.needsUpdate,O=de.type;Pe(),st.autoReset=y,de.enabled=I,de.autoUpdate=V,de.needsUpdate=X,de.type=O}function ae(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ke(y){let I=y.target;I.removeEventListener("dispose",ke),ze(I)}function ze(y){rt(y),Ye.remove(y)}function rt(y){let I=Ye.get(y).programs;I!==void 0&&(I.forEach(function(V){qe.releaseProgram(V)}),y.isShaderMaterial&&qe.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,V,X,O,he){I===null&&(I=ye);let Se=O.isMesh&&O.matrixWorld.determinant()<0,Ie=Ut(y,I,V,X,O);Xe.setMaterial(X,Se);let De=V.index,Ge=1;if(X.wireframe===!0){if(De=ue.getWireframeAttribute(V),De===void 0)return;Ge=2}let Qe=V.drawRange,He=V.attributes.position,nt=Qe.start*Ge,Tt=(Qe.start+Qe.count)*Ge;he!==null&&(nt=Math.max(nt,he.start*Ge),Tt=Math.min(Tt,(he.start+he.count)*Ge)),De!==null?(nt=Math.max(nt,0),Tt=Math.min(Tt,De.count)):He!=null&&(nt=Math.max(nt,0),Tt=Math.min(Tt,He.count));let St=Tt-nt;if(St<0||St===1/0)return;lt.setup(O,X,Ie,V,De);let nn,At=_e;if(De!==null&&(nn=se.get(De),At=Ze,At.setIndex(nn)),O.isMesh)X.wireframe===!0?(Xe.setLineWidth(X.wireframeLinewidth*Je()),At.setMode(L.LINES)):At.setMode(L.TRIANGLES);else if(O.isLine){let $e=X.linewidth;$e===void 0&&($e=1),Xe.setLineWidth($e*Je()),O.isLineSegments?At.setMode(L.LINES):O.isLineLoop?At.setMode(L.LINE_LOOP):At.setMode(L.LINE_STRIP)}else O.isPoints?At.setMode(L.POINTS):O.isSprite&&At.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)At.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))At.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let $e=O._multiDrawStarts,dt=O._multiDrawCounts,vt=O._multiDrawCount,gn=De?se.get(De).bytesPerElement:1,$n=Ye.get(X).currentProgram.getUniforms();for(let qt=0;qt<vt;qt++)$n.setValue(L,"_gl_DrawID",qt),At.render($e[qt]/gn,dt[qt])}else if(O.isInstancedMesh)At.renderInstances(nt,St,O.count);else if(V.isInstancedBufferGeometry){let $e=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,dt=Math.min(V.instanceCount,$e);At.renderInstances(nt,St,dt)}else At.render(nt,St)};function it(y,I,V){y.transparent===!0&&y.side===Qn&&y.forceSinglePass===!1?(y.side=Rn,y.needsUpdate=!0,Ft(y,I,V),y.side=Vi,y.needsUpdate=!0,Ft(y,I,V),y.side=Qn):Ft(y,I,V)}this.compile=function(y,I,V=null){V===null&&(V=y),p=Ue.get(V),p.init(I),w.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),y!==V&&y.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let he=O.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let Ie=he[Se];it(Ie,V,O),X.add(Ie)}else it(he,V,O),X.add(he)}),w.pop(),p=null,X},this.compileAsync=function(y,I,V=null){let X=this.compile(y,I,V);return new Promise(O=>{function he(){if(X.forEach(function(Se){Ye.get(Se).currentProgram.isReady()&&X.delete(Se)}),X.size===0){O(y);return}setTimeout(he,10)}Ke.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let yt=null;function Xt(y){yt&&yt(y)}function on(){en.stop()}function mn(){en.start()}let en=new Uu;en.setAnimationLoop(Xt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(y){yt=y,ee.setAnimationLoop(y),y===null?en.stop():en.start()},ee.addEventListener("sessionstart",on),ee.addEventListener("sessionend",mn),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(I),I=ee.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,I,C),p=Ue.get(y,w.length),p.init(I),w.push(p),le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(le),K=this.localClippingEnabled,N=$.init(this.clippingPlanes,K),g=ve.get(y,m.length),g.init(),m.push(g),ee.enabled===!0&&ee.isPresenting===!0){let he=S.xr.getDepthSensingMesh();he!==null&&cn(he,I,-1/0,S.sortObjects)}cn(y,I,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(W,Ae),Be=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Be&&Ne.addToRenderList(g,y),this.info.render.frame++,N===!0&&$.beginShadows();let V=p.state.shadowsArray;de.render(V,y,I),N===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(p.setupLights(),I.isArrayCamera){let he=I.cameras;if(O.length>0)for(let Se=0,Ie=he.length;Se<Ie;Se++){let De=he[Se];Nn(X,O,y,De)}Be&&Ne.render(y);for(let Se=0,Ie=he.length;Se<Ie;Se++){let De=he[Se];qn(g,y,De,De.viewport)}}else O.length>0&&Nn(X,O,y,I),Be&&Ne.render(y),qn(g,y,I);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),y.isScene===!0&&y.onAfterRender(S,y,I),lt.resetDefaultState(),R=-1,J=null,w.pop(),w.length>0?(p=w[w.length-1],N===!0&&$.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function cn(y,I,V,X){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Y.intersectsSprite(y)){X&&be.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);let Se=te.update(y),Ie=y.material;Ie.visible&&g.push(y,Se,Ie,V,be.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Y.intersectsObject(y))){let Se=te.update(y),Ie=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),be.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),be.copy(Se.boundingSphere.center)),be.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(Ie)){let De=Se.groups;for(let Ge=0,Qe=De.length;Ge<Qe;Ge++){let He=De[Ge],nt=Ie[He.materialIndex];nt&&nt.visible&&g.push(y,Se,nt,V,be.z,He)}}else Ie.visible&&g.push(y,Se,Ie,V,be.z,null)}}let he=y.children;for(let Se=0,Ie=he.length;Se<Ie;Se++)cn(he[Se],I,V,X)}function qn(y,I,V,X){let O=y.opaque,he=y.transmissive,Se=y.transparent;p.setupLightsView(V),N===!0&&$.setGlobalState(S.clippingPlanes,V),X&&Xe.viewport(x.copy(X)),O.length>0&&tn(O,I,V),he.length>0&&tn(he,I,V),Se.length>0&&tn(Se,I,V),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function Nn(y,I,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?si:Mi,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let he=p.state.transmissionRenderTarget[X.id],Se=X.viewport||x;he.setSize(Se.z,Se.w);let Ie=S.getRenderTarget();S.setRenderTarget(he),S.getClearColor(q),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),Be&&Ne.render(V);let De=S.toneMapping;S.toneMapping=Hi;let Ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),N===!0&&$.setGlobalState(S.clippingPlanes,X),tn(y,V,X),T.updateMultisampleRenderTarget(he),T.updateRenderTargetMipmap(he),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let He=0,nt=I.length;He<nt;He++){let Tt=I[He],St=Tt.object,nn=Tt.geometry,At=Tt.material,$e=Tt.group;if(At.side===Qn&&St.layers.test(X.layers)){let dt=At.side;At.side=Rn,At.needsUpdate=!0,Nt(St,V,X,nn,At,$e),At.side=dt,At.needsUpdate=!0,Qe=!0}}Qe===!0&&(T.updateMultisampleRenderTarget(he),T.updateRenderTargetMipmap(he))}S.setRenderTarget(Ie),S.setClearColor(q,Z),Ge!==void 0&&(X.viewport=Ge),S.toneMapping=De}function tn(y,I,V){let X=I.isScene===!0?I.overrideMaterial:null;for(let O=0,he=y.length;O<he;O++){let Se=y[O],Ie=Se.object,De=Se.geometry,Ge=X===null?Se.material:X,Qe=Se.group;Ie.layers.test(V.layers)&&Nt(Ie,I,V,De,Ge,Qe)}}function Nt(y,I,V,X,O,he){y.onBeforeRender(S,I,V,X,O,he),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(S,I,V,X,y,he),O.transparent===!0&&O.side===Qn&&O.forceSinglePass===!1?(O.side=Rn,O.needsUpdate=!0,S.renderBufferDirect(V,I,X,O,y,he),O.side=Vi,O.needsUpdate=!0,S.renderBufferDirect(V,I,X,O,y,he),O.side=Qn):S.renderBufferDirect(V,I,X,O,y,he),y.onAfterRender(S,I,V,X,O,he)}function Ft(y,I,V){I.isScene!==!0&&(I=ye);let X=Ye.get(y),O=p.state.lights,he=p.state.shadowsArray,Se=O.state.version,Ie=qe.getParameters(y,O.state,he,I,V),De=qe.getProgramCacheKey(Ie),Ge=X.programs;X.environment=y.isMeshStandardMaterial?I.environment:null,X.fog=I.fog,X.envMap=(y.isMeshStandardMaterial?H:b).get(y.envMap||X.environment),X.envMapRotation=X.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ge===void 0&&(y.addEventListener("dispose",ke),Ge=new Map,X.programs=Ge);let Qe=Ge.get(De);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===Se)return Gt(y,Ie),Qe}else Ie.uniforms=qe.getUniforms(y),y.onBeforeCompile(Ie,S),Qe=qe.acquireProgram(Ie,De),Ge.set(De,Qe),X.uniforms=Ie.uniforms;let He=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(He.clippingPlanes=$.uniform),Gt(y,Ie),X.needsLights=hn(y),X.lightsStateVersion=Se,X.needsLights&&(He.ambientLightColor.value=O.state.ambient,He.lightProbe.value=O.state.probe,He.directionalLights.value=O.state.directional,He.directionalLightShadows.value=O.state.directionalShadow,He.spotLights.value=O.state.spot,He.spotLightShadows.value=O.state.spotShadow,He.rectAreaLights.value=O.state.rectArea,He.ltc_1.value=O.state.rectAreaLTC1,He.ltc_2.value=O.state.rectAreaLTC2,He.pointLights.value=O.state.point,He.pointLightShadows.value=O.state.pointShadow,He.hemisphereLights.value=O.state.hemi,He.directionalShadowMap.value=O.state.directionalShadowMap,He.directionalShadowMatrix.value=O.state.directionalShadowMatrix,He.spotShadowMap.value=O.state.spotShadowMap,He.spotLightMatrix.value=O.state.spotLightMatrix,He.spotLightMap.value=O.state.spotLightMap,He.pointShadowMap.value=O.state.pointShadowMap,He.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Qe,X.uniformsList=null,Qe}function ci(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=$s.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Gt(y,I){let V=Ye.get(y);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Ut(y,I,V,X,O){I.isScene!==!0&&(I=ye),T.resetTextureUnits();let he=I.fog,Se=X.isMeshStandardMaterial?I.environment:null,Ie=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$i,De=(X.isMeshStandardMaterial?H:b).get(X.envMap||Se),Ge=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qe=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,Tt=!!V.morphAttributes.color,St=Hi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(St=S.toneMapping);let nn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,At=nn!==void 0?nn.length:0,$e=Ye.get(X),dt=p.state.lights;if(N===!0&&(K===!0||y!==J)){let dn=y===J&&X.id===R;$.setState(X,y,dn)}let vt=!1;X.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==dt.state.version||$e.outputColorSpace!==Ie||O.isBatchedMesh&&$e.batching===!1||!O.isBatchedMesh&&$e.batching===!0||O.isBatchedMesh&&$e.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&$e.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&$e.instancing===!1||!O.isInstancedMesh&&$e.instancing===!0||O.isSkinnedMesh&&$e.skinning===!1||!O.isSkinnedMesh&&$e.skinning===!0||O.isInstancedMesh&&$e.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&$e.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&$e.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&$e.instancingMorph===!1&&O.morphTexture!==null||$e.envMap!==De||X.fog===!0&&$e.fog!==he||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==$.numPlanes||$e.numIntersection!==$.numIntersection)||$e.vertexAlphas!==Ge||$e.vertexTangents!==Qe||$e.morphTargets!==He||$e.morphNormals!==nt||$e.morphColors!==Tt||$e.toneMapping!==St||$e.morphTargetsCount!==At)&&(vt=!0):(vt=!0,$e.__version=X.version);let gn=$e.currentProgram;vt===!0&&(gn=Ft(X,I,O));let $n=!1,qt=!1,Ti=!1,Pt=gn.getUniforms(),un=$e.uniforms;if(Xe.useProgram(gn.program)&&($n=!0,qt=!0,Ti=!0),X.id!==R&&(R=X.id,qt=!0),$n||J!==y){Ve.reverseDepthBuffer?(ce.copy(y.projectionMatrix),Rf(ce),If(ce),Pt.setValue(L,"projectionMatrix",ce)):Pt.setValue(L,"projectionMatrix",y.projectionMatrix),Pt.setValue(L,"viewMatrix",y.matrixWorldInverse);let dn=Pt.map.cameraPosition;dn!==void 0&&dn.setValue(L,we.setFromMatrixPosition(y.matrixWorld)),Ve.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,qt=!0,Ti=!0)}if(O.isSkinnedMesh){Pt.setOptional(L,O,"bindMatrix"),Pt.setOptional(L,O,"bindMatrixInverse");let dn=O.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Pt.setValue(L,"boneTexture",dn.boneTexture,T))}O.isBatchedMesh&&(Pt.setOptional(L,O,"batchingTexture"),Pt.setValue(L,"batchingTexture",O._matricesTexture,T),Pt.setOptional(L,O,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",O._indirectTexture,T),Pt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",O._colorsTexture,T));let Ki=V.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&Te.update(O,V,gn),(qt||$e.receiveShadow!==O.receiveShadow)&&($e.receiveShadow=O.receiveShadow,Pt.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=De,un.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&I.environment!==null&&(un.envMapIntensity.value=I.environmentIntensity),qt&&(Pt.setValue(L,"toneMappingExposure",S.toneMappingExposure),$e.needsLights&&Et(un,Ti),he&&X.fog===!0&&re.refreshFogUniforms(un,he),re.refreshMaterialUniforms(un,X,pe,G,p.state.transmissionRenderTarget[y.id]),$s.upload(L,ci($e),un,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($s.upload(L,ci($e),un,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(L,"center",O.center),Pt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Pt.setValue(L,"normalMatrix",O.normalMatrix),Pt.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let dn=X.uniformsGroups;for(let hi=0,mt=dn.length;hi<mt;hi++){let Wt=dn[hi];F.update(Wt,gn),F.bind(Wt,gn)}}return gn}function Et(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function hn(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(y,I,V){Ye.get(y.texture).__webglTexture=I,Ye.get(y.depthTexture).__webglTexture=V;let X=Ye.get(y);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,I){let V=Ye.get(y);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,V=0){C=y,k=I,P=V;let X=!0,O=null,he=!1,Se=!1;if(y){let De=Ye.get(y);if(De.__useDefaultFramebuffer!==void 0)Xe.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(De.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(De.__hasExternalTextures)T.rebindTextures(y,Ye.get(y.texture).__webglTexture,Ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let He=y.depthTexture;if(De.__boundDepthTexture!==He){if(He!==null&&Ye.has(He)&&(y.width!==He.image.width||y.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}let Ge=y.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);let Qe=Ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Qe[I])?O=Qe[I][V]:O=Qe[I],he=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?O=Ye.get(y).__webglMultisampledFramebuffer:Array.isArray(Qe)?O=Qe[V]:O=Qe,x.copy(y.viewport),M.copy(y.scissor),z=y.scissorTest}else x.copy(Re).multiplyScalar(pe).floor(),M.copy(j).multiplyScalar(pe).floor(),z=ne;if(Xe.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&Xe.drawBuffers(y,O),Xe.viewport(x),Xe.scissor(M),Xe.setScissorTest(z),he){let De=Ye.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,De.__webglTexture,V)}else if(Se){let De=Ye.get(y.texture),Ge=I||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,V||0,Ge)}R=-1},this.readRenderTargetPixels=function(y,I,V,X,O,he,Se){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){Xe.bindFramebuffer(L.FRAMEBUFFER,Ie);try{let De=y.texture,Ge=De.format,Qe=De.type;if(!Ve.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-X&&V>=0&&V<=y.height-O&&L.readPixels(I,V,X,O,Me.convert(Ge),Me.convert(Qe),he)}finally{let De=C!==null?Ye.get(C).__webglFramebuffer:null;Xe.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,I,V,X,O,he,Se){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){let De=y.texture,Ge=De.format,Qe=De.type;if(!Ve.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-X&&V>=0&&V<=y.height-O){Xe.bindFramebuffer(L.FRAMEBUFFER,Ie);let He=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,He),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(I,V,X,O,Me.convert(Ge),Me.convert(Qe),0);let nt=C!==null?Ye.get(C).__webglFramebuffer:null;Xe.bindFramebuffer(L.FRAMEBUFFER,nt);let Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cf(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,He),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(He),L.deleteSync(Tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,V=0){y.isTexture!==!0&&(To("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1]);let X=Math.pow(2,-V),O=Math.floor(y.image.width*X),he=Math.floor(y.image.height*X),Se=I!==null?I.x:0,Ie=I!==null?I.y:0;T.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Se,Ie,O,he),Xe.unbindTexture()},this.copyTextureToTexture=function(y,I,V=null,X=null,O=0){y.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,y=arguments[1],I=arguments[2],O=arguments[3]||0,V=null);let he,Se,Ie,De,Ge,Qe;V!==null?(he=V.max.x-V.min.x,Se=V.max.y-V.min.y,Ie=V.min.x,De=V.min.y):(he=y.image.width,Se=y.image.height,Ie=0,De=0),X!==null?(Ge=X.x,Qe=X.y):(Ge=0,Qe=0);let He=Me.convert(I.format),nt=Me.convert(I.type);T.setTexture2D(I,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Tt=L.getParameter(L.UNPACK_ROW_LENGTH),St=L.getParameter(L.UNPACK_IMAGE_HEIGHT),nn=L.getParameter(L.UNPACK_SKIP_PIXELS),At=L.getParameter(L.UNPACK_SKIP_ROWS),$e=L.getParameter(L.UNPACK_SKIP_IMAGES),dt=y.isCompressedTexture?y.mipmaps[O]:y.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Ge,Qe,he,Se,He,nt,dt.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Ge,Qe,dt.width,dt.height,He,dt.data):L.texSubImage2D(L.TEXTURE_2D,O,Ge,Qe,he,Se,He,nt,dt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,At),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$e),O===0&&I.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Xe.unbindTexture()},this.copyTextureToTexture3D=function(y,I,V=null,X=null,O=0){y.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,y=arguments[2],I=arguments[3],O=arguments[4]||0);let he,Se,Ie,De,Ge,Qe,He,nt,Tt,St=y.isCompressedTexture?y.mipmaps[O]:y.image;V!==null?(he=V.max.x-V.min.x,Se=V.max.y-V.min.y,Ie=V.max.z-V.min.z,De=V.min.x,Ge=V.min.y,Qe=V.min.z):(he=St.width,Se=St.height,Ie=St.depth,De=0,Ge=0,Qe=0),X!==null?(He=X.x,nt=X.y,Tt=X.z):(He=0,nt=0,Tt=0);let nn=Me.convert(I.format),At=Me.convert(I.type),$e;if(I.isData3DTexture)T.setTexture3D(I,0),$e=L.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)T.setTexture2DArray(I,0),$e=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let dt=L.getParameter(L.UNPACK_ROW_LENGTH),vt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),gn=L.getParameter(L.UNPACK_SKIP_PIXELS),$n=L.getParameter(L.UNPACK_SKIP_ROWS),qt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe),y.isDataTexture||y.isData3DTexture?L.texSubImage3D($e,O,He,nt,Tt,he,Se,Ie,nn,At,St.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D($e,O,He,nt,Tt,he,Se,Ie,nn,St.data):L.texSubImage3D($e,O,He,nt,Tt,he,Se,Ie,nn,At,St),L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,$n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qt),O===0&&I.generateMipmaps&&L.generateMipmap($e),Xe.unbindTexture()},this.initRenderTarget=function(y){Ye.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Xe.unbindTexture()},this.resetState=function(){k=0,P=0,C=null,Xe.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===kc?"display-p3":"srgb",t.unpackColorSpace=Ct.workingColorSpace===sa?"display-p3":"srgb"}},Wo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xo=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new D,qo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xi=class extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zs,xr=new D,Hs=new D,Vs=new D,Gs=new tt,_r=new tt,zu=new Ht,uo=new D,yr=new D,fo=new D,au=new tt,sl=new tt,lu=new tt,gs=class extends In{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fc(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new qo(n,3,0,!1)),zs.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new tt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),zu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;po(uo.set(-.5,-.5,0),Vs,o,Hs,s,r),po(yr.set(.5,-.5,0),Vs,o,Hs,s,r),po(fo.set(.5,.5,0),Vs,o,Hs,s,r),au.set(0,0),sl.set(1,0),lu.set(1,1);let a=e.ray.intersectTriangle(uo,yr,fo,!1,xr);if(a===null&&(po(yr.set(-.5,.5,0),Vs,o,Hs,s,r),sl.set(0,1),a=e.ray.intersectTriangle(uo,fo,yr,!1,xr),a===null))return;let l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:zi.getInterpolation(xr,uo,yr,fo,au,sl,lu,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function po(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Gs.x-s*Gs.y,_r.y=s*Gs.x+r*Gs.y):_r.copy(Gs),i.copy(e),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(zu)}var ni=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new D,Yo=new D,cu=new Ht,br=new js,mo=new ms,rl=new D,hu=new D,vs=class extends In{constructor(e=new kt,t=new ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$o.fromBufferAttribute(t,s-1),Yo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$o.distanceTo(Yo);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;cu.copy(s).invert(),br.copy(e.ray).applyMatrix4(cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=u,p=v-1;g<p;g+=c){let m=h.getX(g),w=h.getX(g+1),S=go(this,e,br,l,m,w);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(v-1),p=h.getX(u),m=go(this,e,br,l,g,p);m&&t.push(m)}}else{let u=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let g=u,p=v-1;g<p;g+=c){let m=go(this,e,br,l,g,g+1);m&&t.push(m)}if(this.isLineLoop){let g=go(this,e,br,l,v-1,u);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function go(i,e,t,n,s,r){let o=i.geometry.attributes.position;if($o.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,r),t.distanceSqToSegment($o,Yo,rl,hu)>n)return;rl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:hu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var uu=new D,du=new D,qi=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uu.fromBufferAttribute(t,s),du.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uu.distanceTo(du);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pc=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fu=new Ht,mc=new js,vo=new ms,xo=new D,Jo=class extends In{constructor(e=new kt,t=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;fu.copy(s).invert(),mc.copy(e.ray).applyMatrix4(fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let v=d,g=u;v<g;v++){let p=c.getX(v);xo.fromBufferAttribute(f,p),pu(xo,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let v=d,g=u;v<g;v++)xo.fromBufferAttribute(f,v),pu(xo,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pu(i,e,t,n,s,r,o){let a=mc.distanceSqToPoint(i);if(a<t){let l=new D;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var tr=class extends On{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ko=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new tt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,l=new Ht;for(let u=0;u<=e;u++){let v=u/e;s[u]=this.getTangentAt(v,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(fn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,v))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(fn(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],u*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Vc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var _o=new D,ol=new Vc,al=new Vc,ll=new Vc,Pn=class extends Ko{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_o.subVectors(s[0],s[1]).add(s[0]),c=_o);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_o),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),ol.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,v,g,p),al.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,v,g,p),ll.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,v,g,p)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),al.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ll.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(ol.calc(l),al.calc(l),ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wv(i,e){let t=1-i;return t*t*t*e}function Ev(i,e){let t=1-i;return 3*t*t*i*e}function Tv(i,e){return 3*(1-i)*i*i*e}function Av(i,e){return i*i*i*e}function cl(i,e,t,n,s){return wv(i,e)+Ev(i,t)+Tv(i,n)+Av(i,s)}var Pr=class extends Ko{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cl(e,s.x,r.x,o.x,a.x),cl(e,s.y,r.y,o.y,a.y),cl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Qo=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,d=new D,u=[],v=[],g=[],p=[];for(let m=0;m<=n;m++){let w=[],S=m/n,E=0;m===0&&o===0?E=.5/t:m===n&&l===Math.PI&&(E=-.5/t);for(let k=0;k<=t;k++){let P=k/t;f.x=-e*Math.cos(s+P*r)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(s+P*r)*Math.sin(o+S*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(P+E,1-S),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let S=h[m][w+1],E=h[m][w],k=h[m+1][w],P=h[m+1][w+1];(m!==0||o>0)&&u.push(S,E,P),(m!==n-1||l<Math.PI)&&u.push(E,k,P)}this.setIndex(u),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jo=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function yo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=e,a=2*t-n;break;case vh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=e,l=2*n-t;break;case vh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,v=(n-t)/(s-t),g=v*v,p=g*v,m=-d*p+2*d*g-d*v,w=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*v+1,S=(-1-u)*p+(1.5+u)*g+.5*v,E=u*p-u*g;for(let k=0;k!==a;++k)r[k]=m*o[h+k]+w*o[c+k]+S*o[l+k]+E*o[f+k];return r}},vc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},xc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let v=0;v!==n;++v){let g=t[f+v];if(g!==t[d+v]||g!==t[u+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Zl;var xs=class extends ii{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ao;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends ii{};_c.prototype.ValueTypeName="color";var yc=class extends ii{};yc.prototype.ValueTypeName="number";var bc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends ii{InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ii{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ao;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends ii{};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],v=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null}}},Rv=new Sc,wc=class{constructor(e){this.manager=e!==void 0?e:Rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=mu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function mu(){return performance.now()}var Gc="\\[\\]\\.:\\/",Iv=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",Pv="[^"+Gc.replace("\\.","")+"]",Nv=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Lv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Fv=new RegExp("^"+Nv+Lv+Dv+Uv+"$"),Ov=["material","materials","bones","map"],Ec=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iv,"")}static parseTrackName(e){let t=Fv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Ec;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var gu=new Ht,na=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(e,t=!0,n=[]){return Tc(e,this,n,t),n.sort(vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tc(e[s],this,n,t);return n.sort(vu),n}};function vu(i,e){return i.distance-e.distance}function Tc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tc(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);var oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bv=new Ir(-1,1,1,-1,0,1),Xc=class extends kt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},kv=new Xc,Zi=class{constructor(e){this._mesh=new pn(kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var sr=class extends Bn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Zi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Lr=class extends Bn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},aa=class extends Bn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var la=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new tt);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sr(oa),this.copyPass.material.blending=oi,this.clock=new ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lr!==void 0&&(o instanceof Lr?n=!0:o instanceof aa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ca=class extends Bn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Hu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rr=class i extends Bn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new tt(e.x,e.y):new tt(256,256),this.clearColor=new Ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,o,{type:si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Sn(r,o,{type:si});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Sn(r,o,{type:si});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Hu;this.highPassUniforms=Yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=oa;this.copyUniforms=Yi.clone(h.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Jt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ee,this.oldClearAlpha=1,this.basic=new ai,this.fsQuad=new Zi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rr.BlurDirectionX=new tt(1,0);rr.BlurDirectionY=new tt(0,1);var Vu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ha=class extends Bn{constructor(){super();let e=Vu;this.uniforms=Yi.clone(e.uniforms),this.material=new jo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Ji(i,e,t){let n=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function qc(i){return i*i*i*(i*(i*6-15)+10)}function bs(i,e,t){return i+(e-i)*t}function jt(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),o=i-n,a=e-s,l=t-r,c=qc(o),h=qc(a),f=qc(l),d=Ji(n,s,r)*2-1,u=Ji(n+1,s,r)*2-1,v=Ji(n,s+1,r)*2-1,g=Ji(n+1,s+1,r)*2-1,p=Ji(n,s,r+1)*2-1,m=Ji(n+1,s,r+1)*2-1,w=Ji(n,s+1,r+1)*2-1,S=Ji(n+1,s+1,r+1)*2-1;return bs(bs(bs(d,u,c),bs(v,g,c),h),bs(bs(p,m,c),bs(w,S,c),h),f)}function ln(i,e,t,n=4){let s=0,r=.5,o=1,a=0;for(let l=0;l<n;l++)s+=jt(i*o,e*o,t*o)*r,a+=r,r*=.5,o*=2.04;return s/Math.max(1e-6,a)}function Dr(i,e,t){let s=(u,v,g)=>ln(u,v,g,3),r=(u,v,g)=>ln(u+31.4,v+17.2,g-9.7,3),o=(u,v,g)=>ln(u-19.8,v+43.1,g+22.5,3),a=(o(i,e+.015,t)-o(i,e-.015,t))/.03,l=(r(i,e,t+.015)-r(i,e,t-.015))/(2*.015),c=(s(i,e,t+.015)-s(i,e,t-.015))/(2*.015),h=(o(i+.015,e,t)-o(i-.015,e,t))/(2*.015),f=(r(i+.015,e,t)-r(i-.015,e,t))/(2*.015),d=(s(i,e+.015,t)-s(i,e-.015,t))/(2*.015);return[a-l,c-h,f-d]}function Ms(i,e=256){let t=document.createElement("canvas");t.width=e,t.height=e;let n=t.getContext("2d"),s=n.createImageData(e,e),r=s.data,o=i*13.37%97,a=i*7.91%83,l=i*3.17%41;for(let h=0;h<e;h++){let f=h/(e-1)*2-1;for(let d=0;d<e;d++){let u=d/(e-1)*2-1,v=Math.hypot(u,f),g=(h*e+d)*4;if(v>=1){r[g]=255,r[g+1]=255,r[g+2]=255,r[g+3]=0;continue}let p=Math.max(0,Math.min(1,(1-v)/.55)),m=p*p*(3-2*p),w=Math.exp(-v*v*3.1)*m,S=u*2.4+o,E=f*2.4+a,k=ln(S,E,l,3)*.75,P=ln(S+5.2,E-3.7,l+1.9,3)*.75,C=ln(S+k,E+P,l+4.3,5)*.5+.5,R=Math.max(0,Math.min(1,Math.pow(C,1.35)*w*1.45)),J=Math.round(215+40*C);r[g]=J,r[g+1]=J,r[g+2]=J,r[g+3]=Math.round(R*255)}}n.putImageData(s,0,0);let c=new tr(t);return c.colorSpace=Cn,c.needsUpdate=!0,c}var ua=`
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
`;var zv=`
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

${ua}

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
`,Hv=`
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
`;function kn(i,e=Math.min(window.devicePixelRatio||1,1.75),t=Jt){let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i*3),c=new Float32Array(i),h=new Float32Array(i),f=new Float32Array(i);o.fill(1);for(let g=0;g<i;g++)a[g]=(g*2654435761>>>0)/4294967296*Math.PI*2;let d=new kt;d.setAttribute("position",new Dt(n,3)),d.setAttribute("aColor",new Dt(s,3)),d.setAttribute("aSize",new Dt(r,1)),d.setAttribute("aAlpha",new Dt(o,1)),d.setAttribute("aPhase",new Dt(a,1)),d.setAttribute("aFlowDir",new Dt(l,3)),d.setAttribute("aFlowRange",new Dt(c,1)),d.setAttribute("aFlowRate",new Dt(h,1)),d.setAttribute("aFlowOffset",new Dt(f,1));let u=new Vt({vertexShader:zv,fragmentShader:Hv,uniforms:{uOpacity:{value:1},uPixelRatio:{value:e},uTime:{value:0},uNoiseAmp:{value:0},uNoiseFreq:{value:.015},uFocusDist:{value:900},uDofStrength:{value:1},uDepthFade:{value:1},uCoreBoost:{value:1.35},uFlowAxis:{value:new D},uFlowSpeed:{value:0}},transparent:!0,depthWrite:!1,blending:t});return{points:new Jo(d,u),positions:n,colors:s,sizes:r,alphas:o,phases:a,flowDirs:l,flowRanges:c,flowRates:h,flowOffsets:f,material:u}}var Vv=`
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

${ua}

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
`,Gv=`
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
`;function or(i,e={}){let t=[],n=[],s=[],r=[],o=[],a=[],l=[];i.forEach((g,p)=>{if(g.points.length<2)return;let m=g.phase??p*.61803398875%1,w=g.speed??1,S=g.alpha??.4;for(let E=0;E<g.points.length-1;E++){let k=E/(g.points.length-1),P=(E+1)/(g.points.length-1),C=g.points[E],R=g.points[E+1],J=g.freeTip?Math.pow(k,1.35):Math.pow(Math.sin(Math.PI*k),.72),x=g.freeTip?Math.pow(P,1.35):Math.pow(Math.sin(Math.PI*P),.72);t.push(C.x,C.y,C.z,R.x,R.y,R.z),n.push(g.color.r,g.color.g,g.color.b,g.color.r,g.color.g,g.color.b),s.push(k,P),r.push(m,m),o.push(w,w),a.push(S,S),l.push(J,x)}});let c=new kt;c.setAttribute("position",new Rt(t,3)),c.setAttribute("aColor",new Rt(n,3)),c.setAttribute("aT",new Rt(s,1)),c.setAttribute("aPhase",new Rt(r,1)),c.setAttribute("aSpeed",new Rt(o,1)),c.setAttribute("aAlpha",new Rt(a,1)),c.setAttribute("aMotion",new Rt(l,1));let h=e.opacity??1,f=new Vt({vertexShader:Vv,fragmentShader:Gv,uniforms:{uTime:{value:0},uNoiseAmp:{value:e.noiseAmp??.06},uNoiseFreq:{value:e.noiseFreq??1.5},uOpacity:{value:h}},transparent:!0,depthWrite:!1,blending:Jt}),d=new qi(c,f);d.frustumCulled=!1;let u=1,v=1;return{lines:d,material:f,setHighlight(g){u=It.clamp(g,.05,1.5)},tick(g){v+=(u-v)*.09,f.uniforms.uTime.value=g,f.uniforms.uOpacity.value=h*v}}}function Wv(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ar(i){let e=i()*2-1,t=i()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return new D(n*Math.cos(t),n*Math.sin(t),e)}function $c(i,e){let t=i.x*1,n=i.y*.78,s=i.z*.74,o=1+ln(t*1.85+e,n*1.85-e*.7,s*1.85+e*.4,3)*.14+.05*Math.sin(9*t+3*n)*Math.sin(7*s+2*n);return t*=o,n*=o,s*=o,n<-.45&&(n=-.45+(n+.45)*.55),Math.abs(s)<.08&&(t*=.88,n*=.88,s*=.88),new D(t,n,s)}function Gu(i,e,t=1,n=1){let s=Wv(e),r=new _n,o=n*.55;r.rotation.y=o;let a=e%100*.37,l=new pn(new Qo(1.2,12,10),new ai({visible:!1}));r.add(l);let c=[],h=0;for(;c.length<1350&&h<9e3;){h++;let j=$c(ar(s),a);ln(j.x*2.5+a*1.3,j.y*2.5,j.z*2.5,3)*.5+.5<.27&&s()<.82||c.push(j)}let f=c.length;for(let j=0;j<220;j++){let ne=ar(s),Y=.82+s()*.18;c.push(new D(-.55+ne.x*.3*Y,-.5+ne.y*.2*Y,ne.z*.32*Y))}let d=[];for(let j=0;j<360;j++){let ne=$c(ar(s),a);ne.multiplyScalar(.32+s()*.52),d.push(ne)}let u=.25,v=new Map,g=(j,ne,Y)=>`${j},${ne},${Y}`;for(let j=0;j<c.length;j++){let ne=c[j],Y=g(Math.floor(ne.x/u),Math.floor(ne.y/u),Math.floor(ne.z/u)),N=v.get(Y);N||(N=[],v.set(Y,N)),N.push(j)}let p=[],m=[],w=new Set,S=new Ee("#8e929e");for(let j=0;j<c.length;j++){let ne=c[j],Y=Math.floor(ne.x/u),N=Math.floor(ne.y/u),K=Math.floor(ne.z/u),ce=[];for(let le=-1;le<=1;le++)for(let we=-1;we<=1;we++)for(let be=-1;be<=1;be++){let ye=v.get(g(Y+le,N+we,K+be));if(ye)for(let Be of ye)Be!==j&&ce.push({j:Be,d:ne.distanceToSquared(c[Be])})}if(ce.length<2)for(let le=0;le<c.length;le++)le!==j&&ce.push({j:le,d:ne.distanceToSquared(c[le])});ce.sort((le,we)=>le.d-we.d);for(let le=0;le<Math.min(2,ce.length);le++){let we=ce[le].j,be=j<we?`${j}-${we}`:`${we}-${j}`;if(w.has(be))continue;w.add(be);let ye=c[we],Be=It.clamp(((ne.z+ye.z)*.5+.8)/1.6,.35,1),Je=(.18+s()*.32)*Be;p.push(ne.x,ne.y,ne.z,ye.x,ye.y,ye.z),m.push(S.r*Je,S.g*Je,S.b*Je,S.r*Je,S.g*Je,S.b*Je)}}let E=new kt;E.setAttribute("position",new Rt(p,3)),E.setAttribute("color",new Rt(m,3));let k=new ni({vertexColors:!0,transparent:!0,opacity:.11,blending:Jt,depthWrite:!1});r.add(new qi(E,k));let P=c.length+d.length,C=kn(P),R=new Ee("#767984");for(let j=0;j<c.length;j++){let ne=c[j],Y=It.clamp((ne.z+.85)/1.7,0,1);C.positions[j*3]=ne.x,C.positions[j*3+1]=ne.y,C.positions[j*3+2]=ne.z,C.colors[j*3]=R.r,C.colors[j*3+1]=R.g,C.colors[j*3+2]=R.b,C.sizes[j]=(.85+s()*.85)*(.75+.25*Y),C.alphas[j]=.45+.55*Y}for(let j=0;j<d.length;j++){let ne=c.length+j,Y=d[j],N=It.clamp((Y.z+.85)/1.7,0,1);C.positions[ne*3]=Y.x,C.positions[ne*3+1]=Y.y,C.positions[ne*3+2]=Y.z,C.colors[ne*3]=R.r*.45,C.colors[ne*3+1]=R.g*.45,C.colors[ne*3+2]=R.b*.45,C.sizes[ne]=.8+s()*.7,C.alphas[ne]=.35+.45*N}C.material.uniforms.uOpacity.value=.34,C.material.uniforms.uNoiseAmp.value=.045,C.material.uniforms.uNoiseFreq.value=2.1,r.add(C.points);let J=5,x=12,M=kn(J*x),z=new Ee(i.fibre).lerp(new Ee("#ffffff"),.18).multiplyScalar(1.45);for(let j=0;j<J;j++){let ne=c[Math.floor(s()*f)],Y=j*x;M.positions[Y*3]=ne.x*.82,M.positions[Y*3+1]=ne.y*.82,M.positions[Y*3+2]=ne.z*.82,M.colors[Y*3]=z.r,M.colors[Y*3+1]=z.g,M.colors[Y*3+2]=z.b,M.sizes[Y]=9.5,M.alphas[Y]=.95;for(let N=1;N<x;N++){let K=Y+N,ce=ar(s).multiplyScalar(.03+s()*.1);M.positions[K*3]=ne.x*.82+ce.x,M.positions[K*3+1]=ne.y*.82+ce.y,M.positions[K*3+2]=ne.z*.82+ce.z,M.colors[K*3]=z.r*.85,M.colors[K*3+1]=z.g*.85,M.colors[K*3+2]=z.b*.85,M.sizes[K]=2.2+s()*2.8,M.alphas[K]=.65}}M.material.uniforms.uOpacity.value=.88,M.material.uniforms.uNoiseAmp.value=.04,M.material.uniforms.uNoiseFreq.value=2.1,r.add(M.points);let q=[],Z=new Ee("#f5d7a0").multiplyScalar(1.22),fe=new Ee(i.line).lerp(new Ee(i.fibre),.38);for(let j=0;j<42;j++){let ne=.38+s()*.52,Y=$c(ar(s),a).normalize().multiplyScalar(ne),N=ar(s).cross(Y.clone().normalize()).normalize();N.lengthSq()<1e-5&&(N=new D(1,0,0));let K=[Y.clone()],ce=5+Math.floor(s()*3);for(let we=1;we<=ce;we++){let be=new D(ln(Y.x*2.2+j,Y.y*2.2,Y.z*2.2+a,2),ln(Y.x*2.2+7.1,Y.y*2.2+j,Y.z*2.2,2),ln(Y.x*2.2,Y.y*2.2+11.3,Y.z*2.2+j,2)).multiplyScalar(.58);N.add(be).projectOnPlane(Y.clone().normalize()).normalize(),Y=Y.clone().addScaledVector(N,.13+s()*.075),Y.setLength(ne+Math.sin(we*.85+j)*.045),K.push(Y.clone())}let le=j%5===0;q.push({points:new Pn(K).getPoints(28),color:le?Z:fe,alpha:le?.48+s()*.18:.22+s()*.16,phase:s(),speed:.68+s()*.72})}for(let j=0;j<10;j++){let ne=(s()*2-1)*.38,Y=-.4-s()*.12,N=(s()*2-1)*.3,K=.72+s()*.82,ce=(s()-.5)*.72,le=s()*Math.PI*2,we=[];for(let ye=0;ye<=6;ye++){let Be=ye/6;we.push(new D(ne+ce*Be*Be+Math.sin(Be*4.2+le)*.1*Be,Y-K*Be,N+Math.cos(Be*3.4+le)*.13*Be))}let be=j===2||j===7;q.push({points:new Pn(we).getPoints(34),color:be?Z:fe,alpha:be?.38:.2+s()*.12,phase:s(),speed:.62+s()*.55,freeTip:!0})}let G=or(q,{noiseAmp:.075,noiseFreq:1.65,opacity:1.05});r.add(G.lines),r.scale.setScalar(t);let pe=.65,W=.65;return{group:r,hitMesh:l,baseRotY:o,setHighlight:j=>{pe=It.clamp(j,.08,1.35)},tick:j=>{W+=(pe-W)*.14;let ne=W;k.opacity=Math.min(.28,.11*ne),C.material.uniforms.uOpacity.value=Math.min(.68,.34*ne),C.material.uniforms.uTime.value=j,M.material.uniforms.uOpacity.value=Math.min(1.25,.88*Math.max(.55,ne)),M.material.uniforms.uTime.value=j,G.setHighlight(ne),G.tick(j)}}}function Xv(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Wu(i,e,t){let n=It.clamp((t-i)/(e-i),0,1);return n*n*(3-2*n)}function da(i,e,t,n,s,r){let o=document.createElement("canvas");o.width=256,o.height=256;let a=o.getContext("2d"),l=a.createRadialGradient(128,128,0,128,128,128);l.addColorStop(0,i),l.addColorStop(.38,e),l.addColorStop(1,t),a.fillStyle=l,a.fillRect(0,0,256,256);let c=new tr(o);c.colorSpace=Cn;let h=new Xi({map:c,transparent:!0,opacity:s,blending:Jt,depthWrite:!1});r&&h.color.copy(r);let f=new gs(h);return f.scale.set(n,n,1),f}function fa(i){let e=i()*2-1,t=i()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return new D(n*Math.cos(t),n*Math.sin(t),e)}function qv(i){let e=Math.max(1e-6,i()),t=i();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function Xu(i=100){let e=new _n,t=Xv(7717),n=new _n;e.add(n);let s=da("rgba(176,158,148,0.34)","rgba(96,82,82,0.13)","rgba(10,10,12,0)",i*5.2,.68);s.position.set(0,0,-90),s.renderOrder=0,e.add(s);let r=[Ms(11,256),Ms(29,256),Ms(47,256),Ms(73,256)],o=[new Ee("#171419"),new Ee("#1a1512"),new Ee("#12151d"),new Ee("#18131d")],a=new D(.04*i,-.08*i,.25*i),l=[];for(let re=0;re<16;re++){let ve=fa(t),Ue=i*(.18+t()*1.17),$=ve.multiplyScalar(Ue);$.distanceTo(a)<.42*i&&$.z>0&&($.x+=($.x-a.x)*1.4,$.y+=($.y-a.y)*1.4);let de=new Xi({map:r[re%r.length],color:o[re%o.length],transparent:!0,opacity:.035+t()*.045,blending:Xn,depthWrite:!1}),Ne=t()*Math.PI*2;de.rotation=Ne;let Te=new gs(de),_e=i*(1.35+t()*1.75);Te.position.copy($),Te.scale.set(_e,_e*(.78+t()*.4),1),Te.renderOrder=0,n.add(Te),l.push({sprite:Te,baseRot:Ne,spin:(t()-.5)*.035,baseOp:de.opacity})}let c=12e3,h=Math.round(c*.8),f=c-h,d=kn(h,void 0,Xn);d.material.uniforms.uCoreBoost.value=.42,d.material.uniforms.uOpacity.value=.74,d.material.uniforms.uNoiseAmp.value=i*.065,d.material.uniforms.uNoiseFreq.value=.014,d.points.renderOrder=2;let u=kn(f,void 0,Jt);u.material.uniforms.uCoreBoost.value=1.35,u.material.uniforms.uOpacity.value=.74,u.material.uniforms.uNoiseAmp.value=i*.065,u.material.uniforms.uNoiseFreq.value=.014,u.points.renderOrder=2;let v=[new Ee("#57505a"),new Ee("#645248"),new Ee("#434b5c")],g=new Ee("#835235"),p=new Ee("#8b8692"),m=new Ee("#9488c8"),w=new Ee("#74afa6"),S=new Ee("#bf7c40"),E=new Ee("#ffe09e").multiplyScalar(1.55),k=new Ee("#dcd0ff").multiplyScalar(1.42),P=new Ee("#aff8e8").multiplyScalar(1.42),C=new Ee("#f5f5ff").multiplyScalar(1.38),R=0,J=0,x=0;for(;(R<h||J<f)&&x<14e4;){x++;let re=fa(t),ve=i*(.18+Math.pow(t(),.78)*1.37),Ue=re.x*ve,$=re.y*ve,de=re.z*ve,Ne=Ue*.022,Te=$*.022,_e=de*.022,Ze=ln(Ne,Te,_e,4)*.5+.5,Me=1-Math.abs(ln(Ne*1.65+7.4,Te*1.65-3.1,_e*1.65+5.2,3)),lt=1-Wu(.55*i,1.55*i,ve)*.55,F=Math.min(1,(Ze*.65+Math.pow(Me,2.2)*.85)*lt);if(t()>F)continue;let Pe=Math.hypot(Ue-.03*i,$+.07*i);if(de>.25*i&&Pe<.24*i&&t()<.72)continue;let ee=It.clamp(de/(1.4*i)*.5+.5,0,1),B=.5+.5*ee,Q=.8+.2*ee;if(R<h&&(J>=f||t()<.8)){let ke=ve<.5*i&&t()<.55?g.clone():v[R%v.length].clone(),ze=.65+.35*ee;d.positions[R*3]=Ue,d.positions[R*3+1]=$,d.positions[R*3+2]=de,d.colors[R*3]=ke.r*ze,d.colors[R*3+1]=ke.g*ze,d.colors[R*3+2]=ke.b*ze,d.sizes[R]=(.9+t()*1.1)*Q,d.alphas[R]=(.16+t()*.18)*B,R++}else if(J<f){let ke=t()<.25,ze;ke?(ve<.48*i?ze=E.clone():Ue<-.25*i?ze=k.clone():Ue>.25*i?ze=P.clone():ze=C.clone(),u.sizes[J]=(4.5+t()*3.5)*Q,u.alphas[J]=(.72+t()*.23)*B):(ve<.5*i?ze=S.clone():Ue<-.2*i?ze=m.clone():Ue>.2*i?ze=w.clone():ze=p.clone(),u.sizes[J]=(2.6+t()*2.8)*Q,u.alphas[J]=(.18+t()*.16)*B);let rt=.6+.4*ee;u.positions[J*3]=Ue,u.positions[J*3+1]=$,u.positions[J*3+2]=de,u.colors[J*3]=ze.r*rt,u.colors[J*3+1]=ze.g*rt,u.colors[J*3+2]=ze.b*rt,J++}}n.add(d.points),n.add(u.points);let M=[],z=new Ee("#f5d7a0").multiplyScalar(1.18),q=new Ee("#8b8792").multiplyScalar(.52);for(let re=0;re<220;re++){let ve=fa(t),Ue=i*(.22+Math.pow(t(),1.55)*1.08),$=ve.multiplyScalar(Ue),de=8+Math.floor(t()*8),Ne=.04*i,Te=Ue<.48*i,_e=[$.clone()];for(let Ze=0;Ze<de;Ze++){let[Me,lt,F]=Dr($.x*.022,$.y*.022,$.z*.022),Pe=new D(Me,lt,F);if(Pe.lengthSq()<1e-6)break;Pe.normalize().multiplyScalar(Ne),$=$.clone().add(Pe),_e.push($)}_e.length<3||M.push({points:new Pn(_e).getPoints(28),color:Te?z:q,alpha:Te?.42+t()*.24:.16+t()*.16,phase:t(),speed:.72+t()*.62})}let Z=or(M,{noiseAmp:i*.048,noiseFreq:.018,opacity:.92});Z.lines.renderOrder=2,n.add(Z.lines);let fe=new _n;fe.position.set(.03*i,-.07*i,.1*i);let G=da("rgba(220,105,24,0.45)","rgba(155,55,10,0.16)","rgba(80,20,0,0)",i*.95,.3),pe=da("rgba(255,188,82,0.75)","rgba(225,130,36,0.28)","rgba(140,60,10,0)",i*.52,.48),W=da("rgba(255,250,235,1)","rgba(255,215,140,0.55)","rgba(255,165,65,0)",i*.22,.95,new Ee(1.5,1.35,1.05));fe.add(G,pe,W),fe.renderOrder=4,e.add(fe);let Ae=[],Re=[],j=new D,ne=new D,Y=new D;for(let re=0;re<150;re++){let ve=fa(t),Ue=i*(.92+t()*.7),$=ve.clone().multiplyScalar(Ue),de=i*(.025+t()*.065);Y.set(t()-.5,t()-.5,t()-.5).normalize(),Math.abs(Y.dot(ve))>.92&&Y.set(1,0,0),j.crossVectors(ve,Y).normalize(),ne.crossVectors(ve,j).normalize();let Ne=t()*Math.PI*2,Te=.08+t()*.12;for(let _e=0;_e<3;_e++){let Ze=Ne+_e*Math.PI*2/3+(t()-.5)*.4,Me=de*(.5+t()*.5),lt=$.clone().addScaledVector(j,Math.cos(Ze)*Me).addScaledVector(ne,Math.sin(Ze)*Me);Ae.push(lt.x,lt.y,lt.z),Re.push(Te*1.05,Te*.92,Te*.88)}}let N=new kt;N.setAttribute("position",new Rt(Ae,3)),N.setAttribute("color",new Rt(Re,3));let K=new pn(N,new ai({vertexColors:!0,transparent:!0,opacity:.11,blending:Xn,side:Qn,depthWrite:!1}));e.add(K);let ce=new _n,le=170,be=le+18,ye=kn(be);ye.material.uniforms.uNoiseAmp.value=i*.06,ye.material.uniforms.uNoiseFreq.value=.012;let Be=[],Je=new Ee("#b9a8ff"),L=new Ee("#ffffff"),wt=new Ee("#8ef0d8"),Ke=new Ee("#7ee8fa"),Ve=new Ee("#ffcf7a"),Xe=new Ee("#f2f2ff"),st=[];for(let re=0;re<be;re++){let ve,Ue,$,de;re<le?(ve=(t()<.5?-1:1)*i*(1.05+Math.pow(t(),.85)*2.85),Ue=qv(t)*.36*i+.38*i*Math.pow(t(),3),$=(t()*2-1)*.8*i,ve<0?de=Je.clone().lerp(L,t()*.3):Ue<-.25*i&&t()<.35?de=Ve.clone():de=t()<.5?wt.clone():Ke.clone()):(ve=(t()*2-1)*1.15*i,Ue=i*(.95+t()*.95),$=(t()*2-1)*.6*i,de=Xe.clone());let Ne=t(),Te,_e;Ne<.7?(Te=4+t()*4.5,_e=.68):Ne<.92?(Te=10+t()*6,_e=.58):(Te=18+t()*10,_e=.34,de=de.clone().multiplyScalar(.55)),Be.push(new D(ve,Ue,$)),st.push(de),ye.positions[re*3]=ve,ye.positions[re*3+1]=Ue,ye.positions[re*3+2]=$,ye.colors[re*3]=de.r,ye.colors[re*3+1]=de.g,ye.colors[re*3+2]=de.b,ye.sizes[re]=Te,ye.alphas[re]=_e}ce.add(ye.points);let Ye=[],T=new Set,b=(1.12*i)**2;for(let re=0;re<be;re++){let ve=Be[re],Ue=Be.map(($,de)=>({j:de,d:ve.distanceToSquared($)})).filter($=>$.j!==re&&$.d<b).sort(($,de)=>$.d-de.d).slice(0,2);for(let $ of Ue){let de=re<$.j?`${re}-${$.j}`:`${$.j}-${re}`;if(T.has(de))continue;T.add(de);let Ne=Be[$.j],Te=ve.clone().add(Ne).multiplyScalar(.5),[_e,Ze,Me]=Dr(Te.x*.015,Te.y*.015,Te.z*.015);Te.add(new D(_e,Ze,Me).multiplyScalar(.14*i)),Ye.push([re,$.j,Te])}}let H=new Float32Array(Ye.length*12),se=new Float32Array(Ye.length*12);Ye.forEach(([re,ve,Ue],$)=>{let de=Be[re],Ne=Be[ve],Te=st[re],_e=st[ve],Ze=Te.clone().lerp(_e,.5).multiplyScalar(.55),Me=$*12;H[Me]=de.x,H[Me+1]=de.y,H[Me+2]=de.z,H[Me+3]=Ue.x,H[Me+4]=Ue.y,H[Me+5]=Ue.z,H[Me+6]=Ue.x,H[Me+7]=Ue.y,H[Me+8]=Ue.z,H[Me+9]=Ne.x,H[Me+10]=Ne.y,H[Me+11]=Ne.z,se[Me]=Te.r*.25,se[Me+1]=Te.g*.25,se[Me+2]=Te.b*.25,se[Me+3]=Ze.r,se[Me+4]=Ze.g,se[Me+5]=Ze.b,se[Me+6]=Ze.r,se[Me+7]=Ze.g,se[Me+8]=Ze.b,se[Me+9]=_e.r*.25,se[Me+10]=_e.g*.25,se[Me+11]=_e.b*.25});let ue=new kt;ue.setAttribute("position",new Dt(H,3)),ue.setAttribute("color",new Dt(se,3));let te=new ni({vertexColors:!0,transparent:!0,opacity:.09,blending:Jt,depthWrite:!1});return ce.add(new qi(ue,te)),e.add(ce),{group:e,tick:(re,ve,Ue,$)=>{n.rotation.y=jt(re*.06,0,0)*.18+re*.012,n.rotation.x=jt(0,re*.05,0)*.09,K.rotation.y=-re*.018;for(let _e of l)_e.sprite.material.rotation=_e.baseRot+re*_e.spin;d.material.uniforms.uTime.value=re,u.material.uniforms.uTime.value=re,ye.material.uniforms.uTime.value=re,Z.tick(re);let de=.95+(Math.sin(re*1.25)*.5+.5)*.1;fe.scale.setScalar(de);let Ne=Wu(.15,.9,ve),Te=Ne*($?1:0)*(1-.8*Ue);ce.visible=Te>=.01,ce.visible&&(ce.scale.setScalar(.35+.65*Ne),ye.material.uniforms.uOpacity.value=Te*.65,te.opacity=.1*Te)}}}function $v(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Yc(i,e,t){let n=It.clamp((t-i)/(e-i),0,1);return n*n*(3-2*n)}function qu(i){let e=i()*2-1,t=i()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return new D(n*Math.cos(t),n*Math.sin(t),e)}function $u(i=195){let e=new _n,t=new _n;e.add(t);let n=$v(9319),s=(R,J,x)=>new D(R*i,J*i,x),r=[new Pn([s(-2.2,.68,-95),s(-1.38,.34,25),s(-.54,.48,70),s(.34,.04,-20),s(1.1,-.28,45),s(2.04,-.64,-55)]),new Pn([s(-1.86,-.88,35),s(-1.02,-.48,-65),s(-.2,-.66,45),s(.58,-.42,80),s(1.22,.02,-35),s(1.92,.34,20)]),new Pn([s(-.92,1.04,-120),s(-.18,.72,-35),s(.46,.88,30),s(1.04,.64,-45),s(1.78,.82,-90)]),new Pn([s(-1.96,.02,-100),s(-1.12,-.12,25),s(-.38,.18,70),s(.36,.12,-15),s(1.06,.36,45),s(1.82,.06,-55)]),new Pn([s(-1.72,-1.18,-85),s(-.92,-.96,15),s(-.15,-1.08,65),s(.62,-.86,-30),s(1.28,-1.02,25),s(1.94,-.72,-70)])],o=[[.2,.51,.82],[.16,.46,.76],[.24,.62,.86],[.18,.5,.82],[.22,.56,.84]],a=[["#654b38","#4c3d5b","#5c4638"],["#304f48","#41385c","#454337"],["#453b64","#583c5c","#34494b"],["#513d61","#5f4938","#384c60"],["#304b43","#594338","#453a60"]].map(R=>R.map(J=>new Ee(J))),l=[["#ffd18a","#d6b0ff","#fff0c7"],["#7fffd8","#b5fff0","#c0a4ff"],["#c1a0ff","#ffd38f","#8fe8ff"],["#e3a8ff","#ffc38a","#9fd8ff"],["#80f2d0","#ffd08a","#c0a7ff"]].map(R=>R.map(J=>new Ee(J))),c=[new Ee("#ffd79a"),new Ee("#a8ffe7"),new Ee("#d0b2ff"),new Ee("#e4b8ff"),new Ee("#c2ffe6")],h=[101,233,389,557].map(R=>Ms(R,192)),f=[];r.forEach((R,J)=>{o[J].forEach((x,M)=>{let z=R.getPoint(x),q=R.getTangent(x),Z=Math.atan2(q.y,q.x),G=(J===2?.16:J===4?.18:.22)*(.58+M*.2),pe=new Xi({map:h[(J+M)%h.length],color:l[J][M%l[J].length].clone().multiplyScalar(1.18),transparent:!0,opacity:G,blending:Jt,depthWrite:!1,rotation:Z}),W=new gs(pe);W.position.copy(z),W.position.z-=45,W.scale.set(i*(.85+n()*.35),i*(.42+n()*.22),1),W.renderOrder=0,t.add(W),f.push({sprite:W,baseOp:G,baseRot:Z,spin:(n()-.5)*.018})})});let d=7800,u=4200,v=kn(d,void 0,Xn),g=kn(u,void 0,Jt);v.material.uniforms.uCoreBoost.value=.45,v.material.uniforms.uNoiseAmp.value=i*.02,v.material.uniforms.uNoiseFreq.value=.013,v.material.uniforms.uDepthFade.value=0,v.material.uniforms.uFocusDist.value=1100,v.material.uniforms.uDofStrength.value=.42,v.points.renderOrder=1,g.material.uniforms.uCoreBoost.value=1.35,g.material.uniforms.uNoiseAmp.value=i*.024,g.material.uniforms.uNoiseFreq.value=.013,g.material.uniforms.uDepthFade.value=0,g.material.uniforms.uFocusDist.value=1100,g.material.uniforms.uDofStrength.value=.36,g.points.renderOrder=1,v.material.uniforms.uFlowSpeed.value=.03,g.material.uniforms.uFlowSpeed.value=.04;let p=()=>{let R=n();return R<.23?0:R<.47?1:R<.61?2:R<.83?3:4},m=R=>{if(n()<.7){let J=o[R],x=J[Math.floor(n()*J.length)],M=(n()+n()-1)*.115;return It.clamp(x+M,.015,.985)}return .02+n()*.96},w=0,S=0,E=0;for(;(w<d||S<u)&&E<11e4;){E++;let R=p(),J=r[R],x=m(R),M=Math.min(...o[R].map(Ve=>Math.abs(x-Ve))),q=1+Yc(.055,.17,M)*.85,Z=J.getPoint(x),fe=J.getTangent(x),G=fe.clone().normalize(),pe=i*(.3+n()*.24),W=.55+n()*.9,Ae=n(),Re=i*(.035+Math.pow(n(),1.65)*.19),j=qu(n).multiplyScalar(Re);j.z*=1.45;let ne=Z.clone().add(j).addScaledVector(fe,(n()+n()-1)*i*.12),Y=ne.x*.018+R*5.3,N=ne.y*.018-R*2.7,K=ne.z*.018+7.1,ce=ln(Y,N,K,4)*.5+.5,le=1-Math.abs(ln(Y*1.7+4.2,N*1.7-1.8,K*1.7,3)),we=Math.min(1,ce*.56+Math.pow(le,2)*.72);if(n()>we)continue;let be=.32+.68*Yc(-1.35*i,.95*i,ne.x),ye=.58+.42*(1-Yc(-.7*i,1.05*i,ne.y)),Be=be*ye,Je=It.clamp(ne.z/(i*1.2)*.5+.5,0,1),L=.58+.42*Je,wt=.76+.34*Je;if(w<d&&(S>=u||n()<.72)){let Ve=a[R],Xe=Ve[Math.floor(n()*Ve.length)],st=(.72+n()*.28)*(.76+Je*.24);v.positions[w*3]=ne.x,v.positions[w*3+1]=ne.y,v.positions[w*3+2]=ne.z,v.colors[w*3]=Xe.r*st,v.colors[w*3+1]=Xe.g*st,v.colors[w*3+2]=Xe.b*st,v.sizes[w]=(1.05+n()*1.35)*wt,v.alphas[w]=(.24+n()*.24)*Be*L*q,v.flowDirs[w*3]=G.x,v.flowDirs[w*3+1]=G.y,v.flowDirs[w*3+2]=G.z*.35,v.flowRanges[w]=pe,v.flowRates[w]=W,v.flowOffsets[w]=Ae,w++}else if(S<u){let Ve=l[R],Xe=Ve[Math.floor(n()*Ve.length)].clone(),st=n()<.16;st&&Xe.multiplyScalar(1.1);let Ye=.66+Je*.3;g.positions[S*3]=ne.x,g.positions[S*3+1]=ne.y,g.positions[S*3+2]=ne.z,g.colors[S*3]=Xe.r*Ye,g.colors[S*3+1]=Xe.g*Ye,g.colors[S*3+2]=Xe.b*Ye,g.sizes[S]=(st?4.8+n()*2.8:2.3+n()*2.6)*wt,g.alphas[S]=(st?.55+n()*.3:.28+n()*.24)*Be*L*q,g.flowDirs[S*3]=G.x,g.flowDirs[S*3+1]=G.y,g.flowDirs[S*3+2]=G.z*.35,g.flowRanges[S]=pe,g.flowRates[S]=W,g.flowOffsets[S]=Ae,S++}}t.add(v.points),t.add(g.points);let k=[];for(let R=0;R<r.length;R++){let J=r[R],x=R===2?15:R===4?18:23;for(let M=0;M<x;M++){let z=M<6,q=z?.025:.025+n()*.79,Z=.075+n()*.16,fe=z?.985:Math.min(.985,q+Z),G=qu(n).multiplyScalar(i*(z?.012+n()*.035:.018+n()*.1)),pe=[],W=z?40:9;for(let Re=0;Re<=W;Re++){let j=Re/W,ne=It.lerp(q,fe,j),Y=J.getPoint(ne),N=.35+Math.sin(Math.PI*j)*.65;Y.addScaledVector(G,N);let[K,ce,le]=Dr(Y.x*.014+R*3.7,Y.y*.014-1.4,Y.z*.014+M*.31);Y.add(new D(K,ce,le).multiplyScalar(i*(z?.01:.018)*N)),pe.push(Y)}let Ae=!z&&M%7===0;k.push({points:new Pn(pe).getPoints(z?84:24),color:c[R],alpha:z?.22+n()*.12:(Ae?.25:.11)+n()*(Ae?.12:.13),phase:n(),speed:z?.34+n()*.24:.48+n()*.48})}}let P=or(k,{noiseAmp:i*.022,noiseFreq:.013,opacity:.72});return P.lines.renderOrder=1,t.add(P.lines),{group:e,tick:(R,J,x)=>{let M=It.clamp(J,0,1);if(e.visible=M>.01,!e.visible)return;t.rotation.y=jt(R*.035,3.1,0)*.035,t.rotation.x=jt(0,R*.03,2.2)*.02,t.rotation.z=jt(4.7,R*.026,0)*.012,t.position.y=jt(0,R*.045,8.1)*i*.022;let z=1+x*.14;v.material.uniforms.uTime.value=R*.72,g.material.uniforms.uTime.value=R*.78,v.material.uniforms.uOpacity.value=.92*M,g.material.uniforms.uOpacity.value=.94*M*z,P.material.uniforms.uOpacity.value=.72*M*z,P.tick(R*.74);for(let q of f){let Z=q.sprite.material;Z.opacity=q.baseOp*M*(1+x*.08),Z.rotation=q.baseRot+R*q.spin}}}}var Ur=ch(require("react")),Ss=Ur.Fragment;function Yu(i,e,t){return t!==void 0?Ur.createElement(i,Object.assign({},e,{key:t})):Ur.createElement(i,e)}var A=Yu,oe=Yu;var Yv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uModeFactor:{value:0}},vertexShader:`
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
  `},ju=40,Qc=900,pa=100,Zu=46,Ju=657931,lr=64,Zv={concepts:{mx:.54,my:.17},works:{mx:.175,my:.49},drafts:{mx:.26,my:.64},methods:{mx:.89,my:.49},ideas:{mx:.825,my:.66}},Ku={1:[{mx:.24,my:.44}],2:[{mx:.2,my:.48},{mx:.82,my:.48}],3:[{mx:.54,my:.19},{mx:.2,my:.55},{mx:.82,my:.55}],4:[{mx:.22,my:.27},{mx:.8,my:.27},{mx:.22,my:.63},{mx:.8,my:.63}],5:[{mx:.54,my:.17},{mx:.175,my:.49},{mx:.89,my:.49},{mx:.26,my:.64},{mx:.825,my:.66}],6:[{mx:.5,my:.16},{mx:.18,my:.34},{mx:.84,my:.34},{mx:.18,my:.63},{mx:.84,my:.63},{mx:.54,my:.72}],7:[{mx:.5,my:.15},{mx:.21,my:.25},{mx:.81,my:.25},{mx:.15,my:.52},{mx:.87,my:.52},{mx:.26,my:.71},{mx:.78,my:.71}],8:[{mx:.5,my:.14},{mx:.22,my:.23},{mx:.79,my:.23},{mx:.14,my:.45},{mx:.87,my:.45},{mx:.23,my:.64},{mx:.78,my:.64},{mx:.5,my:.68}]};function Qu(i,e,t){let n=Zv[i];if(n)return n;let s=Math.max(1,Math.min(8,t)),r=Ku[s]??Ku[8];return r[e%r.length]??{mx:.5,my:.5}}var Jv=["concepts","methods","works","ideas","drafts"],Zc={concepts:{line:"#dcdce6",fibre:"#f2f2ff"},works:{line:"#dcdce6",fibre:"#c6b8ff"},drafts:{line:"#dcdce6",fibre:"#9fd0ff"},methods:{line:"#dcdce6",fibre:"#8ef0d8"},ideas:{line:"#dcdce6",fibre:"#ffc66b"}},ma=[{line:"#dcdce6",fibre:"#c6b8ff"},{line:"#dcdce6",fibre:"#8ef0d8"},{line:"#dcdce6",fibre:"#9fd0ff"},{line:"#dcdce6",fibre:"#ffc66b"},{line:"#dcdce6",fibre:"#f2f2ff"},{line:"#dcdce6",fibre:"#ff9ec7"},{line:"#dcdce6",fibre:"#a8f08e"},{line:"#dcdce6",fibre:"#7cc7ff"}],Jc={line:"#dcdce6",fibre:"#c0c8d8"};function Kc(i,e,t,n){let r=n/2/Math.tan(ju*Math.PI/180/2)/Qc;return new D((i-t/2)/r,-(e-n/2)/r,0)}function Kv(i,e,t,n){let s=i.clone().project(e);return{x:(s.x*.5+.5)*t,y:(-s.y*.5+.5)*n}}function ed({nodes:i,layoutMode:e,activeModuleId:t,hoveredModuleId:n,bridgedBranchIds:s,resonancePhase:r="idle",completionPulseKey:o=0,drawerWidth:a,showNebula:l,introKey:c,onLayout:h,onSelectModule:f,onHoverModule:d}){let u=(0,Ei.useRef)(null),v=i.map(w=>`${w.id}:${w.color}`).join("|"),g=(0,Ei.useRef)({layoutMode:e,activeModuleId:t,hoveredModuleId:n,bridgedBranchIds:s??[],resonancePhase:r,drawerWidth:a,showNebula:l,onLayout:h,onSelectModule:f,onHoverModule:d});g.current={layoutMode:e,activeModuleId:t,hoveredModuleId:n,bridgedBranchIds:s??[],resonancePhase:r,drawerWidth:a,showNebula:l,onLayout:h,onSelectModule:f,onHoverModule:d};let p=(0,Ei.useRef)(performance.now());(0,Ei.useEffect)(()=>{p.current=performance.now()},[c]);let m=(0,Ei.useRef)(0);return(0,Ei.useEffect)(()=>{o>0&&(m.current=performance.now())},[o]),(0,Ei.useEffect)(()=>{let w=u.current;if(!w)return;let S=()=>{let B=w.parentElement,Q=Math.max(1,B?.clientWidth||window.innerWidth),ae=Math.max(1,B?.clientHeight||window.innerHeight);return{w:Q,h:ae}},E=S(),k=new Go({canvas:w,antialias:!0,alpha:!1,powerPreference:"high-performance"}),P=Math.min(window.devicePixelRatio||1,1.75);k.setPixelRatio(P),k.setSize(E.w,E.h,!1),k.setClearColor(Ju,1),k.toneMapping=Nr,k.toneMappingExposure=1.02;let C=new Xo;C.background=new Ee(Ju),C.fog=new Wo(657675,45e-5);let R=new Mn(ju,E.w/E.h,1,5e3);R.position.set(0,0,Qc),R.lookAt(0,0,0);let J=Xu(pa);C.add(J.group);let x=i.map((B,Q)=>{let ae=Zc[B.id]??(B.color?{line:"#dcdce6",fibre:B.color}:ma[Q%ma.length])??Jc,ze=Qu(B.id,Q,i.length).mx<.505?1:-1,rt=Gu(ae,1e3+Q*97,Zu,ze);return rt.hitMesh.userData.moduleId=B.id,C.add(rt.group),{id:B.id,handle:rt,pos:new D(0,0,0),scale:.01,phase:Q*1.37}}),M=i.map((B,Q)=>{let ae=Zc[B.id]??(B.color?{line:"#dcdce6",fibre:B.color}:ma[Q%ma.length])??Jc,ke=new Ee(ae.fibre).multiplyScalar(1.35),ze=new Float32Array((lr+1)*3),rt=new kt;rt.setAttribute("position",new Dt(ze,3));let it=new ni({color:ke,transparent:!0,opacity:.72,blending:Jt,depthWrite:!1}),yt=new vs(rt,it);C.add(yt);let Xt=[-1,1].map(()=>{let on=new Float32Array((lr+1)*3),mn=new kt;mn.setAttribute("position",new Dt(on,3));let en=new ni({color:new Ee(ae.fibre),transparent:!0,opacity:.18,blending:Jt,depthWrite:!1}),cn=new vs(mn,en);return C.add(cn),{line:cn,pos:on,mat:en}});return{mainLine:yt,mainPos:ze,mainMat:it,subLines:Xt,curve:new Pr(new D,new D,new D,new D)}}),z=11,q=Math.max(1,i.length)*z,Z=kn(q,P),fe=[],G=new Ee("#ffffff"),pe=3131,W=()=>(pe=pe*1664525+1013904223>>>0,pe/4294967296);i.forEach((B,Q)=>{let ae=Zc[B.id]??Jc,ke=new Ee(ae.fibre).lerp(G,.4).multiplyScalar(1.25);for(let ze=0;ze<z;ze++){let rt=Q*z+ze;Z.colors[rt*3]=ke.r,Z.colors[rt*3+1]=ke.g,Z.colors[rt*3+2]=ke.b,Z.sizes[rt]=3.8+W()*2.6,Z.alphas[rt]=0,fe.push({speed:.08+W()*.14,pos:(ze/z+W()*.18)%1})}}),C.add(Z.points);let Ae=[],Re=72;for(let B=0;B<Re;B++){let Q=B/Re*Math.PI*2;Ae.push(new D(Math.cos(Q)*pa,Math.sin(Q)*pa,0))}let j=new kt().setFromPoints(Ae),ne=new ni({color:"#e9ddff",transparent:!0,opacity:0,blending:Jt,depthWrite:!1}),Y=new Zo(j,ne);Y.visible=!1,C.add(Y);let N=760,K=kn(N,P),ce=4242,le=()=>(ce=ce*1664525+1013904223>>>0,ce/4294967296),we=["#cfd6ea","#9bc2f0","#b8a8ec","#9bd6c8","#e5cfa8"].map(B=>new Ee(B));for(let B=0;B<N;B++){let Q=(le()-.5)*2*1060,ae=(le()-.5)*2*560,ke=-120-le()*580,ze=.52+.48*Math.max(0,1-Math.hypot(Q/1180,ae/640)),rt=we[B%we.length];K.positions[B*3]=Q,K.positions[B*3+1]=ae,K.positions[B*3+2]=ke,K.colors[B*3]=rt.r,K.colors[B*3+1]=rt.g,K.colors[B*3+2]=rt.b,K.sizes[B]=1+le()*1.9,K.alphas[B]=(.24+le()*.34)*ze}K.material.uniforms.uOpacity.value=.55,C.add(K.points);let be=$u(195);C.add(be.group);let ye=new la(k);ye.addPass(new ca(C,R));let Be=new rr(new tt(E.w,E.h),.65,.65,.68);ye.addPass(Be),ye.addPass(new ha);let Je=new sr(Yv);ye.addPass(Je);let L=new tt(0,0),wt=new tt(0,0),Ke=new tt(0,0),Xe=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.35:1,st=new na,Ye=x.map(B=>B.handle.hitMesh),T=(B,Q)=>{let ae=w.getBoundingClientRect();return ae.width<=0||ae.height<=0?!1:(L.x=(B-ae.left)/ae.width*2-1,L.y=-((Q-ae.top)/ae.height)*2+1,!0)},b=(B,Q)=>{if(!T(B,Q))return;if(g.current.layoutMode==="graph"){g.current.onHoverModule(null);return}st.setFromCamera(L,R);let ke=st.intersectObjects(Ye,!1)[0]?.object.userData.moduleId??null;g.current.onHoverModule(ke),w.style.cursor=ke?"pointer":"default"},H=B=>{b(B.clientX,B.clientY)},se=B=>{if(B.button!==0||g.current.layoutMode==="graph"||!T(B.clientX,B.clientY))return;st.setFromCamera(L,R);let ae=st.intersectObjects(Ye,!1)[0]?.object.userData.moduleId;ae&&g.current.onSelectModule(ae)},ue=B=>{let Q=w.getBoundingClientRect();if(Q.width<=0||Q.height<=0)return;let ae=(B.clientX-Q.left)/Q.width*2-1,ke=-((B.clientY-Q.top)/Q.height)*2+1;wt.set(It.clamp(ae,-1,1),It.clamp(ke,-1,1))},te=()=>wt.set(0,0);w.addEventListener("pointermove",H),w.addEventListener("pointerdown",se),window.addEventListener("pointermove",ue,{passive:!0}),document.documentElement.addEventListener("pointerleave",te),window.addEventListener("blur",te);let qe=()=>{let{w:B,h:Q}=S();k.setSize(B,Q,!1),ye.setSize(B,Q),Be.setSize(B,Q),R.aspect=B/Q,R.updateProjectionMatrix()};window.addEventListener("resize",qe);let re=typeof ResizeObserver<"u"&&w.parentElement?new ResizeObserver(qe):null;re&&w.parentElement&&re.observe(w.parentElement);let ve=new D(0,0,0),Ue=1,$=0,de=1,Ne=0,Te=[],_e=(B,Q,ae,ke,ze,rt)=>{let it=M[B];if(!it)return;let yt=ae.clone().sub(Q),Xt=Math.max(1,yt.length()),on=yt.clone().divideScalar(Xt),mn=new D(-on.y,on.x,0).normalize(),en=(34+B%2*14)*ke,cn=jt(rt*.11,B*2.7,0)*20,qn=Q.clone().lerp(ae,.33).addScaledVector(mn,en+cn),Nn=Q.clone().lerp(ae,.66).addScaledVector(mn,en*.72-cn*.55),tn=new D(Q.x+Xt*.45,Q.y+yt.y*.14,0),Nt=new D(ae.x-Xt*.35,ae.y,0),Ft=qn.lerp(tn,ze),ci=Nn.lerp(Nt,ze);it.curve.v0.copy(Q),it.curve.v1.copy(Ft),it.curve.v2.copy(ci),it.curve.v3.copy(ae);for(let Gt=0;Gt<=lr;Gt++){let Ut=Gt/lr,Et=it.curve.getPoint(Ut),hn=Math.sin(Math.PI*Ut),y=jt(rt*.24+B*5.1,Ut*2.4,4.2)*4.2*hn;Et.addScaledVector(mn,y),Et.z+=jt(Ut*2,rt*.18+B,8.3)*8*hn,it.mainPos[Gt*3]=Et.x,it.mainPos[Gt*3+1]=Et.y,it.mainPos[Gt*3+2]=Et.z}it.mainLine.geometry.attributes.position.needsUpdate=!0,it.subLines.forEach((Gt,Ut)=>{let Et=Ut===0?-1:1,hn=It.lerp(2,5,ze),y=new Pr(Q,Ft.clone().add(new D(0,Et*hn,Et*2)),ci.clone().add(new D(0,-Et*hn,Et*2)),ae);for(let I=0;I<=lr;I++){let V=y.getPoint(I/lr);Gt.pos[I*3]=V.x,Gt.pos[I*3+1]=V.y,Gt.pos[I*3+2]=V.z}Gt.line.geometry.attributes.position.needsUpdate=!0})},Ze=0,Me=!0,lt=performance.now(),F=lt,Pe=B=>{if(!Me)return;Ze=requestAnimationFrame(Pe);let Q=It.clamp((B-lt)/1e3,.001,.15);lt=B;let ae=(B-F)/1e3,ke=It.clamp((B-p.current)/2200,0,1),{layoutMode:ze,activeModuleId:rt,hoveredModuleId:it,resonancePhase:yt,drawerWidth:Xt,showNebula:on}=g.current,mn=yt==="thinking"?1:yt==="streaming"?.72:0,en=1-Math.exp(-Q*4.2);Ne+=(mn-Ne)*en;let cn=m.current>0?(B-m.current)/1150:2,qn=It.clamp(cn,0,1),Nn=qn<1?1-qn:0,{w:tn,h:Nt}=S(),Ft=Math.max(520,tn-Xt),ci=ze==="expanded"?1:0,Gt=ze==="graph"?.14:1,Ut=1-Math.exp(-Q*1.75),Et=1-Math.exp(-Q*2.5),hn=1-Math.exp(-Q*3);$+=(ci-$)*hn,de+=(Gt-de)*hn,Ke.lerp(wt,1-Math.exp(-Q*3.2));let y=jt(0,ae*.04,0)*14*(1-$),I=jt(0,0,ae*.04)*9*(1-$),V=Qc+jt(ae*.05,0,0)*24*(1-$),X=ze==="overview"&&ke<1?It.lerp(560,V,1-Math.pow(1-ke,3)):V,O=(1-$)*(ze==="graph"?0:1)*Xe,he=y+Ke.x*78*O,Se=I+Ke.y*46*O;R.position.x+=(he-R.position.x)*Ut,R.position.y+=(Se-R.position.y)*Ut,R.position.z+=(X-R.position.z)*(ke<1?1-Math.exp(-Q*5.2):Ut),R.lookAt(0,0,0);let Ie=Ft*.505,De=Nt*.47,Ge=Math.max(46,Math.min(76,tn*.042)),Qe=Nt*.5,He=It.lerp(Ie,Ge,$),nt=It.lerp(De,Qe,$),Tt=Kc(He,nt,tn,Nt),St=It.lerp(1,.42,$)*(ze==="graph"?.35:1);ve.lerp(Tt,Et),Ue+=(St-Ue)*Et;let nn=1+Ne*(.045+Math.sin(ae*4.4)*.032)+Nn*.06;if(J.group.position.copy(ve),J.group.rotation.x=-Ke.y*.12*O,J.group.rotation.y+=Q*Ne*.52,J.group.scale.setScalar(Ue*nn),J.tick(ae,ke,$,on&&ze!=="graph"),Be.strength=.65+Ne*.34+Nn*.28,Nn>.005){Y.visible=!0;let mt=Ue*(.95+(1-Math.pow(1-qn,3))*2.15);Y.position.copy(ve),Y.scale.setScalar(mt),ne.opacity=Math.pow(Nn,1.35)*.72*de}else Y.visible=!1;let At=It.clamp((ke-.32)/.55,0,1),$e=1-Math.pow(1-At,3),dt=[],vt=new Set(g.current.bridgedBranchIds);x.forEach((mt,Wt)=>{let $t=Qu(mt.id,Wt,x.length),Qi=Ft*$t.mx,Vn=Nt*$t.my,Ln=Jv.indexOf(mt.id),Ai=Ln>=0?Ln:Wt,Ci=x.length>1?Ai/(x.length-1):.5,Ri=Math.sin(Ci*Math.PI)*12,ji=Math.max(122,Math.min(182,tn*.102))+Ri,Dn=x.length>6?Nt*(.145+Ci*.71):x.length>5?Nt*(.165+Ci*.67):Nt*(.24+Ci*.53),es=It.lerp(Qi,ji,$),Ma=It.lerp(Vn,Dn,$),Sa=Kc(es,Ma,tn,Nt),cr=ve.clone().lerp(Sa,$e),wa=x.length>6?.28:x.length>5?.31:.38,Br=x.length>6?.88:1,hr=It.lerp(Br,wa,$)*(.15+.85*$e)*(ze==="graph"?.3:1),Es=1-Math.exp(-Q*(3.3+Wt*.15));mt.pos.lerp(cr,Es),mt.scale+=(hr-mt.scale)*Es;let ui=.16+Wt*.037,Ii=Wt*11.7,kr=3.2-$*1.6;mt.handle.group.position.copy(mt.pos),mt.handle.group.position.x+=jt(ae*ui+Ii,1.3,0)*kr*.55,mt.handle.group.position.y+=jt(0,ae*ui+Ii,2.7)*kr,mt.handle.group.rotation.y=mt.handle.baseRotY+jt(ae*ui*.7,Ii,4.1)*.1,mt.handle.group.rotation.z=jt(4.9,ae*ui*.6,Ii)*.045,mt.handle.group.scale.setScalar(Zu*mt.scale);let zr=rt===mt.id,ts=it===mt.id,Yn=vt.has(mt.id),ur=Yn&&Ne>.01?Ne*(.28+Math.sin(ae*5.2+Wt)*.14):0,Ea=(ze==="graph"?.08:ze==="expanded"?zr?1.25:Yn?.98:ts?.9:.28:ts?1.2:Yn?1.15:.62)+ur;mt.handle.setHighlight(Ea),mt.handle.tick(ae);let Hr=mt.handle.group.position.clone(),_=Hr.clone().sub(ve),ie=_.length()>1?ve.clone().addScaledVector(_.normalize(),pa*Ue*.92):ve.clone();_e(Wt,ie,Hr,Wt%2===0?1:-1,$,ae);let ge=M[Wt];if(ge){let Ce=ze==="graph"?.04:ze==="expanded"?zr?.88:Yn?.72:ts?.55:.1:(ts?.92:Yn?.9:.68)*$e,Oe=Math.min(1,Ce*(1+ur));ge.mainMat.opacity=Oe;let je=(ze==="expanded"?Oe*.22:(ts||Yn?.32:.18)*$e*(ze==="graph"?.1:1))*(1+ur*.6);ge.subLines.forEach(ht=>{ht.mat.opacity=Math.min(.65,je)})}let xe=Kv(mt.handle.group.position,R,tn,Nt);dt.push({id:mt.id,x:xe.x,y:xe.y,scale:mt.scale})});let gn=Z.points.geometry.attributes.position,$n=Z.points.geometry.attributes.aAlpha;M.forEach((mt,Wt)=>{let $t=i[Wt]?.id,Qi=rt===$t,Vn=$t?vt.has($t):!1,Ln=ze==="expanded"&&Qi||Vn?1.8:1,Ai=1;yt==="thinking"&&Vn?(Ai=-1,Ln=3.4):yt==="streaming"&&(Vn||Qi)&&(Ai=1,Ln=2.4);let Ci=Vn&&yt!=="idle"?1.2:1;for(let Ri=0;Ri<z;Ri++){let ji=Wt*z+Ri,Dn=fe[ji];Dn.pos=(Dn.pos+Q*Dn.speed*Ln*Ai+10)%1;let es=mt.curve.getPoint(Dn.pos);gn.setXYZ(ji,es.x,es.y,es.z),$n.setX(ji,Math.min(1,Math.pow(Math.sin(Math.PI*Dn.pos),1.35)*Ci))}}),gn.needsUpdate=!0,$n.needsUpdate=!0,Z.material.uniforms.uOpacity.value=(.88+Ne*.18)*$e*de;let qt=(ze==="graph"?0:1)*Xe;K.points.position.x=-Ke.x*52*qt,K.points.position.y=-Ke.y*30*qt,K.points.rotation.y+=Q*.01,K.material.uniforms.uOpacity.value=(.55+$*.12)*de;let Ti=tn*.66,Pt=Nt*.56,un=Kc(Ti,Pt,tn,Nt);be.group.position.set(un.x-Ke.x*30*qt,un.y-Ke.y*18*qt,-240),be.group.rotation.x=-Ke.y*.1*qt,be.group.rotation.y=Ke.x*.14*qt,be.group.scale.set(1.52,1.14,1.08);let Ki=Xt>80?.34:1,dn=$*Ki*de*(on?1:0);be.tick(ae,dn,Ne);let hi=dt.length!==Te.length;if(!hi)for(let mt=0;mt<dt.length;mt++){let Wt=dt[mt],$t=Te[mt];if(Math.abs(Wt.x-$t.x)>=.5||Math.abs(Wt.y-$t.y)>=.5||Math.abs(Wt.scale-$t.scale)>=.01){hi=!0;break}}hi&&(Te.length=0,Te.push(...dt),g.current.onLayout(dt)),Je.uniforms.uTime.value=ae,Je.uniforms.uModeFactor.value=$,ye.render()};Ze=requestAnimationFrame(Pe);let ee=()=>{document.hidden?(Me=!1,cancelAnimationFrame(Ze)):Me||(Me=!0,lt=performance.now(),Ze=requestAnimationFrame(Pe))};return document.addEventListener("visibilitychange",ee),()=>{Me=!1,cancelAnimationFrame(Ze),w.removeEventListener("pointermove",H),w.removeEventListener("pointerdown",se),window.removeEventListener("pointermove",ue),document.documentElement.removeEventListener("pointerleave",te),window.removeEventListener("blur",te),window.removeEventListener("resize",qe),re?.disconnect(),document.removeEventListener("visibilitychange",ee),ye.dispose(),k.dispose(),C.traverse(B=>{let Q=B;Q.geometry&&Q.geometry.dispose();let ae=Q.material,ke=ze=>{let rt=ze.map;rt&&rt.dispose(),ze.dispose()};Array.isArray(ae)?ae.forEach(ke):ae&&ke(ae)})}},[v]),A("canvas",{className:"scene",ref:u})}var td=require("react");function nd({size:i=18,className:e}){let t=(0,td.useId)().replace(/[:]/g,""),n=`nm-gold-${t}`,s=`nm-violet-${t}`,r=`nm-mint-${t}`,o=`nm-core-${t}`,a=`nm-halo-${t}`;return oe("svg",{width:i,height:i,viewBox:"0 0 32 32",fill:"none",className:e,"aria-hidden":"true",focusable:"false",children:[oe("defs",{children:[oe("linearGradient",{id:n,x1:"16",y1:"13",x2:"14",y2:"5.6",gradientUnits:"userSpaceOnUse",children:[A("stop",{offset:"0%",stopColor:"#fff0c8"}),A("stop",{offset:"100%",stopColor:"#ffc978"})]}),oe("linearGradient",{id:s,x1:"13",y1:"18",x2:"7",y2:"23",gradientUnits:"userSpaceOnUse",children:[A("stop",{offset:"0%",stopColor:"#efe4ff"}),A("stop",{offset:"100%",stopColor:"#b9a2ff"})]}),oe("linearGradient",{id:r,x1:"19",y1:"18",x2:"25",y2:"23",gradientUnits:"userSpaceOnUse",children:[A("stop",{offset:"0%",stopColor:"#e6fff8"}),A("stop",{offset:"100%",stopColor:"#6fe9c3"})]}),oe("radialGradient",{id:o,cx:"50%",cy:"50%",r:"50%",children:[A("stop",{offset:"0%",stopColor:"#fffdf4"}),A("stop",{offset:"45%",stopColor:"#ffe2a6"}),A("stop",{offset:"100%",stopColor:"#ffbc5e"})]}),oe("radialGradient",{id:a,cx:"50%",cy:"50%",r:"50%",children:[A("stop",{offset:"0%",stopColor:"#ffd08a",stopOpacity:"0.5"}),A("stop",{offset:"55%",stopColor:"#ffd08a",stopOpacity:"0.14"}),A("stop",{offset:"100%",stopColor:"#ffd08a",stopOpacity:"0"})]})]}),A("circle",{cx:"16",cy:"16",r:"12.3",stroke:"#ffd08a",strokeOpacity:"0.2",strokeWidth:"0.8"}),A("circle",{cx:"16",cy:"16",r:"12.3",stroke:"#c9b8ff",strokeOpacity:"0.14",strokeWidth:"0.8",strokeDasharray:"1.4 3.6"}),A("circle",{cx:"16",cy:"16",r:"9",fill:`url(#${a})`}),A("path",{d:"M16 12.5C15.7 9.6 15.2 7.8 14.3 6.1",stroke:`url(#${n})`,strokeWidth:"1.55",strokeLinecap:"round"}),A("path",{d:"M12.9 18.3C11 20 9.1 21.4 7.4 22.5",stroke:`url(#${s})`,strokeWidth:"1.45",strokeLinecap:"round"}),A("path",{d:"M19.1 18.3C21 20 22.9 21.4 24.6 22.5",stroke:`url(#${r})`,strokeWidth:"1.45",strokeLinecap:"round"}),A("path",{d:"M15.5 9.1C17.2 8.2 18.3 7.7 19.5 7.3",stroke:"#d7c6ff",strokeWidth:"0.85",strokeOpacity:"0.7",strokeLinecap:"round"}),A("path",{d:"M12.5 20.6C12.1 22.2 11.8 23.4 11.5 24.5",stroke:"#ffd79a",strokeWidth:"0.75",strokeOpacity:"0.55",strokeLinecap:"round"}),A("path",{d:"M20.3 20.2C20.8 21.8 21.1 23 21.4 24.2",stroke:"#9df3da",strokeWidth:"0.75",strokeOpacity:"0.55",strokeLinecap:"round"}),A("circle",{cx:"14.3",cy:"6.1",r:"1.45",fill:"#ffd79a"}),A("circle",{cx:"14.3",cy:"6.1",r:"2.7",fill:"#ffd79a",fillOpacity:"0.14"}),A("circle",{cx:"7.4",cy:"22.5",r:"1.35",fill:"#d9c9ff"}),A("circle",{cx:"7.4",cy:"22.5",r:"2.5",fill:"#c9b8ff",fillOpacity:"0.14"}),A("circle",{cx:"24.6",cy:"22.5",r:"1.3",fill:"#8df2d4"}),A("circle",{cx:"24.6",cy:"22.5",r:"2.4",fill:"#7ef0c4",fillOpacity:"0.14"}),A("circle",{cx:"19.5",cy:"7.3",r:"0.75",fill:"#e8dcff",fillOpacity:"0.85"}),A("circle",{cx:"11.5",cy:"24.5",r:"0.65",fill:"#ffe3b0",fillOpacity:"0.72"}),A("circle",{cx:"21.4",cy:"24.2",r:"0.7",fill:"#a8f4de",fillOpacity:"0.72"}),A("circle",{cx:"16",cy:"16",r:"3.25",fill:`url(#${o})`}),A("circle",{cx:"16",cy:"16",r:"1.2",fill:"#fffdf7"})]})}var ga=require("react");function Qv({lang:i,code:e}){let[t,n]=(0,ga.useState)(!1);return oe("div",{className:"md-code-block",children:[oe("div",{className:"md-code-head",children:[A("span",{className:"md-code-lang",children:i||"text"}),A("button",{type:"button",className:"md-code-copy",onClick:()=>{let r=()=>{n(!0),window.setTimeout(()=>n(!1),1600)};navigator.clipboard?.writeText?navigator.clipboard.writeText(e).then(r).catch(()=>{Fr(e),r()}):(Fr(e),r())},children:t?"\u5DF2\u590D\u5236 \u2713":"\u590D\u5236"})]}),A("pre",{className:"md-code-pre",children:A("code",{children:e})})]})}function Fr(i){try{let e=document.createElement("textarea");e.value=i,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select(),document.execCommand("copy"),document.body.removeChild(e)}catch{}}var jv="(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|~~[^~\\n]+~~|\\*[^*\\n]+\\*|\\[[^\\]\\n]+\\]\\([^)\\n]+\\))";function li(i,e,t=0){if(!i||t>6)return[i];let n=[],s=new RegExp(jv,"g"),r=0,o,a=0;for(;(o=s.exec(i))!==null;){let l=s.lastIndex;if(l<=o.index)break;o.index>r&&n.push(i.slice(r,o.index));let c=o[0],h=`${e}-${a++}`;if(c.startsWith("`")&&c.endsWith("`"))n.push(A("code",{className:"md-inline-code",children:c.slice(1,-1)},h));else if(c.startsWith("**")&&c.endsWith("**"))n.push(A("strong",{children:li(c.slice(2,-2),h,t+1)},h));else if(c.startsWith("~~")&&c.endsWith("~~"))n.push(A("del",{children:li(c.slice(2,-2),h,t+1)},h));else if(c.startsWith("*")&&c.endsWith("*"))n.push(A("em",{children:li(c.slice(1,-1),h,t+1)},h));else if(c.startsWith("[")){let f=/^\[([^\]\n]+)\]\(([^)\n]+)\)$/.exec(c);if(f){let[,d,u]=f;/^https?:\/\//i.test(u)?n.push(A("a",{className:"md-link",href:u,target:"_blank",rel:"noreferrer",children:d},h)):n.push(A("span",{className:"md-link-pill",title:u,children:d},h))}else n.push(c)}r=l}return r<i.length&&n.push(i.slice(r)),n}function id(i){let e=i.trim();return!e.includes("|")||!e.includes("-")?!1:/^\|?(\s*:?-{2,}:?\s*\|)+\s*(:?-{2,}:?\s*\|?)?$/.test(e)}function sd(i){let e=i.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(t=>t.trim())}function ex(i){let e=i.trim();return!!(!e||e.startsWith("```")||/^#{1,4}\s+/.test(e)||/^(?:-{3,}|\*{3,}|_{3,})$/.test(e)||e.startsWith(">")||/^(?:[-*•])\s+/.test(e)||/^\d+\.\s+/.test(e))}function va({text:i}){let e=String(i??"").replace(/\r\n/g,`
`);if(!e.trim())return null;let t=e.split(`
`),n=[],s=0,r=0;for(;s<t.length;){let o=s,a=t[s],l=a.trim();if(!l){s++;continue}if(l.startsWith("```")){let d=l.slice(3).trim(),u=[];for(s++;s<t.length&&!t[s].trim().startsWith("```");)u.push(t[s]),s++;s<t.length&&t[s].trim().startsWith("```")&&s++,n.push(A(Qv,{lang:d,code:u.join(`
`)},`blk-${r++}`));continue}let c=/^(#{1,4})\s+(.+)$/.exec(l);if(c){let d=c[1].length,u=li(c[2],`h-${r}`);d===1?n.push(A("h1",{className:"md-h1",children:u},`blk-${r++}`)):d===2?n.push(A("h2",{className:"md-h2",children:u},`blk-${r++}`)):d===3?n.push(A("h3",{className:"md-h3",children:u},`blk-${r++}`)):n.push(A("h4",{className:"md-h4",children:u},`blk-${r++}`)),s++;continue}if(/^(?:-{3,}|\*{3,}|_{3,})$/.test(l)){n.push(A("hr",{className:"md-hr"},`blk-${r++}`)),s++;continue}if(l.includes("|")&&s+1<t.length&&id(t[s+1])){let d=sd(a);s+=2;let u=[];for(;s<t.length&&t[s].trim().includes("|")&&t[s].trim()!=="";)u.push(sd(t[s])),s++;let v=`tbl-${r++}`;n.push(A("div",{className:"md-table-wrap",children:oe("table",{className:"md-table",children:[A("thead",{children:A("tr",{children:d.map((g,p)=>A("th",{children:li(g,`${v}-h-${p}`)},`${v}-h-${p}`))})}),A("tbody",{children:u.map((g,p)=>A("tr",{children:d.map((m,w)=>A("td",{children:li(g[w]??"",`${v}-r-${p}-c-${w}`)},`${v}-r-${p}-c-${w}`))},`${v}-r-${p}`))})]})},v));continue}if(l.startsWith(">")){let d=[];for(;s<t.length&&t[s].trim().startsWith(">");)d.push(t[s].trim().replace(/^>\s?/,"")),s++;let u=`q-${r++}`;n.push(A("blockquote",{className:"md-quote",children:d.map((v,g)=>A("div",{children:li(v,`${u}-${g}`)},`${u}-${g}`))},u));continue}if(/^(?:[-*•])\s+/.test(l)){let d=[];for(;s<t.length&&/^(?:[-*•])\s+/.test(t[s].trim());)d.push(t[s].trim().replace(/^(?:[-*•])\s+/,"")),s++;let u=`ul-${r++}`;n.push(A("ul",{className:"md-ul",children:d.map((v,g)=>A("li",{children:li(v,`${u}-${g}`)},`${u}-${g}`))},u));continue}if(/^\d+\.\s+/.test(l)){let d=[];for(;s<t.length&&/^\d+\.\s+/.test(t[s].trim());)d.push(t[s].trim().replace(/^\d+\.\s+/,"")),s++;let u=`ol-${r++}`;n.push(A("ol",{className:"md-ol",children:d.map((v,g)=>A("li",{children:li(v,`${u}-${g}`)},`${u}-${g}`))},u));continue}let h=[a];for(s++;s<t.length&&!ex(t[s])&&!(t[s].includes("|")&&s+1<t.length&&id(t[s+1]));)h.push(t[s]),s++;let f=`p-${r++}`;n.push(A("p",{className:"md-p",children:h.map((d,u)=>oe(ga.Fragment,{children:[u>0&&A("br",{}),li(d,`${f}-${u}`)]},`${f}-${u}`))},f)),s===o&&s++}return A("div",{className:"md-root",children:n})}function Or(i,e,t,n){let s=new Set(i),r=new Map;for(let h of e)!s.has(h.fromSessionId)||!s.has(h.toSessionId)||(r.has(h.fromSessionId)||r.set(h.fromSessionId,[]),r.has(h.toSessionId)||r.set(h.toSessionId,[]),r.get(h.fromSessionId).push(h.toSessionId),r.get(h.toSessionId).push(h.fromSessionId));let o=new Set,a=[],l=[];for(let h of i){if(o.has(h))continue;let f=r.get(h);if(!f||f.length===0){o.add(h),t.has(h)&&l.push(h);continue}let d=[h];o.add(h);let u=new Set([h]);for(;d.length>0;){let g=d.shift();for(let p of r.get(g)??[])o.has(p)||(o.add(p),u.add(p),d.push(p))}let v=i.filter(g=>u.has(g)&&t.has(g));v.length>=2?a.push(v):l.push(...v)}let c=[...a];return l.length>0&&c.push(l),c.map((h,f)=>{let d=h.map(g=>t.get(g)).filter(g=>!!g),u=d[0],v=(u&&n.get(u.branchId))??"#c6b8ff";return{id:`chain:${[...h].sort().join("|")}`,index:f+1,sessionIds:h,sessions:d,color:v}})}function ad(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function jc(i){if(i.length===0)return"";if(i.length===1)return`M ${i[0].x.toFixed(1)} ${i[0].y.toFixed(1)}`;let e=[`M ${i[0].x.toFixed(1)} ${i[0].y.toFixed(1)}`];for(let t=0;t<i.length-1;t++){let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],o=i[Math.min(i.length-1,t+2)],a=s.x+(r.x-n.x)/6,l=s.y+(r.y-n.y)/6,c=r.x-(o.x-s.x)/6,h=r.y-(o.y-s.y)/6;e.push(`C ${a.toFixed(1)} ${l.toFixed(1)}, ${c.toFixed(1)} ${h.toFixed(1)}, ${r.x.toFixed(1)} ${r.y.toFixed(1)}`)}return e.join(" ")}function rd(i,e,t=0,n,s=""){let r=i.x,o=i.y,a=e.x,l=e.y,c=a-r,h=l-o,f=Math.max(1,Math.hypot(c,h)),d=ad(s||`${Math.round(r)},${Math.round(o)}->${Math.round(a)},${Math.round(l)}:${t}`),u=(d>>>2&255)/255,v=(d>>>10&255)/255,g=(d>>>18&255)/255,p=(d>>>26&63)/63,m=(d*2654435761>>>16&255)/255,w=d&1?-1:1,S,E,k,P,C=n?.isExpanded&&(i.kind==="plate"&&e.kind==="port"||e.kind==="plate"&&i.kind==="port"),R=!!(n?.isExpanded&&i.kind==="plate"&&e.kind==="plate"&&Math.abs(c)<64),J=Math.max(r,a)+4;if(C&&n){let ne=i.kind==="plate",Y=ne?i:e,N=ne?e:i,K=Math.max(80,N.x-Y.x),ce,le,we,be;if(Y.y<=n.listTopY+34&&N.y<=n.listTopY+56){let ye=Math.max(74,Math.min(Y.y,N.y)-(36+u*22)-t%2*12);ce=Y.x+K*(.3+v*.12),le=ye+(g-.5)*18,we=N.x-K*(.16+p*.1),be=ye-(g-.5)*16}else{let ye=Math.min(Math.max(180,n.viewportH-142),Math.max(Y.y+44,N.y+92,n.listBottomY+42)+t%4*28+u*22);ce=Y.x+K*(.32+v*.1),le=Y.y+(ye-Y.y)*(.76+g*.14),we=N.x-Math.min(128,K*(.11+p*.08)),be=Math.max(N.y+92,ye)}S=ne?ce:we,E=ne?le:be,k=ne?we:ce,P=ne?be:le}else if(R){let ne=62+u*68+t%3*14,Y=.2+v*.18;S=r+ne*(.86+g*.28),E=o+h*Y,k=a+ne*(.72+p*.34),P=l-h*(.38-Y*.5)}else if(Math.abs(c)<48){let ne=n?.viewportH&&r>760?-1:1,Y=Math.max(54,Math.min(125,Math.abs(h)*.38+u*32))*ne;S=r+Y*(.85+v*.25),E=o+h*(.24+g*.14),k=a+Y*(.75+p*.3),P=l-h*(.22+(1-g)*.14)}else{let ne=c/f,Y=h/f,N=-Y,K=ne,ce=Math.max(64,Math.min(180,f*(.19+u*.11)))*w;if(i.outX!==void 0||e.outX!==void 0){let le=Math.max(58,Math.min(185,f*(.28+v*.1))),we=Math.max(58,Math.min(185,f*(.28+g*.1))),be=i.outX??ne,ye=i.outY??Y,Be=e.outX??-ne,Je=e.outY??-Y,L=ce*(.42+p*.28),wt=ce*(.34+(1-p)*.26);S=r+be*le+N*L,E=o+ye*le+K*L,k=a+Be*we+N*wt,P=l+Je*we+K*wt}else{let le=.26+v*.12,we=.66+g*.14;S=r+c*le+N*ce*(.82+p*.36),E=o+h*le+K*ce*(.82+p*.36),k=r+c*we+N*ce*(.64+(1-p)*.34),P=o+h*we+K*ce*(.64+(1-p)*.34)}}let x=10,M=1.5+u*.9,z=3+v*1.4,q=g*Math.PI*2,Z=p*Math.PI*2,fe=Math.min(34,f*.055)*w,G=Math.min(14,f*.022)*(d&2?-1:1),pe=Math.min(11,Math.max(6,f*.02)),W=Math.min(10,Math.max(6,f*.018)),Ae=[],Re=[],j=[];for(let ne=0;ne<=x;ne++){let Y=ne/x,N=1-Y,K=N*N*N*r+3*N*N*Y*S+3*N*Y*Y*k+Y*Y*Y*a,ce=N*N*N*o+3*N*N*Y*E+3*N*Y*Y*P+Y*Y*Y*l,le=3*N*N*(S-r)+6*N*Y*(k-S)+3*Y*Y*(a-k),we=3*N*N*(E-o)+6*N*Y*(P-E)+3*Y*Y*(l-P),be=Math.hypot(le,we),ye=be>1e-4?-we/be:0,Be=be>1e-4?le/be:-1,Je=ne===0||ne===x?0:Math.pow(Math.sin(Math.PI*Y),1.35),L=(Math.sin(Y*Math.PI*M+q)*fe+Math.sin(Y*Math.PI*z+Z)*G)*Je,wt=K+ye*L,Ke=ce+Be*L;R&&Y>.08&&Y<.92&&wt<J&&(wt=J),Ae.push({x:wt,y:Ke});let Ve=Math.sin(Y*Math.PI*(2.6+m*.8)+q+1.1)*pe*Je,Xe=Math.sin(Y*Math.PI*(2.3+(1-m)*.9)+Z+2.6)*W*Je,st=wt+ye*Ve,Ye=wt-ye*Xe;R&&Y>.08&&Y<.92&&(st<J-2&&(st=J-2),Ye<J-2&&(Ye=J-2)),Re.push({x:st,y:Ke+Be*Ve}),j.push({x:Ye,y:Ke-Be*Xe})}return{path:jc(Ae),subPathA:jc(Re),subPathB:jc(j)}}var tx=[],nx=[],od=[{dx:-34,dy:34},{dx:-70,dy:58},{dx:-40,dy:52},{dx:-62,dy:60},{dx:-44,dy:58},{dx:-52,dy:44},{dx:-48,dy:48},{dx:-52,dy:32}];function eh(i){if(!i)return"";let e=new Date(i),t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${n}`}function Kt(i,e=20){let t=String(i||"").trim();return t.length>e?`${t.slice(0,e-1)}\u2026`:t}var ld="dsh-neural-studio:studio-state:v1",xa=null;function zn(i){let e=Array.from(new Set(i.filter(t=>typeof t=="string"&&t.length>0))).sort();return e.length>0?`set:${e.join("|")}`:""}function th(i){let e=i&&typeof i=="object"?i:{},t=Array.isArray(e.chatMessages)?e.chatMessages.filter(u=>u&&typeof u.id=="string"&&typeof u.role=="string"&&!u.streaming).slice(-80):[],n=typeof e.drawerWidthPx=="number"&&Number.isFinite(e.drawerWidthPx)?Math.round(e.drawerWidthPx):null,s=e.chainChatMap&&typeof e.chainChatMap=="object"&&!Array.isArray(e.chainChatMap)?Object.fromEntries(Object.entries(e.chainChatMap).filter(u=>typeof u[0]=="string"&&u[0].startsWith("set:")&&typeof u[1]=="string"&&u[1].length>0)):{},r=Array.isArray(e.synapseLinks)?e.synapseLinks.filter(u=>!!(u&&typeof u.id=="string"&&typeof u.fromSessionId=="string"&&typeof u.toSessionId=="string")):[],o=new Set;for(let u of r)o.add(u.fromSessionId),o.add(u.toSessionId);let a=Array.isArray(e.wiredSessionIds)?e.wiredSessionIds.filter(u=>typeof u=="string"&&o.has(u)):[],l=Array.isArray(e.chatSources)?e.chatSources:[],c=zn(a),h=zn(l.map(u=>u.sessionId)),f=c===h;if(!f&&h){let u=new Map;for(let g of r)u.has(g.fromSessionId)||u.set(g.fromSessionId,[]),u.has(g.toSessionId)||u.set(g.toSessionId,[]),u.get(g.fromSessionId).push(g.toSessionId),u.get(g.toSessionId).push(g.fromSessionId);let v=new Set;for(let g of a){if(v.has(g))continue;let p=[g];v.add(g);let m=[];for(;p.length>0;){let w=p.shift();m.push(w);for(let S of u.get(w)??[])v.has(S)||(v.add(S),p.push(S))}if(zn(m)===h){f=!0;break}}f||(f=r.some(g=>zn([g.fromSessionId,g.toSessionId])===h))}let d=l.length===0||f;return{activeBranchId:typeof e.activeBranchId=="string"?e.activeBranchId:null,wiredSessionIds:a,synapseLinks:r,activeChainId:typeof e.activeChainId=="string"?e.activeChainId:null,chainChatMap:s,drawerOpen:!!e.drawerOpen,panelTab:e.panelTab==="preview"?"preview":"chat",drawerWide:!!e.drawerWide,drawerWidthPx:n&&n>=380?n:null,chatSessionId:d&&typeof e.chatSessionId=="string"?e.chatSessionId:null,chatSources:d?l:[],chatMessages:d?t:[]}}function ix(){if(xa)return xa;try{let i=window.localStorage?.getItem(ld);if(i){let e=th(JSON.parse(i));return xa=e,e}}catch{}return th({})}function sx(i){let e=th(i);xa=e;try{window.localStorage?.setItem(ld,JSON.stringify(e))}catch{}}function nh(){let[i]=(0,me.useState)(()=>ix()),[e,t]=(0,me.useState)(null),[n,s]=(0,me.useState)(i.activeBranchId),[r,o]=(0,me.useState)(null),[a,l]=(0,me.useState)(i.wiredSessionIds),[c,h]=(0,me.useState)(i.synapseLinks),[f,d]=(0,me.useState)(i.activeChainId),[u,v]=(0,me.useState)(i.chainChatMap),[g,p]=(0,me.useState)(null),m=(0,me.useRef)(null);m.current=g;let[w,S]=(0,me.useState)(null),[E,k]=(0,me.useState)(()=>new Set),[P,C]=(0,me.useState)(null),[R,J]=(0,me.useState)([]),[x,M]=(0,me.useState)(null),[z,q]=(0,me.useState)(null),[Z,fe]=(0,me.useState)(!1),[G,pe]=(0,me.useState)(i.drawerOpen),[W,Ae]=(0,me.useState)(i.panelTab),[Re,j]=(0,me.useState)(i.drawerWide),[ne,Y]=(0,me.useState)(i.drawerWidthPx),[N,K]=(0,me.useState)(i.chatSessionId),[ce,le]=(0,me.useState)(i.chatMessages),[we,be]=(0,me.useState)(i.chatSources),[ye,Be]=(0,me.useState)(!1),[Je,L]=(0,me.useState)(0),[wt,Ke]=(0,me.useState)(!1),[Ve,Xe]=(0,me.useState)(!1),[st,Ye]=(0,me.useState)([]),T=(0,me.useRef)(!1),[b,H]=(0,me.useState)(null),se=(0,me.useRef)(null),ue=(0,me.useRef)({since:0,minAssistantCount:0}),[te,qe]=(0,me.useState)(null),[re,ve]=(0,me.useState)(!1),Ue=(0,me.useCallback)(async(_=!1)=>{ve(!0);try{let U=await Ni.balance(_);qe(U)}catch(U){qe({ok:!1,error:String(U?.message||U),updatedAt:Date.now()})}finally{ve(!1)}},[]);(0,me.useEffect)(()=>{let _=!0,U=async()=>{_&&await Ue(!1)};U();let ie=window.setInterval(()=>{U()},6e4);return()=>{_=!1,window.clearInterval(ie)}},[Ue]);let $=!!te?.ok,de=te?.ok?te.total??null:null,Ne={CNY:"\xA5",USD:"$",EUR:"\u20AC"}[String(te?.currency||"CNY")]??"",Te=te?.ok?`${Ne}${de===null?"\u2014":de>=100?de.toFixed(1):de.toFixed(2)}`:te?.error?"\u672A\u8FDE\u63A5":"\xB7\xB7\xB7",_e=$&&de!==null&&de<2,Ze=te&&te.ok?[`DeepSeek \u4F59\u989D ${Te}`,`\u8D60\u9001 ${Ne}${te.granted??"\u2014"} \xB7 \u5145\u503C ${Ne}${te.toppedUp??"\u2014"}`,`${new Date(te.updatedAt).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})} \u66F4\u65B0 \xB7 \u70B9\u51FB\u5237\u65B0`].join(`
`):te?.error?`${te.error}${te.hint?`
${te.hint}`:""}`:"\u6B63\u5728\u8BFB\u53D6 DeepSeek \u4F59\u989D",Me=(0,me.useMemo)(()=>{if(!ye)return"idle";let _=ce[ce.length-1];return _&&_.role==="assistant"&&_.streaming&&_.text.trim().length>0?"streaming":"thinking"},[ye,ce]);(0,me.useEffect)(()=>{let _=T.current;T.current=ye,_&&!ye&&ce.some(U=>U.role==="assistant"&&!U.streaming)&&L(U=>U+1)},[ye,ce]);let[lt,F]=(0,me.useState)(""),[Pe,ee]=(0,me.useState)(!1),[B,Q]=(0,me.useState)(null),[ae,ke]=(0,me.useState)(null),ze=(0,me.useCallback)((_,U)=>{let ie=()=>{H(_),window.setTimeout(()=>{H(ge=>ge===_?null:ge)},1600)};navigator.clipboard?.writeText?navigator.clipboard.writeText(U).then(ie).catch(()=>{Fr(U),ie()}):(Fr(U),ie())},[]),[rt,it]=(0,me.useState)([]),yt=(0,me.useRef)(new Map),Xt=(0,me.useRef)(null),on=(0,me.useRef)(new Map),mn=(0,me.useRef)(new Map),en=(0,me.useRef)(null),[cn,qn]=(0,me.useState)(null),[Nn,tn]=(0,me.useState)([]),Nt=(0,me.useRef)(null),[Ft,ci]=(0,me.useState)(()=>({w:window.innerWidth,h:window.innerHeight}));(0,me.useEffect)(()=>{let _=()=>{let ie=Nt.current,ge=(ie&&ie.clientWidth>0?ie.clientWidth:window.innerWidth)||1,xe=(ie&&ie.clientHeight>0?ie.clientHeight:window.innerHeight)||1;ci(Ce=>Ce.w===ge&&Ce.h===xe?Ce:{w:ge,h:xe})};_(),window.addEventListener("resize",_);let U=typeof ResizeObserver<"u"?new ResizeObserver(_):null;return U&&Nt.current&&U.observe(Nt.current),()=>{window.removeEventListener("resize",_),U?.disconnect()}},[]);let Gt=(0,me.useCallback)(async(_=!1)=>{try{ke(null),_&&await Ni.reindex();let U=await Ni.workspaces();if(t(U),U.sessions.length>0){let ie=new Set(U.sessions.map(ge=>ge.sessionId));l(ge=>{let xe=ge.filter(Ce=>ie.has(Ce));return xe.length===ge.length?ge:xe}),h(ge=>{let xe=ge.filter(Ce=>ie.has(Ce.fromSessionId)&&ie.has(Ce.toSessionId));return xe.length===ge.length?ge:xe})}if(U.branches.length>0){let ie=new Set(U.branches.map(ge=>ge.id));s(ge=>ge&&!ie.has(ge)?null:ge)}}catch(U){ke(String(U))}},[]);(0,me.useEffect)(()=>{Gt(!1)},[Gt]),(0,me.useEffect)(()=>{sx({activeBranchId:n,wiredSessionIds:a,synapseLinks:c,activeChainId:f,chainChatMap:u,drawerOpen:G,panelTab:W,drawerWide:Re,drawerWidthPx:ne,chatSessionId:N,chatSources:we,chatMessages:ce})},[n,a,c,f,u,G,W,Re,ne,N,we,ce]);let Ut=(0,me.useCallback)(async _=>{try{let U=await Ni.chatState(_);if(U.ok){if(U.archived){ue.current={since:0,minAssistantCount:0},K(null),le([]),be([]),Be(!1),Q("\u539F\u4E32\u63A5\u4F1A\u8BDD\u5DF2\u88AB\u5F52\u6863\uFF0C\u5DF2\u91CD\u7F6E\u4E3A\u5168\u65B0\u5BF9\u8BDD\uFF08\u4E0B\u6B21\u53D1\u9001\u5C06\u81EA\u52A8\u5F52\u5165 Project_\u4E32\u63A5\uFF09");return}if(U.blocked&&!U.running){ue.current={since:0,minAssistantCount:0},le(U.messages.length>0?U.messages:[]),Be(!1),ke("\u8BE5\u4F1A\u8BDD\u5DF2\u88AB\u7CFB\u7EDF\u62E6\u622A\uFF08\u53EF\u80FD\u5DF2\u5F52\u6863\uFF09\uFF0C\u8BF7\u70B9\u51FB\u300C+ \u65B0\u5BF9\u8BDD\u300D\u5F00\u542F\u65B0\u4E32\u63A5\u4F1A\u8BDD");return}U.messages.filter(xe=>xe.role==="assistant"&&!xe.streaming).length>=ue.current.minAssistantCount&&(ue.current={since:0,minAssistantCount:0}),le(xe=>{if(U.messages.length===0)return xe;let Ce=U.messages.filter(je=>je.role==="user").length,Oe=xe.filter(je=>je.role==="user").length;if(Ce<Oe){let je=[...xe].reverse().find(ht=>ht.id.startsWith("opt-"));if(je)return[...U.messages,je]}return U.messages}),U.sources?.length&&be(U.sources);let ge=ue.current.since>0&&Date.now()-ue.current.since<2e4;Be(!!(U.running||ge))}}catch{}},[]);(0,me.useEffect)(()=>{if(!N||(Ut(N),!ye))return;let _=setInterval(()=>{Ut(N)},650);return()=>clearInterval(_)},[N,ye,Ut]),(0,me.useEffect)(()=>{W==="chat"&&G&&se.current?.scrollIntoView({behavior:"smooth",block:"end"})},[ce.length,ye,W,G]);let Et=e?.branches??tx,hn=e?.sessions??nx,y=(0,me.useMemo)(()=>{let _=new Map;for(let U of hn)_.set(U.sessionId,U);return _},[hn]),I=(0,me.useMemo)(()=>Et.find(_=>_.id===n)??null,[Et,n]),V=(0,me.useMemo)(()=>new Set(a),[a]),X=(0,me.useMemo)(()=>new Map(Et.map(_=>[_.id,_.accent])),[Et]),O=(0,me.useMemo)(()=>a.map(_=>y.get(_)).filter(_=>!!_),[a,y]),he=(0,me.useMemo)(()=>Or(a,c,y,X),[a,c,y,X]),Se=(0,me.useMemo)(()=>{if(he.length===0)return null;if(he.length===1){if(c.length>=2){if(f&&f.startsWith("link:")){let _=f.slice(5);if(c.some(U=>U.id===_))return f}return"all"}return he[0].id}return f==="all"?"all":f&&he.some(_=>_.id===f)?f:he[0].id},[he,c,f]),Ie=(0,me.useMemo)(()=>{if(!Se||!Se.startsWith("link:"))return-1;let _=Se.slice(5);return c.findIndex(U=>U.id===_)},[Se,c]),De=(0,me.useMemo)(()=>Ie>=0?c[Ie]??null:null,[c,Ie]),Ge=(0,me.useMemo)(()=>Se&&Se!=="all"&&!Se.startsWith("link:")?he.find(_=>_.id===Se)??null:null,[he,Se]),Qe=(0,me.useMemo)(()=>De?[De.fromSessionId,De.toSessionId].filter(_=>y.has(_)):Ge?Ge.sessionIds:a,[De,Ge,a,y]),He=(0,me.useMemo)(()=>Qe.map(_=>y.get(_)).filter(_=>!!_),[Qe,y]),nt=(0,me.useMemo)(()=>zn(Qe),[Qe]),Tt=(0,me.useMemo)(()=>!Ve||!N?null:y.get(N)??hn.find(_=>_.sessionId===N)??null,[Ve,N,y,hn]),St=(0,me.useMemo)(()=>Ve?we.map(_=>_.sessionId).filter(_=>y.has(_)):[],[Ve,we,y]),nn=(0,me.useMemo)(()=>{let _=new Map;for(let U of he)for(let ie of U.sessionIds)_.set(ie,U.id);return _},[he]),At=(0,me.useMemo)(()=>{let _=new Set;for(let U of He)_.add(U.branchId);return[..._]},[He]),$e=(0,me.useMemo)(()=>{let _=new Map;for(let U of a){let ie=y.get(U);ie&&_.set(ie.branchId,(_.get(ie.branchId)??0)+1)}return _},[a,y]),dt=I!==null,vt=Math.max(480,Ft.w-300),gn=Math.round(Math.min(620,Math.max(430,Ft.w*.39))),$n=Math.round(Math.min(920,Math.max(640,Ft.w*.56))),Ti=Math.round(Math.min(vt,Math.max(380,ne??(Re?$n:gn)))),Pt=G?Ti+16:0,un=Ft.w-Pt,Ki=(0,me.useCallback)(_=>{_.preventDefault(),_.stopPropagation();let U=(Nt.current?.getBoundingClientRect().right??window.innerWidth)-16,ie=xe=>{let Ce=Math.round(Math.min(vt,Math.max(380,U-xe.clientX)));Y(Ce)},ge=()=>{window.removeEventListener("pointermove",ie),window.removeEventListener("pointerup",ge)};window.addEventListener("pointermove",ie),window.addEventListener("pointerup",ge)},[vt]),dn=_=>oe(Ss,{children:[_.reasoning&&oe("details",{className:"chat-reasoning",open:!!(_.streaming&&!_.text),children:[oe("summary",{className:"chat-reasoning-summary",children:[A("span",{className:"chat-reasoning-dot"}),A("span",{children:_.streaming&&!_.text?"\u6B63\u5728\u6DF1\u5EA6\u601D\u8003\u2026":`\u5DF2\u6DF1\u5EA6\u601D\u8003 \xB7 ${_.reasoning.length} \u5B57`})]}),A("div",{className:"chat-reasoning-body",children:_.reasoning})]}),_.tools&&_.tools.length>0&&oe("div",{className:"chat-tools-bar",children:[A("span",{className:"chat-tools-label",children:"\u2699 \u5DE5\u5177\u6B65\u9AA4"}),_.tools.map((U,ie)=>A("span",{className:"chat-tool-chip","data-status":U.status||"done","data-active":_.streaming?"true":void 0,children:U.name},`${U.id||U.name}-${ie}`))]}),_.text?oe("div",{className:"chat-bubble-md",children:[A(va,{text:_.text}),_.streaming&&A("span",{className:"chat-live-cursor","aria-hidden":"true"})]}):_.streaming&&A("div",{className:"chat-bubble-placeholder",children:"\u6B63\u5728\u6574\u7406\u56DE\u590D\u5185\u5BB9\u2026"}),!_.streaming&&_.text&&oe("div",{className:"chat-bubble-footer",children:[A("span",{className:"chat-bubble-status",children:_.durationMs?`\u5DF2\u5B8C\u6210 \xB7 ${(_.durationMs/1e3).toFixed(1)}s`:_.tools&&_.tools.length>0?`\u5DF2\u5B8C\u6210 \xB7 \u8C03\u7528 ${_.tools.length} \u4E2A\u5DE5\u5177`:"\u5DF2\u5B8C\u6210"}),A("button",{type:"button",className:"chat-copy-btn",onClick:()=>ze(_.id,_.text),children:b===_.id?"\u5DF2\u590D\u5236 \u2713":"\u590D\u5236\u56DE\u590D"})]})]}),hi=(0,me.useMemo)(()=>Et.map(_=>({id:_.id,color:_.accent})),[Et]),mt=(0,me.useCallback)(_=>{s(_)},[]);(0,me.useEffect)(()=>{let _=I?.subWorkspaces;!_||_.length===0||k(U=>{for(let ge of _)if(U.has(ge.id))return U;let ie=new Set(U);return ie.add(_[0].id),ie})},[I]);let Wt=(0,me.useCallback)(()=>{s(null)},[]),$t=(0,me.useCallback)((_,U)=>{if(Xe(!1),_===U&&!Ve)return;N&&_&&!Ve&&v(ge=>ge[_]===N?ge:{...ge,[_]:N});let ie=U?u[U]??null:null;ue.current={since:0,minAssistantCount:0},Ke(!1),K(ie),Be(!1),le([]),be([]),ie&&Ut(ie)},[Ve,N,u,Ut]),Qi=(0,me.useCallback)(_=>{if(a.includes(_)){let U=c.filter(Oe=>Oe.fromSessionId!==_&&Oe.toSessionId!==_),ie=new Set;for(let Oe of U)ie.add(Oe.fromSessionId),ie.add(Oe.toSessionId);let ge=a.filter(Oe=>Oe!==_&&ie.has(Oe));h(U),l(ge);let xe=Or(ge,U,y,X),Ce=ge.length===0?[]:xe.length===1?ge:xe[0]?.sessionIds??ge;xe.length<=1?d(U.length>=2?"all":xe[0]?.id??null):f&&f!=="all"&&!xe.some(Oe=>Oe.id===f)&&d(xe[0]?.id??null),$t(nt,zn(Ce))}},[a,c,y,X,f,nt,$t]),Vn=(0,me.useMemo)(()=>{let _=U=>String(U||"").trim().toLowerCase().replace(/[\s_-]+/g,"");return hn.filter(U=>_(U.workspace)==="project\u4E32\u63A5"||U.title.startsWith("\u795E\u7ECF\u4E32\u63A5")).slice(0,24)},[hn]),Ln=(0,me.useCallback)((_,U)=>{if((Se||"all")===_&&!Ve)return;let ge=[];if(_==="all")ge=a;else if(_.startsWith("link:")){let xe=_.slice(5),Ce=c.find(Oe=>Oe.id===xe);Ce&&(ge=[Ce.fromSessionId,Ce.toSessionId])}else{let xe=he.find(Ce=>Ce.id===_);xe&&(ge=xe.sessionIds)}if(d(_),$t(nt,zn(ge)),!U?.silent)if(_==="all")Q(`\u5DF2\u5207\u6362\u5230\u300C\u5168\u90E8\u878D\u5408\u300D\u6A21\u5F0F\uFF08\u5171 ${a.length} \u6761\u5BF9\u8BDD\uFF09`);else if(_.startsWith("link:")){let xe=_.slice(5),Ce=c.findIndex(je=>je.id===xe),Oe=Ce>=0?c[Ce]:void 0;if(Oe){let je=y.get(Oe.fromSessionId)?.workspace??"",ht=y.get(Oe.toSessionId)?.workspace??"";Q(`\u5DF2\u5207\u6362\u5230\u300C\u8FDE\u7EBF ${Ce+1}\u300D\u4E13\u5C5E\u5BF9\u8BDD\uFF1A${Kt(je,10)} \u21C4 ${Kt(ht,10)}`)}}else{let xe=he.find(Ce=>Ce.id===_);xe&&Q(`\u5DF2\u5207\u6362\u5230\u300C\u94FE\u8DEF ${xe.index}\u300D\u4E13\u5C5E\u5BF9\u8BDD\uFF08${xe.sessions.length} \u6761\uFF09`)}},[Se,Ve,a,he,c,y,nt,$t]),Ai=(0,me.useCallback)(_=>{let U=c.filter(Oe=>Oe.id!==_),ie=new Set;for(let Oe of U)ie.add(Oe.fromSessionId),ie.add(Oe.toSessionId);let ge=a.filter(Oe=>ie.has(Oe));h(U),l(ge);let xe=Or(ge,U,y,X),Ce=ge.length===0?[]:xe.length===1?ge:xe[0]?.sessionIds??ge;f===`link:${_}`?d(xe.length===1?U.length>=2?"all":xe[0].id:xe[0]?.id??null):xe.length<=1&&d(U.length>=2?"all":xe[0]?.id??null),$t(nt,zn(Ce))},[c,a,y,X,f,nt,$t]),Ci=(0,me.useCallback)(_=>{Ke(!1),_&&(_===N&&Ve||(Xe(!0),ue.current={since:0,minAssistantCount:0},K(_),le([]),be([]),Be(!1),Ae("chat"),pe(!0),Q("\u5DF2\u6253\u5F00\u5386\u53F2\u4E32\u63A5\u4F1A\u8BDD\uFF0C\u53EF\u76F4\u63A5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8FFD\u95EE"),Ut(_)))},[N,Ve,Ut]),Ri=(0,me.useCallback)(()=>{Xe(!1);let _=nt?u[nt]??null:null;ue.current={since:0,minAssistantCount:0},Ke(!1),K(_),Be(!1),le([]),be([]),_&&Ut(_),Q(De&&Ie>=0?`\u5DF2\u5207\u56DE\u5F53\u524D\u300C\u8FDE\u7EBF ${Ie+1}\u300D\u5BF9\u8BDD`:he.length>=2&&Ge?`\u5DF2\u5207\u56DE\u5F53\u524D\u300C\u94FE\u8DEF ${Ge.index}\u300D\u5BF9\u8BDD`:"\u5DF2\u5207\u56DE\u5F53\u524D\u4E32\u63A5\u5BF9\u8BDD\u7A97\u53E3")},[nt,u,Ut,De,Ie,he.length,Ge]),ji=(0,me.useCallback)(()=>{if(St.length<2||!N)return;let _=[...c];for(let Ce=0;Ce<St.length-1;Ce++){let Oe=St[Ce],je=St[Ce+1];if(Oe===je)continue;let ht=[Oe,je].sort().join("<>");_.some(bt=>bt.id===ht)||_.push({id:ht,fromSessionId:Oe,toSessionId:je})}let U=[...a];for(let Ce of St)U.includes(Ce)||U.push(Ce);h(_),l(U);let ie=zn(St);ie&&v(Ce=>({...Ce,[ie]:N}));let ge=Or(U,_,y,X),xe=ge.find(Ce=>St.every(Oe=>Ce.sessionIds.includes(Oe)));ge.length>=2&&xe?d(xe.id):ge.length===1&&_.length>=2?d("all"):xe&&d(xe.id),Xe(!1),Q(`\u5DF2\u6062\u590D\u8BE5\u5386\u53F2\u4F1A\u8BDD\u7684 ${St.length} \u6761\u5BF9\u8BDD\u8FDE\u7EBF`)},[St,N,c,a,y,X]),Dn=(0,me.useCallback)((_,U)=>{if(!_||!U||_===U)return;let ie=[_,U].sort().join("<>"),ge=c.some(We=>We.id===ie)?c:[...c,{id:ie,fromSessionId:_,toSessionId:U}],xe=[...a];xe.includes(_)||xe.push(_),xe.includes(U)||xe.push(U),h(ge),l(xe);let Ce=Or(xe,ge,y,X),Oe=Ce.find(We=>We.sessionIds.includes(_)||We.sessionIds.includes(U)),je=null,ht=xe;Ce.length>=2&&Oe?(je=Oe.id,ht=Oe.sessionIds):Ce.length===1&&ge.length>=2?(je="all",ht=xe):Oe&&(je=Oe.id,ht=Oe.sessionIds),d(je),$t(nt,zn(ht));let bt=Nt.current?.getBoundingClientRect(),xt=y.get(U),ot=mn.current.get(U)??(xt?yt.current.get(xt.branchId):void 0);if(bt&&ot){let We=ot.getBoundingClientRect(),at=`rip-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,ct=xt?Et.find(Le=>Le.id===xt.branchId)?.accent??"#c6b8ff":"#c6b8ff";Ye(Le=>[...Le,{id:at,x:We.left-bt.left+We.width/2,y:We.top-bt.top+We.height/2,color:ct}]),window.setTimeout(()=>{Ye(Le=>Le.filter(ut=>ut.id!==at))},780)}let _t=y.get(_),gt=y.get(U);_t&&gt&&Q(Ce.length>=2&&Oe?`\u5DF2\u63A5\u5165\u300C\u94FE\u8DEF ${Oe.index}\u300D\uFF1A${Kt(_t.title,12)} \u21C4 ${Kt(gt.title,12)}`:`\u5DF2\u5EFA\u7ACB\u795E\u7ECF\u8FDE\u63A5\uFF1A${Kt(_t.title,14)} \u21C4 ${Kt(gt.title,14)}`)},[c,a,y,X,Et,nt,$t]),es=(0,me.useCallback)(()=>{l([]),h([]),d(null),$t(nt,"")},[nt,$t]),Ma=(0,me.useCallback)((_,U,ie,ge)=>{_.preventDefault(),_.stopPropagation(),S(null);let xe=Nt.current?.getBoundingClientRect(),Ce=_.currentTarget.getBoundingClientRect(),Oe=xe?.left??0,je=xe?.top??0,ht=Ce.left-Oe+Ce.width/2,bt=Ce.top-je+Ce.height/2;p({fromSessionId:U,fromBranchId:ie,fromColor:ge,startX:ht,startY:bt,curX:_.clientX-Oe,curY:_.clientY-je,hoverBranchId:null,hoverSessionId:null})},[]),Sa=(0,me.useCallback)(async _=>{M(_),Ae("preview"),pe(!0),fe(!0);try{let U=await Ni.sessionDetail(_);q(U)}catch(U){ke(String(U))}finally{fe(!1)}},[]),cr=(0,me.useCallback)(()=>{ue.current={since:0,minAssistantCount:0},Ke(!1),!Ve&&nt&&v(_=>{if(!(nt in _))return _;let U={..._};return delete U[nt],U}),Xe(!1),K(null),le([]),be([]),Be(!1),Ae("chat"),pe(!0),Q(De&&Ie>=0?`\u5DF2\u4E3A\u300C\u8FDE\u7EBF ${Ie+1}\u300D\u91CD\u7F6E\u5168\u65B0\u5BF9\u8BDD`:he.length>=2&&Ge?`\u5DF2\u4E3A\u300C\u94FE\u8DEF ${Ge.index}\u300D\u91CD\u7F6E\u5168\u65B0\u5BF9\u8BDD`:"\u5DF2\u91CD\u7F6E\u4E3A\u65B0\u5BF9\u8BDD\uFF0C\u53D1\u9001\u6D88\u606F\u5C06\u5728\u795E\u7ECF\u4E32\u63A5\u5185\u5F00\u542F\u5168\u65B0\u878D\u5408\u4F1A\u8BDD")},[Ve,nt,he.length,Ge,De,Ie]),wa=(0,me.useCallback)(async()=>{if(N){ue.current={since:0,minAssistantCount:0};try{await Ni.chatCancel(N),Be(!1),await Ut(N)}catch(_){ke(String(_))}}},[N,Ut]),Br=(0,me.useCallback)(async()=>{let _=lt.trim(),U=!!(Ve&&N),ie=U?[]:Qe.length>0?Qe:x?[x]:[],ge=U?zn(we.map(je=>je.sessionId)):nt;if(U&&!_){Q("\u8BF7\u8F93\u5165\u8981\u7EE7\u7EED\u8FFD\u95EE\u7684\u5185\u5BB9");return}if(!_&&ie.length===0){Q("\u8BF7\u5148\u62D6\u7EBF\u8FDE\u63A5\u81F3\u5C11 1 \u7EC4\u5BF9\u8BDD\uFF0C\u6216\u8F93\u5165\u60F3\u5F00\u542F\u65B0\u5BF9\u8BDD\u7684\u95EE\u9898");return}let xe=_||`\u8BF7\u68B3\u7406\u5E76\u878D\u5408\u5DF2\u4E32\u63A5\u7684 ${ie.length} \u6761\u5BF9\u8BDD\u4E0A\u4E0B\u6587`,Ce=`opt-${Date.now()}`,Oe=ce.filter(je=>je.role==="assistant"&&!je.streaming).length;ue.current={since:Date.now(),minAssistantCount:Oe+1},ee(!0),Q(null),ke(null),Ae("chat"),pe(!0),le(je=>[...je,{id:Ce,role:"user",text:xe,sourceCount:ie.length}]),F(""),Be(!0);try{let je=!U&&ie[0]?y.get(ie[0]):void 0,ht=U?Tt?.path:I?.path||je?.path,bt=U?Tt?.workspaceId:I?.workspaceId||je?.workspaceId,xt=await Ni.chatSend({sessionId:N||void 0,sourceSessionIds:ie,message:_,cwd:ht,workspaceId:bt});xt.recreatedFromArchived?(ue.current={since:Date.now(),minAssistantCount:1},le([{id:Ce,role:"user",text:xe,sourceCount:ie.length}]),Q(`\u539F\u4F1A\u8BDD\u5DF2\u5F52\u6863\uFF0C\u5DF2\u81EA\u52A8\u5728\u300C${xt.workspace?.title||"Project_\u4E32\u63A5"}\u300D\u4E3A\u4F60\u5F00\u542F\u65B0\u5BF9\u8BDD`)):xt.workspace?.created&&Q(`\u5DF2\u81EA\u52A8\u521B\u5EFA\u4E13\u5C5E\u5DE5\u4F5C\u533A\u300C${xt.workspace.title}\u300D\u5E76\u5F00\u542F\u4E32\u63A5\u5BF9\u8BDD`),K(xt.sessionId),ge&&v(ot=>ot[ge]===xt.sessionId?ot:{...ot,[ge]:xt.sessionId}),xt.sources?.length&&be(xt.sources),xt.created&&window.setTimeout(()=>{Gt(!1)},600),await Ut(xt.sessionId),window.setTimeout(()=>{Ut(xt.sessionId)},1200)}catch(je){ue.current={since:0,minAssistantCount:0},Be(!1),ke(String(je))}finally{ee(!1)}},[lt,Ve,Tt,we,Qe,nt,x,ce,N,I,y,Gt,Ut]),hr=(0,me.useCallback)(()=>{if(!I){tn(_t=>_t.length===0?_t:[]);return}let _=yt.current.get(I.id)??Nt.current?.querySelector('.plate[data-focus="true"]'),ie=Nt.current?.getBoundingClientRect(),ge=ie?.left??0,xe=ie?.top??0,Ce=ie?.width||Ft.w,Oe=ie?.height||Ft.h,je=_?.getBoundingClientRect(),ht=je?je.right-ge:Math.max(335,Ce*.145+148),bt=je?je.top-xe+je.height/2:Oe*.45,xt=[],ot=(_t,gt,We,at)=>{let ct=on.current.get(_t);if(!ct)return;let Le=ct.getBoundingClientRect(),ut=Le.top-xe;if(Le.bottom-xe<56||ut>Oe-40)return;let et=Le.left-ge+Le.width/2,Yt=ut+Le.height/2,En=Math.max(80,et-ht),Bt=ht+En*.52,Tn=et-En*.46,Pi=`M ${ht.toFixed(1)} ${bt.toFixed(1)} C ${Bt.toFixed(1)} ${bt.toFixed(1)}, ${Tn.toFixed(1)} ${Yt.toFixed(1)}, ${et.toFixed(1)} ${Yt.toFixed(1)}`;xt.push({id:_t,path:Pi,wired:gt,active:We,delayMs:Math.min(at*45,480)})};if(I.subWorkspaces&&I.subWorkspaces.length>0){let _t=0;I.subWorkspaces.forEach(gt=>{let We=gt.sessions.some(ct=>V.has(ct.sessionId)),at=We||gt.sessions.some(ct=>x===ct.sessionId||cn===ct.sessionId);ot(gt.id,We,at,_t++),E.has(gt.id)&&gt.sessions.forEach(ct=>{let Le=V.has(ct.sessionId),ut=Le||x===ct.sessionId||cn===ct.sessionId;ot(ct.sessionId,Le,ut,_t++)})})}else I.sessions.forEach((_t,gt)=>{let We=V.has(_t.sessionId),at=We||x===_t.sessionId||cn===_t.sessionId;ot(_t.sessionId,We,at,gt)});tn(_t=>_t.length===xt.length&&_t.every((gt,We)=>{let at=xt[We];return gt.id===at.id&&gt.path===at.path&&gt.wired===at.wired&&gt.active===at.active})?_t:xt)},[I,Ft.w,Ft.h,V,x,cn,E]);(0,me.useEffect)(()=>{if(!I){tn(ge=>ge.length===0?ge:[]);return}let _=0,U=performance.now(),ie=ge=>{hr(),ge-U<1100&&(_=requestAnimationFrame(ie))};return _=requestAnimationFrame(ie),()=>cancelAnimationFrame(_)},[I,Pt,hr]);let Es=(0,me.useCallback)(()=>{let U=Nt.current?.getBoundingClientRect(),ie=U?.left??0,ge=U?.top??0,xe=c.length>0?c:a.length>=2?a.slice(0,-1).map((We,at)=>({id:`auto:${We}<>${a[at+1]}`,fromSessionId:We,toSessionId:a[at+1]})):[];if(xe.length===0){J(We=>We.length===0?We:[]);return}let Ce=We=>{let at=y.get(We);if(!at)return null;let ct=mn.current.get(We);if(ct){let et=ct.getBoundingClientRect();if(et.width>0&&et.height>0)return{x:et.left-ie+et.width/2,y:et.top-ge+et.height/2,branchId:at.branchId,kind:"port"}}let Le=on.current.get(We);if(Le){let et=Le.getBoundingClientRect();if(et.width>0&&et.height>0)return{x:et.left-ie+et.width/2,y:et.top-ge+et.height/2,branchId:at.branchId,kind:"dot"}}let ut=yt.current.get(at.branchId);if(ut){let et=ut.getBoundingClientRect();if(et.width>0&&et.height>0)return{x:et.left-ie+et.width/2,y:et.top-ge+et.height/2,branchId:at.branchId,kind:"plate",plateRect:{left:et.left-ie,right:et.right-ie,top:et.top-ge,height:et.height}}}let Mt=rt.find(et=>et.id===at.branchId);return Mt?{x:Mt.x,y:Mt.y,branchId:at.branchId,kind:"anchor"}:null},Oe=new Map,je=(We,at,ct)=>{if(We.kind==="plate"&&We.plateRect){let Le=We.plateRect,ut=Le.top+Le.height/2;if(dt)return{x:Le.right,y:ut,branchId:We.branchId,kind:"plate",outX:1,outY:0};let Mt=(Le.left+Le.right)/2,et=Oe.get(We.branchId)??{left:0,right:0},Yt=Math.abs(at-Mt)<60?(ad(ct)&1)===1?"right":"left":at>=Mt?"right":"left",En=Yt==="right"?"left":"right",Bt=et[Yt]>et[En]?En:Yt;return et[Bt]+=1,Oe.set(We.branchId,et),{x:Bt==="right"?Le.right:Le.left,y:ut,branchId:We.branchId,kind:"plate",outX:Bt==="right"?1:-1,outY:0}}return{x:We.x,y:We.y,branchId:We.branchId,kind:We.kind}},ht=Xt.current?.querySelectorAll(".bridge-tree-row"),bt=126,xt=Ft.h*.56;if(ht&&ht.length>0){let We=ht[0].getBoundingClientRect(),at=ht[ht.length-1].getBoundingClientRect();bt=We.top-ge,xt=at.bottom-ge}let ot={isExpanded:dt,listTopY:bt,listBottomY:xt,viewportH:U?.height||Ft.h},_t=[],gt=new Map(Et.map(We=>[We.id,We.accent]));xe.forEach((We,at)=>{let ct=Ce(We.fromSessionId),Le=Ce(We.toSessionId);if(!ct||!Le)return;let ut=je(ct,Le.x,`${We.id}:from:${ct.branchId}`),Mt=je(Le,ct.x,`${We.id}:to:${Le.branchId}`);if(Math.hypot(Mt.x-ut.x,Mt.y-ut.y)<6)return;let Yt=gt.get(ut.branchId)??"#c6b8ff",En=gt.get(Mt.branchId)??"#8ef0d8",Bt=rd(ut,Mt,at,ot,We.id),Tn=[];ut.kind==="plate"&&Tn.push({x:ut.x,y:ut.y,color:Yt}),Mt.kind==="plate"&&Tn.push({x:Mt.x,y:Mt.y,color:En}),_t.push({id:We.id,chainId:nn.get(We.fromSessionId)??nn.get(We.toSessionId),path:Bt.path,subPathA:Bt.subPathA,subPathB:Bt.subPathB,fromColor:Yt,toColor:En,x1:ut.x,y1:ut.y,x2:Mt.x,y2:Mt.y,plateDock:Tn})}),J(We=>We.length===_t.length&&We.every((at,ct)=>{let Le=_t[ct];return at.id===Le.id&&at.chainId===Le.chainId&&at.path===Le.path&&at.fromColor===Le.fromColor&&at.toColor===Le.toColor})?We:_t)},[c,a,y,rt,Et,dt,Ft.h,nn]);(0,me.useEffect)(()=>{Es()},[Es,Nn,Pt,dt]);let ui=g?.fromSessionId??null,Ii=g?.fromBranchId??null;(0,me.useEffect)(()=>{if(!ui||!Ii)return;let _=ie=>{let ge=Nt.current?.getBoundingClientRect(),xe=ge?.left??0,Ce=ge?.top??0,Oe=ie.clientX-xe,je=ie.clientY-Ce,ht=document.elementsFromPoint(ie.clientX,ie.clientY),bt=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.popoverPortSessionId&&Le.dataset.popoverPortSessionId!==ui),xt=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.popoverSubwsId),ot=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.treeSubwsId),_t=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.portSessionId&&Le.dataset.portSessionId!==ui),gt=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.branchPlateId&&Le.dataset.branchPlateId!==Ii),We=ht.find(Le=>Le instanceof HTMLElement&&Le.dataset.targetPopoverBranchId);if(xt?.dataset.popoverSubwsId){let Le=xt.dataset.popoverSubwsId;C(ut=>ut===Le?ut:Le)}if(ot?.dataset.treeSubwsId){let Le=ot.dataset.treeSubwsId;k(ut=>{if(ut.has(Le))return ut;let Mt=new Set(ut);return Mt.add(Le),Mt})}let at=!1,ct=m.current?.hoverBranchId??null;if(gt?.dataset.branchPlateId)ct!==gt.dataset.branchPlateId&&(at=!0);else if(!We?.dataset.targetPopoverBranchId&&ct){let Le=yt.current.get(ct)?.getBoundingClientRect(),ut=en.current?.getBoundingClientRect(),Mt=(et,Yt)=>!!(et&&ie.clientX>=et.left-Yt&&ie.clientX<=et.right+Yt&&ie.clientY>=et.top-Yt&&ie.clientY<=et.bottom+Yt);!Mt(Le,24)&&!Mt(ut,24)&&(at=!0)}at&&C(null),p(Le=>{if(!Le)return null;let ut=Oe,Mt=je,et=Le.hoverBranchId,Yt=null;if(bt?.dataset.popoverPortSessionId){Yt=bt.dataset.popoverPortSessionId;let Tn=(bt.querySelector(".wire-port")??bt).getBoundingClientRect();ut=Tn.left-xe+Tn.width/2,Mt=Tn.top-Ce+Tn.height/2,We?.dataset.targetPopoverBranchId&&(et=We.dataset.targetPopoverBranchId);let Pi={...Le,curX:ut,curY:Mt,hoverBranchId:et,hoverSessionId:Yt};return m.current=Pi,Pi}if(gt?.dataset.branchPlateId){et=gt.dataset.branchPlateId;let Bt=gt.getBoundingClientRect();if(Bt.width>0&&Bt.height>0){let Tn=(Bt.left+Bt.right)/2-xe;ut=(dt||Le.startX>=Tn?Bt.right:Bt.left)-xe,Mt=Bt.top-Ce+Bt.height/2}}else if(We?.dataset.targetPopoverBranchId)et=We.dataset.targetPopoverBranchId;else if(Le.hoverBranchId){let Bt=yt.current.get(Le.hoverBranchId)?.getBoundingClientRect(),Tn=en.current?.getBoundingClientRect(),Pi=(dr,Vr)=>!!(dr&&ie.clientX>=dr.left-Vr&&ie.clientX<=dr.right+Vr&&ie.clientY>=dr.top-Vr&&ie.clientY<=dr.bottom+Vr);!Pi(Bt,24)&&!Pi(Tn,24)&&(et=null)}if(!et&&_t?.dataset.portSessionId){Yt=_t.dataset.portSessionId;let Bt=_t.getBoundingClientRect();ut=Bt.left-xe+Bt.width/2,Mt=Bt.top-Ce+Bt.height/2}let En={...Le,curX:ut,curY:Mt,hoverBranchId:et,hoverSessionId:Yt};return m.current=En,En})},U=()=>{let ie=m.current;if(m.current=null,p(null),!!ie)if(ie.hoverSessionId)Dn(ie.fromSessionId,ie.hoverSessionId),C(null);else if(ie.hoverBranchId){let ge=Et.find(xe=>xe.id===ie.hoverBranchId);ge&&ge.sessions.length===1?(Dn(ie.fromSessionId,ge.sessions[0].sessionId),C(null)):ge&&ge.sessions.length>1&&S({fromSessionId:ie.fromSessionId,branchId:ge.id})}else C(null)};return window.addEventListener("pointermove",_),window.addEventListener("pointerup",U),window.addEventListener("pointercancel",U),()=>{window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",U),window.removeEventListener("pointercancel",U)}},[ui,Ii,Et,Dn,dt]);let kr=Math.max(122,Math.min(182,Ft.w*.102))+12,zr=Et.length>5?34:42,ts=Et.length>5?148:162,Yn=Math.max(360,Math.min(460,Math.round(kr+zr+ts+34))),ur=Pt>0?Pt+16:36,Ea=Math.round(dt?Yn+Math.max(220,un-Yn)/2:un/2),Hr=dt?`min(680px, ${Math.max(320,un-Yn-28)}px)`:`min(720px, ${Math.max(380,un-48)}px)`;return oe("div",{className:"ns-studio-root",ref:Nt,children:[A("div",{className:"stage"}),A(ed,{nodes:hi,layoutMode:dt?"expanded":"overview",activeModuleId:n,hoveredModuleId:r,bridgedBranchIds:At,resonancePhase:Me,completionPulseKey:Je,drawerWidth:Pt,showNebula:!0,introKey:0,onLayout:it,onSelectModule:mt,onHoverModule:o}),A("div",{className:"grain"}),oe("header",{className:"topbar",children:[dt&&I?oe("div",{className:"crumb-bar",children:[A("button",{type:"button",className:"glass-pill",onClick:Wt,children:"\u2190 \u8FD4\u56DE\u603B\u89C8"}),oe("div",{className:"crumb-trail",children:[A("span",{children:"\u5DE5\u4F5C\u533A"}),A("b",{children:"/"}),A("em",{children:I.name})]})]}):oe("div",{className:"brand",children:[A("span",{className:"brand-mark",children:A(nd,{size:22})}),oe("div",{children:[A("div",{className:"brand-cn",children:"\u795E\u7ECF\u4E32\u63A5 \xB7 Neural Bridge"}),A("div",{className:"brand-en",children:e?`${e.stats.workspaces} WORKSPACES \xB7 ${e.stats.sessions} SESSIONS`:"SYNCING\u2026"})]})]}),oe("nav",{className:"glass-nav","aria-label":"\u5DE5\u4F5C\u533A\u5207\u6362",children:[A("button",{type:"button",className:"glass-tab","data-active":!n,onClick:Wt,children:"\u5168\u90E8\u603B\u89C8"}),Et.map(_=>{let U=$e.get(_.id)??0;return oe("button",{type:"button",className:"glass-tab","data-active":n===_.id,onClick:()=>mt(_.id),children:[A("span",{className:"glass-tab-dot",style:{background:_.accent}}),A("span",{children:Kt(_.name,14)}),U>0&&A("span",{className:"glass-tab-badge num",children:U})]},_.id)})]}),oe("div",{className:"top-right",children:[a.length>0&&oe("button",{type:"button",className:"glass-pill glass-pill-gold",title:"\u70B9\u51FB\u6E05\u7A7A\u5DF2\u4E32\u63A5\u5217\u8868",onClick:es,children:["\u5DF2\u4E32\u63A5 ",a.length," \xD7"]}),oe("button",{type:"button",className:`glass-pill ${G&&W==="chat"?"glass-pill-active":""}`,onClick:()=>{G&&W==="chat"?pe(!1):(Ae("chat"),pe(!0))},children:[ye&&A("span",{className:"pulse-dot"}),A("span",{children:"\u4E32\u63A5\u5BF9\u8BDD"}),ce.length>0&&A("span",{className:"glass-pill-num num",children:ce.length})]}),oe("button",{type:"button",className:"glass-pill balance-pill","data-state":$?_e?"low":"ok":te?.error?"error":"loading","data-loading":re,title:Ze,onClick:()=>{Ue(!0)},children:[A("span",{className:"balance-dot"}),A("span",{children:"\u4F59\u989D"}),A("span",{className:"glass-pill-num num",children:Te})]}),A("button",{type:"button",className:"glass-pill",onClick:()=>{Gt(!0)},children:"\u5237\u65B0"})]})]}),(R.length>0||st.length>0)&&oe("svg",{className:"synapse-svg","data-mode":dt?"expanded":"overview","data-resonance":Me,"aria-hidden":"true",children:[oe("defs",{children:[oe("filter",{id:"synapseGlow",x:"-30%",y:"-30%",width:"160%",height:"160%",children:[A("feGaussianBlur",{stdDeviation:"3.2",result:"blur"}),oe("feMerge",{children:[A("feMergeNode",{in:"blur"}),A("feMergeNode",{in:"SourceGraphic"})]})]}),R.map((_,U)=>oe("linearGradient",{id:`syn-grad-${U}`,gradientUnits:"userSpaceOnUse",x1:_.x1,y1:_.y1,x2:_.x2,y2:_.y2,children:[A("stop",{offset:"0%",stopColor:_.fromColor,stopOpacity:"0.92"}),A("stop",{offset:"50%",stopColor:"#eef3ff",stopOpacity:"0.96"}),A("stop",{offset:"100%",stopColor:_.toColor,stopOpacity:"0.92"})]},`g-${_.id}`))]}),R.map((_,U)=>{let ie=De?_.id===De.id:he.length<=1||Se==="all"||_.chainId===Se,ge=he.length>=2&&!!_.chainId||he.length===1&&c.length>=2&&c.some(xe=>xe.id===_.id);return oe("g",{className:"axon-group","data-chain-active":ie,children:[A("path",{d:_.path,className:"axon-aura",stroke:`url(#syn-grad-${U})`,filter:"url(#synapseGlow)"}),A("path",{d:_.subPathA,className:"axon-sub",stroke:_.fromColor}),A("path",{d:_.subPathB,className:"axon-sub",stroke:_.toColor}),A("path",{d:_.path,className:"axon-core",stroke:`url(#syn-grad-${U})`}),A("path",{d:_.path,className:"axon-pulse",stroke:"#eef3ff"}),Me!=="idle"&&ie&&A("path",{d:_.subPathA,className:"axon-pulse-sub",stroke:_.fromColor}),A("circle",{r:"4.5",fill:"#eef3ff",opacity:ie?.24:.14,children:A("animateMotion",{dur:ie?Me!=="idle"?"1.25s":"2.6s":"4.2s",repeatCount:"indefinite",path:_.path})}),A("circle",{r:"1.8",fill:"#ffffff",opacity:ie?.94:.62,children:A("animateMotion",{dur:ie?Me!=="idle"?"1.25s":"2.6s":"4.2s",repeatCount:"indefinite",path:_.path})}),A("circle",{r:"1.5",fill:"#eef3ff",opacity:ie?.74:.44,children:A("animateMotion",{dur:ie?Me!=="idle"?"1.25s":"2.6s":"4.2s",begin:"-0.7s",repeatCount:"indefinite",path:_.path})}),_.plateDock?.map((xe,Ce)=>oe("g",{children:[A("circle",{cx:xe.x,cy:xe.y,r:"4.5",fill:xe.color,opacity:"0.24"}),A("circle",{cx:xe.x,cy:xe.y,r:"2.2",fill:"#eef3ff",stroke:xe.color,strokeWidth:"0.9"})]},`dock-${Ce}`)),ge&&A("path",{d:_.path,className:"axon-hit",onClick:xe=>{xe.stopPropagation(),he.length>=2&&_.chainId?Ln(_.chainId):he.length===1&&c.length>=2&&Ln(`link:${_.id}`)},children:A("title",{children:"\u70B9\u51FB\u5207\u6362\u5230\u8BE5\u4E32\u63A5\u8FDE\u7EBF\u5BF9\u8BDD"})})]},_.id)}),st.map(_=>A("circle",{cx:_.x,cy:_.y,r:"7",className:"synapse-ripple",stroke:_.color},_.id))]}),g&&oe("svg",{className:"synapse-svg synapse-svg-drag","data-resonance":Me,"aria-hidden":"true",children:[A("defs",{children:oe("linearGradient",{id:"drag-axon-grad",gradientUnits:"userSpaceOnUse",x1:g.startX,y1:g.startY,x2:g.curX,y2:g.curY,children:[A("stop",{offset:"0%",stopColor:g.fromColor,stopOpacity:"0.95"}),A("stop",{offset:"55%",stopColor:"#eef3ff",stopOpacity:"0.98"}),A("stop",{offset:"100%",stopColor:g.hoverBranchId&&Et.find(_=>_.id===g.hoverBranchId)?.accent||"#c6b8ff",stopOpacity:"0.95"})]})}),(()=>{let _=rd({x:g.startX,y:g.startY,kind:"port"},{x:g.curX,y:g.curY,kind:g.hoverBranchId?"plate":"port"},0,void 0,`${g.fromSessionId}:drag`);return oe("g",{children:[A("path",{d:_.path,className:"axon-aura",stroke:"url(#drag-axon-grad)",filter:"url(#synapseGlow)"}),A("path",{d:_.subPathA,className:"axon-sub",stroke:"url(#drag-axon-grad)"}),A("path",{d:_.subPathB,className:"axon-sub",stroke:"url(#drag-axon-grad)"}),A("path",{d:_.path,className:"axon-core",stroke:"url(#drag-axon-grad)"}),A("circle",{cx:g.curX,cy:g.curY,r:"7",fill:"#eef3ff",opacity:"0.24"}),A("circle",{cx:g.curX,cy:g.curY,r:"2.6",fill:"#ffffff"})]})})()]}),Et.map((_,U)=>{let ie=rt.find(ot=>ot.id===_.id);if(!ie)return null;let ge=$e.get(_.id)??0,xe=Et.length>5,Ce=g?.hoverBranchId===_.id||w?.branchId===_.id,Oe=ie.x,je=ie.y;if(dt){let ot=xe?34:42;Oe=Math.round(ie.x+ot),je=Math.min(Math.max(ie.y,74),Ft.h-66)}else{let ot=od[U%od.length]??{dx:-44,dy:52};Oe=Math.min(Math.max(ie.x+ot.dx,14),un-176),je=Math.min(Math.max(ie.y+ot.dy,74),Ft.h-(O.length>0?184:140))}let ht=yt.current.get(_.id)?.getBoundingClientRect(),bt=Nt.current?.getBoundingClientRect(),xt=ht&&bt?ht.right-bt.left:Oe+(xe&&dt?132:148);return oe("div",{children:[oe("div",{ref:ot=>{ot?yt.current.set(_.id,ot):yt.current.delete(_.id)},"data-branch-plate-id":_.id,className:"plate","data-mode":dt?"expanded":"overview","data-compact":xe,"data-focus":n===_.id,"data-bridged":ge>0,"data-drop-hover":Ce,style:{left:Oe,top:je,transitionDelay:`${U*35}ms`,"--plate-accent":_.accent},onMouseEnter:()=>o(_.id),onMouseLeave:()=>o(ot=>ot===_.id?null:ot),onClick:()=>mt(_.id),children:[oe("div",{className:"plate-top",children:[A("span",{className:"plate-ico",style:{color:_.accent},children:"\u25C8"}),A("span",{className:"plate-num num",children:_.count}),ge>0&&oe("span",{className:"plate-wired-badge num",children:["\u5DF2\u8FDE ",ge]})]}),A("div",{className:"plate-name",children:A("span",{className:"plate-cn",children:Kt(_.name,16)})}),!dt&&oe("div",{className:"plate-sub",children:[A("b",{children:_.count})," \u5BF9\u8BDD \xB7 ",A("b",{children:_.turns})," \u8F6E"]})]}),Ce&&(g||w)&&oe("div",{ref:ot=>{ot&&(en.current=ot)},className:"target-ports-popover","data-target-popover-branch-id":_.id,style:{left:Math.min(xt-4,Math.max(200,Ft.w-280)),top:Math.max(70,Math.min(je-12,Ft.h-280))},children:[oe("div",{className:"target-ports-title",children:[A("span",{className:"glass-tab-dot",style:{background:_.accent}}),A("span",{children:w?`\u70B9\u51FB\u9009\u62E9 ${_.name}`:_.subWorkspaces?.length?`${_.name} \xB7 \u60AC\u505C\u5C55\u5F00\u5B50\u5DE5\u4F5C\u533A`:_.name}),w&&A("button",{type:"button",className:"bridge-chip-x",onClick:ot=>{ot.stopPropagation(),S(null),C(null)},children:"\xD7"})]}),A("div",{className:"target-ports-list",children:_.subWorkspaces&&_.subWorkspaces.length>0?_.subWorkspaces.map(ot=>{let _t=P===ot.id,gt=ot.sessions.reduce((ct,Le)=>ct+(V.has(Le.sessionId)?1:0),0),We=ot.sessions.slice(0,8),at=g?.hoverSessionId?We.findIndex(ct=>ct.sessionId===g.hoverSessionId):-1;return oe("div",{className:"target-subws-group",children:[oe("div",{className:"target-subws-head","data-popover-subws-id":ot.id,"data-open":_t,onMouseEnter:()=>{w&&C(ot.id)},onClick:ct=>{ct.stopPropagation(),C(Le=>Le===ot.id?null:ot.id)},children:[A("span",{className:"target-subws-chevron",children:_t?"\u25BE":"\u25B8"}),A("span",{className:"glass-tab-dot",style:{background:ot.accent}}),A("span",{className:"target-subws-name",children:Kt(ot.name,16)}),gt>0&&oe("span",{className:"plate-wired-badge num",children:["\u5DF2\u8FDE ",gt]}),A("span",{className:"target-subws-count num",children:ot.count})]}),_t&&A("div",{className:"target-subws-children",children:We.map((ct,Le)=>{let ut=g?.hoverSessionId===ct.sessionId,Mt=at<0?-1:Math.abs(Le-at),et=Mt<0?"none":Mt===0?"focus":Mt===1?"near":"far";return oe("div",{className:"target-port-row target-port-row-nested","data-popover-port-session-id":ct.sessionId,"data-hovered":ut,"data-proximity":et,onClick:Yt=>{Yt.stopPropagation();let En=w?.fromSessionId??g?.fromSessionId;En&&(Dn(En,ct.sessionId),S(null),C(null))},children:[A("span",{className:"wire-port wire-port-target","data-armed":ut}),A("span",{className:"target-port-title",children:Kt(ct.title,20)})]},ct.sessionId)})})]},ot.id)}):(()=>{let ot=_.sessions.slice(0,8),_t=g?.hoverSessionId?ot.findIndex(gt=>gt.sessionId===g.hoverSessionId):-1;return ot.map((gt,We)=>{let at=g?.hoverSessionId===gt.sessionId,ct=_t<0?-1:Math.abs(We-_t),Le=ct<0?"none":ct===0?"focus":ct===1?"near":"far";return oe("div",{className:"target-port-row","data-popover-port-session-id":gt.sessionId,"data-hovered":at,"data-proximity":Le,onClick:ut=>{ut.stopPropagation();let Mt=w?.fromSessionId??g?.fromSessionId;Mt&&(Dn(Mt,gt.sessionId),S(null),C(null))},children:[A("span",{className:"wire-port wire-port-target","data-armed":at}),A("span",{className:"target-port-title",children:Kt(gt.title,22)})]},gt.sessionId)})})()})]})]},_.id)}),dt&&I&&oe(Ss,{children:[oe("svg",{className:"tree-svg","aria-hidden":"true",children:[A("defs",{children:oe("filter",{id:"bridgeAxonGlow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[A("feGaussianBlur",{stdDeviation:"2.6",result:"blur"}),oe("feMerge",{children:[A("feMergeNode",{in:"blur"}),A("feMergeNode",{in:"SourceGraphic"})]})]})}),Nn.filter(_=>!_.active).map(_=>A("path",{d:_.path,className:"tree-path",style:{animationDelay:`${_.delayMs}ms`}},_.id)),Nn.filter(_=>_.active).map(_=>oe("g",{children:[A("path",{d:_.path,className:"tree-path","data-active":"true",style:{stroke:_.wired?"#eef3ff":I.accent,filter:"url(#bridgeAxonGlow)"}}),A("circle",{r:"3.6",fill:I.accent,opacity:"0.28",children:A("animateMotion",{dur:"2.4s",repeatCount:"indefinite",path:_.path})}),A("circle",{r:"1.7",fill:"#ffffff",opacity:"0.9",children:A("animateMotion",{dur:"2.4s",repeatCount:"indefinite",path:_.path})})]},`act-${_.id}`))]}),oe("div",{className:"tree-list-wrap bridge-tree-wrap",style:{left:Yn,right:ur},children:[oe("div",{className:"bridge-tree-head",children:[A("span",{className:"bridge-tree-title",children:I.subWorkspaces&&I.subWorkspaces.length>0?`${I.name} \xB7 ${I.subWorkspaces.length} \u4E2A\u5DE5\u4F5C\u533A \xB7 ${I.count} \u6761\u5BF9\u8BDD`:`${I.name} \xB7 ${I.count} \u6761\u5BF9\u8BDD`}),I.subWorkspaces&&I.subWorkspaces.length>0?A("button",{type:"button",className:"bridge-tree-toggle-btn",onClick:()=>{let _=I.subWorkspaces??[],U=_.every(ie=>E.has(ie.id));k(()=>U?new Set:new Set(_.map(ie=>ie.id)))},children:(I.subWorkspaces??[]).every(_=>E.has(_.id))?"\u5168\u90E8\u6536\u8D77":"\u5168\u90E8\u5C55\u5F00"}):A("span",{className:"bridge-tree-hint",children:"\u6309\u4F4F\u53F3\u4FA7\u5706\u70B9\u62D6\u5411\u5176\u4ED6\u5927\u8111\u6216\u5BF9\u8BDD\u63A5\u53E3\u5373\u53EF\u8FDE\u7EBF \xB7 \u70B9\u51FB\u6807\u9898\u9884\u89C8"})]}),oe("div",{className:"tree-items bridge-tree-list",ref:Xt,onScroll:()=>{hr(),Es()},children:[(()=>{let _=(U,ie,ge,xe=!1)=>{let Ce=V.has(U.sessionId),je=x===U.sessionId&&G&&W==="preview"||cn===U.sessionId,ht=g?.hoverSessionId===U.sessionId;return oe("div",{className:`tree-row bridge-tree-row ${xe?"bridge-tree-row-nested":""}`,"data-active":je,"data-wired":Ce,"data-drop-target":ht,"data-port-session-id":U.sessionId,style:{animationDelay:`${Math.min(ie*35,420)}ms`},onMouseEnter:()=>qn(U.sessionId),onMouseLeave:()=>qn(bt=>bt===U.sessionId?null:bt),onClick:()=>{Sa(U.sessionId)},children:[A("span",{className:"tree-dot",ref:bt=>{bt?on.current.set(U.sessionId,bt):on.current.delete(U.sessionId)},style:{color:Ce?"#eef3ff":ge}}),oe("div",{className:"tree-text",children:[A("div",{className:"tree-title",children:U.title}),oe("div",{className:"tree-meta",children:[U.subtitle," \xB7 ",eh(U.updatedAt)]})]}),A("span",{ref:bt=>{bt?mn.current.set(U.sessionId,bt):mn.current.delete(U.sessionId)},className:"wire-port","data-port-session-id":U.sessionId,"data-wired":Ce,"data-armed":ht||g?.fromSessionId===U.sessionId,title:"\u6309\u4F4F\u62D6\u5411\u53E6\u4E00\u6761\u5BF9\u8BDD\u6216\u5DE6\u4FA7\u5176\u4ED6\u5DE5\u4F5C\u533A\u5927\u8111\u5EFA\u7ACB\u8FDE\u7EBF",onPointerDown:bt=>Ma(bt,U.sessionId,I.id,ge)})]},U.sessionId)};return I.subWorkspaces&&I.subWorkspaces.length>0?I.subWorkspaces.map((U,ie)=>{let ge=E.has(U.id),xe=U.sessions.reduce((Ce,Oe)=>Ce+(V.has(Oe.sessionId)?1:0),0);return oe("div",{className:"tree-subws-group",children:[oe("div",{className:"tree-row tree-subws-row","data-tree-subws-id":U.id,"data-open":ge,"data-wired":xe>0,onClick:()=>{k(Ce=>{let Oe=new Set(Ce);return Oe.has(U.id)?Oe.delete(U.id):Oe.add(U.id),Oe})},children:[A("span",{className:"tree-dot",ref:Ce=>{Ce?on.current.set(U.id,Ce):on.current.delete(U.id)},style:{color:xe>0?"#eef3ff":U.accent}}),A("span",{className:"tree-subws-chevron",children:ge?"\u25BE":"\u25B8"}),A("span",{className:"glass-tab-dot",style:{background:U.accent}}),oe("div",{className:"tree-text",children:[A("div",{className:"tree-title",children:U.name}),oe("div",{className:"tree-meta",children:[U.count," \u6761\u5BF9\u8BDD \xB7 ",U.turns," \u8F6E"]})]}),xe>0&&oe("span",{className:"plate-wired-badge num",children:["\u5DF2\u8FDE ",xe]}),A("span",{className:"tree-subws-badge num",children:U.count})]}),ge&&A("div",{className:"tree-subws-children",style:{"--subws-accent":U.accent},children:U.sessions.map((Ce,Oe)=>_(Ce,ie*4+Oe,U.accent,!0))})]},U.id)}):I.sessions.map((U,ie)=>_(U,ie,I.accent,!1))})(),I.sessions.length===0&&A("div",{className:"bridge-empty-hint",children:"\u8BE5\u5DE5\u4F5C\u533A\u6682\u65E0\u5DF2\u7F13\u5B58\u5BF9\u8BDD"})]})]})]}),G&&oe("aside",{className:"inspector bridge-inspector","data-resonance":Me,style:{width:Ti},children:[A("div",{className:"inspector-aurora-edge","aria-hidden":"true"}),A("div",{className:"inspector-resize-handle",onPointerDown:Ki,onDoubleClick:()=>{Y(null),j(!1)},title:"\u5411\u5DE6\u62D6\u52A8\u52A0\u5BBD\u5BF9\u8BDD\u6846\uFF0C\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\u5BBD\u5EA6"}),oe("div",{className:"bridge-panel-head",children:[oe("div",{className:"bridge-panel-tabs",children:[oe("button",{type:"button",className:"bridge-panel-tab","data-active":W==="chat",onClick:()=>Ae("chat"),children:[ye&&A("span",{className:"pulse-dot"}),A("span",{children:"\u4E32\u63A5\u5BF9\u8BDD"})]}),A("button",{type:"button",className:"bridge-panel-tab","data-active":W==="preview",onClick:()=>Ae("preview"),children:A("span",{children:"\u4F1A\u8BDD\u9884\u89C8"})})]}),oe("div",{className:"insp-head-actions",children:[A("button",{type:"button",className:"glass-pill glass-pill-compact",onClick:()=>{Y(null),j(_=>!_)},title:Re||ne!==null?"\u6062\u590D\u9ED8\u8BA4\u5BBD\u5EA6":"\u52A0\u5BBD\u53F3\u4FA7\u5BF9\u8BDD\u9762\u677F",children:Re?"\u2921 \u8FD8\u539F":"\u2922 \u5BBD\u5C4F"}),A("button",{type:"button",className:"insp-close",onClick:()=>pe(!1),title:"\u6536\u8D77\u4FA7\u680F",children:"\xD7"})]})]}),W==="chat"?oe(Ss,{children:[oe("div",{className:"bridge-chat-toolbar",children:[A("span",{className:`bridge-chat-status ${Ve?"bridge-chat-status-history":""}`,children:Ve?`\u5386\u53F2\u4F1A\u8BDD \xB7 ${Kt(Tt?.title||"\u4E32\u63A5\u5386\u53F2",16)}`:N?`${De&&Ie>=0?`\u8FDE\u7EBF ${Ie+1}`:he.length>=2?Ge?`\u94FE\u8DEF ${Ge.index}`:"\u5168\u90E8\u878D\u5408":"\u72EC\u7ACB\u65B0\u4F1A\u8BDD"} \xB7 ${we.length||He.length} \u6765\u6E90`:He.length>0?`\u5F85\u542F\u52A8 \xB7 ${De&&Ie>=0?`\u300C\u8FDE\u7EBF ${Ie+1}\u300D`:he.length>=2&&Ge?`\u300C\u94FE\u8DEF ${Ge.index}\u300D`:""}\u5C06\u878D\u5408 ${He.length} \u6761\u5BF9\u8BDD`:"\u51C6\u5907\u5C31\u7EEA \xB7 \u62D6\u7EBF\u8FDE\u63A5\u5BF9\u8BDD\u6216\u5728\u4E0B\u65B9\u76F4\u63A5\u63D0\u95EE"}),oe("div",{className:"bridge-chat-actions",children:[Ve&&St.length>=2&&A("button",{type:"button",className:"glass-pill",onClick:ji,title:"\u5728\u753B\u5E03\u4E0A\u6062\u590D\u8BE5\u5386\u53F2\u4F1A\u8BDD\u5173\u8054\u7684\u795E\u7ECF\u8FDE\u7EBF",children:"\u6062\u590D\u8FDE\u7EBF"}),Ve&&Qe.length>0&&A("button",{type:"button",className:"glass-pill",onClick:Ri,title:"\u5207\u56DE\u753B\u5E03\u5F53\u524D\u9009\u4E2D\u94FE\u8DEF\u5BF9\u5E94\u7684\u4F1A\u8BDD",children:"\u8FD4\u56DE\u5F53\u524D\u94FE\u8DEF"}),ye&&A("button",{type:"button",className:"glass-pill glass-pill-danger",onClick:()=>{wa()},children:"\u505C\u6B62"}),N&&A("button",{type:"button",className:"glass-pill",onClick:()=>{Ut(N)},title:"\u624B\u52A8\u5237\u65B0\u5F53\u524D\u4E32\u63A5\u56DE\u590D",children:"\u5237\u65B0"}),N&&A("button",{type:"button",className:"glass-pill",onClick:()=>{Ca(N)},title:"\u5728 DeepSeek \u4E3B\u7A97\u53E3\u6253\u5F00\u8FD9\u6761\u65B0\u4F1A\u8BDD",children:"\u4E3B\u754C\u9762 \u2197"}),oe("button",{type:"button",className:`glass-pill ${wt?"glass-pill-active":""}`,onClick:()=>Ke(_=>!_),title:"\u5207\u6362\u67E5\u770B\u4EE5\u524D\u7684\u4E32\u63A5\u5BF9\u8BDD",children:["\u5386\u53F2",Vn.length>0?` (${Vn.length})`:""," \u25BE"]}),A("button",{type:"button",className:"glass-pill",onClick:cr,children:"+ \u65B0\u5BF9\u8BDD"})]})]}),wt&&oe("div",{className:"bridge-history-popover",children:[oe("div",{className:"bridge-history-head",children:[oe("span",{children:["\u5386\u53F2\u4E32\u63A5\u4F1A\u8BDD\uFF08",Vn.length,"\uFF09"]}),A("button",{type:"button",className:"bridge-chip-x",onClick:()=>Ke(!1),title:"\u5173\u95ED\u5386\u53F2\u5217\u8868",children:"\xD7"})]}),oe("div",{className:"bridge-history-list",children:[oe("button",{type:"button",className:"bridge-history-item bridge-history-new","data-active":!N,onClick:cr,children:[A("span",{className:"bridge-history-title",children:"+ \u5F00\u542F\u5168\u65B0\u4E32\u63A5\u5BF9\u8BDD"}),A("span",{className:"bridge-history-meta",children:"\u91CD\u65B0\u7EC4\u5408\u5DE6\u4FA7\u52FE\u9009\u4F1A\u8BDD\u53D1\u8D77\u8BA8\u8BBA"})]}),Vn.map(_=>oe("button",{type:"button",className:"bridge-history-item","data-active":N===_.sessionId,onClick:()=>Ci(_.sessionId),children:[A("span",{className:"bridge-history-title",children:_.title}),oe("span",{className:"bridge-history-meta",children:[Kt(_.workspace,10)," \xB7 ",_.subtitle," \xB7 ",eh(_.updatedAt)]})]},_.sessionId)),Vn.length===0&&A("div",{className:"bridge-empty-hint",children:"\u6682\u65E0\u5386\u53F2\u4E32\u63A5\u8BB0\u5F55"})]})]}),we.length>0&&A("div",{className:"bridge-chat-sources",children:we.map(_=>oe("span",{className:"bridge-source-tag",children:[Kt(_.workspace,8)," \xB7 ",Kt(_.title,14)]},_.sessionId))}),oe("div",{className:"insp-body bridge-chat-stream",children:[ce.length===0&&!ye&&oe("div",{className:"bridge-chat-empty",children:[A("div",{className:"bridge-chat-empty-orb"}),A("div",{className:"bridge-chat-empty-title",children:"\u5728\u8FD9\u91CC\u76F4\u63A5\u8FDB\u884C\u8DE8\u4F1A\u8BDD\u878D\u5408\u5BF9\u8BDD"}),A("div",{className:"bridge-chat-empty-sub",children:"\u62D6\u7EBF\u8FDE\u63A5\u4EFB\u610F\u591A\u6761\u5BF9\u8BDD\uFF08\u53EF\u8DE8\u5DE5\u4F5C\u533A\uFF09\uFF0C\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u95EE\u9898\u3002\u7CFB\u7EDF\u4F1A\u4E3A\u4F60\u5F00\u542F\u4E00\u6761\u5168\u65B0\u72EC\u7ACB\u4F1A\u8BDD\uFF0C\u76F4\u63A5\u5728\u6B64\u6D41\u5F0F\u56DE\u5E94\uFF0C\u7EDD\u4E0D\u6539\u52A8\u6216\u8DF3\u8D70\u4F60\u7684\u539F\u5BF9\u8BDD\u8BB0\u5F55\u3002"})]}),ce.map(_=>oe("div",{className:"chat-bubble","data-role":_.role,"data-streaming":_.streaming?"true":void 0,children:[oe("div",{className:"chat-bubble-meta",children:[A("span",{className:"turn-role","data-role":_.role,children:_.role==="user"?"\u6211":"DeepSeek"}),_.role==="user"&&(_.sourceCount??0)>0&&oe("span",{className:"chat-source-tag",children:["\u878D\u5408 ",_.sourceCount," \u6761\u5BF9\u8BDD"]}),_.streaming&&A("span",{className:"chat-stream-tag",children:"\u751F\u6210\u4E2D\u2026"})]}),_.role==="assistant"?dn({id:_.id,text:_.text,reasoning:_.reasoning,tools:_.tools,durationMs:_.durationMs,streaming:_.streaming}):A("div",{className:"chat-bubble-text",children:_.text})]},_.id)),ye&&oe("div",{className:"chat-thinking",children:[A("span",{className:"pulse-dot"}),A("span",{children:"DeepSeek \u6B63\u5728\u878D\u5408\u4E0A\u4E0B\u6587\u5E76\u601D\u8003\u56DE\u590D\u2026"})]}),A("div",{ref:se})]}),A("form",{className:"bridge-drawer-composer-wrap",onSubmit:_=>{_.preventDefault(),Br()},children:oe("div",{className:"bridge-drawer-composer",children:[A("input",{type:"text",className:"bridge-composer-input",value:lt,onChange:_=>F(_.target.value),placeholder:Ve?`\u7EE7\u7EED\u5728\u5386\u53F2\u4F1A\u8BDD\u300C${Kt(Tt?.title||"\u4E32\u63A5\u5386\u53F2",16)}\u300D\u4E2D\u8FFD\u95EE\u2026`:N?De&&Ie>=0?`\u7EE7\u7EED\u5728\u300C\u8FDE\u7EBF ${Ie+1}\u300D\u4E2D\u8FFD\u95EE\u2026`:he.length>=2&&Ge?`\u7EE7\u7EED\u5728\u300C\u94FE\u8DEF ${Ge.index}\u300D\u4E2D\u8FFD\u95EE\u2026`:"\u7EE7\u7EED\u5728\u5F53\u524D\u4E32\u63A5\u4F1A\u8BDD\u4E2D\u8FFD\u95EE\u2026":"\u8F93\u5165\u95EE\u9898\uFF0C\u76F4\u63A5\u5728\u5F53\u524D\u5BF9\u8BDD\u7EE7\u7EED\u6C9F\u901A\u2026"}),A("button",{type:"submit",className:"bridge-send-pill",disabled:Pe||!lt.trim()&&(Ve||He.length===0),children:Pe?"\u53D1\u9001\u4E2D\u2026":N?"\u7EE7\u7EED\u53D1\u9001 \u2191":"\u53D1\u9001 \u2191"})]})})]}):oe(Ss,{children:[oe("div",{className:"bridge-preview-head",children:[oe("div",{className:"insp-crumb",children:[A("span",{children:z?.workspace??I?.name??"\u672A\u9009\u62E9\u4F1A\u8BDD"}),z?.model?.name&&oe(Ss,{children:[A("b",{children:"/"}),A("span",{children:z.model.name})]})]}),A("h2",{className:"insp-title",children:z?.title??"\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u610F\u5BF9\u8BDD\u8282\u70B9\u5373\u53EF\u9884\u89C8"}),z&&oe(Ss,{children:[oe("div",{className:"insp-meta",children:[A("span",{children:z.subtitle}),z.updatedAt?A("span",{children:eh(z.updatedAt)}):null]}),oe("div",{className:"bridge-drawer-actions",children:[V.has(z.sessionId)&&A("button",{type:"button",className:"bridge-wire-btn","data-wired":"true",onClick:()=>Qi(z.sessionId),children:"\u65AD\u5F00\u4E32\u63A5"}),A("button",{type:"button",className:"glass-pill",onClick:()=>{Ca(z.sessionId)},children:"\u6253\u5F00\u539F\u4F1A\u8BDD \u2197"})]})]})]}),oe("div",{className:"insp-body",children:[Z&&A("div",{className:"bridge-empty-hint",children:"\u6B63\u5728\u52A0\u8F7D\u5BF9\u8BDD\u8F6E\u6B21\u2026"}),!Z&&z&&z.recentTurns.length>0&&A("div",{className:"turn-list",children:z.recentTurns.map((_,U)=>oe("div",{className:"turn-card",children:[_.prompt&&oe("div",{className:"chat-bubble","data-role":"user",children:[A("div",{className:"chat-bubble-meta",children:A("span",{className:"turn-role","data-role":"user",children:"\u6211"})}),A("div",{className:"chat-bubble-text",children:_.prompt})]}),_.response&&oe("div",{className:"chat-bubble","data-role":"assistant",children:[A("div",{className:"chat-bubble-meta",children:A("span",{className:"turn-role","data-role":"assistant",children:"DeepSeek"})}),dn({id:`preview-${z.sessionId}-${U}`,text:_.response,reasoning:_.reasoning,tools:_.tools})]})]},U))}),!Z&&z&&z.recentTurns.length===0&&A("div",{className:"body-preview",children:z.excerpt||"\u6682\u65E0\u53EF\u5C55\u793A\u5BF9\u8BDD\u5185\u5BB9"})]})]})]}),oe("div",{className:"dock-stack bridge-dock",style:{left:Ea,width:Hr},children:[(O.length>0||B)&&oe("div",{className:"bridge-chain-bar",children:[he.length>=2&&oe("div",{className:"bridge-chains-tabs",role:"tablist","aria-label":"\u5207\u6362\u4E32\u63A5\u94FE\u8DEF",children:[he.map(_=>{let U=Se===_.id,ie=!!u[zn(_.sessionIds)];return oe("button",{type:"button",role:"tab","aria-selected":U,className:"bridge-chain-tab","data-active":U,onClick:()=>Ln(_.id),title:`\u4EC5\u56F4\u7ED5\u8FD9 ${_.sessions.length} \u6761\u5BF9\u8BDD\u5F00\u542F\u6216\u7EE7\u7EED\u72EC\u7ACB\u4F1A\u8BDD`,children:[A("span",{className:"bridge-chain-tab-dot",style:{background:_.color}}),oe("span",{children:["\u94FE\u8DEF ",_.index]}),oe("span",{className:"bridge-chain-tab-count num",children:[_.sessions.length,"\u6761"]}),ie&&A("span",{className:"bridge-chain-tab-live",title:"\u8BE5\u94FE\u8DEF\u5DF2\u6709\u8FDB\u884C\u4E2D\u7684\u5BF9\u8BDD"})]},_.id)}),oe("button",{type:"button",role:"tab","aria-selected":Se==="all",className:"bridge-chain-tab bridge-chain-tab-all","data-active":Se==="all",onClick:()=>Ln("all"),title:"\u628A\u5168\u90E8\u5DF2\u4E32\u63A5\u5BF9\u8BDD\u5408\u5E76\u5728\u4E00\u4E2A\u4F1A\u8BDD\u91CC\u63D0\u95EE",children:[A("span",{children:"\u5168\u90E8\u878D\u5408"}),oe("span",{className:"bridge-chain-tab-count num",children:[O.length,"\u6761"]})]})]}),he.length===1&&c.length>=2&&oe("div",{className:"bridge-chains-tabs",role:"tablist","aria-label":"\u9009\u62E9\u6216\u7BA1\u7406\u5355\u6761\u4E32\u63A5\u8FDE\u7EBF",children:[oe("button",{type:"button",role:"tab","aria-selected":Se==="all",className:"bridge-chain-tab bridge-chain-tab-all","data-active":Se==="all",onClick:()=>Ln("all"),title:"\u628A\u5168\u90E8\u5DF2\u4E32\u63A5\u5BF9\u8BDD\u5408\u5E76\u5728\u4E00\u4E2A\u4F1A\u8BDD\u91CC\u63D0\u95EE",children:[A("span",{children:"\u5168\u90E8\u878D\u5408"}),oe("span",{className:"bridge-chain-tab-count num",children:[O.length,"\u6761"]})]}),c.map((_,U)=>{let ie=`link:${_.id}`,ge=Se===ie,xe=!!u[zn([_.fromSessionId,_.toSessionId])],Ce=y.get(_.fromSessionId),Oe=y.get(_.toSessionId),je=Ce?.workspace??"\u5DE5\u4F5C\u533A",ht=Oe?.workspace??"\u5DE5\u4F5C\u533A",bt=(Ce&&X.get(Ce.branchId))??"#c6b8ff";return oe("button",{type:"button",role:"tab","aria-selected":ge,className:"bridge-chain-tab","data-active":ge,onClick:()=>Ln(ie),title:`\u4EC5\u56F4\u7ED5\u300C${Ce?.title??je} \u21C4 ${Oe?.title??ht}\u300D\u8FDB\u884C\u72EC\u7ACB\u5BF9\u8BDD`,children:[A("span",{className:"bridge-chain-tab-dot",style:{background:bt}}),oe("span",{children:["\u8FDE\u7EBF ",U+1," \xB7 ",Kt(je,7),"\u21C4",Kt(ht,7)]}),xe&&A("span",{className:"bridge-chain-tab-live",title:"\u8BE5\u8FDE\u7EBF\u5DF2\u6709\u8FDB\u884C\u4E2D\u7684\u5BF9\u8BDD"}),A("span",{role:"button",tabIndex:0,className:"bridge-chain-tab-x",title:"\u65AD\u5F00\u8FD9\u6761\u8FDE\u7EBF",onClick:xt=>{xt.stopPropagation(),Ai(_.id)},onKeyDown:xt=>{(xt.key==="Enter"||xt.key===" ")&&(xt.preventDefault(),xt.stopPropagation(),Ai(_.id))},children:"\xD7"})]},_.id)})]}),He.length>0&&oe("div",{className:"bridge-chain",children:[A("span",{className:"bridge-chain-label",children:De&&Ie>=0?`\u8FDE\u7EBF ${Ie+1}:`:he.length>=2?Ge?`\u94FE\u8DEF ${Ge.index}:`:`\u5168\u90E8\u878D\u5408 ${O.length}:`:`\u5DF2\u4E32\u63A5 ${He.length}:`}),He.map((_,U)=>oe("span",{className:"bridge-chip-group",children:[U>0&&A("span",{className:"bridge-arrow",children:"\u21C4"}),oe("span",{className:"bridge-chip",children:[A("span",{className:"bridge-chip-ws",children:Kt(_.workspace,10)}),A("span",{className:"bridge-chip-title",children:Kt(_.title,16)}),A("button",{type:"button",className:"bridge-chip-x",onClick:()=>Qi(_.sessionId),title:"\u79FB\u51FA\u4E32\u63A5\u94FE",children:"\xD7"})]})]},_.sessionId))]}),B&&A("div",{className:"bridge-notice",children:B})]}),oe("form",{className:"bridge-composer",onSubmit:_=>{_.preventDefault(),Br()},children:[A("span",{className:"bridge-composer-glow"}),A("input",{type:"text",className:"bridge-composer-input",value:lt,onChange:_=>F(_.target.value),placeholder:Ve?`\u7EE7\u7EED\u5728\u5386\u53F2\u4F1A\u8BDD\u300C${Kt(Tt?.title||"\u4E32\u63A5\u5386\u53F2",16)}\u300D\u4E2D\u8FFD\u95EE\u2026`:N?De&&Ie>=0?`\u7EE7\u7EED\u5728\u300C\u8FDE\u7EBF ${Ie+1}\u300D\u4E13\u5C5E\u4F1A\u8BDD\u4E2D\u8FFD\u95EE\u2026`:he.length>=2&&Ge?`\u7EE7\u7EED\u5728\u300C\u94FE\u8DEF ${Ge.index}\u300D\u4E13\u5C5E\u4F1A\u8BDD\u4E2D\u8FFD\u95EE\u2026`:"\u7EE7\u7EED\u5728\u5F53\u524D\u4E32\u63A5\u65B0\u4F1A\u8BDD\u4E2D\u8FFD\u95EE\u2026":He.length>0?De&&Ie>=0?`\u56F4\u7ED5\u300C\u8FDE\u7EBF ${Ie+1}\u300D(${He.length} \u6761\u5BF9\u8BDD) \u5F00\u542F\u4E13\u5C5E\u5BF9\u8BDD\u2026`:he.length>=2&&Ge?`\u56F4\u7ED5\u300C\u94FE\u8DEF ${Ge.index}\u300D(${He.length} \u6761\u5BF9\u8BDD) \u5F00\u542F\u4E13\u5C5E\u5BF9\u8BDD\u2026`:`\u7ED3\u5408\u5DF2\u4E32\u63A5\u7684 ${He.length} \u6761\u5BF9\u8BDD\uFF0C\u5728\u672C\u9762\u677F\u5185\u5F00\u542F\u65B0\u5BF9\u8BDD\u2026`:"\u62D6\u7EBF\u8FDE\u63A5\u5DE6\u4FA7\u5BF9\u8BDD\uFF0C\u6216\u76F4\u63A5\u8F93\u5165\u95EE\u9898\u5728\u672C\u9762\u677F\u5F00\u542F\u5168\u65B0\u5BF9\u8BDD\u2026"}),Ve&&Qe.length>0&&A("button",{type:"button",className:"glass-pill glass-pill-compact",onClick:Ri,title:"\u5207\u56DE\u753B\u5E03\u5F53\u524D\u9009\u4E2D\u94FE\u8DEF\u5BF9\u5E94\u7684\u4F1A\u8BDD",children:"\u8FD4\u56DE\u5F53\u524D\u94FE\u8DEF"}),N&&A("button",{type:"button",className:"glass-pill glass-pill-compact",onClick:cr,title:"\u5F00\u542F\u4E00\u6761\u5168\u65B0\u7684\u4E32\u63A5\u5BF9\u8BDD",children:"+ \u65B0\u5BF9\u8BDD"}),A("button",{type:"submit",className:"bridge-send-pill",disabled:Pe||!lt.trim()&&(Ve||He.length===0),children:Pe?"\u53D1\u9001\u4E2D\u2026":N?"\u7EE7\u7EED\u53D1\u9001 \u2191":"\u65B0\u4F1A\u8BDD\u53D1\u9001 \u2191"})]})]}),oe("div",{className:"watermark",children:["XUAN",A("br",{}),"NEURAL"]}),oe("div",{className:"hint",children:[A("b",{children:e?`${e.stats.workspaces} \u5DE5\u4F5C\u533A \xB7 ${e.stats.sessions} \u5BF9\u8BDD`:"\u540C\u6B65\u5DE5\u4F5C\u533A\u4E2D\u2026"}),e?` \uFF5C \u6784\u5EFA ${e.elapsedMs} ms`:""]}),ae&&A("div",{onClick:()=>ke(null),className:"bridge-error-toast",children:ae})]})}var sh="dsh-neural-studio",cd="neural-studio-panel",rx="neural-studio",ox="\u795E\u7ECF\u4E32\u63A5",hd=`${sh}/styles`,ax=`
.ns-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 460px;
  background: #050608;
  color: #eef1f7;
  overflow: hidden;
}
.ns-toast {
  position: absolute;
  left: 50%;
  bottom: 84px;
  transform: translateX(-50%);
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(16, 18, 26, 0.92);
  border: 1px solid rgba(168, 230, 201, 0.35);
  color: #b8f0d4;
  font-size: 12px;
  pointer-events: none;
  z-index: 60;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
}
.ns-badge-wrap {
  display: inline-flex;
  align-items: center;
}
.ns-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.14));
  background: var(--dsw-alias-bg-layer-1, rgba(255, 255, 255, 0.04));
  color: var(--dsw-alias-label-secondary, #cbd5e1);
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
  transition: border-color .18s ease, background .18s ease, color .18s ease;
}
.ns-badge:hover {
  border-color: rgba(255, 208, 138, 0.45);
  background: rgba(255, 208, 138, 0.08);
  color: var(--dsw-alias-label-primary, #f8fafc);
}
.ns-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffd08a;
  box-shadow: 0 0 8px #ffd08a;
}
.ns-error-box {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #050608;
  color: #eef1f7;
}
.ns-error-card {
  max-width: 560px;
  width: 100%;
  padding: 20px 22px;
  border-radius: 14px;
  background: rgba(18, 20, 28, 0.92);
  border: 1px solid rgba(255, 130, 130, 0.35);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65);
}
.ns-error-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffb4b4;
  margin-bottom: 8px;
}
.ns-error-msg {
  font-size: 12px;
  color: rgba(238, 241, 247, 0.78);
  white-space: pre-wrap;
  word-break: break-word;
  margin-bottom: 12px;
}
.ns-error-stack {
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 11px;
  color: rgba(238, 241, 247, 0.55);
  max-height: 180px;
  overflow: auto;
  padding: 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.45);
}
`,Hn={},ws=null;function lx(){return`.ns-studio-root-vars {
  --bg: #050608;
  --panel: rgba(14, 16, 22, 0.72);
  --panel-solid: rgba(12, 14, 20, 0.90);
  --border: rgba(255, 255, 255, 0.085);
  --border-bright: rgba(255, 255, 255, 0.18);
  --text: #eef1f7;
  --muted: rgba(238, 241, 247, 0.62);
  --faint: rgba(238, 241, 247, 0.36);
  --accent: #ffd08a;
  --font-sans: 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.ns-studio-root, .ns-studio-root *, .ns-studio-root *::before, .ns-studio-root *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.ns-studio-root-standalone-only {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}

.ns-studio-root {
  --bg: #050608;
  --panel: rgba(14, 16, 22, 0.72);
  --panel-solid: rgba(12, 14, 20, 0.90);
  --border: rgba(255, 255, 255, 0.085);
  --border-bright: rgba(255, 255, 255, 0.18);
  --text: #eef1f7;
  --muted: rgba(238, 241, 247, 0.62);
  --faint: rgba(238, 241, 247, 0.36);
  --accent: #ffd08a;
  --font-sans: 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}

.num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

/* ---------- Stage & Canvas ---------- */
.stage {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 44%, rgba(56, 70, 108, 0.14) 0%, rgba(18, 22, 32, 0.08) 38%, rgba(5, 6, 8, 0.98) 78%),
    #050608;
  pointer-events: none;
  z-index: 0;
}

canvas.scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 1;
}

.grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  opacity: 0.032;
  background-image: radial-gradient(rgba(255, 255, 255, 0.8) 0.5px, transparent 0.5px);
  background-size: 3px 3px;
}

/* ---------- TopBar ---------- */
.topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  z-index: 30;
  pointer-events: none;
}

.topbar > * {
  pointer-events: auto;
  flex-shrink: 0;
}

.topbar button {
  white-space: nowrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-mark {
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  border-radius: 9px;
  display: grid;
  place-items: center;
  padding: 0;
  line-height: 0;
  background:
    radial-gradient(120% 120% at 30% 20%, rgba(255, 208, 138, 0.14), rgba(14, 16, 22, 0.55) 62%),
    rgba(255, 208, 138, 0.06);
  border: 1px solid rgba(255, 208, 138, 0.3);
  color: #ffd08a;
  box-shadow:
    0 0 18px rgba(255, 190, 100, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.brand-cn {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--text);
}

.brand-en {
  font-size: 9px;
  letter-spacing: 0.18em;
  color: var(--faint);
}

.crumb-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--border-bright);
  background: rgba(18, 20, 28, 0.78);
  backdrop-filter: blur(16px);
  color: var(--text);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.3);
}

.crumb-trail {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--muted);
  white-space: nowrap;
}

.crumb-trail b {
  color: var(--text);
  font-weight: 500;
}

.views {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(14, 16, 22, 0.72);
  border: 1px solid var(--border);
  backdrop-filter: blur(18px);
}

.view-tab {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-size: 11.5px;
  font-family: var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.22s ease;
}

@media (max-width: 1220px) {
  .view-tab em,
  .crumb-trail > span:last-child {
    display: none;
  }
  .view-tab {
    padding: 0 10px;
  }
}

.view-tab em {
  font-style: normal;
  font-size: 9px;
  letter-spacing: 0.12em;
  opacity: 0.55;
}

.view-tab:hover {
  color: var(--text);
}

.view-tab[data-active='true'] {
  background: rgba(238, 241, 247, 0.94);
  color: #090b10;
  font-weight: 600;
  box-shadow: 0 2px 14px rgba(255, 255, 255, 0.16);
}

.view-tab[data-active='true'] em {
  opacity: 0.68;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.seg {
  display: flex;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: rgba(14, 16, 22, 0.72);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
}

.seg button {
  height: 24px;
  padding: 0 11px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all 0.2s ease;
}

.seg button:hover {
  color: var(--text);
}

.seg button[data-active='true'] {
  background: rgba(255, 255, 255, 0.13);
  color: var(--text);
  font-weight: 500;
}

.ghost {
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(14, 16, 22, 0.72);
  backdrop-filter: blur(16px);
  color: var(--muted);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ghost:hover,
.ghost[data-active='true'] {
  color: var(--text);
  border-color: var(--border-bright);
  background: rgba(255, 255, 255, 0.08);
}

.primary {
  height: 30px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: #f2f4f8;
  color: #08090d;
  font-size: 11.5px;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.2s ease;
}

.primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 18px rgba(255, 255, 255, 0.22);
}

/* ---------- Module Plates (Overview & Left-Docked Expanded) ---------- */
.plate {
  position: absolute;
  z-index: 15;
  transform: none;
  padding: 9px 12px 10px;
  min-width: 132px;
  border-radius: 10px;
  background: rgba(22, 22, 25, 0.66);
  border: 1px solid rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(12px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 10px 28px rgba(0, 0, 0, 0.45);
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.25s ease,
    opacity 0.25s ease;
}

.plate:hover {
  background: rgba(38, 38, 43, 0.88);
  border-color: var(--plate-accent, rgba(255, 255, 255, 0.26));
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
}

.plate[data-mode='expanded'] {
  transform: translate(0, -50%);
  min-width: 146px;
  padding: 8px 12px;
  border-radius: 11px;
  background: rgba(12, 14, 20, 0.66);
  opacity: 0.56;
}

.plate[data-mode='expanded']:hover {
  opacity: 0.92;
}

.plate[data-focus='true'] {
  opacity: 1 !important;
  background: rgba(20, 23, 34, 0.90);
  border-color: var(--plate-accent, rgba(255, 255, 255, 0.4));
  box-shadow: 0 0 24px rgba(0, 0, 0, 0.55), 0 0 18px color-mix(in srgb, var(--plate-accent, #ffffff) 26%, transparent);
}

.plate-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.plate-ico {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 11px;
  color: #d8d8de;
  flex-shrink: 0;
}

.plate-num {
  font-size: 19px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--text);
}

.plate[data-mode='expanded'] .plate-num {
  font-size: 16px;
}

.plate-name {
  margin-top: 5px;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.plate-cn {
  font-size: 12px;
  font-weight: 500;
  color: var(--text);
}

.plate-en {
  font-size: 10.5px;
  letter-spacing: 0;
  color: var(--faint);
}

.plate-sub {
  margin-top: 2px;
  font-size: 10px;
  color: var(--muted);
  white-space: nowrap;
}

.plate-sub b {
  font-weight: 500;
  color: var(--text);
}

.plate-sub i {
  font-style: normal;
  color: var(--faint);
}

.float-word {
  position: absolute;
  z-index: 14;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.38);
  pointer-events: none;
  white-space: nowrap;
  transform: translate(-50%, -50%);
}

/* ---------- Top-Right Legend Panel ---------- */
.legend-panel {
  position: absolute;
  top: 68px;
  right: 22px;
  width: 214px;
  padding: 12px 13px;
  border-radius: 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(18px);
  z-index: 25;
  animation: fadeSlideIn 0.24s ease-out;
}

.legend-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 10.5px;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.legend-toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--border);
}

.legend-pill {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--muted);
  font-size: 10.5px;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all 0.18s ease;
}

.legend-pill[data-on='true'] {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.24);
  color: var(--text);
}

.legend-pill:hover {
  border-color: var(--border-bright);
  color: var(--text);
}

.legend-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 6px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  text-align: left;
  transition: background 0.15s ease, color 0.15s ease;
}

.legend-row:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
}

.legend-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-val {
  margin-left: auto;
  font-size: 11px;
  color: var(--text);
}

/* ---------- Signature Bezier Mind-Tree (Expanded Mode) ---------- */
.tree-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 12;
}

.tree-path {
  fill: none;
  stroke: rgba(200, 210, 235, 0.22);
  stroke-width: 1.15;
  stroke-dasharray: 1200;
  stroke-dashoffset: 0;
  animation: drawCurve 0.55s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  transition: stroke 0.2s ease, stroke-width 0.2s ease, opacity 0.2s ease;
}

.tree-path[data-active='true'] {
  stroke-width: 2.1;
  opacity: 1;
}

@keyframes drawCurve {
  from {
    stroke-dashoffset: 1200;
    opacity: 0;
  }
  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

.tree-list-wrap {
  position: absolute;
  top: 74px;
  bottom: 62px;
  z-index: 18;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 14px 18px 26px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.14) transparent;
  transition: right 0.28s cubic-bezier(0.22, 1, 0.36, 1), left 0.28s ease;
}

.tree-list-wrap::-webkit-scrollbar {
  width: 5px;
}

.tree-list-wrap::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.14);
  border-radius: 99px;
}

.tree-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.tree-header-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  white-space: nowrap;
}

.tree-header-title b {
  font-size: 13px;
  font-weight: 600;
}

.tree-header-title span {
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--faint);
}

.tree-items {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tree-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 12px 7px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
  animation: fadeSlideIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.tree-row:hover {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.10);
}

.tree-row[data-active='true'] {
  background: rgba(22, 26, 38, 0.78);
  border-color: var(--row-accent, rgba(255, 255, 255, 0.28));
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.42);
}

.tree-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: rgba(220, 226, 240, 0.65);
  box-shadow: 0 0 8px rgba(220, 226, 240, 0.35);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.tree-row:hover .tree-dot,
.tree-row[data-active='true'] .tree-dot {
  transform: scale(1.35);
  background: var(--row-accent, #ffd08a);
  box-shadow: 0 0 12px var(--row-accent, #ffd08a);
}

.tree-text {
  min-width: 0;
  flex: 1;
}

.tree-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tree-meta {
  font-size: 10.5px;
  color: var(--faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- Bottom Dock & Frosted Analysis Overlay ---------- */
.dock-stack {
  position: absolute;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 26;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: left 0.28s cubic-bezier(0.22, 1, 0.36, 1), width 0.28s ease;
}

.analysis-overlay {
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(13, 15, 22, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.13);
  backdrop-filter: blur(22px);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.58);
  animation: popUp 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  max-height: 46vh;
  overflow-y: auto;
}

.analysis-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.analysis-head-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
}

.analysis-head-title i {
  font-style: normal;
  color: #ffd08a;
}

.analysis-sub {
  font-size: 10.5px;
  color: var(--faint);
  margin-bottom: 10px;
}

.analysis-summary {
  font-size: 11.5px;
  color: var(--muted);
  margin-bottom: 12px;
  line-height: 1.55;
}

.analysis-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin-bottom: 12px;
}

.analysis-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.035);
  color: var(--text);
  cursor: pointer;
  text-align: left;
  transition: all 0.16s ease;
}

.analysis-card:hover {
  background: rgba(255, 255, 255, 0.085);
  border-color: rgba(255, 255, 255, 0.22);
}

.analysis-card-title {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11.5px;
}

.analysis-card-deg {
  font-size: 10px;
  color: var(--faint);
}

.analysis-concepts-label {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--faint);
  margin-bottom: 6px;
}

.analysis-concepts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dock {
  padding: 12px 16px 13px;
  border-radius: 16px;
  background: rgba(12, 14, 20, 0.74);
  border: 1px solid var(--border);
  backdrop-filter: blur(20px);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55);
}

.dock-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.dock-stat {
  display: flex;
  flex-direction: column;
}

.dock-stat b {
  font-size: 19px;
  font-weight: 600;
  line-height: 1.1;
  color: var(--text);
}

.dock-stat span {
  font-size: 10px;
  color: var(--muted);
  margin-top: 2px;
}

.dock-stat i {
  font-style: normal;
  font-size: 8.5px;
  letter-spacing: 0.1em;
  color: var(--faint);
  margin-left: 3px;
}

.dock-ask {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 5px 4px 12px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
}

.dock-ask:focus-within {
  border-color: rgba(255, 208, 138, 0.45);
}

.dock-ask input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-size: 12px;
  font-family: var(--font-sans);
}

.dock-ask input::placeholder {
  color: var(--faint);
}

.dock-send {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: none;
  background: #f2f4f8;
  color: #08090d;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.dock-send:hover {
  transform: scale(1.06);
}

.dock-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 9px;
}

.chip {
  height: 24px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--muted);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all 0.16s ease;
}

.chip:hover {
  color: var(--text);
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.08);
}

.chip[data-active='true'] {
  color: #0b0d12;
  background: #ffd08a;
  border-color: #ffd08a;
  font-weight: 600;
}

.expanded-hint-pill {
  position: absolute;
  bottom: 18px;
  transform: translateX(-50%);
  padding: 7px 16px;
  border-radius: 999px;
  background: rgba(14, 16, 22, 0.72);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  color: var(--muted);
  font-size: 11px;
  white-space: nowrap;
  z-index: 22;
  pointer-events: none;
  transition: left 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- Right Inspector Drawer ---------- */
.inspector {
  position: absolute;
  top: 66px;
  right: 16px;
  bottom: 16px;
  width: clamp(420px, 39%, 620px);
  border-radius: 16px;
  background: var(--panel-solid);
  border: 1px solid var(--border);
  backdrop-filter: blur(22px);
  box-shadow: -12px 18px 48px rgba(0, 0, 0, 0.62);
  z-index: 28;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: drawerIn 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.insp-head {
  padding: 14px 16px 12px;
  border-bottom: 1px solid var(--border);
}

.insp-crumb {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin-bottom: 6px;
}

.insp-crumb b {
  color: var(--faint);
  font-weight: 500;
}

.insp-close {
  margin-left: auto;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.insp-close:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text);
}

.insp-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text);
}

.insp-meta {
  margin-top: 5px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 10.5px;
  color: var(--faint);
}

.insp-body {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.14) transparent;
}

.hero-metric {
  padding: 12px 13px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
}

.hero-metric .big {
  font-size: 28px;
  font-weight: 700;
  font-family: var(--font-mono);
  line-height: 1.1;
}

.hero-metric .big small {
  font-size: 12px;
  font-weight: 400;
  margin-left: 4px;
  color: var(--muted);
}

.hero-metric .lane {
  margin: 8px 0 6px;
  height: 4px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.hero-metric .lane i {
  display: block;
  height: 100%;
  border-radius: 99px;
  transition: width 0.35s ease;
}

.hero-metric .cap {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: var(--faint);
}

.card {
  margin-top: 10px;
  padding: 11px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--border);
}

.card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.card-head b {
  font-size: 11px;
  font-weight: 600;
}

.card-head em {
  font-style: normal;
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--faint);
}

.card-head .spacer {
  flex: 1;
}

.grid2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.tile {
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
}

.tile b {
  font-size: 15px;
  font-weight: 600;
}

.tile span {
  font-size: 10px;
  color: var(--faint);
  margin-top: 1px;
}

.rows {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px 14px;
}

.row {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--muted);
}

.row b {
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--text);
}

.tagrow {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--muted);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all 0.15s ease;
}

.tag:hover {
  color: var(--text);
  border-color: rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.09);
}

.related {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.related button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(255, 255, 255, 0.025);
  color: var(--text);
  font-size: 11.5px;
  font-family: var(--font-sans);
  cursor: pointer;
  text-align: left;
  transition: background 0.15s ease;
}

.related button:hover {
  background: rgba(255, 255, 255, 0.08);
}

.related .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.related em {
  margin-left: auto;
  font-style: normal;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.retro p {
  font-size: 11.5px;
  color: var(--muted);
  line-height: 1.6;
}

.retro p + p {
  margin-top: 6px;
}

.retro .k {
  color: #ffd08a;
  font-weight: 500;
}

.body-preview {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--muted);
  font-size: 11px;
  white-space: pre-wrap;
  max-height: 180px;
  overflow-y: auto;
  user-select: text;
}

.insp-answer {
  margin: 0 12px 8px;
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(255, 208, 138, 0.08);
  border: 1px solid rgba(255, 208, 138, 0.24);
  font-size: 11px;
  color: var(--text);
  line-height: 1.55;
}

.insp-foot {
  padding: 10px 12px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 8px;
}

.insp-foot input {
  flex: 1;
  height: 32px;
  padding: 0 10px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  font-size: 11.5px;
  font-family: var(--font-sans);
  outline: none;
}

.insp-foot input:focus {
  border-color: rgba(255, 208, 138, 0.45);
}

.insp-foot button {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.09);
  color: var(--text);
  cursor: pointer;
}

/* ---------- List View & Force Graph View ---------- */
.view-canvas-overlay {
  position: absolute;
  top: 66px;
  left: 22px;
  bottom: 44px;
  border-radius: 16px;
  background: rgba(11, 13, 19, 0.78);
  border: 1px solid var(--border);
  backdrop-filter: blur(20px);
  z-index: 22;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: fadeSlideIn 0.22s ease-out;
  transition: right 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.list-toolbar {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.list-search {
  flex: 1;
  min-width: 180px;
  height: 30px;
  padding: 0 11px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  font-size: 11.5px;
  outline: none;
}

.list-table {
  flex: 1;
  overflow-y: auto;
  padding: 8px 12px;
}

.list-row {
  display: grid;
  grid-template-columns: 82px minmax(140px, 1fr) minmax(70px, 120px) 62px 84px;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

@media (max-width: 1180px) {
  .list-row {
    grid-template-columns: 78px minmax(120px, 1fr) 58px 80px;
  }
  .list-row > span:nth-child(3) {
    display: none;
  }
}

.list-row:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--border);
}

.list-row[data-active='true'] {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 208, 138, 0.35);
}

.force-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

/* ---------- Modal ---------- */
.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(4, 5, 8, 0.68);
  backdrop-filter: blur(8px);
  z-index: 40;
  display: grid;
  place-items: center;
}

.modal-card {
  width: min(480px, calc(100% - 32px));
  padding: 18px 20px;
  border-radius: 16px;
  background: rgba(14, 16, 24, 0.94);
  border: 1px solid var(--border-bright);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-field label {
  display: block;
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 5px;
}

.modal-field input,
.modal-field select,
.modal-field textarea {
  width: 100%;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  font-size: 12px;
  font-family: var(--font-sans);
  outline: none;
}

.modal-field textarea {
  min-height: 110px;
  resize: vertical;
}

/* ---------- Bottom Watermark & Status ---------- */
.watermark {
  position: absolute;
  left: 22px;
  bottom: 24px;
  z-index: 16;
  pointer-events: none;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  line-height: 1.35;
  color: rgba(238, 241, 247, 0.22);
}

.hint {
  position: absolute;
  left: 22px;
  bottom: 8px;
  z-index: 16;
  pointer-events: none;
  font-size: 10.5px;
  color: var(--faint);
}

.hint b {
  font-weight: 500;
  color: var(--muted);
}

@keyframes fadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes popUp {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes drawerIn {
  from {
    opacity: 0;
    transform: translateX(18px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ---------- Cross-Session Neural Bridge (Liquid Frosted-Glass UI) ---------- */
.ns-studio-root button,
.ns-studio-root input,
.ns-studio-root select {
  appearance: none;
  -webkit-appearance: none;
  font-family: var(--font-sans);
}

.glass-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.13);
  background: rgba(255, 255, 255, 0.045);
  backdrop-filter: blur(20px) saturate(145%);
  -webkit-backdrop-filter: blur(20px) saturate(145%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 6px 20px rgba(0, 0, 0, 0.32);
  color: rgba(238, 241, 247, 0.84);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.18s ease;
}

.glass-pill:hover {
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.10);
  color: #ffffff;
  transform: translateY(-0.5px);
}

.glass-pill-compact {
  height: 26px;
  padding: 0 10px;
  font-size: 11px;
}

.glass-pill-active {
  border-color: rgba(159, 208, 255, 0.45);
  background: rgba(159, 208, 255, 0.12);
  color: #d7ebff;
}

.glass-pill-gold {
  border-color: rgba(255, 208, 138, 0.45);
  background: rgba(255, 208, 138, 0.11);
  color: #ffd08a;
}

.glass-pill-gold:hover {
  border-color: rgba(255, 208, 138, 0.7);
  background: rgba(255, 208, 138, 0.2);
  color: #ffe3b8;
}

.glass-pill-danger {
  border-color: rgba(255, 132, 132, 0.45);
  background: rgba(255, 100, 100, 0.14);
  color: #ffb4b4;
}

.glass-pill-num {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  font-size: 10px;
}

/* ---------- DeepSeek account balance chip ---------- */
.balance-pill,
.balance-chip {
  position: relative;
  font-variant-numeric: tabular-nums;
}

.balance-pill .balance-dot,
.balance-chip .balance-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7ef0c4;
  box-shadow: 0 0 7px rgba(126, 240, 196, 0.85);
  flex: 0 0 auto;
  transition: background 0.25s ease, box-shadow 0.25s ease;
}

.balance-pill[data-state='low'] .balance-dot,
.balance-chip[data-state='low'] .balance-dot {
  background: #ffc46b;
  box-shadow: 0 0 8px rgba(255, 196, 107, 0.9);
}

.balance-pill[data-state='error'] .balance-dot,
.balance-chip[data-state='error'] .balance-dot {
  background: #8b8f9a;
  box-shadow: none;
}

.balance-pill[data-state='loading'] .balance-dot,
.balance-chip[data-state='loading'] .balance-dot {
  background: #9fb8ff;
  box-shadow: 0 0 8px rgba(159, 184, 255, 0.75);
  animation: balance-breathe 1.4s ease-in-out infinite;
}

.balance-pill[data-state='low'] {
  border-color: rgba(255, 196, 107, 0.5);
  background: rgba(255, 196, 107, 0.12);
  color: #ffd49a;
}

.balance-pill[data-state='error'] {
  color: rgba(238, 241, 247, 0.55);
}

.balance-pill .glass-pill-num {
  background: transparent;
  padding: 0;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #eef1f7;
}

.balance-pill[data-state='low'] .glass-pill-num {
  color: #ffd49a;
}

.balance-pill[data-loading='true'] .glass-pill-num {
  opacity: 0.55;
}

.balance-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(14, 16, 22, 0.72);
  backdrop-filter: blur(16px);
  color: rgba(238, 241, 247, 0.7);
  font-size: 11px;
  font-family: var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.balance-chip:hover {
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.balance-chip .balance-label {
  opacity: 0.62;
}

.balance-chip .balance-value {
  font-weight: 600;
  color: #eef1f7;
  font-variant-numeric: tabular-nums;
}

.balance-chip[data-state='low'] {
  border-color: rgba(255, 196, 107, 0.5);
  background: rgba(255, 196, 107, 0.12);
}

.balance-chip[data-state='low'] .balance-value {
  color: #ffd49a;
}

.balance-chip[data-state='error'] .balance-value {
  color: rgba(238, 241, 247, 0.5);
}

.balance-chip[data-loading='true'] .balance-value {
  opacity: 0.55;
}

@keyframes balance-breathe {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}

.glass-nav {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(14, 16, 22, 0.56);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 10px 28px rgba(0, 0, 0, 0.42);
  max-width: 54vw;
  overflow-x: auto;
  scrollbar-width: none;
}

.glass-nav::-webkit-scrollbar {
  display: none;
}

.glass-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(238, 241, 247, 0.65);
  font-size: 11.5px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.18s ease;
}

.glass-tab:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.07);
}

.glass-tab[data-active='true'] {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.glass-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.glass-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(255, 208, 138, 0.22);
  color: #ffd08a;
  font-size: 10px;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffd08a;
  box-shadow: 0 0 10px #ffd08a;
  animation: bridgePulse 1.3s ease-in-out infinite;
}

@keyframes bridgePulse {
  0%, 100% { opacity: 0.45; transform: scale(0.88); }
  50% { opacity: 1; transform: scale(1.15); }
}

.plate[data-bridged='true'] {
  border-color: rgba(255, 208, 138, 0.48);
  box-shadow:
    inset 0 1px 0 rgba(255, 208, 138, 0.2),
    0 12px 32px rgba(0, 0, 0, 0.55),
    0 0 22px rgba(255, 208, 138, 0.15);
}

.plate-wired-badge {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  background: rgba(255, 208, 138, 0.18);
  border: 1px solid rgba(255, 208, 138, 0.4);
  color: #ffd08a;
}

.bridge-tree-wrap {
  bottom: 102px;
}

.bridge-tree-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding: 0 4px;
}

.bridge-tree-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.02em;
}

.bridge-tree-hint {
  font-size: 11px;
  color: var(--faint);
}

.bridge-tree-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 4px;
}

.bridge-tree-row {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 10px 14px;
  border-radius: 13px;
  background: rgba(16, 19, 27, 0.52);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.bridge-tree-row:hover {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(24, 28, 38, 0.66);
}

.bridge-tree-row[data-active='true'] {
  border-color: rgba(159, 208, 255, 0.42);
  background: rgba(24, 30, 44, 0.72);
}

.bridge-tree-row[data-wired='true'] {
  border-color: rgba(255, 208, 138, 0.45);
  background: rgba(255, 208, 138, 0.075);
  box-shadow:
    inset 0 1px 0 rgba(255, 208, 138, 0.14),
    0 6px 20px rgba(0, 0, 0, 0.35);
}

.bridge-wire-btn {
  flex-shrink: 0;
  height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(14px);
  color: rgba(238, 241, 247, 0.85);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}

.bridge-wire-btn:hover {
  border-color: rgba(255, 208, 138, 0.55);
  background: rgba(255, 208, 138, 0.14);
  color: #ffffff;
}

.bridge-wire-btn[data-wired='true'] {
  border-color: rgba(255, 208, 138, 0.6);
  background: rgba(255, 208, 138, 0.2);
  color: #ffd08a;
  box-shadow: 0 0 14px rgba(255, 208, 138, 0.2);
}

.bridge-inspector {
  background: rgba(13, 15, 22, 0.66) !important;
  backdrop-filter: blur(26px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(26px) saturate(150%) !important;
  border: 1px solid rgba(255, 255, 255, 0.13) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    -16px 20px 54px rgba(0, 0, 0, 0.62) !important;
}

.bridge-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.insp-head-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.inspector-resize-handle {
  position: absolute;
  left: -4px;
  top: 14px;
  bottom: 14px;
  width: 9px;
  cursor: col-resize;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
}

.inspector-resize-handle::after {
  content: '';
  width: 2px;
  height: 46px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  transition: background 0.16s ease, height 0.16s ease;
}

.inspector-resize-handle:hover::after {
  height: 84px;
  background: rgba(255, 208, 138, 0.62);
}

.bridge-panel-tabs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.bridge-panel-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(238, 241, 247, 0.64);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.bridge-panel-tab:hover {
  color: #ffffff;
}

.bridge-panel-tab[data-active='true'] {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.16);
}

.bridge-chat-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.bridge-chat-status {
  font-size: 11px;
  color: var(--muted);
}

.bridge-chat-status-history {
  color: #ffd08a;
  font-weight: 500;
}

.bridge-chat-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bridge-chat-actions .glass-pill {
  height: 25px;
  padding: 0 10px;
  font-size: 11px;
}

.bridge-chat-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 8px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 208, 138, 0.03);
}

.bridge-source-tag {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  color: #ffd08a;
  background: rgba(255, 208, 138, 0.1);
  border: 1px solid rgba(255, 208, 138, 0.28);
}

.bridge-chat-stream {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px !important;
}

.bridge-drawer-composer-wrap {
  padding: 10px 12px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(10, 13, 20, 0.72);
  flex-shrink: 0;
}

.bridge-drawer-composer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 5px 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.13);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.bridge-drawer-composer:focus-within {
  border-color: rgba(255, 208, 138, 0.45);
  box-shadow: 0 0 18px rgba(255, 208, 138, 0.1);
}

.bridge-drawer-composer .bridge-composer-input {
  height: 28px;
  font-size: 12px;
}

.bridge-drawer-composer .bridge-send-pill {
  height: 28px;
  padding: 0 13px;
}

.bridge-chat-empty {
  margin: auto 0;
  padding: 28px 18px;
  border-radius: 14px;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.02);
  text-align: center;
}

.bridge-chat-empty-orb {
  width: 28px;
  height: 28px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 208, 138, 0.85) 0%, rgba(255, 208, 138, 0.12) 68%, transparent 100%);
  box-shadow: 0 0 22px rgba(255, 208, 138, 0.4);
}

.bridge-chat-empty-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 6px;
}

.bridge-chat-empty-sub {
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--muted);
}

.chat-bubble {
  padding: 10px 13px;
  border-radius: 13px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.chat-bubble[data-role='user'] {
  background: rgba(159, 208, 255, 0.075);
  border-color: rgba(159, 208, 255, 0.22);
}

.chat-bubble[data-role='assistant'] {
  background: rgba(255, 255, 255, 0.035);
  border-color: rgba(255, 255, 255, 0.1);
}

.chat-bubble[data-streaming='true'] {
  border-color: rgba(198, 184, 255, 0.42);
  box-shadow: 0 0 18px rgba(198, 184, 255, 0.14);
}

.chat-bubble-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chat-source-tag {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  color: #ffd08a;
  background: rgba(255, 208, 138, 0.12);
  border: 1px solid rgba(255, 208, 138, 0.3);
}

.chat-stream-tag {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  color: #d8ceff;
  background: rgba(198, 184, 255, 0.14);
  border: 1px solid rgba(198, 184, 255, 0.34);
}

.chat-reasoning {
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.025);
  padding: 5px 9px;
  margin: 2px 0;
}

.chat-reasoning-summary {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: rgba(238, 241, 247, 0.68);
  cursor: pointer;
  user-select: none;
  list-style: none;
}

.chat-reasoning-summary::-webkit-details-marker {
  display: none;
}

.chat-reasoning-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #c6b8ff;
  box-shadow: 0 0 8px rgba(198, 184, 255, 0.6);
  flex-shrink: 0;
}

.chat-reasoning-body {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed rgba(255, 255, 255, 0.09);
  font-size: 11px;
  line-height: 1.55;
  color: rgba(238, 241, 247, 0.58);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 220px;
  overflow-y: auto;
}

.chat-tools-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin: 2px 0;
}

.chat-tools-label {
  font-size: 10.5px;
  color: rgba(238, 241, 247, 0.55);
}

.chat-tool-chip {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-family: var(--font-mono);
  color: #a8e6c9;
  background: rgba(168, 230, 201, 0.1);
  border: 1px solid rgba(168, 230, 201, 0.28);
}

.chat-tool-chip[data-status='error'] {
  color: #ffb4b4;
  background: rgba(255, 130, 130, 0.12);
  border-color: rgba(255, 130, 130, 0.34);
}

.chat-bubble-placeholder {
  font-size: 11.5px;
  color: rgba(238, 241, 247, 0.52);
  font-style: italic;
}

.chat-bubble-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.chat-bubble-status {
  font-size: 10px;
  color: rgba(238, 241, 247, 0.45);
}

.chat-copy-btn {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(238, 241, 247, 0.72);
  font-size: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chat-copy-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(255, 255, 255, 0.24);
}

/* ---------- Native Rich Markdown Styling inside Chat ---------- */
.chat-bubble-md,
.md-root {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 12.5px;
  line-height: 1.65;
  color: rgba(238, 241, 247, 0.93);
  word-break: break-word;
}

.md-h1,
.md-h2,
.md-h3,
.md-h4 {
  margin: 4px 0 1px;
  font-weight: 600;
  color: #f4f6fc;
  line-height: 1.38;
}

.md-h1 { font-size: 15px; }
.md-h2 { font-size: 13.8px; }
.md-h3 { font-size: 13px; color: #ffe5be; }
.md-h4 { font-size: 12.5px; color: #c6d4ff; }

.md-p {
  margin: 0;
}

.md-ul,
.md-ol {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.md-quote {
  margin: 2px 0;
  padding: 5px 10px;
  border-left: 2.5px solid rgba(255, 208, 138, 0.6);
  background: rgba(255, 208, 138, 0.05);
  border-radius: 0 8px 8px 0;
  color: rgba(238, 241, 247, 0.8);
  font-size: 12px;
}

.md-hr {
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: 4px 0;
}

.md-inline-code {
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.11);
  font-family: var(--font-mono);
  font-size: 11.2px;
  color: #ffe2b3;
}

.md-code-block {
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(8, 10, 16, 0.82);
  overflow: hidden;
  margin: 2px 0;
}

.md-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.md-code-lang {
  font-family: var(--font-mono);
  font-size: 10px;
  color: rgba(238, 241, 247, 0.55);
  text-transform: lowercase;
}

.md-code-copy {
  padding: 1px 7px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(238, 241, 247, 0.78);
  font-size: 10px;
  cursor: pointer;
}

.md-code-copy:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

.md-code-pre {
  margin: 0;
  padding: 9px 11px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 11.3px;
  line-height: 1.5;
  color: #dbe6ff;
}

.md-table-wrap {
  width: 100%;
  overflow-x: auto;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.025);
}

.md-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11.5px;
}

.md-table th,
.md-table td {
  padding: 6px 9px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  text-align: left;
}

.md-table th {
  background: rgba(255, 255, 255, 0.05);
  font-weight: 600;
  color: #f4f6fc;
}

.md-table tr:last-child td {
  border-bottom: 0;
}

.md-table th:last-child,
.md-table td:last-child {
  border-right: 0;
}

.md-link {
  color: #9fd0ff;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.md-link-pill {
  padding: 0 6px;
  border-radius: 5px;
  background: rgba(159, 208, 255, 0.12);
  color: #b8dcff;
  font-family: var(--font-mono);
  font-size: 11.2px;
}

.chat-bubble-text {
  font-size: 12px;
  line-height: 1.62;
  color: rgba(238, 241, 247, 0.92);
  white-space: pre-wrap;
  word-break: break-word;
}

.chat-thinking {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(255, 208, 138, 0.08);
  border: 1px solid rgba(255, 208, 138, 0.26);
  color: #ffd08a;
  font-size: 11.5px;
}

.bridge-preview-head {
  padding: 12px 16px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.bridge-drawer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.bridge-empty-hint {
  padding: 20px;
  text-align: center;
  color: var(--muted);
  font-size: 12px;
}

.turn-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.turn-card {
  padding: 0;
  border: 0;
  background: transparent;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.turn-block {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.turn-role {
  display: inline-block;
  align-self: flex-start;
  font-size: 10px;
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 600;
}

.turn-role[data-role='user'] {
  background: rgba(159, 208, 255, 0.16);
  color: #9fd0ff;
}

.turn-role[data-role='assistant'] {
  background: rgba(255, 208, 138, 0.16);
  color: #ffd08a;
}

.turn-text {
  font-size: 12px;
  line-height: 1.62;
  color: rgba(238, 241, 247, 0.9);
  white-space: pre-wrap;
  word-break: break-word;
}

.bridge-dock {
  z-index: 28;
  gap: 8px;
}

.bridge-chain-bar {
  width: 100%;
  padding: 8px 14px;
  border-radius: 14px;
  background: rgba(11, 14, 22, 0.86);
  backdrop-filter: blur(22px) saturate(145%);
  -webkit-backdrop-filter: blur(22px) saturate(145%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.07),
    0 12px 30px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bridge-chain {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  padding-bottom: 2px;
  align-items: center;
  gap: 6px;
}

.bridge-chain-label {
  font-size: 11px;
  color: #ffd08a;
  font-weight: 600;
  flex-shrink: 0;
}

.bridge-chip-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.bridge-arrow {
  color: rgba(255, 208, 138, 0.72);
  font-size: 12px;
}

.bridge-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 208, 138, 0.34);
  background: rgba(255, 208, 138, 0.1);
  font-size: 11px;
}

.bridge-chip-ws {
  color: #ffd08a;
  font-weight: 500;
}

.bridge-chip-title {
  color: var(--text);
}

.bridge-chip-x {
  border: 0;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 13px;
  line-height: 1;
  padding: 0 2px;
}

.bridge-chip-x:hover {
  color: #fff;
}

.bridge-notice {
  font-size: 11.5px;
  color: #a8e6c9;
}

.bridge-composer {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 7px 6px 14px;
  border-radius: 999px;
  background: rgba(11, 14, 22, 0.84);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    0 14px 36px rgba(0, 0, 0, 0.55);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.bridge-composer:focus-within {
  border-color: rgba(255, 208, 138, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 208, 138, 0.15),
    0 14px 40px rgba(0, 0, 0, 0.6),
    0 0 24px rgba(255, 208, 138, 0.08);
}

.bridge-composer-glow {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffd08a;
  box-shadow: 0 0 10px #ffd08a;
  flex-shrink: 0;
}

.bridge-composer-input {
  flex: 1;
  min-width: 0;
  height: 30px;
  background: transparent;
  border: 0;
  outline: none;
  color: #eef1f7;
  font-size: 12.5px;
}

.bridge-composer-input::placeholder {
  color: rgba(238, 241, 247, 0.42);
}

.bridge-send-pill {
  height: 30px;
  padding: 0 15px;
  border-radius: 999px;
  border: 1px solid rgba(255, 208, 138, 0.48);
  background: rgba(255, 208, 138, 0.16);
  backdrop-filter: blur(14px);
  color: #ffe2b3;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.18s ease;
}

.bridge-send-pill:hover:not(:disabled) {
  background: rgba(255, 208, 138, 0.28);
  border-color: rgba(255, 208, 138, 0.78);
  color: #ffffff;
  box-shadow: 0 0 18px rgba(255, 208, 138, 0.25);
}

.bridge-send-pill:disabled {
  opacity: 0.4;
  cursor: default;
}

.bridge-error-toast {
  position: absolute;
  left: 22px;
  top: 68px;
  z-index: 50;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(60, 18, 22, 0.84);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 130, 130, 0.35);
  color: #ffb4b4;
  font-size: 11.5px;
  cursor: pointer;
}

/* ---------- Cross-Brain Luminous Axons & Drag-to-Connect Ports ---------- */
.synapse-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 14;
}

.synapse-svg[data-mode='expanded'] {
  z-index: 19;
}

.synapse-svg.synapse-svg-drag {
  z-index: 62;
}

.axon-aura {
  fill: none;
  stroke-width: 4.5;
  stroke-linecap: round;
  opacity: 0.20;
}

.axon-sub {
  fill: none;
  stroke-width: 0.7;
  stroke-linecap: round;
  opacity: 0.30;
}

.axon-core {
  fill: none;
  stroke-width: 1.15;
  stroke-linecap: round;
  opacity: 0.88;
}

@keyframes axonFlow {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: -120; }
}

.axon-pulse {
  fill: none;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-dasharray: 14 106;
  opacity: 0.34;
  animation: axonFlow 4.2s linear infinite;
}

.axon-pulse-sub {
  fill: none;
  stroke-width: 1.15;
  stroke-linecap: round;
  stroke-dasharray: 8 72;
  opacity: 0.55;
  animation: axonFlow 1.8s linear infinite reverse;
}

.synapse-svg[data-resonance='thinking'] .axon-pulse,
.synapse-svg[data-resonance='streaming'] .axon-pulse {
  opacity: 0.86;
  stroke-width: 2.1;
  animation-duration: 1.35s;
}

.synapse-svg[data-resonance='thinking'] .axon-aura,
.synapse-svg[data-resonance='streaming'] .axon-aura {
  opacity: 0.36;
}

@keyframes synapseRippleOut {
  0% {
    r: 6px;
    opacity: 0.88;
    stroke-width: 2px;
  }
  100% {
    r: 28px;
    opacity: 0;
    stroke-width: 0.5px;
  }
}

.synapse-ripple {
  fill: none;
  animation: synapseRippleOut 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* ---------- Right Panel Thinking Aurora Edge & Shimmer & Cursor ---------- */
@keyframes auroraFlow {
  0% { background-position: 0% 0%; }
  100% { background-position: 0% 200%; }
}

.inspector-aurora-edge {
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 2px;
  border-radius: 999px;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(198, 184, 255, 0.92) 26%,
    rgba(255, 208, 138, 0.92) 52%,
    rgba(142, 240, 216, 0.86) 76%,
    transparent 100%
  );
  background-size: 100% 200%;
  box-shadow: 0 0 14px rgba(198, 184, 255, 0.52);
  transition: opacity 0.35s ease;
  z-index: 5;
}

.bridge-inspector[data-resonance='thinking'] .inspector-aurora-edge,
.bridge-inspector[data-resonance='streaming'] .inspector-aurora-edge {
  opacity: 1;
  animation: auroraFlow 2.6s linear infinite;
}

.bridge-inspector[data-resonance='thinking'],
.bridge-inspector[data-resonance='streaming'] {
  box-shadow:
    inset 1px 0 0 rgba(198, 184, 255, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    -18px 20px 60px rgba(0, 0, 0, 0.66) !important;
}

@keyframes toolShimmer {
  0% { background-position: -120% 0; }
  100% { background-position: 220% 0; }
}

.chat-tool-chip[data-active='true'] {
  background-image: linear-gradient(
    110deg,
    rgba(168, 230, 201, 0.1) 25%,
    rgba(220, 255, 240, 0.32) 50%,
    rgba(168, 230, 201, 0.1) 75%
  );
  background-size: 200% 100%;
  animation: toolShimmer 1.6s linear infinite;
}

@keyframes cursorBreathe {
  0%, 100% { opacity: 0.35; transform: scale(0.88); }
  50% { opacity: 1; transform: scale(1.12); }
}

.chat-live-cursor {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  margin-left: 2px;
  align-self: flex-start;
  background: #d8ceff;
  box-shadow: 0 0 10px rgba(198, 184, 255, 0.8);
  animation: cursorBreathe 1.1s ease-in-out infinite;
}

/* ---------- Historical Bridged Sessions Switcher Popover ---------- */
.bridge-history-popover {
  margin: 8px 14px 2px;
  border-radius: 12px;
  background: rgba(12, 15, 23, 0.9);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 14px 36px rgba(0, 0, 0, 0.65);
  overflow: hidden;
  flex-shrink: 0;
}

.bridge-history-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 11px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(238, 241, 247, 0.85);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.bridge-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  max-height: 240px;
  overflow-y: auto;
  scrollbar-width: thin;
}

.bridge-history-item {
  width: 100%;
  text-align: left;
  padding: 7px 9px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: all 0.14s ease;
}

.bridge-history-item:hover {
  border-color: rgba(198, 184, 255, 0.45);
  background: rgba(198, 184, 255, 0.1);
}

.bridge-history-item[data-active='true'] {
  border-color: rgba(255, 208, 138, 0.55);
  background: rgba(255, 208, 138, 0.1);
}

.bridge-history-new .bridge-history-title {
  color: #ffd08a;
}

.bridge-history-title {
  font-size: 11.5px;
  font-weight: 500;
  color: rgba(238, 241, 247, 0.94);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bridge-history-meta {
  font-size: 10px;
  color: rgba(238, 241, 247, 0.48);
}

.wire-port {
  position: relative;
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.30);
  background: rgba(14, 17, 25, 0.88);
  cursor: crosshair;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.wire-port::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: rgba(238, 241, 247, 0.45);
  transition: background 0.16s ease;
}

.wire-port:hover,
.wire-port[data-armed='true'] {
  transform: scale(1.24);
  border-color: rgba(238, 243, 255, 0.9);
  background: rgba(198, 184, 255, 0.18);
  box-shadow: 0 0 12px rgba(198, 184, 255, 0.6);
}

.wire-port:hover::after,
.wire-port[data-armed='true']::after,
.wire-port[data-wired='true']::after {
  background: #eef3ff;
}

.wire-port[data-wired='true'] {
  border-color: rgba(198, 184, 255, 0.78);
  box-shadow: 0 0 10px rgba(198, 184, 255, 0.35);
}

.plate[data-compact='true'][data-mode='expanded'] {
  padding: 4px 10px;
  min-width: 124px;
  max-width: 152px;
}

.plate[data-compact='true'][data-mode='expanded'] .plate-name {
  margin-top: 3px;
}

.plate[data-compact='true'][data-mode='expanded'] .plate-num {
  font-size: 14px;
}

.plate[data-drop-hover='true'] {
  border-color: var(--plate-accent, #c6b8ff) !important;
  background: rgba(255, 255, 255, 0.09) !important;
  box-shadow: 0 0 24px rgba(198, 184, 255, 0.28) !important;
}

.target-ports-popover {
  position: absolute;
  z-index: 60;
  width: 292px;
  padding: 10px 11px;
  border-radius: 14px;
  background: rgba(12, 15, 23, 0.88);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 18px 46px rgba(0, 0, 0, 0.72);
}

.target-ports-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #eef3ff;
  margin-bottom: 8px;
}

.target-ports-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px 12px 8px 6px;
  margin: -4px -10px -4px -4px;
  max-height: 320px;
  overflow-y: auto;
  overflow-x: visible;
}

.target-port-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  transform-origin: left center;
  will-change: transform;
  transition:
    transform 0.24s cubic-bezier(0.22, 1.35, 0.36, 1),
    opacity 0.18s ease,
    background 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.22s ease;
}

.target-port-row[data-proximity='near'] {
  transform: scale(1.015) translateX(2px);
  opacity: 0.86;
  z-index: 2;
}

.target-port-row[data-proximity='far'] {
  transform: scale(0.96);
  opacity: 0.46;
}

.target-port-row[data-hovered='true'],
.target-port-row[data-proximity='focus'],
.target-port-row:hover {
  transform: scale(1.07) translateX(6px);
  opacity: 1;
  z-index: 4;
  border-color: rgba(236, 230, 255, 0.92);
  background: linear-gradient(
    112deg,
    rgba(198, 184, 255, 0.30) 0%,
    rgba(142, 240, 216, 0.16) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    0 10px 26px rgba(0, 0, 0, 0.62),
    0 0 22px rgba(198, 184, 255, 0.36);
}

.target-port-row[data-hovered='true'] .wire-port,
.target-port-row[data-proximity='focus'] .wire-port,
.target-port-row:hover .wire-port {
  transform: scale(1.32);
  border-color: #ffffff;
  box-shadow: 0 0 14px rgba(198, 184, 255, 0.85);
}

.target-port-title {
  flex: 1;
  min-width: 0;
  font-size: 11.5px;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.16s ease, font-weight 0.16s ease;
}

.target-port-row[data-hovered='true'] .target-port-title,
.target-port-row[data-proximity='focus'] .target-port-title,
.target-port-row:hover .target-port-title {
  color: #ffffff;
  font-weight: 600;
}

@keyframes portBadgeIn {
  from {
    opacity: 0;
    transform: translateX(-4px) scale(0.92);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

.target-port-badge {
  margin-left: auto;
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 600;
  color: #ffe8bd;
  border: 1px solid rgba(255, 208, 138, 0.55);
  background: rgba(255, 208, 138, 0.16);
  box-shadow: 0 0 10px rgba(255, 208, 138, 0.25);
  animation: portBadgeIn 0.16s ease-out;
}

/* ---------- Two-Level Sub-Workspace Groups in Popover & Tree ---------- */
.target-subws-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.target-subws-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.045);
  cursor: pointer;
  transition: all 0.15s ease;
}

.target-subws-head:hover,
.target-subws-head[data-open='true'] {
  transform: scale(1.03) translateX(3px);
  border-color: rgba(198, 184, 255, 0.62);
  background: rgba(198, 184, 255, 0.16);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}

.target-subws-chevron {
  font-size: 10px;
  color: rgba(238, 241, 247, 0.6);
  width: 10px;
  text-align: center;
  flex-shrink: 0;
}

.target-subws-name {
  flex: 1;
  min-width: 0;
  font-size: 11.5px;
  font-weight: 500;
  color: #eef3ff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.target-subws-count {
  font-size: 10px;
  color: rgba(238, 241, 247, 0.52);
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
}

@keyframes subwsSlideDown {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.target-subws-children {
  margin-left: 10px;
  padding-left: 8px;
  border-left: 1px solid rgba(198, 184, 255, 0.28);
  display: flex;
  flex-direction: column;
  gap: 4px;
  animation: subwsSlideDown 0.16s ease-out;
}

.target-port-row-nested {
  padding: 5px 7px;
  background: rgba(255, 255, 255, 0.03);
}

.bridge-tree-toggle-btn {
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(238, 241, 247, 0.78);
  font-size: 10.5px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.bridge-tree-toggle-btn:hover {
  border-color: rgba(198, 184, 255, 0.5);
  background: rgba(198, 184, 255, 0.14);
  color: #ffffff;
}

.tree-subws-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tree-subws-row {
  padding: 9px 13px;
  border-radius: 12px;
  background: rgba(22, 26, 38, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.10);
  cursor: pointer;
  transition: all 0.16s ease;
}

.tree-subws-row:hover,
.tree-subws-row[data-open='true'] {
  background: rgba(30, 35, 52, 0.82);
  border-color: rgba(198, 184, 255, 0.36);
}

.tree-subws-chevron {
  font-size: 11px;
  color: rgba(238, 241, 247, 0.68);
  width: 12px;
  text-align: center;
  flex-shrink: 0;
}

.tree-subws-badge {
  font-size: 10.5px;
  color: rgba(238, 241, 247, 0.62);
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(255, 255, 255, 0.04);
  flex-shrink: 0;
}

.tree-subws-children {
  margin-left: 16px;
  padding-left: 12px;
  border-left: 1px solid color-mix(in srgb, var(--subws-accent, #c6b8ff) 32%, transparent);
  display: flex;
  flex-direction: column;
  gap: 7px;
  animation: subwsSlideDown 0.18s ease-out;
}

.bridge-tree-row-nested {
  background: rgba(14, 17, 26, 0.68);
}

.bridge-tree-row {
  will-change: transform;
  transition:
    transform 0.24s cubic-bezier(0.22, 1.35, 0.36, 1),
    background 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.22s ease;
}

.bridge-tree-row[data-drop-target='true'] {
  transform: scale(1.022) translateX(4px);
  z-index: 4;
  border-color: rgba(236, 230, 255, 0.88) !important;
  background: linear-gradient(
    112deg,
    rgba(198, 184, 255, 0.22) 0%,
    rgba(142, 240, 216, 0.12) 100%
  ) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.30),
    0 12px 30px rgba(0, 0, 0, 0.58),
    0 0 24px rgba(198, 184, 255, 0.32);
}

/* ---------- Multi-Chain Independent Group Switcher & Clickable Axons ---------- */
.axon-group {
  transition: opacity 0.22s ease;
}

.axon-group[data-chain-active='false'] {
  opacity: 0.62;
}

.axon-group[data-chain-active='false']:hover {
  opacity: 0.92;
}

.axon-group[data-chain-active='true'] .axon-core {
  stroke-width: 1.55;
}

.axon-group[data-chain-active='true'] .axon-aura {
  stroke-width: 5.5;
  opacity: 0.28;
}

.axon-hit {
  fill: none;
  stroke: transparent;
  stroke-width: 18;
  pointer-events: stroke;
  cursor: pointer;
}

.bridge-chains-tabs {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  align-items: center;
  gap: 6px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.bridge-chain-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(238, 241, 247, 0.72);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.bridge-chain-tab:hover {
  border-color: rgba(198, 184, 255, 0.5);
  background: rgba(198, 184, 255, 0.12);
  color: #ffffff;
}

.bridge-chain-tab[data-active='true'] {
  border-color: rgba(255, 208, 138, 0.72);
  background: linear-gradient(120deg, rgba(255, 208, 138, 0.20), rgba(198, 184, 255, 0.16));
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 0 14px rgba(255, 208, 138, 0.20);
}

.bridge-chain-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.bridge-chain-tab-count {
  font-size: 10px;
  opacity: 0.72;
}

.bridge-chain-tab-live {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #8ef0d8;
  box-shadow: 0 0 6px #8ef0d8;
  flex-shrink: 0;
}

.bridge-chain-tab-x {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: transparent;
  color: rgba(238, 241, 247, 0.52);
  font-size: 12px;
  line-height: 1;
  flex-shrink: 0;
  transition: background 0.14s ease, color 0.14s ease;
}

.bridge-chain-tab-x:hover {
  background: rgba(255, 130, 130, 0.24);
  color: #ffffff;
}

${ax}`}function dd(){(0,wn.useEffect)(()=>{if(typeof document>"u"||document.querySelector(`style[data-plugin-css=${JSON.stringify(hd)}]`))return;let i=document.createElement("style");i.setAttribute("data-plugin",sh),i.setAttribute("data-plugin-css",hd),i.textContent=lx(),document.head.appendChild(i)},[])}function cx(i){let e=i.replace(/^\/+/,"");if(typeof window<"u")try{let t=window.location.origin;if(t&&t!=="null")return new URL(e,`${t.replace(/\/?$/,"")}/`).toString()}catch{}return`/${e}`}function rh(){try{let i=Hn.uiWorkspace?.selection?.getSnapshot?.()?.sessionId;if(typeof i=="string"&&i.trim())return i.trim()}catch{}return null}function ud(i){try{let e=Hn.conversation?.input;if(!e||!i)return null;if(typeof e.shell=="function"){let n=e.shell(i);if(n)return n}let t=typeof Hn.sessions?.scope=="function"?Hn.sessions.scope(i):void 0;if(t&&typeof e.for=="function")return e.for(t)??null}catch{}return null}function _a(i,e){if(!i)return!1;try{if(typeof i.setDraft=="function")return i.setDraft(e),typeof i.persistDraft=="function"&&i.persistDraft(),!0}catch{}try{if(typeof i.captureInsertion=="function"&&typeof i.insertText=="function"){let t=i.captureInsertion();if(i.insertText(e,t))return typeof i.persistDraft=="function"&&i.persistDraft(),!0}}catch{}return!1}function hx(i,e){!i||!e||(ws={sessionId:i,text:e,at:Date.now()})}function ux(i){if(!ws||!i)return"";if(Date.now()-ws.at>6e4)return ws=null,"";if(ws.sessionId===i){let e=ws.text;return ws=null,e}return""}function oh(i,e){return _a(i,e)?{ok:!0,via:"dsh",message:"\u5DF2\u9644\u5E26\u77E5\u8BC6\u4E0A\u4E0B\u6587\u586B\u5165 DeepSeek \u8F93\u5165\u6846\uFF0C\u5207\u56DE\u5BF9\u8BDD\u5373\u53EF\u53D1\u9001"}:typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(e).then(()=>({ok:!0,via:"clipboard",message:"\u5DF2\u590D\u5236\u4E0A\u4E0B\u6587\u63D0\u793A\u8BCD\uFF0C\u53EF\u7C98\u8D34\u5230\u76EE\u6807\u5BF9\u8BDD"}),()=>({ok:!1,via:"none",message:"\u672A\u627E\u5230\u53EF\u7528\u8F93\u5165\u6846\uFF0C\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u4F1A\u8BDD"})):{ok:!1,via:"none",message:"\u672A\u627E\u5230\u53EF\u7528\u8F93\u5165\u6846\uFF0C\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u4F1A\u8BDD"}}async function ba(i){let e=String(i||"").trim();if(!e)return{ok:!1,message:"\u672A\u6307\u5B9A\u4F1A\u8BDD ID"};try{if(Hn.uiWorkspace&&typeof Hn.uiWorkspace.openSession=="function")return Hn.uiWorkspace.openSession(e),{ok:!0,message:`\u5DF2\u8DF3\u8F6C\u5230\u4F1A\u8BDD ${e.slice(-8)}`};if(Hn.sessions&&typeof Hn.sessions.open=="function")return Hn.sessions.open(e),{ok:!0,message:`\u5DF2\u6253\u5F00\u4F1A\u8BDD ${e.slice(-8)}`}}catch(t){return{ok:!1,message:`\u8DF3\u8F6C\u4F1A\u8BDD\u5931\u8D25: ${String(t)}`}}return{ok:!1,message:"\u5BBF\u4E3B\u5DE5\u4F5C\u533A\u5207\u6362\u670D\u52A1\u672A\u5C31\u7EEA"}}async function ya(i){let e=String(i.prompt||"").trim();if(!e)return{ok:!1,via:"none",message:"\u53D1\u9001\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A"};let t=String(i.targetSessionId||rh()||"").trim();if(t){let s=ud(t),r=_a(s,e);hx(t,e);let o=await ba(t);if(typeof window<"u"&&typeof window.setTimeout=="function")for(let a of[60,200,480])window.setTimeout(()=>{let l=ud(t);_a(l,e)},a);if(r||o.ok)return{ok:!0,via:"dsh",sessionId:t,message:o.ok?"\u5DF2\u643A\u5E26\u4E32\u63A5\u4E0A\u4E0B\u6587\u5199\u5165\u76EE\u6807\u5BF9\u8BDD\u8F93\u5165\u6846\u5E76\u8DF3\u8F6C\u8FC7\u53BB\uFF0C\u76F4\u63A5\u56DE\u8F66\u5373\u53EF\u53D1\u9001":"\u5DF2\u643A\u5E26\u4E32\u63A5\u4E0A\u4E0B\u6587\u5199\u5165\u76EE\u6807\u5BF9\u8BDD\u8F93\u5165\u6846\uFF0C\u5207\u56DE\u8BE5\u4F1A\u8BDD\u5373\u53EF\u53D1\u9001"}}return{...await Promise.resolve(oh(i.fallbackActions,e)),sessionId:t||void 0}}var ih=class extends wn.Component{constructor(e){super(e),this.state={error:null}}static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e,t){console.warn("[dsh-neural-studio] render error:",e,t?.componentStack)}render(){return this.state.error?A("div",{className:"ns-error-box",children:oe("div",{className:"ns-error-card",children:[A("div",{className:"ns-error-title",children:"\u795E\u7ECF\u4E32\u63A5\u6E32\u67D3\u5F02\u5E38"}),A("div",{className:"ns-error-msg",children:this.state.error.message||String(this.state.error)}),this.state.error.stack&&A("pre",{className:"ns-error-stack",children:this.state.error.stack})]})}):this.props.children}};function ah(i){dd();let e=(0,wn.useRef)(i?.inputActions);e.current=i?.inputActions;let[t,n]=(0,wn.useState)(null),s=(0,wn.useRef)(null),r=o=>{n(o),s.current&&clearTimeout(s.current),s.current=setTimeout(()=>n(null),4e3)};return uh({apiBase:"/neural-studio/",embedded:!0,getActiveSessionId:rh,openSession:ba,dispatchToSession:async o=>{let a=await ya({...o,fallbackActions:e.current});return r(a.message),a},sendPrompt:async o=>{let a=await ya({prompt:o,fallbackActions:e.current});return r(a.message),a}}),(0,wn.useEffect)(()=>()=>{s.current&&clearTimeout(s.current)},[]),oe("div",{className:"ns-wrap",children:[A(ih,{children:A(nh,{})}),t?A("div",{className:"ns-toast",role:"status",children:t}):null]})}function fd(i){dd();let[e,t]=(0,wn.useState)(null),n=i?.sessionId||rh()||"";(0,wn.useEffect)(()=>{if(!n)return;let r=ux(n);r&&_a(i?.inputActions,r)},[n,i?.inputActions]),(0,wn.useEffect)(()=>{let r=!0;return typeof fetch=="function"&&fetch(cx("neural-studio/api/workspaces")).then(o=>o.ok?o.json():null).then(o=>{r&&o&&o.stats&&t(o.stats)}).catch(()=>{}),()=>{r=!1}},[]);let s=e?`\u795E\u7ECF\u4E32\u63A5 \xB7 ${e.sessions} \u5BF9\u8BDD`:"\u795E\u7ECF\u4E32\u63A5";return A("div",{className:"ns-badge-wrap",children:oe("button",{type:"button",className:"ns-badge",title:"\u6253\u5F00\u300C\u795E\u7ECF\u4E32\u63A5\u300D",onClick:()=>{i&&typeof i.openView=="function"&&i.openView(rx,"")},children:[A("span",{className:"ns-badge-dot"}),A("span",{children:s})]})})}var dx=sh,fx=["slots"];function px(i){if(typeof i.inject=="function")try{i.inject(["sessions","uiWorkspace","conversation"],e=>(Hn=e||{},()=>{Hn===e&&(Hn={})}))}catch{}try{i.slots.inject("sidebar.panellist",()=>i.slots.register({name:"sidebar.panellist",id:cd,order:56,label:()=>ox},()=>A("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"currentColor",children:A("path",{d:"M8 1.2l1.65 4.45L14.1 7.3l-4.45 1.65L8 13.4l-1.65-4.45L1.9 7.3l4.45-1.65L8 1.2z"})})))}catch{}try{i.slots.inject("main",()=>i.slots.register({name:"main",key:cd},e=>A(ah,{...e})))}catch{}}var mx={NeuralStudioFrame:ah,NeuralBadge:fd,RichMarkdown:va,insertIntoComposer:oh,dispatchToSession:ya,openDshHostSession:ba,React:wn.default};

        return module.exports;
      },
    });
  } catch (err) {
    console.warn("[AI Client Sandbox] dsh-neural-studio runtime error:", err);
  }
})();
