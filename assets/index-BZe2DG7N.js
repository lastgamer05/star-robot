const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./a-zWRA40ps.js","./view-BwmaDgfv.js","./b-BVHOyABf.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mm="170",uw=0,cg=1,fw=2,gm=1,hw=2,Ms=3,Rr=0,Si=1,Me=2,Us=0,aa=1,ti=2,lg=3,ug=4,dw=5,Yr=100,pw=101,mw=102,gw=103,vw=104,xw=200,_w=201,Mw=202,yw=203,Ap=204,Rp=205,ww=206,Sw=207,bw=208,Ew=209,Tw=210,Aw=211,Rw=212,Cw=213,Pw=214,Cp=0,Pp=1,Lp=2,Dc=3,Ip=4,Dp=5,Up=6,Np=7,B_=0,Lw=1,Iw=2,wr=0,H_=1,V_=2,G_=3,vm=4,Dw=5,W_=6,$_=7,X_=300,Uc=301,Nc=302,Fp=303,kp=304,Eh=306,Xf=1e3,ta=1001,zp=1002,bi=1003,Uw=1004,du=1005,po=1006,td=1007,_r=1008,Vs=1009,q_=1010,Y_=1011,xl=1012,xm=1013,Cr=1014,es=1015,Fo=1016,_m=1017,Mm=1018,Fc=1020,K_=35902,j_=1021,Z_=1022,Do=1023,J_=1024,Q_=1025,Sc=1026,kc=1027,Bl=1028,ym=1029,wm=1030,Sm=1031,bm=1033,Mf=33776,yf=33777,wf=33778,Sf=33779,Op=35840,Bp=35841,Hp=35842,Vp=35843,Gp=36196,Wp=37492,$p=37496,Xp=37808,qp=37809,Yp=37810,Kp=37811,jp=37812,Zp=37813,Jp=37814,Qp=37815,t1=37816,e1=37817,n1=37818,i1=37819,o1=37820,s1=37821,bf=36492,r1=36494,a1=36495,t3=36283,c1=36284,l1=36285,u1=36286,Nw=3200,Fw=3201,e3=0,kw=1,hr="",$i="srgb",o0="srgb-linear",Th="linear",Qe="srgb",Ca=7680,fg=519,zw=512,Ow=513,Bw=514,n3=515,Hw=516,Vw=517,Gw=518,Ww=519,hg=35044,dg="300 es",Cs=2e3,qf=2001;class s0{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pg=1234567;const tl=Math.PI/180,_l=180/Math.PI;function ya(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function Zn(n,t,e){return Math.max(t,Math.min(e,n))}function Em(n,t){return(n%t+t)%t}function $w(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function Xw(n,t,e){return n!==t?(e-n)/(t-n):0}function el(n,t,e){return(1-e)*n+e*t}function qw(n,t,e,i){return el(n,t,1-Math.exp(-e*i))}function Yw(n,t=1){return t-Math.abs(Em(n,t*2)-t)}function Kw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zw(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Jw(n,t){return n+Math.random()*(t-n)}function Qw(n){return n*(.5-Math.random())}function tS(n){n!==void 0&&(pg=n);let t=pg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eS(n){return n*tl}function nS(n){return n*_l}function iS(n){return(n&n-1)===0&&n!==0}function oS(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rS(n,t,e,i,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+i)/2),u=r((t+i)/2),f=s((t-i)/2),h=r((t-i)/2),d=s((i-t)/2),g=r((i-t)/2);switch(o){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function tc(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Yf={DEG2RAD:tl,RAD2DEG:_l,generateUUID:ya,clamp:Zn,euclideanModulo:Em,mapLinear:$w,inverseLerp:Xw,lerp:el,damp:qw,pingpong:Yw,smoothstep:Kw,smootherstep:jw,randInt:Zw,randFloat:Jw,randFloatSpread:Qw,seededRandom:tS,degToRad:eS,radToDeg:nS,isPowerOfTwo:iS,ceilPowerOfTwo:oS,floorPowerOfTwo:sS,setQuaternionFromProperEuler:rS,normalize:_i,denormalize:tc};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*o+t.x,this.y=s*o+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,i,o,s,r,a,c,l){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l)}set(t,e,i,o,s,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],_=o[0],m=o[3],v=o[6],w=o[1],S=o[4],y=o[7],H=o[2],P=o[5],U=o[8];return s[0]=r*_+a*w+c*H,s[3]=r*m+a*S+c*P,s[6]=r*v+a*y+c*U,s[1]=l*_+u*w+f*H,s[4]=l*m+u*S+f*P,s[7]=l*v+u*y+f*U,s[2]=h*_+d*w+g*H,s[5]=h*m+d*S+g*P,s[8]=h*v+d*y+g*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-i*s*u+i*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,h=a*c-u*s,d=l*s-r*c,g=e*f+i*h+o*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(o*l-u*i)*_,t[2]=(a*i-o*r)*_,t[3]=h*_,t[4]=(u*e-o*c)*_,t[5]=(o*s-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(r*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ed.makeScale(t,e)),this}rotate(t){return this.premultiply(ed.makeRotation(-t)),this}translate(t,e){return this.premultiply(ed.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new ve;function i3(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Kf(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function aS(){const n=Kf("canvas");return n.style.display="block",n}const mg={};function B0(n){n in mg||(mg[n]=!0,console.warn(n))}function cS(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function lS(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uS(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oe={enabled:!0,workingColorSpace:o0,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qe&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qe&&(n.r=bc(n.r),n.g=bc(n.g),n.b=bc(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hr?Th:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const gg=[.64,.33,.3,.6,.15,.06],vg=[.2126,.7152,.0722],xg=[.3127,.329],_g=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mg=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Oe.define({[o0]:{primaries:gg,whitePoint:xg,transfer:Th,toXYZ:_g,fromXYZ:Mg,luminanceCoefficients:vg,workingColorSpaceConfig:{unpackColorSpace:$i},outputColorSpaceConfig:{drawingBufferColorSpace:$i}},[$i]:{primaries:gg,whitePoint:xg,transfer:Qe,toXYZ:_g,fromXYZ:Mg,luminanceCoefficients:vg,outputColorSpaceConfig:{drawingBufferColorSpace:$i}}});let Pa;class fS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pa===void 0&&(Pa=Kf("canvas")),Pa.width=t.width,Pa.height=t.height;const i=Pa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Pa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Kf("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ns(s[r]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hS=0;class o3{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(nd(o[r].image)):s.push(nd(o[r]))}else s=nd(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dS=0;class mi extends s0{constructor(t=mi.DEFAULT_IMAGE,e=mi.DEFAULT_MAPPING,i=ta,o=ta,s=po,r=_r,a=Do,c=Vs,l=mi.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=ya(),this.name="",this.source=new o3(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==X_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xf:t.x=t.x-Math.floor(t.x);break;case ta:t.x=t.x<0?0:1;break;case zp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xf:t.y=t.y-Math.floor(t.y);break;case ta:t.y=t.y<0?0:1;break;case zp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=X_;mi.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,i=0,o=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],_=c[2],m=c[6],v=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,y=(d+1)/2,H=(v+1)/2,P=(u+h)/4,U=(f+_)/4,F=(g+m)/4;return S>y&&S>H?S<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(S),o=P/i,s=U/i):y>H?y<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),i=P/o,s=F/o):H<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(H),i=U/s,o=F/s),this.set(i,o,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((l+d+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pS extends s0{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const o={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:po,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new mi(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new o3(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends pS{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class s3 extends mi{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mS extends mi{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vn{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,r,a){let c=i[o+0],l=i[o+1],u=i[o+2],f=i[o+3];const h=s[r+0],d=s[r+1],g=s[r+2],_=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==h||l!==d||u!==g){let m=1-a;const v=c*h+l*d+u*g+f*_,w=v>=0?1:-1,S=1-v*v;if(S>Number.EPSILON){const H=Math.sqrt(S),P=Math.atan2(H,v*w);m=Math.sin(m*P)/H,a=Math.sin(a*P)/H}const y=a*w;if(c=c*m+h*y,l=l*m+d*y,u=u*m+g*y,f=f*m+_*y,m===1-a){const H=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=H,l*=H,u*=H,f*=H}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,o,s,r){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],f=s[r],h=s[r+1],d=s[r+2],g=s[r+3];return t[e]=a*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-a*d,t[e+2]=l*g+u*d+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),f=a(s/2),h=c(i/2),d=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(r-o)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-l)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(r-o)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-i*l,this._z=s*u+r*l+i*c-o*a,this._w=r*u-i*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=r*f+this._w*h,this._x=i*f+this._x*h,this._y=o*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yg.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*i),u=2*(a*e-s*o),f=2*(s*i-r*e);return this.x=e+c*l+r*f-a*u,this.y=i+c*u+a*l-s*f,this.z=o+c*f+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-i*c,this.z=i*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return id.copy(this).projectOnVector(t),this.sub(id)}reflect(t){return this.sub(id.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new z,yg=new Vn;class Nr{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bo.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bo.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bo.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bo):bo.fromBufferAttribute(s,r),bo.applyMatrix4(t.matrixWorld),this.expandByPoint(bo);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pu.copy(i.boundingBox)),pu.applyMatrix4(t.matrixWorld),this.union(pu)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bo),bo.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(x0),mu.subVectors(this.max,x0),La.subVectors(t.a,x0),Ia.subVectors(t.b,x0),Da.subVectors(t.c,x0),Js.subVectors(Ia,La),Qs.subVectors(Da,Ia),Or.subVectors(La,Da);let e=[0,-Js.z,Js.y,0,-Qs.z,Qs.y,0,-Or.z,Or.y,Js.z,0,-Js.x,Qs.z,0,-Qs.x,Or.z,0,-Or.x,-Js.y,Js.x,0,-Qs.y,Qs.x,0,-Or.y,Or.x,0];return!od(e,La,Ia,Da,mu)||(e=[1,0,0,0,1,0,0,0,1],!od(e,La,Ia,Da,mu))?!1:(gu.crossVectors(Js,Qs),e=[gu.x,gu.y,gu.z],od(e,La,Ia,Da,mu))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bo).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bo).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ms=[new z,new z,new z,new z,new z,new z,new z,new z],bo=new z,pu=new Nr,La=new z,Ia=new z,Da=new z,Js=new z,Qs=new z,Or=new z,x0=new z,mu=new z,gu=new z,Br=new z;function od(n,t,e,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){Br.fromArray(n,s);const a=o.x*Math.abs(Br.x)+o.y*Math.abs(Br.y)+o.z*Math.abs(Br.z),c=t.dot(Br),l=e.dot(Br),u=i.dot(Br);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const gS=new Nr,_0=new z,sd=new z;class Ks{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gS.setFromPoints(t).getCenter(i);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_0.subVectors(t,this.center);const e=_0.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(_0,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_0.copy(t.center).add(sd)),this.expandByPoint(_0.copy(t.center).sub(sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gs=new z,rd=new z,vu=new z,tr=new z,ad=new z,xu=new z,cd=new z;let Tm=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){rd.copy(t).add(e).multiplyScalar(.5),vu.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(rd);const s=t.distanceTo(e)*.5,r=-this.direction.dot(vu),a=tr.dot(this.direction),c=-tr.dot(vu),l=tr.lengthSq(),u=Math.abs(1-r*r);let f,h,d,g;if(u>0)if(f=r*c-a,h=r*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,d=f*(f+r*h+2*a)+h*(r*f+h+2*c)+l}else h=s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-r*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(r*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=r>0?-s:s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(rd).addScaledVector(vu,h),d}intersectSphere(t,e){gs.subVectors(t.center,this.origin);const i=gs.dot(this.direction),o=gs.dot(gs)-i*i,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,o=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,o=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,o,s){ad.subVectors(e,t),xu.subVectors(i,t),cd.crossVectors(ad,xu);let r=this.direction.dot(cd),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;tr.subVectors(this.origin,t);const c=a*this.direction.dot(xu.crossVectors(tr,xu));if(c<0)return null;const l=a*this.direction.dot(ad.cross(tr));if(l<0||c+l>r)return null;const u=-a*tr.dot(cd);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class pe{constructor(t,e,i,o,s,r,a,c,l,u,f,h,d,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l,u,f,h,d,g,_,m)}set(t,e,i,o,s,r,a,c,l,u,f,h,d,g,_,m){const v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=o,v[1]=s,v[5]=r,v[9]=a,v[13]=c,v[2]=l,v[6]=u,v[10]=f,v[14]=h,v[3]=d,v[7]=g,v[11]=_,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Ua.setFromMatrixColumn(t,0).length(),s=1/Ua.setFromMatrixColumn(t,1).length(),r=1/Ua.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=r*u,d=r*f,g=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,g=l*u,_=l*f;e[0]=h+_*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=d*a-g,e[6]=_+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,g=l*u,_=l*f;e[0]=h-_*a,e[4]=-r*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*u,e[9]=_-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,d=r*f,g=a*u,_=a*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,d=r*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-h*f,e[8]=g*f+d,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-_*f}else if(t.order==="XZY"){const h=r*c,d=r*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=r*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vS,t,xS)}lookAt(t,e,i){const o=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),er.crossVectors(i,Hi),er.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),er.crossVectors(i,Hi)),er.normalize(),_u.crossVectors(Hi,er),o[0]=er.x,o[4]=_u.x,o[8]=Hi.x,o[1]=er.y,o[5]=_u.y,o[9]=Hi.y,o[2]=er.z,o[6]=_u.z,o[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],_=i[6],m=i[10],v=i[14],w=i[3],S=i[7],y=i[11],H=i[15],P=o[0],U=o[4],F=o[8],R=o[12],b=o[1],k=o[5],O=o[9],B=o[13],G=o[2],j=o[6],X=o[10],at=o[14],J=o[3],ut=o[7],ht=o[11],bt=o[15];return s[0]=r*P+a*b+c*G+l*J,s[4]=r*U+a*k+c*j+l*ut,s[8]=r*F+a*O+c*X+l*ht,s[12]=r*R+a*B+c*at+l*bt,s[1]=u*P+f*b+h*G+d*J,s[5]=u*U+f*k+h*j+d*ut,s[9]=u*F+f*O+h*X+d*ht,s[13]=u*R+f*B+h*at+d*bt,s[2]=g*P+_*b+m*G+v*J,s[6]=g*U+_*k+m*j+v*ut,s[10]=g*F+_*O+m*X+v*ht,s[14]=g*R+_*B+m*at+v*bt,s[3]=w*P+S*b+y*G+H*J,s[7]=w*U+S*k+y*j+H*ut,s[11]=w*F+S*O+y*X+H*ht,s[15]=w*R+S*B+y*at+H*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],_=t[7],m=t[11],v=t[15];return g*(+s*c*f-o*l*f-s*a*h+i*l*h+o*a*d-i*c*d)+_*(+e*c*d-e*l*h+s*r*h-o*r*d+o*l*u-s*c*u)+m*(+e*l*f-e*a*d-s*r*f+i*r*d+s*a*u-i*l*u)+v*(-o*a*u-e*c*f+e*a*h+o*r*f-i*r*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],_=t[13],m=t[14],v=t[15],w=f*m*l-_*h*l+_*c*d-a*m*d-f*c*v+a*h*v,S=g*h*l-u*m*l-g*c*d+r*m*d+u*c*v-r*h*v,y=u*_*l-g*f*l+g*a*d-r*_*d-u*a*v+r*f*v,H=g*f*c-u*_*c-g*a*h+r*_*h+u*a*m-r*f*m,P=e*w+i*S+o*y+s*H;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return t[0]=w*U,t[1]=(_*h*s-f*m*s-_*o*d+i*m*d+f*o*v-i*h*v)*U,t[2]=(a*m*s-_*c*s+_*o*l-i*m*l-a*o*v+i*c*v)*U,t[3]=(f*c*s-a*h*s-f*o*l+i*h*l+a*o*d-i*c*d)*U,t[4]=S*U,t[5]=(u*m*s-g*h*s+g*o*d-e*m*d-u*o*v+e*h*v)*U,t[6]=(g*c*s-r*m*s-g*o*l+e*m*l+r*o*v-e*c*v)*U,t[7]=(r*h*s-u*c*s+u*o*l-e*h*l-r*o*d+e*c*d)*U,t[8]=y*U,t[9]=(g*f*s-u*_*s-g*i*d+e*_*d+u*i*v-e*f*v)*U,t[10]=(r*_*s-g*a*s+g*i*l-e*_*l-r*i*v+e*a*v)*U,t[11]=(u*a*s-r*f*s-u*i*l+e*f*l+r*i*d-e*a*d)*U,t[12]=H*U,t[13]=(u*_*o-g*f*o+g*i*h-e*_*h-u*i*m+e*f*m)*U,t[14]=(g*a*o-r*_*o-g*i*c+e*_*c+r*i*m-e*a*m)*U,t[15]=(r*f*o-u*a*o+u*i*c-e*f*c-r*i*h+e*a*h)*U,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,r){return this.set(1,i,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,u=r+r,f=a+a,h=s*l,d=s*u,g=s*f,_=r*u,m=r*f,v=a*f,w=c*l,S=c*u,y=c*f,H=i.x,P=i.y,U=i.z;return o[0]=(1-(_+v))*H,o[1]=(d+y)*H,o[2]=(g-S)*H,o[3]=0,o[4]=(d-y)*P,o[5]=(1-(h+v))*P,o[6]=(m+w)*P,o[7]=0,o[8]=(g+S)*U,o[9]=(m-w)*U,o[10]=(1-(h+_))*U,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=Ua.set(o[0],o[1],o[2]).length();const r=Ua.set(o[4],o[5],o[6]).length(),a=Ua.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Eo.copy(this);const l=1/s,u=1/r,f=1/a;return Eo.elements[0]*=l,Eo.elements[1]*=l,Eo.elements[2]*=l,Eo.elements[4]*=u,Eo.elements[5]*=u,Eo.elements[6]*=u,Eo.elements[8]*=f,Eo.elements[9]*=f,Eo.elements[10]*=f,e.setFromRotationMatrix(Eo),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,o,s,r,a=Cs){const c=this.elements,l=2*s/(e-t),u=2*s/(i-o),f=(e+t)/(e-t),h=(i+o)/(i-o);let d,g;if(a===Cs)d=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===qf)d=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,o,s,r,a=Cs){const c=this.elements,l=1/(e-t),u=1/(i-o),f=1/(r-s),h=(e+t)*l,d=(i+o)*u;let g,_;if(a===Cs)g=(r+s)*f,_=-2*f;else if(a===qf)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ua=new z,Eo=new pe,vS=new z(0,0,0),xS=new z(1,1,1),er=new z,_u=new z,Hi=new z,wg=new pe,Sg=new Vn;class $n{constructor(t=0,e=0,i=0,o=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],f=o[2],h=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Am{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _S=0;const bg=new z,Na=new Vn,vs=new pe,Mu=new z,M0=new z,MS=new z,yS=new Vn,Eg=new z(1,0,0),Tg=new z(0,1,0),Ag=new z(0,0,1),Rg={type:"added"},wS={type:"removed"},Fa={type:"childadded",child:null},ld={type:"childremoved",child:null};class Nn extends s0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const t=new z,e=new $n,i=new Vn,o=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new pe},normalMatrix:{value:new ve}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Am,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Na.setFromAxisAngle(t,e),this.quaternion.multiply(Na),this}rotateOnWorldAxis(t,e){return Na.setFromAxisAngle(t,e),this.quaternion.premultiply(Na),this}rotateX(t){return this.rotateOnAxis(Eg,t)}rotateY(t){return this.rotateOnAxis(Tg,t)}rotateZ(t){return this.rotateOnAxis(Ag,t)}translateOnAxis(t,e){return bg.copy(t).applyQuaternion(this.quaternion),this.position.add(bg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eg,t)}translateY(t){return this.translateOnAxis(Tg,t)}translateZ(t){return this.translateOnAxis(Ag,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mu.copy(t):Mu.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),M0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(M0,Mu,this.up):vs.lookAt(Mu,M0,this.up),this.quaternion.setFromRotationMatrix(vs),o&&(vs.extractRotation(o.matrixWorld),Na.setFromRotationMatrix(vs),this.quaternion.premultiply(Na.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rg),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wS),ld.child=t,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rg),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(M0,t,MS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(M0,yS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=o,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}Nn.DEFAULT_UP=new z(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const To=new z,xs=new z,ud=new z,_s=new z,ka=new z,za=new z,Cg=new z,fd=new z,hd=new z,dd=new z,pd=new tn,md=new tn,gd=new tn;class Io{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),To.subVectors(t,e),o.cross(To);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){To.subVectors(o,e),xs.subVectors(i,e),ud.subVectors(t,e);const r=To.dot(To),a=To.dot(xs),c=To.dot(ud),l=xs.dot(xs),u=xs.dot(ud),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,g=(r*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,i,o,s,r,a,c){return this.getBarycoord(t,e,i,o,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_s.x),c.addScaledVector(r,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(t,e,i,o,s,r){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(t,e),md.fromBufferAttribute(t,i),gd.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(pd,s.x),r.addScaledVector(md,s.y),r.addScaledVector(gd,s.z),r}static isFrontFacing(t,e,i,o){return To.subVectors(i,e),xs.subVectors(t,e),To.cross(xs).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return To.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),To.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Io.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Io.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Io.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Io.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Io.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let r,a;ka.subVectors(o,i),za.subVectors(s,i),fd.subVectors(t,i);const c=ka.dot(fd),l=za.dot(fd);if(c<=0&&l<=0)return e.copy(i);hd.subVectors(t,o);const u=ka.dot(hd),f=za.dot(hd);if(u>=0&&f<=u)return e.copy(o);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(ka,r);dd.subVectors(t,s);const d=ka.dot(dd),g=za.dot(dd);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(za,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Cg.subVectors(s,o),a=(f-u)/(f-u+(d-g)),e.copy(o).addScaledVector(Cg,a);const v=1/(m+_+h);return r=_*v,a=h*v,e.copy(i).addScaledVector(ka,r).addScaledVector(za,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const r3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},yu={h:0,s:0,l:0};function vd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,o=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.toWorkingColorSpace(this,o),this}setHSL(t,e,i,o=Oe.workingColorSpace){if(t=Em(t,1),e=Zn(e,0,1),i=Zn(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=vd(r,s,t+1/3),this.g=vd(r,s,t),this.b=vd(r,s,t-1/3)}return Oe.toWorkingColorSpace(this,o),this}setStyle(t,e=$i){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$i){const i=r3[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=bc(t.r),this.g=bc(t.g),this.b=bc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$i){return Oe.fromWorkingColorSpace(li.copy(this),t),Math.round(Zn(li.r*255,0,255))*65536+Math.round(Zn(li.g*255,0,255))*256+Math.round(Zn(li.b*255,0,255))}getHexString(t=$i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(li.copy(this),e);const i=li.r,o=li.g,s=li.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(o-s)/f+(o<s?6:0);break;case o:c=(s-i)/f+2;break;case s:c=(i-o)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=$i){Oe.fromWorkingColorSpace(li.copy(this),t);const e=li.r,i=li.g,o=li.b;return t!==$i?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+e,nr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nr),t.getHSL(yu);const i=el(nr.h,yu.h,e),o=el(nr.s,yu.s,e),s=el(nr.l,yu.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new St;St.NAMES=r3;let SS=0;class r0 extends s0{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=ya(),this.name="",this.blending=aa,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ap,this.blendDst=Rp,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Dc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==aa&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ap&&(i.blendSrc=this.blendSrc),this.blendDst!==Rp&&(i.blendDst=this.blendDst),this.blendEquation!==Yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class en extends r0{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=B_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fn=new z,wu=new ct;class Hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hg,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wu.fromBufferAttribute(this,e),wu.applyMatrix3(t),this.setXY(e,wu.x,wu.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=tc(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_i(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tc(e,this.array)),e}setX(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tc(e,this.array)),e}setY(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tc(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tc(e,this.array)),e}setW(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array),o=_i(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array),o=_i(o,this.array),s=_i(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hg&&(t.usage=this.usage),t}}class a3 extends Hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class c3 extends Hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let bS=0;const so=new pe,xd=new Nn,Oa=new z,Vi=new Nr,y0=new Nr,Kn=new z;class nn extends s0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i3(t)?c3:a3)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ve().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return so.makeRotationFromQuaternion(t),this.applyMatrix4(so),this}rotateX(t){return so.makeRotationX(t),this.applyMatrix4(so),this}rotateY(t){return so.makeRotationY(t),this.applyMatrix4(so),this}rotateZ(t){return so.makeRotationZ(t),this.applyMatrix4(so),this}translate(t,e,i){return so.makeTranslation(t,e,i),this.applyMatrix4(so),this}scale(t,e,i){return so.makeScale(t,e,i),this.applyMatrix4(so),this}lookAt(t){return xd.lookAt(t),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ie(i,3))}else{for(let i=0,o=e.count;i<o;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];Vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Vi.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];y0.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Vi.min,y0.min),Vi.expandByPoint(Kn),Kn.addVectors(Vi.max,y0.max),Vi.expandByPoint(Kn)):(Vi.expandByPoint(y0.min),Vi.expandByPoint(y0.max))}Vi.getCenter(i);let o=0;for(let s=0,r=t.count;s<r;s++)Kn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(Kn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kn.fromBufferAttribute(a,l),c&&(Oa.fromBufferAttribute(t,l),Kn.add(Oa)),o=Math.max(o,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new z,c[F]=new z;const l=new z,u=new z,f=new z,h=new ct,d=new ct,g=new ct,_=new z,m=new z;function v(F,R,b){l.fromBufferAttribute(i,F),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,b),h.fromBufferAttribute(s,F),d.fromBufferAttribute(s,R),g.fromBufferAttribute(s,b),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(k),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(k),a[F].add(_),a[R].add(_),a[b].add(_),c[F].add(m),c[R].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,R=w.length;F<R;++F){const b=w[F],k=b.start,O=b.count;for(let B=k,G=k+O;B<G;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new z,y=new z,H=new z,P=new z;function U(F){H.fromBufferAttribute(o,F),P.copy(H);const R=a[F];S.copy(R),S.sub(H.multiplyScalar(H.dot(R))).normalize(),y.crossVectors(P,R);const k=y.dot(c[F])<0?-1:1;r.setXYZW(F,S.x,S.y,S.z,k)}for(let F=0,R=w.length;F<R;++F){const b=w[F],k=b.start,O=b.count;for(let B=k,G=k+O;B<G;B+=3)U(t.getX(B+0)),U(t.getX(B+1)),U(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)o.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let v=0;v<u;v++)h[g++]=l[d++]}return new Hn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(o[c]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pg=new pe,Hr=new Tm,Su=new Ks,Lg=new z,bu=new z,Eu=new z,Tu=new z,_d=new z,Au=new z,Ig=new z,Ru=new z;class Gt extends Nn{constructor(t=new nn,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Au.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(_d.fromBufferAttribute(f,t),r?Au.addScaledVector(_d,u):Au.addScaledVector(_d.sub(e),u))}e.add(Au)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Su.copy(i.boundingSphere),Su.applyMatrix4(s),Hr.copy(t.ray).recast(t.near),!(Su.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Su,Lg)===null||Hr.origin.distanceToSquared(Lg)>(t.far-t.near)**2))&&(Pg.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(Pg),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,i){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=h.length;g<_;g++){const m=h[g],v=r[m.materialIndex],w=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,H=S;y<H;y+=3){const P=a.getX(y),U=a.getX(y+1),F=a.getX(y+2);o=Cu(this,v,t,i,l,u,f,P,U,F),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,v=_;m<v;m+=3){const w=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);o=Cu(this,r,t,i,l,u,f,w,S,y),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,_=h.length;g<_;g++){const m=h[g],v=r[m.materialIndex],w=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,H=S;y<H;y+=3){const P=y,U=y+1,F=y+2;o=Cu(this,v,t,i,l,u,f,P,U,F),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,v=_;m<v;m+=3){const w=m,S=m+1,y=m+2;o=Cu(this,r,t,i,l,u,f,w,S,y),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function ES(n,t,e,i,o,s,r,a){let c;if(t.side===Si?c=i.intersectTriangle(r,s,o,!0,a):c=i.intersectTriangle(o,s,r,t.side===Rr,a),c===null)return null;Ru.copy(a),Ru.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ru);return l<e.near||l>e.far?null:{distance:l,point:Ru.clone(),object:n}}function Cu(n,t,e,i,o,s,r,a,c,l){n.getVertexPosition(a,bu),n.getVertexPosition(c,Eu),n.getVertexPosition(l,Tu);const u=ES(n,t,e,i,bu,Eu,Tu,Ig);if(u){const f=new z;Io.getBarycoord(Ig,bu,Eu,Tu,f),o&&(u.uv=Io.getInterpolatedAttribute(o,a,c,l,f,new ct)),s&&(u.uv1=Io.getInterpolatedAttribute(s,a,c,l,f,new ct)),r&&(u.normal=Io.getInterpolatedAttribute(r,a,c,l,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};Io.getNormal(bu,Eu,Tu,h.normal),u.face=h,u.barycoord=f}return u}class Pe extends nn{constructor(t=1,e=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,o,r,2),g("x","z","y",1,-1,t,i,-e,o,r,3),g("x","y","z",1,-1,t,e,i,o,s,4),g("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function g(_,m,v,w,S,y,H,P,U,F,R){const b=y/U,k=H/F,O=y/2,B=H/2,G=P/2,j=U+1,X=F+1;let at=0,J=0;const ut=new z;for(let ht=0;ht<X;ht++){const bt=ht*k-B;for(let Jt=0;Jt<j;Jt++){const we=Jt*b-O;ut[_]=we*w,ut[m]=bt*S,ut[v]=G,l.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[v]=P>0?1:-1,u.push(ut.x,ut.y,ut.z),f.push(Jt/U),f.push(1-ht/F),at+=1}}for(let ht=0;ht<F;ht++)for(let bt=0;bt<U;bt++){const Jt=h+bt+j*ht,we=h+bt+j*(ht+1),nt=h+(bt+1)+j*(ht+1),mt=h+(bt+1)+j*ht;c.push(Jt,we,mt),c.push(we,nt,mt),J+=6}a.addGroup(d,J,R),d+=J,h+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zc(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function Mi(n){const t={};for(let e=0;e<n.length;e++){const i=zc(n[e]);for(const o in i)t[o]=i[o]}return t}function TS(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function l3(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const Ml={clone:zc,merge:Mi};var AS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends r0{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AS,this.fragmentShader=RS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zc(t.uniforms),this.uniformsGroups=TS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class u3 extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new z,Dg=new ct,Ug=new ct;class qi extends u3{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,Dg,Ug),e.subVectors(Ug,Dg)}setViewOffset(t,e,i,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tl*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*i/l,o*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ba=-90,Ha=1;class CS extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new qi(Ba,Ha,t,e);o.layers=this.layers,this.add(o);const s=new qi(Ba,Ha,t,e);s.layers=this.layers,this.add(s);const r=new qi(Ba,Ha,t,e);r.layers=this.layers,this.add(r);const a=new qi(Ba,Ha,t,e);a.layers=this.layers,this.add(a);const c=new qi(Ba,Ha,t,e);c.layers=this.layers,this.add(c);const l=new qi(Ba,Ha,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Cs)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qf)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,r),t.setRenderTarget(i,2,o),t.render(e,a),t.setRenderTarget(i,3,o),t.render(e,c),t.setRenderTarget(i,4,o),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,o),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class f3 extends mi{constructor(t,e,i,o,s,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Uc,super(t,e,i,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class PS extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new f3(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:po}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Pe(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:zc(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:Us});s.uniforms.tEquirect.value=e;const r=new Gt(o,s),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=po),new CS(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,o);t.setRenderTarget(s)}}const Md=new z,LS=new z,IS=new ve;class lr{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Md.subVectors(i,e).cross(LS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Md),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||IS.getNormalMatrix(t),o=this.coplanarPoint(Md).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new Ks,Pu=new z;class Rm{constructor(t=new lr,e=new lr,i=new lr,o=new lr,s=new lr,r=new lr){this.planes=[t,e,i,o,s,r]}set(t,e,i,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cs){const i=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],f=o[6],h=o[7],d=o[8],g=o[9],_=o[10],m=o[11],v=o[12],w=o[13],S=o[14],y=o[15];if(i[0].setComponents(c-s,h-l,m-d,y-v).normalize(),i[1].setComponents(c+s,h+l,m+d,y+v).normalize(),i[2].setComponents(c+r,h+u,m+g,y+w).normalize(),i[3].setComponents(c-r,h-u,m-g,y-w).normalize(),i[4].setComponents(c-a,h-f,m-_,y-S).normalize(),e===Cs)i[5].setComponents(c+a,h+f,m+_,y+S).normalize();else if(e===qf)i[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Pu.x=o.normal.x>0?t.max.x:t.min.x,Pu.y=o.normal.y>0?t.max.y:t.min.y,Pu.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function h3(){let n=null,t=!1,e=null,i=null;function o(s,r){e(s,r),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function DS(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class He extends nn{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,f=t/a,h=e/c,d=[],g=[],_=[],m=[];for(let v=0;v<u;v++){const w=v*h-r;for(let S=0;S<l;S++){const y=S*f-s;g.push(y,-w,0),_.push(0,0,1),m.push(S/a),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let w=0;w<a;w++){const S=w+l*v,y=w+l*(v+1),H=w+1+l*(v+1),P=w+1+l*v;d.push(S,y,P),d.push(y,H,P)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}var US=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NS=`#ifdef USE_ALPHAHASH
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
#endif`,FS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BS=`#ifdef USE_AOMAP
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
#endif`,HS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VS=`#ifdef USE_BATCHING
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
#endif`,GS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$S=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qS=`#ifdef USE_IRIDESCENCE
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
#endif`,YS=`#ifdef USE_BUMPMAP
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
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ib=`#define PI 3.141592653589793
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
} // validated`,ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sb=`vec3 transformedNormal = objectNormal;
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
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ub="gl_FragColor = linearToOutputTexel( gl_FragColor );",fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hb=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yb=`#ifdef USE_GRADIENTMAP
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
}`,wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eb=`uniform bool receiveShadow;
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
#endif`,Tb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lb=`PhysicalMaterial material;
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
#endif`,Ib=`struct PhysicalMaterial {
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
}`,Db=`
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gb=`#if defined( USE_POINTS_UV )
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
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n4=`#ifdef USE_NORMALMAP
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
#endif`,i4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x4=`float getShadowMask() {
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
}`,_4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M4=`#ifdef USE_SKINNING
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
#endif`,y4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w4=`#ifdef USE_SKINNING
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
#endif`,S4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A4=`#ifdef USE_TRANSMISSION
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
#endif`,R4=`#ifdef USE_TRANSMISSION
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
#endif`,C4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U4=`uniform sampler2D t2D;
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
}`,N4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O4=`#include <common>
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
}`,B4=`#if DEPTH_PACKING == 3200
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
}`,H4=`#define DISTANCE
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
}`,V4=`#define DISTANCE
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
}`,G4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$4=`uniform float scale;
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
}`,X4=`uniform vec3 diffuse;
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
}`,q4=`#include <common>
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
}`,Y4=`uniform vec3 diffuse;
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
}`,K4=`#define LAMBERT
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
}`,j4=`#define LAMBERT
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
}`,Z4=`#define MATCAP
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
}`,J4=`#define MATCAP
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
}`,Q4=`#define NORMAL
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
}`,tE=`#define NORMAL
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
}`,eE=`#define PHONG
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
}`,nE=`#define PHONG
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
}`,iE=`#define STANDARD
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
}`,oE=`#define STANDARD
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
}`,sE=`#define TOON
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
}`,rE=`#define TOON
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
}`,aE=`uniform float size;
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
}`,cE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,uE=`uniform vec3 color;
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
}`,fE=`uniform float rotation;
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
}`,hE=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:US,alphahash_pars_fragment:NS,alphamap_fragment:FS,alphamap_pars_fragment:kS,alphatest_fragment:zS,alphatest_pars_fragment:OS,aomap_fragment:BS,aomap_pars_fragment:HS,batching_pars_vertex:VS,batching_vertex:GS,begin_vertex:WS,beginnormal_vertex:$S,bsdfs:XS,iridescence_fragment:qS,bumpmap_pars_fragment:YS,clipping_planes_fragment:KS,clipping_planes_pars_fragment:jS,clipping_planes_pars_vertex:ZS,clipping_planes_vertex:JS,color_fragment:QS,color_pars_fragment:tb,color_pars_vertex:eb,color_vertex:nb,common:ib,cube_uv_reflection_fragment:ob,defaultnormal_vertex:sb,displacementmap_pars_vertex:rb,displacementmap_vertex:ab,emissivemap_fragment:cb,emissivemap_pars_fragment:lb,colorspace_fragment:ub,colorspace_pars_fragment:fb,envmap_fragment:hb,envmap_common_pars_fragment:db,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Tb,envmap_vertex:gb,fog_vertex:vb,fog_pars_vertex:xb,fog_fragment:_b,fog_pars_fragment:Mb,gradientmap_pars_fragment:yb,lightmap_pars_fragment:wb,lights_lambert_fragment:Sb,lights_lambert_pars_fragment:bb,lights_pars_begin:Eb,lights_toon_fragment:Ab,lights_toon_pars_fragment:Rb,lights_phong_fragment:Cb,lights_phong_pars_fragment:Pb,lights_physical_fragment:Lb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Db,lights_fragment_maps:Ub,lights_fragment_end:Nb,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:kb,logdepthbuf_pars_vertex:zb,logdepthbuf_vertex:Ob,map_fragment:Bb,map_pars_fragment:Hb,map_particle_fragment:Vb,map_particle_pars_fragment:Gb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:$b,morphinstance_vertex:Xb,morphcolor_vertex:qb,morphnormal_vertex:Yb,morphtarget_pars_vertex:Kb,morphtarget_vertex:jb,normal_fragment_begin:Zb,normal_fragment_maps:Jb,normal_pars_fragment:Qb,normal_pars_vertex:t4,normal_vertex:e4,normalmap_pars_fragment:n4,clearcoat_normal_fragment_begin:i4,clearcoat_normal_fragment_maps:o4,clearcoat_pars_fragment:s4,iridescence_pars_fragment:r4,opaque_fragment:a4,packing:c4,premultiplied_alpha_fragment:l4,project_vertex:u4,dithering_fragment:f4,dithering_pars_fragment:h4,roughnessmap_fragment:d4,roughnessmap_pars_fragment:p4,shadowmap_pars_fragment:m4,shadowmap_pars_vertex:g4,shadowmap_vertex:v4,shadowmask_pars_fragment:x4,skinbase_vertex:_4,skinning_pars_vertex:M4,skinning_vertex:y4,skinnormal_vertex:w4,specularmap_fragment:S4,specularmap_pars_fragment:b4,tonemapping_fragment:E4,tonemapping_pars_fragment:T4,transmission_fragment:A4,transmission_pars_fragment:R4,uv_pars_fragment:C4,uv_pars_vertex:P4,uv_vertex:L4,worldpos_vertex:I4,background_vert:D4,background_frag:U4,backgroundCube_vert:N4,backgroundCube_frag:F4,cube_vert:k4,cube_frag:z4,depth_vert:O4,depth_frag:B4,distanceRGBA_vert:H4,distanceRGBA_frag:V4,equirect_vert:G4,equirect_frag:W4,linedashed_vert:$4,linedashed_frag:X4,meshbasic_vert:q4,meshbasic_frag:Y4,meshlambert_vert:K4,meshlambert_frag:j4,meshmatcap_vert:Z4,meshmatcap_frag:J4,meshnormal_vert:Q4,meshnormal_frag:tE,meshphong_vert:eE,meshphong_frag:nE,meshphysical_vert:iE,meshphysical_frag:oE,meshtoon_vert:sE,meshtoon_frag:rE,points_vert:aE,points_frag:cE,shadow_vert:lE,shadow_frag:uE,sprite_vert:fE,sprite_frag:hE},At={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Zo={basic:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Mi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Mi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Mi([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Mi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Mi([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Mi([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Mi([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Mi([At.lights,At.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Zo.physical={uniforms:Mi([Zo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Lu={r:0,b:0,g:0},Gr=new $n,dE=new pe;function pE(n,t,e,i,o,s,r){const a=new St(0);let c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const y=g(w);y===null?v(a,c):y&&y.isColor&&(v(y,1),S=!0);const H=n.xr.getEnvironmentBlendMode();H==="additive"?i.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,S){const y=g(S);y&&(y.isCubeTexture||y.mapping===Eh)?(u===void 0&&(u=new Gt(new Pe(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:zc(Zo.backgroundCube.uniforms),vertexShader:Zo.backgroundCube.vertexShader,fragmentShader:Zo.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Gr.copy(S.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dE.makeRotationFromEuler(Gr)),u.material.toneMapped=Oe.getTransfer(y.colorSpace)!==Qe,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Gt(new He(2,2),new Le({name:"BackgroundMaterial",uniforms:zc(Zo.background.uniforms),vertexShader:Zo.background.vertexShader,fragmentShader:Zo.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(y.colorSpace)!==Qe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(Lu,l3(n)),i.buffers.color.setClear(Lu.r,Lu.g,Lu.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,v(a,c)},render:_,addToRenderList:m}}function mE(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=h(null);let s=o,r=!1;function a(b,k,O,B,G){let j=!1;const X=f(B,O,k);s!==X&&(s=X,l(s.object)),j=d(b,B,O,G),j&&g(b,B,O,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(b,k,O,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,k,O){const B=O.wireframe===!0;let G=i[b.id];G===void 0&&(G={},i[b.id]=G);let j=G[k.id];j===void 0&&(j={},G[k.id]=j);let X=j[B];return X===void 0&&(X=h(c()),j[B]=X),X}function h(b){const k=[],O=[],B=[];for(let G=0;G<e;G++)k[G]=0,O[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,k,O,B){const G=s.attributes,j=k.attributes;let X=0;const at=O.getAttributes();for(const J in at)if(at[J].location>=0){const ht=G[J];let bt=j[J];if(bt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(b,k,O,B){const G={},j=k.attributes;let X=0;const at=O.getAttributes();for(const J in at)if(at[J].location>=0){let ht=j[J];ht===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));const bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),G[J]=bt,X++}s.attributes=G,s.attributesNum=X,s.index=B}function _(){const b=s.newAttributes;for(let k=0,O=b.length;k<O;k++)b[k]=0}function m(b){v(b,0)}function v(b,k){const O=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;O[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),G[b]!==k&&(n.vertexAttribDivisor(b,k),G[b]=k)}function w(){const b=s.newAttributes,k=s.enabledAttributes;for(let O=0,B=k.length;O<B;O++)k[O]!==b[O]&&(n.disableVertexAttribArray(O),k[O]=0)}function S(b,k,O,B,G,j,X){X===!0?n.vertexAttribIPointer(b,k,O,G,j):n.vertexAttribPointer(b,k,O,B,G,j)}function y(b,k,O,B){_();const G=B.attributes,j=O.getAttributes(),X=k.defaultAttributeValues;for(const at in j){const J=j[at];if(J.location>=0){let ut=G[at];if(ut===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){const ht=ut.normalized,bt=ut.itemSize,Jt=t.get(ut);if(Jt===void 0)continue;const we=Jt.buffer,nt=Jt.type,mt=Jt.bytesPerElement,Ut=nt===n.INT||nt===n.UNSIGNED_INT||ut.gpuType===xm;if(ut.isInterleavedBufferAttribute){const _t=ut.data,te=_t.stride,Tt=ut.offset;if(_t.isInstancedInterleavedBuffer){for(let Yt=0;Yt<J.locationSize;Yt++)v(J.location+Yt,_t.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Yt=0;Yt<J.locationSize;Yt++)m(J.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Yt=0;Yt<J.locationSize;Yt++)S(J.location+Yt,bt/J.locationSize,nt,ht,te*mt,(Tt+bt/J.locationSize*Yt)*mt,Ut)}else{if(ut.isInstancedBufferAttribute){for(let _t=0;_t<J.locationSize;_t++)v(J.location+_t,ut.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let _t=0;_t<J.locationSize;_t++)m(J.location+_t);n.bindBuffer(n.ARRAY_BUFFER,we);for(let _t=0;_t<J.locationSize;_t++)S(J.location+_t,bt/J.locationSize,nt,ht,bt*mt,bt/J.locationSize*_t*mt,Ut)}}else if(X!==void 0){const ht=X[at];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(J.location,ht);break;case 3:n.vertexAttrib3fv(J.location,ht);break;case 4:n.vertexAttrib4fv(J.location,ht);break;default:n.vertexAttrib1fv(J.location,ht)}}}}w()}function H(){F();for(const b in i){const k=i[b];for(const O in k){const B=k[O];for(const G in B)u(B[G].object),delete B[G];delete k[O]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;const k=i[b.id];for(const O in k){const B=k[O];for(const G in B)u(B[G].object),delete B[G];delete k[O]}delete i[b.id]}function U(b){for(const k in i){const O=i[k];if(O[b.id]===void 0)continue;const B=O[b.id];for(const G in B)u(B[G].object),delete B[G];delete O[b.id]}}function F(){R(),r=!0,s!==o&&(s=o,l(s.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:F,resetDefaultState:R,dispose:H,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function gE(n,t,e){let i;function o(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,i,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];e.update(g,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vE(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(U){return!(U!==Do&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){const F=U===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Vs&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==es&&!F)}function c(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),H=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:H,maxSamples:P}}function xE(n){const t=this;let e=null,i=0,o=!1,s=!1;const r=new lr,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||o;return o=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,v=n.get(f);if(!o||g===null||g.length===0||s&&!m)s?u(null):l();else{const w=s?0:i,S=w*4;let y=v.clippingState||null;c.value=y,y=u(g,h,S,d);for(let H=0;H!==S;++H)y[H]=e[H];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const v=d+_*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<v)&&(m=new Float32Array(v));for(let S=0,y=d;S!==_;++S,y+=4)r.copy(f[S]).applyMatrix4(w,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _E(n){let t=new WeakMap;function e(r,a){return a===Fp?r.mapping=Uc:a===kp&&(r.mapping=Nc),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Fp||a===kp)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new PS(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Cm extends u3{constructor(t=-1,e=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cc=4,Ng=[.125,.215,.35,.446,.526,.582],Kr=20,yd=new Cm,Fg=new St;let wd=null,Sd=0,bd=0,Ed=!1;const Xr=(1+Math.sqrt(5))/2,Va=1/Xr,kg=[new z(-Xr,Va,0),new z(Xr,Va,0),new z(-Va,0,Xr),new z(Va,0,Xr),new z(0,Xr,-Va),new z(0,Xr,Va),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class zg{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100){wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wd,Sd,bd),this._renderer.xr.enabled=Ed,t.scissorTest=!1,Iu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uc||t.mapping===Nc?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:po,minFilter:po,generateMipmaps:!1,type:Fo,format:Do,colorSpace:o0,depthBuffer:!1},o=Og(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Og(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ME(s)),this._blurMaterial=yE(s,t,e)}return o}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,yd)}_sceneToCubeUV(t,e,i,o){const a=new qi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Fg),u.toneMapping=wr,u.autoClear=!1;const d=new en({name:"PMREM.Background",side:Si,depthWrite:!1,depthTest:!1}),g=new Gt(new Pe,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Fg),_=!0);for(let v=0;v<6;v++){const w=v%3;w===0?(a.up.set(0,c[v],0),a.lookAt(l[v],0,0)):w===1?(a.up.set(0,0,c[v]),a.lookAt(0,l[v],0)):(a.up.set(0,c[v],0),a.lookAt(0,0,l[v]));const S=this._cubeSize;Iu(o,w*S,v>2?S:0,S,S),u.setRenderTarget(o),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===Uc||t.mapping===Nc;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bg());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Iu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,yd)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=kg[(o-s-1)%kg.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,o,"latitudinal",s),this._halfBlur(r,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Gt(this._lodPlanes[o],l),h=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Kr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Kr;m>Kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kr}`);const v=[];let w=0;for(let U=0;U<Kr;++U){const F=U/_,R=Math.exp(-F*F/2);v.push(R),U===0?w+=R:U<m&&(w+=2*R)}for(let U=0;U<v.length;U++)v[U]=v[U]/w;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=v,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-i;const y=this._sizeLods[o],H=3*y*(o>S-cc?o-S+cc:0),P=4*(this._cubeSize-y);Iu(e,H,P,3*y,2*y),c.setRenderTarget(e),c.render(f,yd)}}function ME(n){const t=[],e=[],i=[];let o=n;const s=n-cc+1+Ng.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>n-cc?c=Ng[r-n+cc-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,v=1,w=new Float32Array(_*g*d),S=new Float32Array(m*g*d),y=new Float32Array(v*g*d);for(let P=0;P<d;P++){const U=P%3*2/3-1,F=P>2?0:-1,R=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];w.set(R,_*g*P),S.set(h,m*g*P);const b=[P,P,P,P,P,P];y.set(b,v*g*P)}const H=new nn;H.setAttribute("position",new Hn(w,_)),H.setAttribute("uv",new Hn(S,m)),H.setAttribute("faceIndex",new Hn(y,v)),t.push(H),o>cc&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Og(n,t,e){const i=new Ji(n,t,e);return i.texture.mapping=Eh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Iu(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function yE(n,t,e){const i=new Float32Array(Kr),o=new z(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Pm(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Bg(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pm(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Hg(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Pm(){return`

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
	`}function wE(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Fp||c===kp,u=c===Uc||c===Nc;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new zg(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&o(d)?(e===null&&(e=new zg(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function SE(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&B0("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function bE(n,t,e,i){const o={},s=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,v=_.length;m<v;m++)t.remove(_[m])}h.removeEventListener("dispose",r),delete o[h.id];const d=s.get(h);d&&(t.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return o[h.id]===!0||(h.addEventListener("dispose",r),o[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let m=0,v=_.length;m<v;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(f){const h=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let S=0,y=w.length;S<y;S+=3){const H=w[S+0],P=w[S+1],U=w[S+2];h.push(H,P,P,U,U,H)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const H=S+0,P=S+1,U=S+2;h.push(H,P,P,U,U,H)}}else return;const m=new(i3(h)?c3:a3)(h,1);m.version=_;const v=s.get(f);v&&t.remove(v),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function EE(n,t,e){let i;function o(h){i=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*r),e.update(d,i,1)}function l(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,h*r,g),e.update(d,i,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];e.update(m,i,1)}function f(h,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)l(h[v]/r,d[v],_[v]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,_,0,g);let v=0;for(let w=0;w<g;w++)v+=d[w]*_[w];e.update(v,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function TE(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function AE(n,t,e){const i=new WeakMap,o=new tn;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let R=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,H=1;y>t.maxTextureSize&&(H=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const P=new Float32Array(y*H*4*f),U=new s3(P,y,H,f);U.type=es,U.needsUpdate=!0;const F=S*4;for(let b=0;b<f;b++){const k=m[b],O=v[b],B=w[b],G=y*H*4*b;for(let j=0;j<k.count;j++){const X=j*F;d===!0&&(o.fromBufferAttribute(k,j),P[G+X+0]=o.x,P[G+X+1]=o.y,P[G+X+2]=o.z,P[G+X+3]=0),g===!0&&(o.fromBufferAttribute(O,j),P[G+X+4]=o.x,P[G+X+5]=o.y,P[G+X+6]=o.z,P[G+X+7]=0),_===!0&&(o.fromBufferAttribute(B,j),P[G+X+8]=o.x,P[G+X+9]=o.y,P[G+X+10]=o.z,P[G+X+11]=B.itemSize===4?o.w:1)}}h={count:f,texture:U,size:new ct(y,H)},i.set(a,h),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function RE(n,t,e,i){let o=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(o.get(f)!==l&&(t.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==l&&(h.update(),o.set(h,l))}return f}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}class Lm extends mi{constructor(t,e,i,o,s,r,a,c,l,u=Sc){if(u!==Sc&&u!==kc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Sc&&(i=Cr),i===void 0&&u===kc&&(i=Fc),super(null,o,s,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=c!==void 0?c:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const d3=new mi,Vg=new Lm(1,1),p3=new s3,m3=new mS,g3=new f3,Gg=[],Wg=[],$g=new Float32Array(16),Xg=new Float32Array(9),qg=new Float32Array(4);function a0(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=Gg[o];if(s===void 0&&(s=new Float32Array(o),Gg[o]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(s,a)}return s}function Xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ah(n,t){let e=Wg[t];e===void 0&&(e=new Int32Array(t),Wg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function CE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function PE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2fv(this.addr,t),qn(e,t)}}function LE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xn(e,t))return;n.uniform3fv(this.addr,t),qn(e,t)}}function IE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4fv(this.addr,t),qn(e,t)}}function DE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;qg.set(i),n.uniformMatrix2fv(this.addr,!1,qg),qn(e,i)}}function UE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;Xg.set(i),n.uniformMatrix3fv(this.addr,!1,Xg),qn(e,i)}}function NE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;$g.set(i),n.uniformMatrix4fv(this.addr,!1,$g),qn(e,i)}}function FE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2iv(this.addr,t),qn(e,t)}}function zE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;n.uniform3iv(this.addr,t),qn(e,t)}}function OE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4iv(this.addr,t),qn(e,t)}}function BE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function HE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2uiv(this.addr,t),qn(e,t)}}function VE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;n.uniform3uiv(this.addr,t),qn(e,t)}}function GE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4uiv(this.addr,t),qn(e,t)}}function WE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Vg.compareFunction=n3,s=Vg):s=d3,e.setTexture2D(t||s,o)}function $E(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||m3,o)}function XE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||g3,o)}function qE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||p3,o)}function YE(n){switch(n){case 5126:return CE;case 35664:return PE;case 35665:return LE;case 35666:return IE;case 35674:return DE;case 35675:return UE;case 35676:return NE;case 5124:case 35670:return FE;case 35667:case 35671:return kE;case 35668:case 35672:return zE;case 35669:case 35673:return OE;case 5125:return BE;case 36294:return HE;case 36295:return VE;case 36296:return GE;case 35678:case 36198:case 36298:case 36306:case 35682:return WE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return XE;case 36289:case 36303:case 36311:case 36292:return qE}}function KE(n,t){n.uniform1fv(this.addr,t)}function jE(n,t){const e=a0(t,this.size,2);n.uniform2fv(this.addr,e)}function ZE(n,t){const e=a0(t,this.size,3);n.uniform3fv(this.addr,e)}function JE(n,t){const e=a0(t,this.size,4);n.uniform4fv(this.addr,e)}function QE(n,t){const e=a0(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tT(n,t){const e=a0(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eT(n,t){const e=a0(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nT(n,t){n.uniform1iv(this.addr,t)}function iT(n,t){n.uniform2iv(this.addr,t)}function oT(n,t){n.uniform3iv(this.addr,t)}function sT(n,t){n.uniform4iv(this.addr,t)}function rT(n,t){n.uniform1uiv(this.addr,t)}function aT(n,t){n.uniform2uiv(this.addr,t)}function cT(n,t){n.uniform3uiv(this.addr,t)}function lT(n,t){n.uniform4uiv(this.addr,t)}function uT(n,t,e){const i=this.cache,o=t.length,s=Ah(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||d3,s[r])}function fT(n,t,e){const i=this.cache,o=t.length,s=Ah(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||m3,s[r])}function hT(n,t,e){const i=this.cache,o=t.length,s=Ah(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||g3,s[r])}function dT(n,t,e){const i=this.cache,o=t.length,s=Ah(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||p3,s[r])}function pT(n){switch(n){case 5126:return KE;case 35664:return jE;case 35665:return ZE;case 35666:return JE;case 35674:return QE;case 35675:return tT;case 35676:return eT;case 5124:case 35670:return nT;case 35667:case 35671:return iT;case 35668:case 35672:return oT;case 35669:case 35673:return sT;case 5125:return rT;case 36294:return aT;case 36295:return cT;case 36296:return lT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return fT;case 35680:case 36300:case 36308:case 36293:return hT;case 36289:case 36303:case 36311:case 36292:return dT}}class mT{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=YE(e.type)}}class gT{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pT(e.type)}}class vT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],i)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function Yg(n,t){n.seq.push(t),n.map[t.id]=t}function xT(n,t,e){const i=n.name,o=i.length;for(Td.lastIndex=0;;){const s=Td.exec(i),r=Td.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){Yg(e,l===void 0?new mT(a,n,t):new gT(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new vT(a),Yg(e,f)),e=f}}}class Ef{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);xT(s,r,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&i.push(r)}return i}}function Kg(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const _T=37297;let MT=0;function yT(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const jg=new ve;function wT(n){Oe._getMatrix(jg,Oe.workingColorSpace,n);const t=`mat3( ${jg.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case Th:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zg(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=n.getShaderInfoLog(t).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+yT(n.getShaderSource(t),r)}else return o}function ST(n,t){const e=wT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bT(n,t){let e;switch(t){case H_:e="Linear";break;case V_:e="Reinhard";break;case G_:e="Cineon";break;case vm:e="ACESFilmic";break;case W_:e="AgX";break;case $_:e="Neutral";break;case Dw:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Du=new z;function ET(){Oe.getLuminanceCoefficients(Du);const n=Du.x.toFixed(4),t=Du.y.toFixed(4),e=Du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H0).join(`
`)}function AT(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function RT(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function H0(n){return n!==""}function Jg(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const CT=/^[ \t]*#include +<([\w\d./]+)>/gm;function f1(n){return n.replace(CT,LT)}const PT=new Map;function LT(n,t){let e=he[t];if(e===void 0){const i=PT.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return f1(e)}const IT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(n){return n.replace(IT,DT)}function DT(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function ev(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function UT(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hw?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ms&&(t="SHADOWMAP_TYPE_VSM"),t}function NT(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uc:case Nc:t="ENVMAP_TYPE_CUBE";break;case Eh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function FT(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Nc:t="ENVMAP_MODE_REFRACTION";break}return t}function kT(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case B_:t="ENVMAP_BLENDING_MULTIPLY";break;case Lw:t="ENVMAP_BLENDING_MIX";break;case Iw:t="ENVMAP_BLENDING_ADD";break}return t}function zT(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function OT(n,t,e,i){const o=n.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=UT(e),l=NT(e),u=FT(e),f=kT(e),h=zT(e),d=TT(e),g=AT(s),_=o.createProgram();let m,v,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(H0).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(H0).join(`
`),v.length>0&&(v+=`
`)):(m=[ev(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(H0).join(`
`),v=[ev(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wr?"#define TONE_MAPPING":"",e.toneMapping!==wr?he.tonemapping_pars_fragment:"",e.toneMapping!==wr?bT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ST("linearToOutputTexel",e.outputColorSpace),ET(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(H0).join(`
`)),r=f1(r),r=Jg(r,e),r=Qg(r,e),a=f1(a),a=Jg(a,e),a=Qg(a,e),r=tv(r),a=tv(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",e.glslVersion===dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const S=w+m+r,y=w+v+a,H=Kg(o,o.VERTEX_SHADER,S),P=Kg(o,o.FRAGMENT_SHADER,y);o.attachShader(_,H),o.attachShader(_,P),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function U(k){if(n.debug.checkShaderErrors){const O=o.getProgramInfoLog(_).trim(),B=o.getShaderInfoLog(H).trim(),G=o.getShaderInfoLog(P).trim();let j=!0,X=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,H,P);else{const at=Zg(o,H,"vertex"),J=Zg(o,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+at+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||G==="")&&(X=!1);X&&(k.diagnostics={runnable:j,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:v}})}o.deleteShader(H),o.deleteShader(P),F=new Ef(o,_),R=RT(o,_)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(_,_T)),b},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=H,this.fragmentShader=P,this}let BT=0;class HT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new VT(t),e.set(t,i)),i}}class VT{constructor(t){this.id=BT++,this.code=t,this.usedTimes=0}}function GT(n,t,e,i,o,s,r){const a=new Am,c=new HT,l=new Set,u=[],f=o.logarithmicDepthBuffer,h=o.vertexTextures;let d=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(R){return l.add(R),R===0?"uv":`uv${R}`}function m(R,b,k,O,B){const G=O.fog,j=B.geometry,X=R.isMeshStandardMaterial?O.environment:null,at=(R.isMeshStandardMaterial?e:t).get(R.envMap||X),J=at&&at.mapping===Eh?at.image.height:null,ut=g[R.type];R.precision!==null&&(d=o.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));const ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,bt=ht!==void 0?ht.length:0;let Jt=0;j.morphAttributes.position!==void 0&&(Jt=1),j.morphAttributes.normal!==void 0&&(Jt=2),j.morphAttributes.color!==void 0&&(Jt=3);let we,nt,mt,Ut;if(ut){const Je=Zo[ut];we=Je.vertexShader,nt=Je.fragmentShader}else we=R.vertexShader,nt=R.fragmentShader,c.update(R),mt=c.getVertexShaderID(R),Ut=c.getFragmentShaderID(R);const _t=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Yt=B.isBatchedMesh===!0,Re=!!R.map,rt=!!R.matcap,dt=!!at,N=!!R.aoMap,Kt=!!R.lightMap,pt=!!R.bumpMap,zt=!!R.normalMap,Et=!!R.displacementMap,oe=!!R.emissiveMap,Ft=!!R.metalnessMap,D=!!R.roughnessMap,T=R.anisotropy>0,Z=R.clearcoat>0,it=R.dispersion>0,ft=R.iridescence>0,ot=R.sheen>0,Wt=R.transmission>0,Rt=T&&!!R.anisotropyMap,kt=Z&&!!R.clearcoatMap,De=Z&&!!R.clearcoatNormalMap,xt=Z&&!!R.clearcoatRoughnessMap,Ot=ft&&!!R.iridescenceMap,se=ft&&!!R.iridescenceThicknessMap,ce=ot&&!!R.sheenColorMap,Bt=ot&&!!R.sheenRoughnessMap,ze=!!R.specularMap,Se=!!R.specularColorMap,ln=!!R.specularIntensityMap,$=Wt&&!!R.transmissionMap,Ct=Wt&&!!R.thicknessMap,et=!!R.gradientMap,lt=!!R.alphaMap,Dt=R.alphaTest>0,Lt=!!R.alphaHash,me=!!R.extensions;let Dn=wr;R.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Dn=n.toneMapping);const ai={shaderID:ut,shaderType:R.type,shaderName:R.name,vertexShader:we,fragmentShader:nt,defines:R.defines,customVertexShaderID:mt,customFragmentShaderID:Ut,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:o0,alphaToCoverage:!!R.alphaToCoverage,map:Re,matcap:rt,envMap:dt,envMapMode:dt&&at.mapping,envMapCubeUVHeight:J,aoMap:N,lightMap:Kt,bumpMap:pt,normalMap:zt,displacementMap:h&&Et,emissiveMap:oe,normalMapObjectSpace:zt&&R.normalMapType===kw,normalMapTangentSpace:zt&&R.normalMapType===e3,metalnessMap:Ft,roughnessMap:D,anisotropy:T,anisotropyMap:Rt,clearcoat:Z,clearcoatMap:kt,clearcoatNormalMap:De,clearcoatRoughnessMap:xt,dispersion:it,iridescence:ft,iridescenceMap:Ot,iridescenceThicknessMap:se,sheen:ot,sheenColorMap:ce,sheenRoughnessMap:Bt,specularMap:ze,specularColorMap:Se,specularIntensityMap:ln,transmission:Wt,transmissionMap:$,thicknessMap:Ct,gradientMap:et,opaque:R.transparent===!1&&R.blending===aa&&R.alphaToCoverage===!1,alphaMap:lt,alphaTest:Dt,alphaHash:Lt,combine:R.combine,mapUv:Re&&_(R.map.channel),aoMapUv:N&&_(R.aoMap.channel),lightMapUv:Kt&&_(R.lightMap.channel),bumpMapUv:pt&&_(R.bumpMap.channel),normalMapUv:zt&&_(R.normalMap.channel),displacementMapUv:Et&&_(R.displacementMap.channel),emissiveMapUv:oe&&_(R.emissiveMap.channel),metalnessMapUv:Ft&&_(R.metalnessMap.channel),roughnessMapUv:D&&_(R.roughnessMap.channel),anisotropyMapUv:Rt&&_(R.anisotropyMap.channel),clearcoatMapUv:kt&&_(R.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&_(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(R.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(R.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(R.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(R.sheenRoughnessMap.channel),specularMapUv:ze&&_(R.specularMap.channel),specularColorMapUv:Se&&_(R.specularColorMap.channel),specularIntensityMapUv:ln&&_(R.specularIntensityMap.channel),transmissionMapUv:$&&_(R.transmissionMap.channel),thicknessMapUv:Ct&&_(R.thicknessMap.channel),alphaMapUv:lt&&_(R.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(zt||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Re||lt),fog:!!G,useFog:R.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:te,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Jt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dn,decodeVideoTexture:Re&&R.map.isVideoTexture===!0&&Oe.getTransfer(R.map.colorSpace)===Qe,decodeVideoTextureEmissive:oe&&R.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(R.emissiveMap.colorSpace)===Qe,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Me,flipSided:R.side===Si,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:me&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&R.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return ai.vertexUv1s=l.has(1),ai.vertexUv2s=l.has(2),ai.vertexUv3s=l.has(3),l.clear(),ai}function v(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const k in R.defines)b.push(k),b.push(R.defines[k]);return R.isRawShaderMaterial===!1&&(w(b,R),S(b,R),b.push(n.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function w(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function S(R,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),R.push(a.mask)}function y(R){const b=g[R.type];let k;if(b){const O=Zo[b];k=Ml.clone(O.uniforms)}else k=R.uniforms;return k}function H(R,b){let k;for(let O=0,B=u.length;O<B;O++){const G=u[O];if(G.cacheKey===b){k=G,++k.usedTimes;break}}return k===void 0&&(k=new OT(n,b,R,s),u.push(k)),k}function P(R){if(--R.usedTimes===0){const b=u.indexOf(R);u[b]=u[u.length-1],u.pop(),R.destroy()}}function U(R){c.remove(R)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:H,releaseProgram:P,releaseShaderCache:U,programs:u,dispose:F}}function WT(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,c){n.get(r)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function $T(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function iv(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function r(f,h,d,g,_,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=d,v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=_,v.group=m),t++,v}function a(f,h,d,g,_,m){const v=r(f,h,d,g,_,m);d.transmission>0?i.push(v):d.transparent===!0?o.push(v):e.push(v)}function c(f,h,d,g,_,m){const v=r(f,h,d,g,_,m);d.transmission>0?i.unshift(v):d.transparent===!0?o.unshift(v):e.unshift(v)}function l(f,h){e.length>1&&e.sort(f||$T),i.length>1&&i.sort(h||nv),o.length>1&&o.sort(h||nv)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function XT(){let n=new WeakMap;function t(i,o){const s=n.get(i);let r;return s===void 0?(r=new iv,n.set(i,[r])):o>=s.length?(r=new iv,s.push(r)):r=s[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function qT(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new St};break;case"SpotLight":e={position:new z,direction:new z,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function YT(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let KT=0;function jT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ZT(n){const t=new qT,e=YT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const o=new z,s=new pe,r=new pe;function a(l){let u=0,f=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,g=0,_=0,m=0,v=0,w=0,S=0,y=0,H=0,P=0,U=0;l.sort(jT);for(let R=0,b=l.length;R<b;R++){const k=l[R],O=k.color,B=k.intensity,G=k.distance,j=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=O.r*B,f+=O.g*B,h+=O.b*B;else if(k.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(k.sh.coefficients[X],B);U++}else if(k.isDirectionalLight){const X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const at=k.shadow,J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=k.shadow.matrix,w++}i.directional[d]=X,d++}else if(k.isSpotLight){const X=t.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=G,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,i.spot[_]=X;const at=k.shadow;if(k.map&&(i.spotLightMap[H]=k.map,H++,at.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[_]=at.matrix,k.castShadow){const J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=j,y++}_++}else if(k.isRectAreaLight){const X=t.get(k);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=X,m++}else if(k.isPointLight){const X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){const at=k.shadow,J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,J.shadowCameraNear=at.camera.near,J.shadowCameraFar=at.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=k.shadow.matrix,S++}i.point[g]=X,g++}else if(k.isHemisphereLight){const X=t.get(k);X.skyColor.copy(k.color).multiplyScalar(B),X.groundColor.copy(k.groundColor).multiplyScalar(B),i.hemi[v]=X,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const F=i.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==v||F.numDirectionalShadows!==w||F.numPointShadows!==S||F.numSpotShadows!==y||F.numSpotMaps!==H||F.numLightProbes!==U)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+H-P,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=U,F.directionalLength=d,F.pointLength=g,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=v,F.numDirectionalShadows=w,F.numPointShadows=S,F.numSpotShadows=y,F.numSpotMaps=H,F.numLightProbes=U,i.version=KT++)}function c(l,u){let f=0,h=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){const S=l[v];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),f++}else if(S.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function ov(n){const t=new ZT(n),e=[],i=[];function o(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function JT(n){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new ov(n),t.set(o,[a])):s>=r.length?(a=new ov(n),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class QT extends r0{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tA extends r0{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const eA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nA=`uniform sampler2D shadow_pass;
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
}`;function iA(n,t,e){let i=new Rm;const o=new ct,s=new ct,r=new tn,a=new QT({depthPacking:Fw}),c=new tA,l={},u=e.maxTextureSize,f={[Rr]:Si,[Si]:Rr,[Me]:Me},h=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:eA,fragmentShader:nA}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gm;let v=this.type;this.render=function(P,U,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const R=n.getRenderTarget(),b=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Us),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=v!==Ms&&this.type===Ms,G=v===Ms&&this.type!==Ms;for(let j=0,X=P.length;j<X;j++){const at=P[j],J=at.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;o.copy(J.mapSize);const ut=J.getFrameExtents();if(o.multiply(ut),s.copy(J.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/ut.x),o.x=s.x*ut.x,J.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/ut.y),o.y=s.y*ut.y,J.mapSize.y=s.y)),J.map===null||B===!0||G===!0){const bt=this.type!==Ms?{minFilter:bi,magFilter:bi}:{};J.map!==null&&J.map.dispose(),J.map=new Ji(o.x,o.y,bt),J.map.texture.name=at.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const ht=J.getViewportCount();for(let bt=0;bt<ht;bt++){const Jt=J.getViewport(bt);r.set(s.x*Jt.x,s.y*Jt.y,s.x*Jt.z,s.y*Jt.w),O.viewport(r),J.updateMatrices(at,bt),i=J.getFrustum(),y(U,F,J.camera,at,this.type)}J.isPointLightShadow!==!0&&this.type===Ms&&w(J,F),J.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(R,b,k)};function w(P,U){const F=t.update(_);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ji(o.x,o.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(U,null,F,h,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(U,null,F,d,_,null)}function S(P,U,F,R){let b=null;const k=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)b=k;else if(b=F.isPointLight===!0?c:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const O=b.uuid,B=U.uuid;let G=l[O];G===void 0&&(G={},l[O]=G);let j=G[B];j===void 0&&(j=b.clone(),G[B]=j,U.addEventListener("dispose",H)),b=j}if(b.visible=U.visible,b.wireframe=U.wireframe,R===Ms?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:f[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=F}return b}function y(P,U,F,R,b){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Ms)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const B=t.update(P),G=P.material;if(Array.isArray(G)){const j=B.groups;for(let X=0,at=j.length;X<at;X++){const J=j[X],ut=G[J.materialIndex];if(ut&&ut.visible){const ht=S(P,ut,R,b);P.onBeforeShadow(n,P,U,F,B,ht,J),n.renderBufferDirect(F,null,B,ht,P,J),P.onAfterShadow(n,P,U,F,B,ht,J)}}}else if(G.visible){const j=S(P,G,R,b);P.onBeforeShadow(n,P,U,F,B,j,null),n.renderBufferDirect(F,null,B,j,P,null),P.onAfterShadow(n,P,U,F,B,j,null)}}const O=P.children;for(let B=0,G=O.length;B<G;B++)y(O[B],U,F,R,b)}function H(P){P.target.removeEventListener("dispose",H);for(const F in l){const R=l[F],b=P.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const oA={[Cp]:Pp,[Lp]:Up,[Ip]:Np,[Dc]:Dp,[Pp]:Cp,[Up]:Lp,[Np]:Ip,[Dp]:Dc};function sA(n,t){function e(){let $=!1;const Ct=new tn;let et=null;const lt=new tn(0,0,0,0);return{setMask:function(Dt){et!==Dt&&!$&&(n.colorMask(Dt,Dt,Dt,Dt),et=Dt)},setLocked:function(Dt){$=Dt},setClear:function(Dt,Lt,me,Dn,ai){ai===!0&&(Dt*=Dn,Lt*=Dn,me*=Dn),Ct.set(Dt,Lt,me,Dn),lt.equals(Ct)===!1&&(n.clearColor(Dt,Lt,me,Dn),lt.copy(Ct))},reset:function(){$=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let $=!1,Ct=!1,et=null,lt=null,Dt=null;return{setReversed:function(Lt){if(Ct!==Lt){const me=t.get("EXT_clip_control");Ct?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);const Dn=Dt;Dt=null,this.setClear(Dn)}Ct=Lt},getReversed:function(){return Ct},setTest:function(Lt){Lt?_t(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!$&&(n.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(Ct&&(Lt=oA[Lt]),lt!==Lt){switch(Lt){case Cp:n.depthFunc(n.NEVER);break;case Pp:n.depthFunc(n.ALWAYS);break;case Lp:n.depthFunc(n.LESS);break;case Dc:n.depthFunc(n.LEQUAL);break;case Ip:n.depthFunc(n.EQUAL);break;case Dp:n.depthFunc(n.GEQUAL);break;case Up:n.depthFunc(n.GREATER);break;case Np:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=Lt}},setLocked:function(Lt){$=Lt},setClear:function(Lt){Dt!==Lt&&(Ct&&(Lt=1-Lt),n.clearDepth(Lt),Dt=Lt)},reset:function(){$=!1,et=null,lt=null,Dt=null,Ct=!1}}}function o(){let $=!1,Ct=null,et=null,lt=null,Dt=null,Lt=null,me=null,Dn=null,ai=null;return{setTest:function(Je){$||(Je?_t(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(Je){Ct!==Je&&!$&&(n.stencilMask(Je),Ct=Je)},setFunc:function(Je,wo,ds){(et!==Je||lt!==wo||Dt!==ds)&&(n.stencilFunc(Je,wo,ds),et=Je,lt=wo,Dt=ds)},setOp:function(Je,wo,ds){(Lt!==Je||me!==wo||Dn!==ds)&&(n.stencilOp(Je,wo,ds),Lt=Je,me=wo,Dn=ds)},setLocked:function(Je){$=Je},setClear:function(Je){ai!==Je&&(n.clearStencil(Je),ai=Je)},reset:function(){$=!1,Ct=null,et=null,lt=null,Dt=null,Lt=null,me=null,Dn=null,ai=null}}}const s=new e,r=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,v=null,w=null,S=null,y=null,H=null,P=null,U=new St(0,0,0),F=0,R=!1,b=null,k=null,O=null,B=null,G=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,at=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=at>=2);let ut=null,ht={};const bt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),we=new tn().fromArray(bt),nt=new tn().fromArray(Jt);function mt($,Ct,et,lt){const Dt=new Uint8Array(4),Lt=n.createTexture();n.bindTexture($,Lt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<et;me++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Ct+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Lt}const Ut={};Ut[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),r.setFunc(Dc),pt(!1),zt(cg),_t(n.CULL_FACE),N(Us);function _t($){u[$]!==!0&&(n.enable($),u[$]=!0)}function te($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Tt($,Ct){return f[$]!==Ct?(n.bindFramebuffer($,Ct),f[$]=Ct,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ct),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Yt($,Ct){let et=d,lt=!1;if($){et=h.get(Ct),et===void 0&&(et=[],h.set(Ct,et));const Dt=$.textures;if(et.length!==Dt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,me=Dt.length;Lt<me;Lt++)et[Lt]=n.COLOR_ATTACHMENT0+Lt;et.length=Dt.length,lt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,lt=!0);lt&&n.drawBuffers(et)}function Re($){return g!==$?(n.useProgram($),g=$,!0):!1}const rt={[Yr]:n.FUNC_ADD,[pw]:n.FUNC_SUBTRACT,[mw]:n.FUNC_REVERSE_SUBTRACT};rt[gw]=n.MIN,rt[vw]=n.MAX;const dt={[xw]:n.ZERO,[_w]:n.ONE,[Mw]:n.SRC_COLOR,[Ap]:n.SRC_ALPHA,[Tw]:n.SRC_ALPHA_SATURATE,[bw]:n.DST_COLOR,[ww]:n.DST_ALPHA,[yw]:n.ONE_MINUS_SRC_COLOR,[Rp]:n.ONE_MINUS_SRC_ALPHA,[Ew]:n.ONE_MINUS_DST_COLOR,[Sw]:n.ONE_MINUS_DST_ALPHA,[Aw]:n.CONSTANT_COLOR,[Rw]:n.ONE_MINUS_CONSTANT_COLOR,[Cw]:n.CONSTANT_ALPHA,[Pw]:n.ONE_MINUS_CONSTANT_ALPHA};function N($,Ct,et,lt,Dt,Lt,me,Dn,ai,Je){if($===Us){_===!0&&(te(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),$!==dw){if($!==m||Je!==R){if((v!==Yr||y!==Yr)&&(n.blendEquation(n.FUNC_ADD),v=Yr,y=Yr),Je)switch($){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ug:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ug:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}w=null,S=null,H=null,P=null,U.set(0,0,0),F=0,m=$,R=Je}return}Dt=Dt||Ct,Lt=Lt||et,me=me||lt,(Ct!==v||Dt!==y)&&(n.blendEquationSeparate(rt[Ct],rt[Dt]),v=Ct,y=Dt),(et!==w||lt!==S||Lt!==H||me!==P)&&(n.blendFuncSeparate(dt[et],dt[lt],dt[Lt],dt[me]),w=et,S=lt,H=Lt,P=me),(Dn.equals(U)===!1||ai!==F)&&(n.blendColor(Dn.r,Dn.g,Dn.b,ai),U.copy(Dn),F=ai),m=$,R=!1}function Kt($,Ct){$.side===Me?te(n.CULL_FACE):_t(n.CULL_FACE);let et=$.side===Si;Ct&&(et=!et),pt(et),$.blending===aa&&$.transparent===!1?N(Us):N($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),s.setMask($.colorWrite);const lt=$.stencilWrite;a.setTest(lt),lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),oe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function zt($){$!==uw?(_t(n.CULL_FACE),$!==k&&($===cg?n.cullFace(n.BACK):$===fw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),k=$}function Et($){$!==O&&(X&&n.lineWidth($),O=$)}function oe($,Ct,et){$?(_t(n.POLYGON_OFFSET_FILL),(B!==Ct||G!==et)&&(n.polygonOffset(Ct,et),B=Ct,G=et)):te(n.POLYGON_OFFSET_FILL)}function Ft($){$?_t(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function D($){$===void 0&&($=n.TEXTURE0+j-1),ut!==$&&(n.activeTexture($),ut=$)}function T($,Ct,et){et===void 0&&(ut===null?et=n.TEXTURE0+j-1:et=ut);let lt=ht[et];lt===void 0&&(lt={type:void 0,texture:void 0},ht[et]=lt),(lt.type!==$||lt.texture!==Ct)&&(ut!==et&&(n.activeTexture(et),ut=et),n.bindTexture($,Ct||Ut[$]),lt.type=$,lt.texture=Ct)}function Z(){const $=ht[ut];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function kt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function De(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xt(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function se(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ce($){we.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),we.copy($))}function Bt($){nt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),nt.copy($))}function ze($,Ct){let et=l.get(Ct);et===void 0&&(et=new WeakMap,l.set(Ct,et));let lt=et.get($);lt===void 0&&(lt=n.getUniformBlockIndex(Ct,$.name),et.set($,lt))}function Se($,Ct){const lt=l.get(Ct).get($);c.get(Ct)!==lt&&(n.uniformBlockBinding(Ct,lt,$.__bindingPointIndex),c.set(Ct,lt))}function ln(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ut=null,ht={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,v=null,w=null,S=null,y=null,H=null,P=null,U=new St(0,0,0),F=0,R=!1,b=null,k=null,O=null,B=null,G=null,we.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:_t,disable:te,bindFramebuffer:Tt,drawBuffers:Yt,useProgram:Re,setBlending:N,setMaterial:Kt,setFlipSided:pt,setCullFace:zt,setLineWidth:Et,setPolygonOffset:oe,setScissorTest:Ft,activeTexture:D,bindTexture:T,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:ft,texImage2D:Ot,texImage3D:se,updateUBOMapping:ze,uniformBlockBinding:Se,texStorage2D:De,texStorage3D:xt,texSubImage2D:ot,texSubImage3D:Wt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:kt,scissor:ce,viewport:Bt,reset:ln}}function sv(n,t,e,i){const o=rA(i);switch(e){case j_:return n*t;case J_:return n*t;case Q_:return n*t*2;case Bl:return n*t/o.components*o.byteLength;case ym:return n*t/o.components*o.byteLength;case wm:return n*t*2/o.components*o.byteLength;case Sm:return n*t*2/o.components*o.byteLength;case Z_:return n*t*3/o.components*o.byteLength;case Do:return n*t*4/o.components*o.byteLength;case bm:return n*t*4/o.components*o.byteLength;case Mf:case yf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wf:case Sf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bp:case Vp:return Math.max(n,16)*Math.max(t,8)/4;case Op:case Hp:return Math.max(n,8)*Math.max(t,8)/2;case Gp:case Wp:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $p:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xp:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qp:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yp:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kp:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jp:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zp:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jp:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qp:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case t1:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case e1:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case n1:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case i1:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case o1:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case s1:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bf:case r1:case a1:return Math.ceil(n/4)*Math.ceil(t/4)*16;case t3:case c1:return Math.ceil(n/4)*Math.ceil(t/4)*8;case l1:case u1:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rA(n){switch(n){case Vs:case q_:return{byteLength:1,components:1};case xl:case Y_:case Fo:return{byteLength:2,components:1};case _m:case Mm:return{byteLength:2,components:4};case Cr:case xm:case es:return{byteLength:4,components:1};case K_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function aA(n,t,e,i,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return d?new OffscreenCanvas(D,T):Kf("canvas")}function _(D,T,Z){let it=1;const ft=Ft(D);if((ft.width>Z||ft.height>Z)&&(it=Z/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(it*ft.width),Wt=Math.floor(it*ft.height);f===void 0&&(f=g(ot,Wt));const Rt=T?g(ot,Wt):f;return Rt.width=ot,Rt.height=Wt,Rt.getContext("2d").drawImage(D,0,0,ot,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Wt+")."),Rt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function m(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,T,Z,it,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=T;if(T===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),T===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),T===n.RGBA){const Wt=ft?Th:Oe.getTransfer(it);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=Wt===Qe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(D,T){let Z;return D?T===null||T===Cr||T===Fc?Z=n.DEPTH24_STENCIL8:T===es?Z=n.DEPTH32F_STENCIL8:T===xl&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cr||T===Fc?Z=n.DEPTH_COMPONENT24:T===es?Z=n.DEPTH_COMPONENT32F:T===xl&&(Z=n.DEPTH_COMPONENT16),Z}function H(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==bi&&D.minFilter!==po?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){const T=D.target;T.removeEventListener("dispose",P),F(T),T.isVideoTexture&&u.delete(T)}function U(D){const T=D.target;T.removeEventListener("dispose",U),b(T)}function F(D){const T=i.get(D);if(T.__webglInit===void 0)return;const Z=D.source,it=h.get(Z);if(it){const ft=it[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&R(D),Object.keys(it).length===0&&h.delete(Z)}i.remove(D)}function R(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const Z=D.source,it=h.get(Z);delete it[T.__cacheKey],r.memory.textures--}function b(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=D.textures;for(let it=0,ft=Z.length;it<ft;it++){const ot=i.get(Z[it]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),r.memory.textures--),i.remove(Z[it])}i.remove(D)}let k=0;function O(){k=0}function B(){const D=k;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),k+=1,D}function G(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function j(D,T){const Z=i.get(D);if(D.isVideoTexture&&Et(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Z,D,T);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function X(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){nt(Z,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function at(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){nt(Z,D,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function J(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){mt(Z,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const ut={[Xf]:n.REPEAT,[ta]:n.CLAMP_TO_EDGE,[zp]:n.MIRRORED_REPEAT},ht={[bi]:n.NEAREST,[Uw]:n.NEAREST_MIPMAP_NEAREST,[du]:n.NEAREST_MIPMAP_LINEAR,[po]:n.LINEAR,[td]:n.LINEAR_MIPMAP_NEAREST,[_r]:n.LINEAR_MIPMAP_LINEAR},bt={[zw]:n.NEVER,[Ww]:n.ALWAYS,[Ow]:n.LESS,[n3]:n.LEQUAL,[Bw]:n.EQUAL,[Gw]:n.GEQUAL,[Hw]:n.GREATER,[Vw]:n.NOTEQUAL};function Jt(D,T){if(T.type===es&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===po||T.magFilter===td||T.magFilter===du||T.magFilter===_r||T.minFilter===po||T.minFilter===td||T.minFilter===du||T.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ut[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ut[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ut[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ht[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==du&&T.minFilter!==_r||T.type===es&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function we(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P));const it=T.source;let ft=h.get(it);ft===void 0&&(ft={},h.set(it,ft));const ot=G(T);if(ot!==D.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ft[ot].usedTimes++;const Wt=ft[D.__cacheKey];Wt!==void 0&&(ft[D.__cacheKey].usedTimes--,Wt.usedTimes===0&&R(T)),D.__cacheKey=ot,D.__webglTexture=ft[ot].texture}return Z}function nt(D,T,Z){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);const ft=we(D,T),ot=T.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+Z);const Wt=i.get(ot);if(ot.version!==Wt.__version||ft===!0){e.activeTexture(n.TEXTURE0+Z);const Rt=Oe.getPrimaries(Oe.workingColorSpace),kt=T.colorSpace===hr?null:Oe.getPrimaries(T.colorSpace),De=T.colorSpace===hr||Rt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let xt=_(T.image,!1,o.maxTextureSize);xt=oe(T,xt);const Ot=s.convert(T.format,T.colorSpace),se=s.convert(T.type);let ce=S(T.internalFormat,Ot,se,T.colorSpace,T.isVideoTexture);Jt(it,T);let Bt;const ze=T.mipmaps,Se=T.isVideoTexture!==!0,ln=Wt.__version===void 0||ft===!0,$=ot.dataReady,Ct=H(T,xt);if(T.isDepthTexture)ce=y(T.format===kc,T.type),ln&&(Se?e.texStorage2D(n.TEXTURE_2D,1,ce,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,ce,xt.width,xt.height,0,Ot,se,null));else if(T.isDataTexture)if(ze.length>0){Se&&ln&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,ze[0].width,ze[0].height);for(let et=0,lt=ze.length;et<lt;et++)Bt=ze[et],Se?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Bt.width,Bt.height,Ot,se,Bt.data):e.texImage2D(n.TEXTURE_2D,et,ce,Bt.width,Bt.height,0,Ot,se,Bt.data);T.generateMipmaps=!1}else Se?(ln&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,xt.width,xt.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt.width,xt.height,Ot,se,xt.data)):e.texImage2D(n.TEXTURE_2D,0,ce,xt.width,xt.height,0,Ot,se,xt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&ln&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,ce,ze[0].width,ze[0].height,xt.depth);for(let et=0,lt=ze.length;et<lt;et++)if(Bt=ze[et],T.format!==Do)if(Ot!==null)if(Se){if($)if(T.layerUpdates.size>0){const Dt=sv(Bt.width,Bt.height,T.format,T.type);for(const Lt of T.layerUpdates){const me=Bt.data.subarray(Lt*Dt/Bt.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Lt,Bt.width,Bt.height,1,Ot,me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Bt.width,Bt.height,xt.depth,Ot,Bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,ce,Bt.width,Bt.height,xt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Bt.width,Bt.height,xt.depth,Ot,se,Bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,ce,Bt.width,Bt.height,xt.depth,0,Ot,se,Bt.data)}else{Se&&ln&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,ze[0].width,ze[0].height);for(let et=0,lt=ze.length;et<lt;et++)Bt=ze[et],T.format!==Do?Ot!==null?Se?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Bt.width,Bt.height,Ot,Bt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,ce,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Bt.width,Bt.height,Ot,se,Bt.data):e.texImage2D(n.TEXTURE_2D,et,ce,Bt.width,Bt.height,0,Ot,se,Bt.data)}else if(T.isDataArrayTexture)if(Se){if(ln&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,ce,xt.width,xt.height,xt.depth),$)if(T.layerUpdates.size>0){const et=sv(xt.width,xt.height,T.format,T.type);for(const lt of T.layerUpdates){const Dt=xt.data.subarray(lt*et/xt.data.BYTES_PER_ELEMENT,(lt+1)*et/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,xt.width,xt.height,1,Ot,se,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ot,se,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,xt.width,xt.height,xt.depth,0,Ot,se,xt.data);else if(T.isData3DTexture)Se?(ln&&e.texStorage3D(n.TEXTURE_3D,Ct,ce,xt.width,xt.height,xt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ot,se,xt.data)):e.texImage3D(n.TEXTURE_3D,0,ce,xt.width,xt.height,xt.depth,0,Ot,se,xt.data);else if(T.isFramebufferTexture){if(ln)if(Se)e.texStorage2D(n.TEXTURE_2D,Ct,ce,xt.width,xt.height);else{let et=xt.width,lt=xt.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,ce,et,lt,0,Ot,se,null),et>>=1,lt>>=1}}else if(ze.length>0){if(Se&&ln){const et=Ft(ze[0]);e.texStorage2D(n.TEXTURE_2D,Ct,ce,et.width,et.height)}for(let et=0,lt=ze.length;et<lt;et++)Bt=ze[et],Se?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ot,se,Bt):e.texImage2D(n.TEXTURE_2D,et,ce,Ot,se,Bt);T.generateMipmaps=!1}else if(Se){if(ln){const et=Ft(xt);e.texStorage2D(n.TEXTURE_2D,Ct,ce,et.width,et.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,se,xt)}else e.texImage2D(n.TEXTURE_2D,0,ce,Ot,se,xt);m(T)&&v(it),Wt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function mt(D,T,Z){if(T.image.length!==6)return;const it=we(D,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);const ot=i.get(ft);if(ft.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+Z);const Wt=Oe.getPrimaries(Oe.workingColorSpace),Rt=T.colorSpace===hr?null:Oe.getPrimaries(T.colorSpace),kt=T.colorSpace===hr||Wt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const De=T.isCompressedTexture||T.image[0].isCompressedTexture,xt=T.image[0]&&T.image[0].isDataTexture,Ot=[];for(let lt=0;lt<6;lt++)!De&&!xt?Ot[lt]=_(T.image[lt],!0,o.maxCubemapSize):Ot[lt]=xt?T.image[lt].image:T.image[lt],Ot[lt]=oe(T,Ot[lt]);const se=Ot[0],ce=s.convert(T.format,T.colorSpace),Bt=s.convert(T.type),ze=S(T.internalFormat,ce,Bt,T.colorSpace),Se=T.isVideoTexture!==!0,ln=ot.__version===void 0||it===!0,$=ft.dataReady;let Ct=H(T,se);Jt(n.TEXTURE_CUBE_MAP,T);let et;if(De){Se&&ln&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ze,se.width,se.height);for(let lt=0;lt<6;lt++){et=Ot[lt].mipmaps;for(let Dt=0;Dt<et.length;Dt++){const Lt=et[Dt];T.format!==Do?ce!==null?Se?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Lt.width,Lt.height,ce,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ze,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Lt.width,Lt.height,ce,Bt,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ze,Lt.width,Lt.height,0,ce,Bt,Lt.data)}}}else{if(et=T.mipmaps,Se&&ln){et.length>0&&Ct++;const lt=Ft(Ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ze,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(xt){Se?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ot[lt].width,Ot[lt].height,ce,Bt,Ot[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ze,Ot[lt].width,Ot[lt].height,0,ce,Bt,Ot[lt].data);for(let Dt=0;Dt<et.length;Dt++){const me=et[Dt].image[lt].image;Se?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,me.width,me.height,ce,Bt,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ze,me.width,me.height,0,ce,Bt,me.data)}}else{Se?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ce,Bt,Ot[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ze,ce,Bt,Ot[lt]);for(let Dt=0;Dt<et.length;Dt++){const Lt=et[Dt];Se?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,ce,Bt,Lt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ze,ce,Bt,Lt.image[lt])}}}m(T)&&v(n.TEXTURE_CUBE_MAP),ot.__version=ft.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ut(D,T,Z,it,ft,ot){const Wt=s.convert(Z.format,Z.colorSpace),Rt=s.convert(Z.type),kt=S(Z.internalFormat,Wt,Rt,Z.colorSpace),De=i.get(T),xt=i.get(Z);if(xt.__renderTarget=T,!De.__hasExternalTextures){const Ot=Math.max(1,T.width>>ot),se=Math.max(1,T.height>>ot);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,kt,Ot,se,T.depth,0,Wt,Rt,null):e.texImage2D(ft,ot,kt,Ot,se,0,Wt,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ft,xt.__webglTexture,0,pt(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ft,xt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(D,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const it=T.depthTexture,ft=it&&it.isDepthTexture?it.type:null,ot=y(T.stencilBuffer,ft),Wt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=pt(T);zt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,ot,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ot,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,D)}else{const it=T.textures;for(let ft=0;ft<it.length;ft++){const ot=it[ft],Wt=s.convert(ot.format,ot.colorSpace),Rt=s.convert(ot.type),kt=S(ot.internalFormat,Wt,Rt,ot.colorSpace),De=pt(T);Z&&zt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,kt,T.width,T.height):zt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,kt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,kt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(T.depthTexture);it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);const ft=it.__webglTexture,ot=pt(T);if(T.depthTexture.format===Sc)zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(T.depthTexture.format===kc)zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Tt(D){const T=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=it}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");te(T.__webglFramebuffer,D)}else if(Z){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),_t(T.__webglDepthbuffer[it],D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_t(T.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(D,T,Z){const it=i.get(D);T!==void 0&&Ut(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Tt(D)}function Re(D){const T=D.texture,Z=i.get(D),it=i.get(T);D.addEventListener("dispose",U);const ft=D.textures,ot=D.isWebGLCubeRenderTarget===!0,Wt=ft.length>1;if(Wt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,r.memory.textures++),ot){Z.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Rt]=[];for(let kt=0;kt<T.mipmaps.length;kt++)Z.__webglFramebuffer[Rt][kt]=n.createFramebuffer()}else Z.__webglFramebuffer[Rt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)Z.__webglFramebuffer[Rt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let Rt=0,kt=ft.length;Rt<kt;Rt++){const De=i.get(ft[Rt]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&zt(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ft.length;Rt++){const kt=ft[Rt];Z.__webglColorRenderbuffer[Rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt]);const De=s.convert(kt.format,kt.colorSpace),xt=s.convert(kt.type),Ot=S(kt.internalFormat,De,xt,kt.colorSpace,D.isXRRenderTarget===!0),se=pt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Ot,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Ut(Z.__webglFramebuffer[Rt][kt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt);else Ut(Z.__webglFramebuffer[Rt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);m(T)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Rt=0,kt=ft.length;Rt<kt;Rt++){const De=ft[Rt],xt=i.get(De);e.bindTexture(n.TEXTURE_2D,xt.__webglTexture),Jt(n.TEXTURE_2D,De),Ut(Z.__webglFramebuffer,D,De,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,0),m(De)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let Rt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Rt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,it.__webglTexture),Jt(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Ut(Z.__webglFramebuffer[kt],D,T,n.COLOR_ATTACHMENT0,Rt,kt);else Ut(Z.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,Rt,0);m(T)&&v(Rt),e.unbindTexture()}D.depthBuffer&&Tt(D)}function rt(D){const T=D.textures;for(let Z=0,it=T.length;Z<it;Z++){const ft=T[Z];if(m(ft)){const ot=w(D),Wt=i.get(ft).__webglTexture;e.bindTexture(ot,Wt),v(ot),e.unbindTexture()}}}const dt=[],N=[];function Kt(D){if(D.samples>0){if(zt(D)===!1){const T=D.textures,Z=D.width,it=D.height;let ft=n.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(D),Rt=T.length>1;if(Rt)for(let kt=0;kt<T.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let kt=0;kt<T.length;kt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);const De=i.get(T[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,Z,it,0,0,Z,it,ft,n.NEAREST),c===!0&&(dt.length=0,N.length=0,dt.push(n.COLOR_ATTACHMENT0+kt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(dt.push(ot),N.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Rt)for(let kt=0;kt<T.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);const De=i.get(T[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,De,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function pt(D){return Math.min(o.maxSamples,D.samples)}function zt(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(D){const T=r.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function oe(D,T){const Z=D.colorSpace,it=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==o0&&Z!==hr&&(Oe.getTransfer(Z)===Qe?(it!==Do||ft!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=J,this.rebindTextures=Yt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=zt}function cA(n,t){function e(i,o=hr){let s;const r=Oe.getTransfer(o);if(i===Vs)return n.UNSIGNED_BYTE;if(i===_m)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===K_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===q_)return n.BYTE;if(i===Y_)return n.SHORT;if(i===xl)return n.UNSIGNED_SHORT;if(i===xm)return n.INT;if(i===Cr)return n.UNSIGNED_INT;if(i===es)return n.FLOAT;if(i===Fo)return n.HALF_FLOAT;if(i===j_)return n.ALPHA;if(i===Z_)return n.RGB;if(i===Do)return n.RGBA;if(i===J_)return n.LUMINANCE;if(i===Q_)return n.LUMINANCE_ALPHA;if(i===Sc)return n.DEPTH_COMPONENT;if(i===kc)return n.DEPTH_STENCIL;if(i===Bl)return n.RED;if(i===ym)return n.RED_INTEGER;if(i===wm)return n.RG;if(i===Sm)return n.RG_INTEGER;if(i===bm)return n.RGBA_INTEGER;if(i===Mf||i===yf||i===wf||i===Sf)if(r===Qe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mf)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mf)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yf)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Op||i===Bp||i===Hp||i===Vp)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Op)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gp||i===Wp||i===$p)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gp||i===Wp)return r===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$p)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xp||i===qp||i===Yp||i===Kp||i===jp||i===Zp||i===Jp||i===Qp||i===t1||i===e1||i===n1||i===i1||i===o1||i===s1)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qp)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===t1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===e1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===n1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===i1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===o1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===s1)return r===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bf||i===r1||i===a1)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===bf)return r===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===r1)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===a1)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===t3||i===c1||i===l1||i===u1)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===bf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===c1)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===l1)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===u1)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class lA extends qi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uA={type:"move"};class Ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),v=this._getHandJoint(l,_);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uA)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const fA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hA=`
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

}`;class dA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const o=new mi,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Le({vertexShader:fA,fragmentShader:hA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pA extends s0{constructor(t,e){super();const i=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const _=new dA,m=e.getContextAttributes();let v=null,w=null;const S=[],y=[],H=new ct;let P=null;const U=new qi;U.viewport=new tn;const F=new qi;F.viewport=new tn;const R=[U,F],b=new lA;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let mt=S[nt];return mt===void 0&&(mt=new Ad,S[nt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let mt=S[nt];return mt===void 0&&(mt=new Ad,S[nt]=mt),mt.getGripSpace()},this.getHand=function(nt){let mt=S[nt];return mt===void 0&&(mt=new Ad,S[nt]=mt),mt.getHandSpace()};function B(nt){const mt=y.indexOf(nt.inputSource);if(mt===-1)return;const Ut=S[mt];Ut!==void 0&&(Ut.update(nt.inputSource,nt.frame,l||r),Ut.dispatchEvent({type:nt.type,data:nt.inputSource}))}function G(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",j);for(let nt=0;nt<S.length;nt++){const mt=y[nt];mt!==null&&(y[nt]=null,S[nt].disconnect(mt))}k=null,O=null,_.reset(),t.setRenderTarget(v),d=null,h=null,f=null,o=null,w=null,we.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(nt){if(o=nt,o!==null){if(v=t.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",G),o.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(H),o.renderState.layers===void 0){const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,mt),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ji(d.framebufferWidth,d.framebufferHeight,{format:Do,type:Vs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Ut=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?kc:Sc,Ut=m.stencil?Fc:Cr);const te={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};f=new XRWebGLBinding(o,e),h=f.createProjectionLayer(te),o.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Ji(h.textureWidth,h.textureHeight,{format:Do,type:Vs,depthTexture:new Lm(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),we.setContext(o),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(nt){for(let mt=0;mt<nt.removed.length;mt++){const Ut=nt.removed[mt],_t=y.indexOf(Ut);_t>=0&&(y[_t]=null,S[_t].disconnect(Ut))}for(let mt=0;mt<nt.added.length;mt++){const Ut=nt.added[mt];let _t=y.indexOf(Ut);if(_t===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=y.length){y.push(Ut),_t=Tt;break}else if(y[Tt]===null){y[Tt]=Ut,_t=Tt;break}if(_t===-1)break}const te=S[_t];te&&te.connect(Ut)}}const X=new z,at=new z;function J(nt,mt,Ut){X.setFromMatrixPosition(mt.matrixWorld),at.setFromMatrixPosition(Ut.matrixWorld);const _t=X.distanceTo(at),te=mt.projectionMatrix.elements,Tt=Ut.projectionMatrix.elements,Yt=te[14]/(te[10]-1),Re=te[14]/(te[10]+1),rt=(te[9]+1)/te[5],dt=(te[9]-1)/te[5],N=(te[8]-1)/te[0],Kt=(Tt[8]+1)/Tt[0],pt=Yt*N,zt=Yt*Kt,Et=_t/(-N+Kt),oe=Et*-N;if(mt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(oe),nt.translateZ(Et),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),te[10]===-1)nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const Ft=Yt+Et,D=Re+Et,T=pt-oe,Z=zt+(_t-oe),it=rt*Re/D*Ft,ft=dt*Re/D*Ft;nt.projectionMatrix.makePerspective(T,Z,it,ft,Ft,D),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ut(nt,mt){mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(o===null)return;let mt=nt.near,Ut=nt.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),b.near=F.near=U.near=mt,b.far=F.far=U.far=Ut,(k!==b.near||O!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,O=b.far),U.layers.mask=nt.layers.mask|2,F.layers.mask=nt.layers.mask|4,b.layers.mask=U.layers.mask|F.layers.mask;const _t=nt.parent,te=b.cameras;ut(b,_t);for(let Tt=0;Tt<te.length;Tt++)ut(te[Tt],_t);te.length===2?J(b,U,F):b.projectionMatrix.copy(U.projectionMatrix),ht(nt,b,_t)};function ht(nt,mt,Ut){Ut===null?nt.matrix.copy(mt.matrixWorld):(nt.matrix.copy(Ut.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=_l*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(nt){c=nt,h!==null&&(h.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let bt=null;function Jt(nt,mt){if(u=mt.getViewerPose(l||r),g=mt,u!==null){const Ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let _t=!1;Ut.length!==b.cameras.length&&(b.cameras.length=0,_t=!0);for(let Tt=0;Tt<Ut.length;Tt++){const Yt=Ut[Tt];let Re=null;if(d!==null)Re=d.getViewport(Yt);else{const dt=f.getViewSubImage(h,Yt);Re=dt.viewport,Tt===0&&(t.setRenderTargetTextures(w,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let rt=R[Tt];rt===void 0&&(rt=new qi,rt.layers.enable(Tt),rt.viewport=new tn,R[Tt]=rt),rt.matrix.fromArray(Yt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Yt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Re.x,Re.y,Re.width,Re.height),Tt===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_t===!0&&b.cameras.push(rt)}const te=o.enabledFeatures;if(te&&te.includes("depth-sensing")){const Tt=f.getDepthInformation(Ut[0]);Tt&&Tt.isValid&&Tt.texture&&_.init(t,Tt,o.renderState)}}for(let Ut=0;Ut<S.length;Ut++){const _t=y[Ut],te=S[Ut];_t!==null&&te!==void 0&&te.update(_t,mt,l||r)}bt&&bt(nt,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}const we=new h3;we.setAnimationLoop(Jt),this.setAnimationLoop=function(nt){bt=nt},this.dispose=function(){}}}const Wr=new $n,mA=new pe;function gA(n,t){function e(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function i(m,v){v.color.getRGB(m.fogColor.value,l3(n)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function o(m,v,w,S,y){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(m,v):v.isMeshToonMaterial?(s(m,v),f(m,v)):v.isMeshPhongMaterial?(s(m,v),u(m,v)):v.isMeshStandardMaterial?(s(m,v),h(m,v),v.isMeshPhysicalMaterial&&d(m,v,y)):v.isMeshMatcapMaterial?(s(m,v),g(m,v)):v.isMeshDepthMaterial?s(m,v):v.isMeshDistanceMaterial?(s(m,v),_(m,v)):v.isMeshNormalMaterial?s(m,v):v.isLineBasicMaterial?(r(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?c(m,v,w,S):v.isSpriteMaterial?l(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,e(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Si&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,e(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Si&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,e(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,e(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);const w=t.get(v),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,Wr.copy(y),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),m.envMapRotation.value.setFromMatrix4(mA.makeRotationFromEuler(Wr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,m.aoMapTransform))}function r(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function c(m,v,w,S){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*w,m.scale.value=S*.5,v.map&&(m.map.value=v.map,e(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function l(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function u(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function f(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function h(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function d(m,v,w){m.ior.value=v.ior,v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Si&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,v){v.matcap&&(m.matcap.value=v.matcap)}function _(m,v){const w=t.get(v).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function vA(n,t,e,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const y=S.program;i.uniformBlockBinding(w,y)}function l(w,S){let y=o[w.id];y===void 0&&(g(w),y=u(w),o[w.id]=y,w.addEventListener("dispose",m));const H=S.program;i.updateUBOMapping(w,H);const P=t.render.frame;s[w.id]!==P&&(h(w),s[w.id]=P)}function u(w){const S=f();w.__bindingPointIndex=S;const y=n.createBuffer(),H=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,H,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const S=o[w.id],y=w.uniforms,H=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,U=y.length;P<U;P++){const F=Array.isArray(y[P])?y[P]:[y[P]];for(let R=0,b=F.length;R<b;R++){const k=F[R];if(d(k,P,R,H)===!0){const O=k.__offset,B=Array.isArray(k.value)?k.value:[k.value];let G=0;for(let j=0;j<B.length;j++){const X=B[j],at=_(X);typeof X=="number"||typeof X=="boolean"?(k.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+G,k.__data)):X.isMatrix3?(k.__data[0]=X.elements[0],k.__data[1]=X.elements[1],k.__data[2]=X.elements[2],k.__data[3]=0,k.__data[4]=X.elements[3],k.__data[5]=X.elements[4],k.__data[6]=X.elements[5],k.__data[7]=0,k.__data[8]=X.elements[6],k.__data[9]=X.elements[7],k.__data[10]=X.elements[8],k.__data[11]=0):(X.toArray(k.__data,G),G+=at.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,y,H){const P=w.value,U=S+"_"+y;if(H[U]===void 0)return typeof P=="number"||typeof P=="boolean"?H[U]=P:H[U]=P.clone(),!0;{const F=H[U];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return H[U]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function g(w){const S=w.uniforms;let y=0;const H=16;for(let U=0,F=S.length;U<F;U++){const R=Array.isArray(S[U])?S[U]:[S[U]];for(let b=0,k=R.length;b<k;b++){const O=R[b],B=Array.isArray(O.value)?O.value:[O.value];for(let G=0,j=B.length;G<j;G++){const X=B[G],at=_(X),J=y%H,ut=J%at.boundary,ht=J+ut;y+=ut,ht!==0&&H-ht<at.storage&&(y+=H-ht),O.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=at.storage}}}const P=y%H;return P>0&&(y+=H-P),w.__size=y,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function v(){for(const w in o)n.deleteBuffer(o[w]);r=[],o={},s={}}return{bind:c,update:l,dispose:v}}class xA{constructor(t={}){const{canvas:e=aS(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,v=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$i,this.toneMapping=wr,this.toneMappingExposure=1;const y=this;let H=!1,P=0,U=0,F=null,R=-1,b=null;const k=new tn,O=new tn;let B=null;const G=new St(0);let j=0,X=e.width,at=e.height,J=1,ut=null,ht=null;const bt=new tn(0,0,X,at),Jt=new tn(0,0,X,at);let we=!1;const nt=new Rm;let mt=!1,Ut=!1;const _t=new pe,te=new pe,Tt=new z,Yt=new tn,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function dt(){return F===null?J:1}let N=i;function Kt(C,Y){return e.getContext(C,Y)}try{const C={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mm}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),N===null){const Y="webgl2";if(N=Kt(Y,C),N===null)throw Kt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pt,zt,Et,oe,Ft,D,T,Z,it,ft,ot,Wt,Rt,kt,De,xt,Ot,se,ce,Bt,ze,Se,ln,$;function Ct(){pt=new SE(N),pt.init(),Se=new cA(N,pt),zt=new vE(N,pt,t,Se),Et=new sA(N,pt),zt.reverseDepthBuffer&&h&&Et.buffers.depth.setReversed(!0),oe=new TE(N),Ft=new WT,D=new aA(N,pt,Et,Ft,zt,Se,oe),T=new _E(y),Z=new wE(y),it=new DS(N),ln=new mE(N,it),ft=new bE(N,it,oe,ln),ot=new RE(N,ft,it,oe),ce=new AE(N,zt,D),xt=new xE(Ft),Wt=new GT(y,T,Z,pt,zt,ln,xt),Rt=new gA(y,Ft),kt=new XT,De=new JT(pt),se=new pE(y,T,Z,Et,ot,d,c),Ot=new iA(y,ot,zt),$=new vA(N,oe,zt,Et),Bt=new gE(N,pt,oe),ze=new EE(N,pt,oe),oe.programs=Wt.programs,y.capabilities=zt,y.extensions=pt,y.properties=Ft,y.renderLists=kt,y.shadowMap=Ot,y.state=Et,y.info=oe}Ct();const et=new pA(y,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(X,at,!1))},this.getSize=function(C){return C.set(X,at)},this.setSize=function(C,Y,Q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,at=Y,e.width=Math.floor(C*J),e.height=Math.floor(Y*J),Q===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(X*J,at*J).floor()},this.setDrawingBufferSize=function(C,Y,Q){X=C,at=Y,J=Q,e.width=Math.floor(C*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(bt)},this.setViewport=function(C,Y,Q,tt){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,Y,Q,tt),Et.viewport(k.copy(bt).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(Jt)},this.setScissor=function(C,Y,Q,tt){C.isVector4?Jt.set(C.x,C.y,C.z,C.w):Jt.set(C,Y,Q,tt),Et.scissor(O.copy(Jt).multiplyScalar(J).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(C){Et.setScissorTest(we=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(C=!0,Y=!0,Q=!0){let tt=0;if(C){let K=!1;if(F!==null){const yt=F.texture.format;K=yt===bm||yt===Sm||yt===ym}if(K){const yt=F.texture.type,It=yt===Vs||yt===Cr||yt===xl||yt===Fc||yt===_m||yt===Mm,$t=se.getClearColor(),Xt=se.getClearAlpha(),le=$t.r,ge=$t.g,qt=$t.b;It?(g[0]=le,g[1]=ge,g[2]=qt,g[3]=Xt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=le,_[1]=ge,_[2]=qt,_[3]=Xt,N.clearBufferiv(N.COLOR,0,_))}else tt|=N.COLOR_BUFFER_BIT}Y&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),kt.dispose(),De.dispose(),Ft.dispose(),T.dispose(),Z.dispose(),ot.dispose(),ln.dispose(),$.dispose(),Wt.dispose(),et.dispose(),et.removeEventListener("sessionstart",tg),et.removeEventListener("sessionend",eg),zr.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const C=oe.autoReset,Y=Ot.enabled,Q=Ot.autoUpdate,tt=Ot.needsUpdate,K=Ot.type;Ct(),oe.autoReset=C,Ot.enabled=Y,Ot.autoUpdate=Q,Ot.needsUpdate=tt,Ot.type=K}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){const Y=C.target;Y.removeEventListener("dispose",me),Dn(Y)}function Dn(C){ai(C),Ft.remove(C)}function ai(C){const Y=Ft.get(C).programs;Y!==void 0&&(Y.forEach(function(Q){Wt.releaseProgram(Q)}),C.isShaderMaterial&&Wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,Q,tt,K,yt){Y===null&&(Y=Re);const It=K.isMesh&&K.matrixWorld.determinant()<0,$t=aw(C,Y,Q,tt,K);Et.setMaterial(tt,It);let Xt=Q.index,le=1;if(tt.wireframe===!0){if(Xt=ft.getWireframeAttribute(Q),Xt===void 0)return;le=2}const ge=Q.drawRange,qt=Q.attributes.position;let Ge=ge.start*le,un=(ge.start+ge.count)*le;yt!==null&&(Ge=Math.max(Ge,yt.start*le),un=Math.min(un,(yt.start+yt.count)*le)),Xt!==null?(Ge=Math.max(Ge,0),un=Math.min(un,Xt.count)):qt!=null&&(Ge=Math.max(Ge,0),un=Math.min(un,qt.count));const vn=un-Ge;if(vn<0||vn===1/0)return;ln.setup(K,tt,$t,Q,Xt);let Ci,Ke=Bt;if(Xt!==null&&(Ci=it.get(Xt),Ke=ze,Ke.setIndex(Ci)),K.isMesh)tt.wireframe===!0?(Et.setLineWidth(tt.wireframeLinewidth*dt()),Ke.setMode(N.LINES)):Ke.setMode(N.TRIANGLES);else if(K.isLine){let jt=tt.linewidth;jt===void 0&&(jt=1),Et.setLineWidth(jt*dt()),K.isLineSegments?Ke.setMode(N.LINES):K.isLineLoop?Ke.setMode(N.LINE_LOOP):Ke.setMode(N.LINE_STRIP)}else K.isPoints?Ke.setMode(N.POINTS):K.isSprite&&Ke.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ke.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,ps=K._multiDrawCounts,je=K._multiDrawCount,So=Xt?it.get(Xt).bytesPerElement:1,Ra=Ft.get(tt).currentProgram.getUniforms();for(let Bi=0;Bi<je;Bi++)Ra.setValue(N,"_gl_DrawID",Bi),Ke.render(jt[Bi]/So,ps[Bi])}else if(K.isInstancedMesh)Ke.renderInstances(Ge,vn,K.count);else if(Q.isInstancedBufferGeometry){const jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ps=Math.min(Q.instanceCount,jt);Ke.renderInstances(Ge,vn,ps)}else Ke.render(Ge,vn)};function Je(C,Y,Q){C.transparent===!0&&C.side===Me&&C.forceSinglePass===!1?(C.side=Si,C.needsUpdate=!0,hu(C,Y,Q),C.side=Rr,C.needsUpdate=!0,hu(C,Y,Q),C.side=Me):hu(C,Y,Q)}this.compile=function(C,Y,Q=null){Q===null&&(Q=C),v=De.get(Q),v.init(Y),S.push(v),Q.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),C!==Q&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights();const tt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const $t=yt[It];Je($t,Q,K),tt.add($t)}else Je(yt,Q,K),tt.add(yt)}),S.pop(),v=null,tt},this.compileAsync=function(C,Y,Q=null){const tt=this.compile(C,Y,Q);return new Promise(K=>{function yt(){if(tt.forEach(function(It){Ft.get(It).currentProgram.isReady()&&tt.delete(It)}),tt.size===0){K(C);return}setTimeout(yt,10)}pt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let wo=null;function ds(C){wo&&wo(C)}function tg(){zr.stop()}function eg(){zr.start()}const zr=new h3;zr.setAnimationLoop(ds),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(C){wo=C,et.setAnimationLoop(C),C===null?zr.stop():zr.start()},et.addEventListener("sessionstart",tg),et.addEventListener("sessionend",eg),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(Y),Y=et.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Y,F),v=De.get(C,S.length),v.init(Y),S.push(v),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),nt.setFromProjectionMatrix(te),Ut=this.localClippingEnabled,mt=xt.init(this.clippingPlanes,Ut),m=kt.get(C,w.length),m.init(),w.push(m),et.enabled===!0&&et.isPresenting===!0){const yt=y.xr.getDepthSensingMesh();yt!==null&&Qh(yt,Y,-1/0,y.sortObjects)}Qh(C,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ut,ht),rt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,rt&&se.addToRenderList(m,C),this.info.render.frame++,mt===!0&&xt.beginShadows();const Q=v.state.shadowsArray;Ot.render(Q,C,Y),mt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,K=m.transmissive;if(v.setupLights(),Y.isArrayCamera){const yt=Y.cameras;if(K.length>0)for(let It=0,$t=yt.length;It<$t;It++){const Xt=yt[It];ig(tt,K,C,Xt)}rt&&se.render(C);for(let It=0,$t=yt.length;It<$t;It++){const Xt=yt[It];ng(m,C,Xt,Xt.viewport)}}else K.length>0&&ig(tt,K,C,Y),rt&&se.render(C),ng(m,C,Y);F!==null&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(y,C,Y),ln.resetDefaultState(),R=-1,b=null,S.pop(),S.length>0?(v=S[S.length-1],mt===!0&&xt.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Qh(C,Y,Q,tt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||nt.intersectsSprite(C)){tt&&Yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);const It=ot.update(C),$t=C.material;$t.visible&&m.push(C,It,$t,Q,Yt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||nt.intersectsObject(C))){const It=ot.update(C),$t=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Yt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Yt.copy(It.boundingSphere.center)),Yt.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray($t)){const Xt=It.groups;for(let le=0,ge=Xt.length;le<ge;le++){const qt=Xt[le],Ge=$t[qt.materialIndex];Ge&&Ge.visible&&m.push(C,It,Ge,Q,Yt.z,qt)}}else $t.visible&&m.push(C,It,$t,Q,Yt.z,null)}}const yt=C.children;for(let It=0,$t=yt.length;It<$t;It++)Qh(yt[It],Y,Q,tt)}function ng(C,Y,Q,tt){const K=C.opaque,yt=C.transmissive,It=C.transparent;v.setupLightsView(Q),mt===!0&&xt.setGlobalState(y.clippingPlanes,Q),tt&&Et.viewport(k.copy(tt)),K.length>0&&fu(K,Y,Q),yt.length>0&&fu(yt,Y,Q),It.length>0&&fu(It,Y,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ig(C,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[tt.id]===void 0&&(v.state.transmissionRenderTarget[tt.id]=new Ji(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Fo:Vs,minFilter:_r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const yt=v.state.transmissionRenderTarget[tt.id],It=tt.viewport||k;yt.setSize(It.z,It.w);const $t=y.getRenderTarget();y.setRenderTarget(yt),y.getClearColor(G),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),rt&&se.render(Q);const Xt=y.toneMapping;y.toneMapping=wr;const le=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),v.setupLightsView(tt),mt===!0&&xt.setGlobalState(y.clippingPlanes,tt),fu(C,Q,tt),D.updateMultisampleRenderTarget(yt),D.updateRenderTargetMipmap(yt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let qt=0,Ge=Y.length;qt<Ge;qt++){const un=Y[qt],vn=un.object,Ci=un.geometry,Ke=un.material,jt=un.group;if(Ke.side===Me&&vn.layers.test(tt.layers)){const ps=Ke.side;Ke.side=Si,Ke.needsUpdate=!0,og(vn,Q,tt,Ci,Ke,jt),Ke.side=ps,Ke.needsUpdate=!0,ge=!0}}ge===!0&&(D.updateMultisampleRenderTarget(yt),D.updateRenderTargetMipmap(yt))}y.setRenderTarget($t),y.setClearColor(G,j),le!==void 0&&(tt.viewport=le),y.toneMapping=Xt}function fu(C,Y,Q){const tt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,yt=C.length;K<yt;K++){const It=C[K],$t=It.object,Xt=It.geometry,le=tt===null?It.material:tt,ge=It.group;$t.layers.test(Q.layers)&&og($t,Y,Q,Xt,le,ge)}}function og(C,Y,Q,tt,K,yt){C.onBeforeRender(y,Y,Q,tt,K,yt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(y,Y,Q,tt,C,yt),K.transparent===!0&&K.side===Me&&K.forceSinglePass===!1?(K.side=Si,K.needsUpdate=!0,y.renderBufferDirect(Q,Y,tt,K,C,yt),K.side=Rr,K.needsUpdate=!0,y.renderBufferDirect(Q,Y,tt,K,C,yt),K.side=Me):y.renderBufferDirect(Q,Y,tt,K,C,yt),C.onAfterRender(y,Y,Q,tt,K,yt)}function hu(C,Y,Q){Y.isScene!==!0&&(Y=Re);const tt=Ft.get(C),K=v.state.lights,yt=v.state.shadowsArray,It=K.state.version,$t=Wt.getParameters(C,K.state,yt,Y,Q),Xt=Wt.getProgramCacheKey($t);let le=tt.programs;tt.environment=C.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(C.isMeshStandardMaterial?Z:T).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",me),le=new Map,tt.programs=le);let ge=le.get(Xt);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===It)return rg(C,$t),ge}else $t.uniforms=Wt.getUniforms(C),C.onBeforeCompile($t,y),ge=Wt.acquireProgram($t,Xt),le.set(Xt,ge),tt.uniforms=$t.uniforms;const qt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=xt.uniform),rg(C,$t),tt.needsLights=lw(C),tt.lightsStateVersion=It,tt.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.directionalShadowMap.value=K.state.directionalShadowMap,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotShadowMap.value=K.state.spotShadowMap,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMap.value=K.state.pointShadowMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=ge,tt.uniformsList=null,ge}function sg(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Ef.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function rg(C,Y){const Q=Ft.get(C);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function aw(C,Y,Q,tt,K){Y.isScene!==!0&&(Y=Re),D.resetTextureUnits();const yt=Y.fog,It=tt.isMeshStandardMaterial?Y.environment:null,$t=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:o0,Xt=(tt.isMeshStandardMaterial?Z:T).get(tt.envMap||It),le=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ge=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!Q.morphAttributes.position,Ge=!!Q.morphAttributes.normal,un=!!Q.morphAttributes.color;let vn=wr;tt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(vn=y.toneMapping);const Ci=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ke=Ci!==void 0?Ci.length:0,jt=Ft.get(tt),ps=v.state.lights;if(mt===!0&&(Ut===!0||C!==b)){const oo=C===b&&tt.id===R;xt.setState(tt,C,oo)}let je=!1;tt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ps.state.version||jt.outputColorSpace!==$t||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==Xt||tt.fog===!0&&jt.fog!==yt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==xt.numPlanes||jt.numIntersection!==xt.numIntersection)||jt.vertexAlphas!==le||jt.vertexTangents!==ge||jt.morphTargets!==qt||jt.morphNormals!==Ge||jt.morphColors!==un||jt.toneMapping!==vn||jt.morphTargetsCount!==Ke)&&(je=!0):(je=!0,jt.__version=tt.version);let So=jt.currentProgram;je===!0&&(So=hu(tt,Y,K));let Ra=!1,Bi=!1,g0=!1;const xn=So.getUniforms(),Go=jt.uniforms;if(Et.useProgram(So.program)&&(Ra=!0,Bi=!0,g0=!0),tt.id!==R&&(R=tt.id,Bi=!0),Ra||b!==C){Et.buffers.depth.getReversed()?(_t.copy(C.projectionMatrix),lS(_t),uS(_t),xn.setValue(N,"projectionMatrix",_t)):xn.setValue(N,"projectionMatrix",C.projectionMatrix),xn.setValue(N,"viewMatrix",C.matrixWorldInverse);const js=xn.map.cameraPosition;js!==void 0&&js.setValue(N,Tt.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&xn.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&xn.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Bi=!0,g0=!0)}if(K.isSkinnedMesh){xn.setOptional(N,K,"bindMatrix"),xn.setOptional(N,K,"bindMatrixInverse");const oo=K.skeleton;oo&&(oo.boneTexture===null&&oo.computeBoneTexture(),xn.setValue(N,"boneTexture",oo.boneTexture,D))}K.isBatchedMesh&&(xn.setOptional(N,K,"batchingTexture"),xn.setValue(N,"batchingTexture",K._matricesTexture,D),xn.setOptional(N,K,"batchingIdTexture"),xn.setValue(N,"batchingIdTexture",K._indirectTexture,D),xn.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&xn.setValue(N,"batchingColorTexture",K._colorsTexture,D));const v0=Q.morphAttributes;if((v0.position!==void 0||v0.normal!==void 0||v0.color!==void 0)&&ce.update(K,Q,So),(Bi||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,xn.setValue(N,"receiveShadow",K.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Go.envMap.value=Xt,Go.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(Go.envMapIntensity.value=Y.environmentIntensity),Bi&&(xn.setValue(N,"toneMappingExposure",y.toneMappingExposure),jt.needsLights&&cw(Go,g0),yt&&tt.fog===!0&&Rt.refreshFogUniforms(Go,yt),Rt.refreshMaterialUniforms(Go,tt,J,at,v.state.transmissionRenderTarget[C.id]),Ef.upload(N,sg(jt),Go,D)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ef.upload(N,sg(jt),Go,D),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&xn.setValue(N,"center",K.center),xn.setValue(N,"modelViewMatrix",K.modelViewMatrix),xn.setValue(N,"normalMatrix",K.normalMatrix),xn.setValue(N,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const oo=tt.uniformsGroups;for(let js=0,Zs=oo.length;js<Zs;js++){const ag=oo[js];$.update(ag,So),$.bind(ag,So)}}return So}function cw(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function lw(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,Y,Q){Ft.get(C.texture).__webglTexture=Y,Ft.get(C.depthTexture).__webglTexture=Q;const tt=Ft.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const Q=Ft.get(C);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,Q=0){F=C,P=Y,U=Q;let tt=!0,K=null,yt=!1,It=!1;if(C){const Xt=Ft.get(C);if(Xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Xt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Xt.__hasExternalTextures)D.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const qt=C.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&Ft.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const le=C.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(It=!0);const ge=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ge[Y])?K=ge[Y][Q]:K=ge[Y],yt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?K=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(ge)?K=ge[Q]:K=ge,k.copy(C.viewport),O.copy(C.scissor),B=C.scissorTest}else k.copy(bt).multiplyScalar(J).floor(),O.copy(Jt).multiplyScalar(J).floor(),B=we;if(Et.bindFramebuffer(N.FRAMEBUFFER,K)&&tt&&Et.drawBuffers(C,K),Et.viewport(k),Et.scissor(O),Et.setScissorTest(B),yt){const Xt=Ft.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xt.__webglTexture,Q)}else if(It){const Xt=Ft.get(C.texture),le=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,Q||0,le)}R=-1},this.readRenderTargetPixels=function(C,Y,Q,tt,K,yt,It){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&($t=$t[It]),$t){Et.bindFramebuffer(N.FRAMEBUFFER,$t);try{const Xt=C.texture,le=Xt.format,ge=Xt.type;if(!zt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-K&&N.readPixels(Y,Q,tt,K,Se.convert(le),Se.convert(ge),yt)}finally{const Xt=F!==null?Ft.get(F).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,Q,tt,K,yt,It){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&($t=$t[It]),$t){const Xt=C.texture,le=Xt.format,ge=Xt.type;if(!zt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-K){Et.bindFramebuffer(N.FRAMEBUFFER,$t);const qt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(Y,Q,tt,K,Se.convert(le),Se.convert(ge),0);const Ge=F!==null?Ft.get(F).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,Ge);const un=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cS(N,un,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.deleteBuffer(qt),N.deleteSync(un),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,Q=0){C.isTexture!==!0&&(B0("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const tt=Math.pow(2,-Q),K=Math.floor(C.image.width*tt),yt=Math.floor(C.image.height*tt),It=Y!==null?Y.x:0,$t=Y!==null?Y.y:0;D.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,It,$t,K,yt),Et.unbindTexture()},this.copyTextureToTexture=function(C,Y,Q=null,tt=null,K=0){C.isTexture!==!0&&(B0("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],Y=arguments[2],K=arguments[3]||0,Q=null);let yt,It,$t,Xt,le,ge,qt,Ge,un;const vn=C.isCompressedTexture?C.mipmaps[K]:C.image;Q!==null?(yt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,$t=Q.isBox3?Q.max.z-Q.min.z:1,Xt=Q.min.x,le=Q.min.y,ge=Q.isBox3?Q.min.z:0):(yt=vn.width,It=vn.height,$t=vn.depth||1,Xt=0,le=0,ge=0),tt!==null?(qt=tt.x,Ge=tt.y,un=tt.z):(qt=0,Ge=0,un=0);const Ci=Se.convert(Y.format),Ke=Se.convert(Y.type);let jt;Y.isData3DTexture?(D.setTexture3D(Y,0),jt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),jt=N.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);const ps=N.getParameter(N.UNPACK_ROW_LENGTH),je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),So=N.getParameter(N.UNPACK_SKIP_PIXELS),Ra=N.getParameter(N.UNPACK_SKIP_ROWS),Bi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vn.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vn.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);const g0=C.isDataArrayTexture||C.isData3DTexture,xn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Go=Ft.get(C),v0=Ft.get(Y),oo=Ft.get(Go.__renderTarget),js=Ft.get(v0.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,oo.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,js.__webglFramebuffer);for(let Zs=0;Zs<$t;Zs++)g0&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,K,ge+Zs),C.isDepthTexture?(xn&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(Y).__webglTexture,K,un+Zs),N.blitFramebuffer(Xt,le,yt,It,qt,Ge,yt,It,N.DEPTH_BUFFER_BIT,N.NEAREST)):xn?N.copyTexSubImage3D(jt,K,qt,Ge,un+Zs,Xt,le,yt,It):N.copyTexSubImage2D(jt,K,qt,Ge,un+Zs,Xt,le,yt,It);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else xn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(jt,K,qt,Ge,un,yt,It,$t,Ci,Ke,vn.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(jt,K,qt,Ge,un,yt,It,$t,Ci,vn.data):N.texSubImage3D(jt,K,qt,Ge,un,yt,It,$t,Ci,Ke,vn):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,K,qt,Ge,yt,It,Ci,Ke,vn.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,K,qt,Ge,vn.width,vn.height,Ci,vn.data):N.texSubImage2D(N.TEXTURE_2D,K,qt,Ge,yt,It,Ci,Ke,vn);N.pixelStorei(N.UNPACK_ROW_LENGTH,ps),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,So),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ra),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bi),K===0&&Y.generateMipmaps&&N.generateMipmap(jt),Et.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,Q=null,tt=null,K=0){return C.isTexture!==!0&&(B0("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],Y=arguments[3],K=arguments[4]||0),B0('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,Q,tt,K)},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){P=0,U=0,F=null,Et.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}}class Im{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new Im(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _A extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rh extends mi{constructor(t=null,e=1,i=1,o,s,r,a,c,l=bi,u=bi,f,h){super(null,r,a,c,l,u,o,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends Hn{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ga=new pe,rv=new pe,Uu=[],av=new Nr,MA=new pe,w0=new Gt,S0=new Ks;class eo extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,MA)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ga),av.copy(t.boundingBox).applyMatrix4(Ga),this.boundingBox.union(av)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ga),S0.copy(t.boundingSphere).applyMatrix4(Ga),this.boundingSphere.union(S0)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let a=0;a<i.length;a++)i[a]=o[r+a]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(w0.geometry=this.geometry,w0.material=this.material,w0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),S0.copy(this.boundingSphere),S0.applyMatrix4(i),t.ray.intersectsSphere(S0)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Ga),rv.multiplyMatrices(i,Ga),w0.matrixWorld=rv,w0.raycast(t,Uu);for(let r=0,a=Uu.length;r<a;r++){const c=Uu[r];c.instanceId=s,c.object=this,e.push(c)}Uu.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rh(new Float32Array(o*this.count),o,this.count,Bl,es));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yA extends r0{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cv=new pe,h1=new Tm,Nu=new Ks,Fu=new z;class v3 extends Nn{constructor(t=new nn,e=new yA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nu.copy(i.boundingSphere),Nu.applyMatrix4(o),Nu.radius+=s,t.ray.intersectsSphere(Nu)===!1)return;cv.copy(o).invert(),h1.copy(t.ray).applyMatrix4(cv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=h,_=d;g<_;g++){const m=l.getX(g);Fu.fromBufferAttribute(f,m),lv(Fu,m,c,o,t,e,this)}}else{const h=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let g=h,_=d;g<_;g++)Fu.fromBufferAttribute(f,g),lv(Fu,g,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lv(n,t,e,i,o,s,r){const a=h1.distanceSqToPoint(n);if(a<e){const c=new z;h1.closestPointToPoint(n,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class x3 extends mi{constructor(t,e,i,o,s,r,a,c,l){super(t,e,i,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let o=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===r)return o/(s-1);const u=i[o],h=i[o+1]-u,d=(r-u)/h;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new ct:new z);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new z,o=[],s=[],r=[],a=new z,c=new pe;for(let d=0;d<=t;d++){const g=d/t;o[d]=this.getTangentAt(g,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),f=Math.abs(o[0].y),h=Math.abs(o[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Zn(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(Zn(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],d*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dm extends fs{constructor(t=0,e=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wA extends Dm{constructor(t,e,i,o,s,r){super(t,e,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Um(){let n=0,t=0,e=0,i=0;function o(s,r,a,c){n=s,t=a,e=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,f){let h=(r-s)/l-(a-s)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+f)+(c-a)/f;h*=u,d*=u,o(r,a,h,d)},calc:function(s){const r=s*s,a=r*s;return n+t*s+e*r+i*a}}}const ku=new z,Rd=new Um,Cd=new Um,Pd=new Um;class Nm extends fs{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new z){const i=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(ku.subVectors(o[0],o[1]).add(o[0]),l=ku);const f=o[a%s],h=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(ku.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=ku),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Rd.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,_,m),Cd.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,_,m),Pd.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Rd.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Cd.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Pd.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(Rd.calc(c),Cd.calc(c),Pd.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uv(n,t,e,i,o){const s=(i-t)*.5,r=(o-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+r)*c+(-3*e+3*i-2*s-r)*a+s*n+e}function SA(n,t){const e=1-n;return e*e*t}function bA(n,t){return 2*(1-n)*n*t}function EA(n,t){return n*n*t}function nl(n,t,e,i){return SA(n,t)+bA(n,e)+EA(n,i)}function TA(n,t){const e=1-n;return e*e*e*t}function AA(n,t){const e=1-n;return 3*e*e*n*t}function RA(n,t){return 3*(1-n)*n*n*t}function CA(n,t){return n*n*n*t}function il(n,t,e,i,o){return TA(n,t)+AA(n,e)+RA(n,i)+CA(n,o)}class _3 extends fs{constructor(t=new ct,e=new ct,i=new ct,o=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new ct){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(il(t,o.x,s.x,r.x,a.x),il(t,o.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class PA extends fs{constructor(t=new z,e=new z,i=new z,o=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new z){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(il(t,o.x,s.x,r.x,a.x),il(t,o.y,s.y,r.y,a.y),il(t,o.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class M3 extends fs{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class LA extends fs{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y3 extends fs{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(nl(t,o.x,s.x,r.x),nl(t,o.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w3 extends fs{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(nl(t,o.x,s.x,r.x),nl(t,o.y,s.y,r.y),nl(t,o.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S3 extends fs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return i.set(uv(a,c.x,l.x,u.x,f.x),uv(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new ct().fromArray(o))}return this}}var jf=Object.freeze({__proto__:null,ArcCurve:wA,CatmullRomCurve3:Nm,CubicBezierCurve:_3,CubicBezierCurve3:PA,EllipseCurve:Dm,LineCurve:M3,LineCurve3:LA,QuadraticBezierCurve:y3,QuadraticBezierCurve3:w3,SplineCurve:S3});class IA extends fs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new jf[o.type]().fromJSON(o))}return this}}class Zf extends IA{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new M3(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new y3(this.currentPoint.clone(),new ct(t,e),new ct(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,r){const a=new _3(this.currentPoint.clone(),new ct(t,e),new ct(i,o),new ct(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new S3(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,o,s,r),this}absarc(t,e,i,o,s,r){return this.absellipse(t,e,i,i,o,s,r),this}ellipse(t,e,i,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,o,s,r,a,c),this}absellipse(t,e,i,o,s,r,a,c){const l=new Dm(t,e,i,o,s,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fm extends nn{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=Zn(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/e,f=new z,h=new ct,d=new z,g=new z,_=new z;let m=0,v=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,v=t[w+1].y-t[w].y,d.x=v*1,d.y=-m,d.z=v*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,v=t[w+1].y-t[w].y,d.x=v*1,d.y=-m,d.z=v*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=e;w++){const S=i+w*u*o,y=Math.sin(S),H=Math.cos(S);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*y,f.y=t[P].y,f.z=t[P].x*H,r.push(f.x,f.y,f.z),h.x=w/e,h.y=P/(t.length-1),a.push(h.x,h.y);const U=c[3*P+0]*y,F=c[3*P+1],R=c[3*P+0]*H;l.push(U,F,R)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){const y=S+w*t.length,H=y,P=y+t.length,U=y+t.length+1,F=y+1;s.push(H,P,F),s.push(U,F,P)}this.setIndex(s),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fm(t.points,t.segments,t.phiStart,t.phiLength)}}class Pr extends nn{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new z,u=new ct;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*o;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class q extends nn{constructor(t=1,e=1,i=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const _=[],m=i/2;let v=0;w(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function w(){const y=new z,H=new z;let P=0;const U=(e-t)/i;for(let F=0;F<=s;F++){const R=[],b=F/s,k=b*(e-t)+t;for(let O=0;O<=o;O++){const B=O/o,G=B*c+a,j=Math.sin(G),X=Math.cos(G);H.x=k*j,H.y=-b*i+m,H.z=k*X,f.push(H.x,H.y,H.z),y.set(j,U,X).normalize(),h.push(y.x,y.y,y.z),d.push(B,1-b),R.push(g++)}_.push(R)}for(let F=0;F<o;F++)for(let R=0;R<s;R++){const b=_[R][F],k=_[R+1][F],O=_[R+1][F+1],B=_[R][F+1];(t>0||R!==0)&&(u.push(b,k,B),P+=3),(e>0||R!==s-1)&&(u.push(k,O,B),P+=3)}l.addGroup(v,P,0),v+=P}function S(y){const H=g,P=new ct,U=new z;let F=0;const R=y===!0?t:e,b=y===!0?1:-1;for(let O=1;O<=o;O++)f.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),g++;const k=g;for(let O=0;O<=o;O++){const G=O/o*c+a,j=Math.cos(G),X=Math.sin(G);U.x=R*X,U.y=m*b,U.z=R*j,f.push(U.x,U.y,U.z),h.push(0,b,0),P.x=j*.5+.5,P.y=X*.5*b+.5,d.push(P.x,P.y),g++}for(let O=0;O<o;O++){const B=H+O,G=k+O;y===!0?u.push(G,G+1,B):u.push(G+1,G,B),F+=3}l.addGroup(v,F,y===!0?1:2),v+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new q(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends q{constructor(t=1,e=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Vo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hl extends nn{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],r=[];a(o),l(i),u(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new z,y=new z,H=new z;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],y),d(e[P+2],H),c(S,y,H,w)}function c(w,S,y,H){const P=H+1,U=[];for(let F=0;F<=P;F++){U[F]=[];const R=w.clone().lerp(y,F/P),b=S.clone().lerp(y,F/P),k=P-F;for(let O=0;O<=k;O++)O===0&&F===P?U[F][O]=R:U[F][O]=R.clone().lerp(b,O/k)}for(let F=0;F<P;F++)for(let R=0;R<2*(P-F)-1;R++){const b=Math.floor(R/2);R%2===0?(h(U[F][b+1]),h(U[F+1][b]),h(U[F][b])):(h(U[F][b+1]),h(U[F+1][b+1]),h(U[F+1][b]))}}function l(w){const S=new z;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(w),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function u(){const w=new z;for(let S=0;S<s.length;S+=3){w.x=s[S+0],w.y=s[S+1],w.z=s[S+2];const y=m(w)/2/Math.PI+.5,H=v(w)/Math.PI+.5;r.push(y,1-H)}g(),f()}function f(){for(let w=0;w<r.length;w+=6){const S=r[w+0],y=r[w+2],H=r[w+4],P=Math.max(S,y,H),U=Math.min(S,y,H);P>.9&&U<.1&&(S<.2&&(r[w+0]+=1),y<.2&&(r[w+2]+=1),H<.2&&(r[w+4]+=1))}}function h(w){s.push(w.x,w.y,w.z)}function d(w,S){const y=w*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){const w=new z,S=new z,y=new z,H=new z,P=new ct,U=new ct,F=new ct;for(let R=0,b=0;R<s.length;R+=9,b+=6){w.set(s[R+0],s[R+1],s[R+2]),S.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),P.set(r[b+0],r[b+1]),U.set(r[b+2],r[b+3]),F.set(r[b+4],r[b+5]),H.copy(w).add(S).add(y).divideScalar(3);const k=m(H);_(P,b+0,w,k),_(U,b+2,S,k),_(F,b+4,y,k)}}function _(w,S,y,H){H<0&&w.x===1&&(r[S]=w.x-1),y.x===0&&y.z===0&&(r[S]=H/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function v(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.vertices,t.indices,t.radius,t.details)}}class vi extends Zf{constructor(t){super(t),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new Zf().fromJSON(o))}return this}}const DA={triangulate:function(n,t,e=2){const i=t&&t.length,o=i?t[0]*e:n.length;let s=b3(n,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,f,h,d;if(i&&(s=zA(n,t,s,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let g=e;g<o;g+=e)f=n[g],h=n[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return wl(s,r,e,a,c,d,0),r}};function b3(n,t,e,i,o){let s,r;if(o===KA(n,t,e,i)>0)for(s=t;s<e;s+=i)r=fv(s,n[s],n[s+1],r);else for(s=e-i;s>=t;s-=i)r=fv(s,n[s],n[s+1],r);return r&&Ch(r,r.next)&&(bl(r),r=r.next),r}function pa(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ch(e,e.next)||Cn(e.prev,e,e.next)===0)){if(bl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wl(n,t,e,i,o,s,r){if(!n)return;!r&&s&&GA(n,i,o,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?NA(n,i,o,s):UA(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),bl(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=FA(pa(n),t,e),wl(n,t,e,i,o,s,2)):r===2&&kA(n,t,e,i,o,s):wl(pa(n),t,e,i,o,s,1);break}}}function UA(n){const t=n.prev,e=n,i=n.next;if(Cn(t,e,i)>=0)return!1;const o=t.x,s=e.x,r=i.x,a=t.y,c=e.y,l=i.y,u=o<s?o<r?o:r:s<r?s:r,f=a<c?a<l?a:l:c<l?c:l,h=o>s?o>r?o:r:s>r?s:r,d=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&lc(o,a,s,c,r,l,g.x,g.y)&&Cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function NA(n,t,e,i){const o=n.prev,s=n,r=n.next;if(Cn(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,f=s.y,h=r.y,d=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,v=d1(d,g,t,e,i),w=d1(_,m,t,e,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=v&&y&&y.z<=w;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&lc(a,u,c,f,l,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==o&&y!==r&&lc(a,u,c,f,l,h,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=v;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&lc(a,u,c,f,l,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==o&&y!==r&&lc(a,u,c,f,l,h,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function FA(n,t,e){let i=n;do{const o=i.prev,s=i.next.next;!Ch(o,s)&&E3(o,i,i.next,s)&&Sl(o,s)&&Sl(s,o)&&(t.push(o.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),bl(i),bl(i.next),i=n=s),i=i.next}while(i!==n);return pa(i)}function kA(n,t,e,i,o,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&XA(r,a)){let c=T3(r,a);r=pa(r,r.next),c=pa(c,c.next),wl(r,t,e,i,o,s,0),wl(c,t,e,i,o,s,0);return}a=a.next}r=r.next}while(r!==n)}function zA(n,t,e,i){const o=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*i,c=s<r-1?t[s+1]*i:n.length,l=b3(n,a,c,i,!1),l===l.next&&(l.steiner=!0),o.push($A(l));for(o.sort(OA),s=0;s<o.length;s++)e=BA(o[s],e);return e}function OA(n,t){return n.x-t.x}function BA(n,t){const e=HA(n,t);if(!e)return t;const i=T3(e,n);return pa(i,i.next),pa(e,e.next)}function HA(n,t){let e=t,i=-1/0,o;const s=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>i&&(i=h,o=e.x<e.next.x?e:e.next,h===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,f;e=o;do s>=e.x&&e.x>=c&&s!==e.x&&lc(r<l?s:i,r,c,l,r<l?i:s,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(s-e.x),Sl(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&VA(o,e)))&&(o=e,u=f)),e=e.next;while(e!==a);return o}function VA(n,t){return Cn(n.prev,n,t.prev)<0&&Cn(t.next,n,n.next)<0}function GA(n,t,e,i){let o=n;do o.z===0&&(o.z=d1(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,WA(o)}function WA(n){let t,e,i,o,s,r,a,c,l=1;do{for(e=n,n=null,s=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(o=e,e=e.nextZ,a--):(o=i,i=i.nextZ,c--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;e=i}s.nextZ=null,l*=2}while(r>1);return n}function d1(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $A(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lc(n,t,e,i,o,s,r,a){return(o-r)*(t-a)>=(n-r)*(s-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(i-a)}function XA(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!qA(n,t)&&(Sl(n,t)&&Sl(t,n)&&YA(n,t)&&(Cn(n.prev,n,t.prev)||Cn(n,t.prev,t))||Ch(n,t)&&Cn(n.prev,n,n.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ch(n,t){return n.x===t.x&&n.y===t.y}function E3(n,t,e,i){const o=Ou(Cn(n,t,e)),s=Ou(Cn(n,t,i)),r=Ou(Cn(e,i,n)),a=Ou(Cn(e,i,t));return!!(o!==s&&r!==a||o===0&&zu(n,e,t)||s===0&&zu(n,i,t)||r===0&&zu(e,n,i)||a===0&&zu(e,t,i))}function zu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ou(n){return n>0?1:n<0?-1:0}function qA(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&E3(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Sl(n,t){return Cn(n.prev,n,n.next)<0?Cn(n,t,n.next)>=0&&Cn(n,n.prev,t)>=0:Cn(n,t,n.prev)<0||Cn(n,n.next,t)<0}function YA(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function T3(n,t){const e=new p1(n.i,n.x,n.y),i=new p1(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function fv(n,t,e,i){const o=new p1(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function p1(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function KA(n,t,e,i){let o=0;for(let s=t,r=e-i;s<e;s+=i)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}class Sr{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return Sr.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];hv(t),dv(i,t);let r=t.length;e.forEach(hv);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,dv(i,e[c]);const a=DA.triangulate(i,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function hv(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dv(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ri extends nn{constructor(t=new vi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const v=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:jA;let S,y=!1,H,P,U,F;v&&(S=v.getSpacedPoints(u),y=!0,h=!1,H=v.computeFrenetFrames(u,!1),P=new z,U=new z,F=new z),h||(m=0,d=0,g=0,_=0);const R=a.extractPoints(l);let b=R.shape;const k=R.holes;if(!Sr.isClockWise(b)){b=b.reverse();for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];Sr.isClockWise(N)&&(k[rt]=N.reverse())}}const B=Sr.triangulateShape(b,k),G=b;for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];b=b.concat(N)}function j(rt,dt,N){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(dt,N)}const X=b.length,at=B.length;function J(rt,dt,N){let Kt,pt,zt;const Et=rt.x-dt.x,oe=rt.y-dt.y,Ft=N.x-rt.x,D=N.y-rt.y,T=Et*Et+oe*oe,Z=Et*D-oe*Ft;if(Math.abs(Z)>Number.EPSILON){const it=Math.sqrt(T),ft=Math.sqrt(Ft*Ft+D*D),ot=dt.x-oe/it,Wt=dt.y+Et/it,Rt=N.x-D/ft,kt=N.y+Ft/ft,De=((Rt-ot)*D-(kt-Wt)*Ft)/(Et*D-oe*Ft);Kt=ot+Et*De-rt.x,pt=Wt+oe*De-rt.y;const xt=Kt*Kt+pt*pt;if(xt<=2)return new ct(Kt,pt);zt=Math.sqrt(xt/2)}else{let it=!1;Et>Number.EPSILON?Ft>Number.EPSILON&&(it=!0):Et<-Number.EPSILON?Ft<-Number.EPSILON&&(it=!0):Math.sign(oe)===Math.sign(D)&&(it=!0),it?(Kt=-oe,pt=Et,zt=Math.sqrt(T)):(Kt=Et,pt=oe,zt=Math.sqrt(T/2))}return new ct(Kt/zt,pt/zt)}const ut=[];for(let rt=0,dt=G.length,N=dt-1,Kt=rt+1;rt<dt;rt++,N++,Kt++)N===dt&&(N=0),Kt===dt&&(Kt=0),ut[rt]=J(G[rt],G[N],G[Kt]);const ht=[];let bt,Jt=ut.concat();for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];bt=[];for(let Kt=0,pt=N.length,zt=pt-1,Et=Kt+1;Kt<pt;Kt++,zt++,Et++)zt===pt&&(zt=0),Et===pt&&(Et=0),bt[Kt]=J(N[Kt],N[zt],N[Et]);ht.push(bt),Jt=Jt.concat(bt)}for(let rt=0;rt<m;rt++){const dt=rt/m,N=d*Math.cos(dt*Math.PI/2),Kt=g*Math.sin(dt*Math.PI/2)+_;for(let pt=0,zt=G.length;pt<zt;pt++){const Et=j(G[pt],ut[pt],Kt);_t(Et.x,Et.y,-N)}for(let pt=0,zt=k.length;pt<zt;pt++){const Et=k[pt];bt=ht[pt];for(let oe=0,Ft=Et.length;oe<Ft;oe++){const D=j(Et[oe],bt[oe],Kt);_t(D.x,D.y,-N)}}}const we=g+_;for(let rt=0;rt<X;rt++){const dt=h?j(b[rt],Jt[rt],we):b[rt];y?(U.copy(H.normals[0]).multiplyScalar(dt.x),P.copy(H.binormals[0]).multiplyScalar(dt.y),F.copy(S[0]).add(U).add(P),_t(F.x,F.y,F.z)):_t(dt.x,dt.y,0)}for(let rt=1;rt<=u;rt++)for(let dt=0;dt<X;dt++){const N=h?j(b[dt],Jt[dt],we):b[dt];y?(U.copy(H.normals[rt]).multiplyScalar(N.x),P.copy(H.binormals[rt]).multiplyScalar(N.y),F.copy(S[rt]).add(U).add(P),_t(F.x,F.y,F.z)):_t(N.x,N.y,f/u*rt)}for(let rt=m-1;rt>=0;rt--){const dt=rt/m,N=d*Math.cos(dt*Math.PI/2),Kt=g*Math.sin(dt*Math.PI/2)+_;for(let pt=0,zt=G.length;pt<zt;pt++){const Et=j(G[pt],ut[pt],Kt);_t(Et.x,Et.y,f+N)}for(let pt=0,zt=k.length;pt<zt;pt++){const Et=k[pt];bt=ht[pt];for(let oe=0,Ft=Et.length;oe<Ft;oe++){const D=j(Et[oe],bt[oe],Kt);y?_t(D.x,D.y+S[u-1].y,S[u-1].x+N):_t(D.x,D.y,f+N)}}}nt(),mt();function nt(){const rt=o.length/3;if(h){let dt=0,N=X*dt;for(let Kt=0;Kt<at;Kt++){const pt=B[Kt];te(pt[2]+N,pt[1]+N,pt[0]+N)}dt=u+m*2,N=X*dt;for(let Kt=0;Kt<at;Kt++){const pt=B[Kt];te(pt[0]+N,pt[1]+N,pt[2]+N)}}else{for(let dt=0;dt<at;dt++){const N=B[dt];te(N[2],N[1],N[0])}for(let dt=0;dt<at;dt++){const N=B[dt];te(N[0]+X*u,N[1]+X*u,N[2]+X*u)}}i.addGroup(rt,o.length/3-rt,0)}function mt(){const rt=o.length/3;let dt=0;Ut(G,dt),dt+=G.length;for(let N=0,Kt=k.length;N<Kt;N++){const pt=k[N];Ut(pt,dt),dt+=pt.length}i.addGroup(rt,o.length/3-rt,1)}function Ut(rt,dt){let N=rt.length;for(;--N>=0;){const Kt=N;let pt=N-1;pt<0&&(pt=rt.length-1);for(let zt=0,Et=u+m*2;zt<Et;zt++){const oe=X*zt,Ft=X*(zt+1),D=dt+Kt+oe,T=dt+pt+oe,Z=dt+pt+Ft,it=dt+Kt+Ft;Tt(D,T,Z,it)}}}function _t(rt,dt,N){c.push(rt),c.push(dt),c.push(N)}function te(rt,dt,N){Yt(rt),Yt(dt),Yt(N);const Kt=o.length/3,pt=w.generateTopUV(i,o,Kt-3,Kt-2,Kt-1);Re(pt[0]),Re(pt[1]),Re(pt[2])}function Tt(rt,dt,N,Kt){Yt(rt),Yt(dt),Yt(Kt),Yt(dt),Yt(N),Yt(Kt);const pt=o.length/3,zt=w.generateSideWallUV(i,o,pt-6,pt-3,pt-2,pt-1);Re(zt[0]),Re(zt[1]),Re(zt[3]),Re(zt[1]),Re(zt[2]),Re(zt[3])}function Yt(rt){o.push(c[rt*3+0]),o.push(c[rt*3+1]),o.push(c[rt*3+2])}function Re(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ZA(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new jf[o.type]().fromJSON(o)),new Ri(i,t.options)}}const jA={generateTopUV:function(n,t,e,i,o){const s=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[o*3],u=t[o*3+1];return[new ct(s,r),new ct(a,c),new ct(l,u)]},generateSideWallUV:function(n,t,e,i,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[o*3],d=t[o*3+1],g=t[o*3+2],_=t[s*3],m=t[s*3+1],v=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new ct(r,1-c),new ct(l,1-f),new ct(h,1-g),new ct(_,1-v)]:[new ct(a,1-c),new ct(u,1-f),new ct(d,1-g),new ct(m,1-v)]}};function ZA(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ph extends Hl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ph(t.radius,t.detail)}}class hs extends Hl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hs(t.radius,t.detail)}}class c0 extends nn{constructor(t=.5,e=1,i=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:r},i=Math.max(3,i),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let f=t;const h=(e-t)/o,d=new z,g=new ct;for(let _=0;_<=o;_++){for(let m=0;m<=i;m++){const v=s+m/i*r;d.x=f*Math.cos(v),d.y=f*Math.sin(v),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let _=0;_<o;_++){const m=_*(i+1);for(let v=0;v<i;v++){const w=v+m,S=w,y=w+i+1,H=w+i+2,P=w+1;a.push(S,y,P),a.push(y,H,P)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Lh extends nn{constructor(t=new vi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(s,3)),this.setAttribute("uv",new ie(r,2));function l(u){const f=o.length/3,h=u.extractPoints(e);let d=h.shape;const g=h.holes;Sr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,v=g.length;m<v;m++){const w=g[m];Sr.isClockWise(w)===!0&&(g[m]=w.reverse())}const _=Sr.triangulateShape(d,g);for(let m=0,v=g.length;m<v;m++){const w=g[m];d=d.concat(w)}for(let m=0,v=d.length;m<v;m++){const w=d[m];o.push(w.x,w.y,0),s.push(0,0,1),r.push(w.x,w.y)}for(let m=0,v=_.length;m<v;m++){const w=_[m],S=w[0]+f,y=w[1]+f,H=w[2]+f;i.push(S,y,H),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return JA(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];i.push(r)}return new Lh(i,t.curveSegments)}}function JA(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class wn extends nn{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new z,h=new z,d=[],g=[],_=[],m=[];for(let v=0;v<=i;v++){const w=[],S=v/i;let y=0;v===0&&r===0?y=.5/e:v===i&&c===Math.PI&&(y=-.5/e);for(let H=0;H<=e;H++){const P=H/e;f.x=-t*Math.cos(o+P*s)*Math.sin(r+S*a),f.y=t*Math.cos(r+S*a),f.z=t*Math.sin(o+P*s)*Math.sin(r+S*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(P+y,1-S),w.push(l++)}u.push(w)}for(let v=0;v<i;v++)for(let w=0;w<e;w++){const S=u[v][w+1],y=u[v][w],H=u[v+1][w],P=u[v+1][w+1];(v!==0||r>0)&&d.push(S,y,P),(v!==i-1||c<Math.PI)&&d.push(y,H,P)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class km extends Hl{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,o,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new km(t.radius,t.detail)}}class Ve extends nn{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let d=0;d<=i;d++)for(let g=0;g<=o;g++){const _=g/o*s,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/o),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=o;g++){const _=(o+1)*d+g-1,m=(o+1)*(d-1)+g-1,v=(o+1)*(d-1)+g,w=(o+1)*d+g;r.push(_,m,w),r.push(m,v,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ih extends nn{constructor(t=new w3(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new z,c=new z,l=new ct;let u=new z;const f=[],h=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function _(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),w(),v()}function m(S){u=t.getPointAt(S/e,u);const y=r.normals[S],H=r.binormals[S];for(let P=0;P<=o;P++){const U=P/o*Math.PI*2,F=Math.sin(U),R=-Math.cos(U);c.x=R*y.x+F*H.x,c.y=R*y.y+F*H.y,c.z=R*y.z+F*H.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function v(){for(let S=1;S<=e;S++)for(let y=1;y<=o;y++){const H=(o+1)*(S-1)+(y-1),P=(o+1)*S+(y-1),U=(o+1)*S+y,F=(o+1)*(S-1)+y;g.push(H,P,F),g.push(P,U,F)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=o;y++)l.x=S/e,l.y=y/o,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ih(new jf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class QA extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class wa extends r0{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=e3,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zm extends Nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class t6 extends zm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ld=new pe,pv=new z,mv=new z;class A3{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rm,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;pv.setFromMatrixPosition(t.matrixWorld),e.position.copy(pv),mv.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mv),e.updateMatrixWorld(),Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gv=new pe,b0=new z,Id=new z;class e6 extends A3{constructor(){super(new qi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),b0.setFromMatrixPosition(t.matrixWorld),i.position.copy(b0),Id.copy(i.position),Id.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Id),i.updateMatrixWorld(),o.makeTranslation(-b0.x,-b0.y,-b0.z),gv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gv)}}class Fs extends zm{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new e6}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class n6 extends A3{constructor(){super(new Cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i6 extends zm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new n6}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class o6 extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class s6{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vv();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vv(){return performance.now()}const xv=new pe;class R3{constructor(t,e,i=0,o=1/0){this.ray=new Tm(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new Am,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xv),this}intersectObject(t,e=!0,i=[]){return m1(t,this,i,e),i.sort(_v),i}intersectObjects(t,e=!0,i=[]){for(let o=0,s=t.length;o<s;o++)m1(t[o],this,i,e);return i.sort(_v),i}}function _v(n,t){return n.distance-t.distance}function m1(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)m1(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mm);const fe=n=>document.getElementById(n),I=(n=0,t=0,e=0)=>new z(n,t,e),Qt=(n,t,e)=>Math.min(e,Math.max(t,n)),W=(n,t,e)=>n+(t-n)*e,st=(n,t,e)=>(e=Qt((e-n)/(t-n),0,1),e*e*(3-2*e)),ne=(n,t,e,i)=>W(n,t,1-Math.exp(-e*i)),ma=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ti=(n,t,e,i)=>n+ma(t-n)*(1-Math.exp(-e*i));let ec=11;const Om=n=>ec=n,Xe=()=>{ec=ec+1831565813|0;let n=Math.imul(ec^ec>>>15,1|ec);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},V=(n,t)=>n+(t-n)*Xe(),ee=n=>n[Xe()*n.length|0],Lr=matchMedia("(prefers-reduced-motion:reduce)").matches,dn=n=>I((Math.random()-.5)*2*n,(Math.random()-.5)*2*n,(Math.random()-.5)*2*n),C3="vec3 normal = normalize( cross( fdx, fdy ) );",r6=`vec3 flatN = cross( fdx, fdy );
	float flatL = dot( flatN, flatN );
	vec3 normal = flatL > 1e-20 ? flatN * inversesqrt( flatL ) : normalize( vViewPosition );`,P3=he.normal_fragment_begin;P3.includes(C3)||console.error("flatNormal: three.js의 식이 바뀌어 고치지 못했다");he.normal_fragment_begin=P3.replace(C3,r6);const Ir=new St("#86735b"),a6=new St("#0d2150"),Dh=47,Uh=105,Oo=new xA({canvas:fe("c"),antialias:!1,powerPreference:"high-performance"});Oo.shadowMap.enabled=!0;Oo.shadowMap.type=gm;Oo.toneMapping=vm;Oo.toneMappingExposure=1.12;const vt=new _A;vt.fog=new Im(Ir.clone(),Dh,Uh);vt.background=null;const re=new qi(26,1,.5,600),c6=`
float paintHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float paintNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(paintHash(i),paintHash(i+vec3(1,0,0)),f.x),mix(paintHash(i+vec3(0,1,0)),paintHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(paintHash(i+vec3(0,0,1)),paintHash(i+vec3(1,0,1)),f.x),mix(paintHash(i+vec3(0,1,1)),paintHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`,Mv="varying vec3 vPaint;varying float vHigh;",l6=`vPaint=position;
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vHigh=(modelMatrix*w).y;}`,u6="vec3(.30,.235,.165)",f6="vec3(1.13,.93,.76)",h6="vec3(.50,.45,.46)",d6=`{
  float up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  float side=1.-smoothstep(.5,.8,abs(up));
  // 붓 자국: 옆면은 위아래로, 윗면은 비스듬히 길게 끈다
  vec3 st=mix(vec3(vPaint.x*.7+vPaint.z*.5,vPaint.y,vPaint.z*4.2-vPaint.x*2.6),vec3(vPaint.x*4.6,vPaint.y*.8,vPaint.z*4.6),side);
  float big=smoothstep(.2,.8,paintNoise(vPaint*.33+3.7)),brush=paintNoise(st+big*1.5);
  float patchy=big*.62+smoothstep(.25,.75,brush)*.38;
  vec3 c=diffuseColor.rgb;
  c*=mix(.84,1.13,patchy);
  c=mix(c,c*${f6},smoothstep(.55,.95,brush)*mix(.25,.9,big));
  c=mix(c,${u6},smoothstep(.55,.95,up)*mix(.12,.34,big)*uDust);
  float low=(1.-smoothstep(.2,.8,up))*smoothstep(1.5,-.1,vHigh+brush*.5);
  c=mix(c,c*${h6},low);
  c*=mix(.8,1.,smoothstep(-.7,.2,up)); // 아래를 보는 면은 더 어둡다
  // 가까이서만 보이는 붓결과 가는 실금. 멀어지면 사라져 화면이 자글거리지 않는다
  float close=1.-smoothstep(5.,12.,length(vViewPosition));
  if(close>0.){
    float hair=paintNoise(vPaint*vec3(3.1,1.3,2.7)+11.),turn=paintNoise(vPaint.zxy*vec3(1.7,3.3,1.2)+31.);
    float line=(1.-smoothstep(.0,.007,abs(hair-.5)))*smoothstep(.52,.66,brush)+(1.-smoothstep(.0,.006,abs(turn-.46)))*smoothstep(.55,.35,brush);
    float grain=paintNoise(mix(vPaint*vec3(16.,4.,44.),vPaint*vec3(44.,4.,44.),side))-.5;
    c*=1.+close*uFine*(line*.34+grain*.13);
    roughnessFactor-=close*uFine*line*.15;
  }
  diffuseColor.rgb=c;
  roughnessFactor=clamp(roughnessFactor+(patchy-.5)*.22,.08,1.);
}`;function p6(n,t=1,e=1){n.uniforms.uDust={value:t},n.uniforms.uFine={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Mv}`).replace("#include <project_vertex>",`#include <project_vertex>
${l6}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Mv}uniform float uDust,uFine;${c6}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${d6}`)}const Bm={value:1},E={mode:"title",time:0,slow:0,focus:0,shake:0,kick:I(),got:0,cp:I(0,0,4),wave:0,cin:0,wind:0,halt:!1,gateY:0,guideT:0,atk:0,dod:0,wakeT:0,zone:1,star:!1,scene:null,close:!1,area:null},Tf=[],no=(n,t)=>Tf.push({t:n,f:t});function m6(n){for(let t=Tf.length-1;t>=0;t--)(Tf[t].t-=n)<=0&&Tf.splice(t,1)[0].f()}const ro=.1,yv=.35,wv=2.5,g6=.5,v6=.8,x6=.04,_6=.2,M6=3,y6=8,L3=.02;function w6(n,t,e){const i=Math.max(t,e),o=new Float64Array(t*e),s=new Float64Array(i),r=new Int32Array(i),a=new Float64Array(i+1),c=(l,u,f)=>{for(let d=0;d<f;d++)s[d]=o[l+d*u];let h=0;r[0]=0,a[0]=-1/0,a[1]=1/0;for(let d=1;d<f;d++){const g=s[d]+d*d;let _=0;for(;;h--){const m=r[h];if(_=(g-s[m]-m*m)/(2*(d-m)),_>a[h])break}r[++h]=d,a[h]=_,a[h+1]=1/0}h=0;for(let d=0;d<f;d++){for(;a[h+1]<d;)h++;const g=r[h];o[l+d*u]=(d-g)*(d-g)+s[g]}};for(let l=0;l<o.length;l++)o[l]=n[l]?0:1e9;for(let l=0;l<e;l++)c(l*t,1,t);for(let l=0;l<t;l++)c(l,t,e);for(let l=0;l<o.length;l++)o[l]=Math.sqrt(o[l]);return o}function I3({box:[n,t,e,i],out:o=()=>-1,floor:s=null}){const r=Math.ceil((t-n)/ro),a=Math.ceil((i-e)/ro),c=new Uint8Array(r*a),l=[];let u=null,f=null;const h=O=>n+(O%r+.5)*ro,d=O=>e+(Math.floor(O/r)+.5)*ro,g=(O,B)=>{const G=Math.floor((O-n)/ro),j=Math.floor((B-e)/ro);return G<0||j<0||G>=r||j>=a?-1:j*r+G},_=()=>f??(f=Float32Array.from(c,(O,B)=>s?s(h(B),d(B)):0)),m=(O,B,G)=>{const j=g(O,G);j>=0&&!c[j]&&B>f[j]+yv&&B<f[j]+wv&&(c[j]=1)};function v(O,B,G){const j=O.distanceToSquared(B),X=B.distanceToSquared(G),at=G.distanceToSquared(O);X>=j&&X>=at?[O,B,G]=[B,G,O]:at>=j&&at>=X&&([O,B,G]=[G,O,B]);const J=O.distanceTo(B),ut=ro*.7;if(J<1e-6)return;const ht=Qt(((G.x-O.x)*(B.x-O.x)+(G.y-O.y)*(B.y-O.y)+(G.z-O.z)*(B.z-O.z))/J**2,0,1),bt=Math.hypot(G.x-W(O.x,B.x,ht),G.y-W(O.y,B.y,ht),G.z-W(O.z,B.z,ht)),Jt=Math.ceil(bt/ut);for(let we=0;we<=Jt;we++){const nt=Jt?we/Jt:0,mt=Math.ceil(J*(1-nt)/ut);for(let Ut=0;Ut<=mt;Ut++){const _t=mt?Ut/mt:0;m(W(W(O.x,B.x,_t),G.x,nt),W(W(O.y,B.y,_t),G.y,nt),W(W(O.z,B.z,_t),G.z,nt))}}}function w(O,B){_(),u=null;const G=O.attributes.position,j=O.index,X=j?j.count:G.count,at=[I(),I(),I()];for(let J=0;J+2<X;J+=3){at.forEach((Jt,we)=>{Jt.fromBufferAttribute(G,j?j.getX(J+we):J+we),B&&Jt.applyMatrix4(B)});const[ut,ht,bt]=at;Math.min(ut.x,ht.x,bt.x)>t||Math.max(ut.x,ht.x,bt.x)<n||Math.min(ut.z,ht.z,bt.z)>i||Math.max(ut.z,ht.z,bt.z)<e||!s&&(Math.max(ut.y,ht.y,bt.y)<yv||Math.min(ut.y,ht.y,bt.y)>wv)||v(ut,ht,bt)}}function S(O){O.updateWorldMatrix(!0,!0),O.traverse(B=>B.isMesh&&!B.isInstancedMesh&&w(B.geometry,B.matrixWorld))}const y=O=>{u=null;for(let B=0;B<c.length;B++)O(h(B),d(B))&&(c[B]=1)},H=(O,B,G)=>y((j,X)=>Math.hypot(j-O,X-B)<G),P=(O,B,G,j,X=0)=>{const at=Math.cos(X),J=Math.sin(X);y((ut,ht)=>{const bt=ut-O,Jt=ht-B;return Math.abs(bt*at-Jt*J)<G/2&&Math.abs(bt*J+Jt*at)<j/2})},U=O=>l.push(O);function F(){const O=v6/ro,B=g6/ro,G=r*a,j=new Uint8Array(G),X=Tt=>{for(let Yt=0;Yt<G;Yt++)j[Yt]=Tt(Yt)?1:0;return w6(j,r,a)},at=X(Tt=>c[Tt]||o(h(Tt),d(Tt))>0),J=X(Tt=>at[Tt]>=O),ut=X(Tt=>at[Tt]===0||J[Tt]>O),ht=new Int32Array(G),bt=new Int32Array(G);let Jt=0,we=0,nt=0;for(let Tt=0;Tt<G;Tt++){if(ht[Tt]||ut[Tt]<B)continue;let Yt=1;bt[0]=Tt,ht[Tt]=++nt;const Re=rt=>{ht[rt]||!(ut[rt]>=B)||(ht[rt]=nt,bt[Yt++]=rt)};for(let rt=0;rt<Yt;rt++){const dt=bt[rt],N=dt%r;N>0&&Re(dt-1),N<r-1&&Re(dt+1),dt>=r&&Re(dt-r),dt<G-r&&Re(dt+r)}Yt>we&&([we,Jt]=[Yt,nt])}const mt=X(Tt=>ht[Tt]===Jt),Ut=Tt=>mt[Tt]<B,_t=X(Tt=>!Ut(Tt)),te=X(Ut);u=new Float32Array(G);for(let Tt=0;Tt<G;Tt++)u[Tt]=(Ut(Tt)?_t[Tt]-.5:.5-te[Tt])*ro;R(1),R(r)}function R(O){const B=u.slice();for(let G=O;G<B.length-O;G++)u[G]=(B[G-O]+2*B[G]+B[G+O])/4}function b(O,B){u||F();const G=Qt((O-n)/ro-.5,0,r-1.001),j=Qt((B-e)/ro-.5,0,a-1.001),X=Math.floor(G),at=Math.floor(j),J=at*r+X,ut=Math.hypot(O-Qt(O,n,t),B-Qt(B,e,i));return W(W(u[J],u[J+1],G-X),W(u[J+r],u[J+r+1],G-X),j-at)-ut}function k(O,B){let G=1e9;for(const j of l)for(const X of j())G=Math.min(G,Math.hypot(O-X.x,B-X.z)-X.r);return G}return{shape:w,mesh:S,circle:H,box:P,mover:U,dist:b,moving:k}}function Sv(n,t,e){for(let o=0;o<y6;o++){const s=e-n(t.x,t.z);if(s<.001)return!0;const r=n(t.x+.06,t.z)-n(t.x-.06,t.z),a=n(t.x,t.z+.06)-n(t.x,t.z-.06),c=Math.hypot(r,a)||1;t.x+=r/c*s,t.z+=a/c*s}return e-n(t.x,t.z)<L3}const bv=new WeakMap;function Hm(n,t,e){e+=x6;let i=bv.get(t);i||bv.set(t,i={x:t.x,z:t.z});const o=t.x-i.x,s=t.z-i.z,r=Math.hypot(o,s);if(r>M6)Sv(n,t,e);else{const a=Math.max(1,Math.ceil(r/_6)),c=n(i.x,i.z)>e-L3;t.x=i.x,t.z=i.z;for(let l=0;l<a;l++){const{x:u,z:f}=t;if(t.x+=o/a,t.z+=s/a,!Sv(n,t,e)&&c){t.x=u,t.z=f;break}}}i.x=t.x,i.z=t.z}const Vm=[[0,5,6,0,-2,6.5],[0,-2,4.2,3,-16,4.2],[3,-17,8,3,-17,8],[3,-17,4,-3,-28,3.6],[-3,-28,3.5,-3,-41,3.5],[-3,-41,4,0,-53,4],[0,-53,10.5,0,-53,10.5],[0,-53,3.6,3,-74,3.6],[3,-74,7.2,3,-74,7.2]],pn=(n,t)=>{let e=1e9;for(const[i,o,s,r,a,c]of Vm){const l=r-i,u=a-o,f=l*l+u*u,h=f?Qt(((n-i)*l+(t-o)*u)/f,0,1):0;e=Math.min(e,Math.hypot(n-i-l*h,t-o-u*h)-W(s,c,h))}return e},Yi=(n,t)=>{const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Oc=(n,t)=>{const e=Math.floor(n),i=Math.floor(t),o=st(0,1,n-e),s=st(0,1,t-i);return W(W(Yi(e,i),Yi(e+1,i),o),W(Yi(e,i+1),Yi(e+1,i+1),o),s)},Fe=.42,Af=.84,zi=[-Math.sin(Fe),-Math.cos(Fe)],Vl=(n,t)=>{let e=9;for(let i=1;i<11;i+=1.4)e=Math.min(e,pn(n+zi[0]*i,t+zi[1]*i));return st(-1,6,e)},Ye=(n,t)=>{const e=pn(n,t);if(e<0)return-.08;const i=W(.16,1,Vl(n,t));return-.08+st(0,7,e)*(3+3.4*Oc(n*.16,t*.16))*i+st(.3,2,e)*.35*Oc(n*.9,t*.9)},Bu=2,Hu=(n,t,e)=>Vm.flatMap(i=>[i[n]+e*i[2],i[t]+e*i[5]]),Mo=I3({box:[Math.min(...Hu(0,3,-1))-Bu,Math.max(...Hu(0,3,1))+Bu,Math.min(...Hu(1,4,-1))-Bu,Math.max(...Hu(1,4,1))+Bu],out:pn}),E0={x:1.55,z:-64.6,yaw:-.14,thick:.42},S6=(n,t)=>E.gateY>-3?Math.abs((n-E0.x)*Math.sin(E0.yaw)+(t-E0.z)*Math.cos(E0.yaw))-E0.thick:1e9,D3=(n,t)=>Math.min(Mo.dist(n,t),S6(n,t)),b6=(n,t)=>Math.min(D3(n,t),Mo.moving(n,t)),U3=(n,t,e=!1)=>Hm(e?D3:b6,n,t),Mr={x:-40,z:-116,w:80,d:140},Jf=.5,Qf=12,E6="vec3(.42,.44,.52)",T6=.4,A6=7.5,R6="vec3(1.,.50,.17)",C6="vec3(1.,.20,.035)",Ev=.28,P6=[[-4.7,-.5,4.6,1],[-2.7,-13,4.4,1],[8.9,-21,4.6,.9],[-6.1,-34,4,.8],[-8.3,-49,4.8,1],[8.7,-56,4.8,1],[-3.1,-69.4,4.2,1],[8.7,-73,4.4,.9]],L6=[[-5.5,-61.5,7.5,1]],I6=[[-1.2,-13.8,3,.7],[-9.5,-19.5,5.5,1],[-3,-31.5,5.5,.8],[-13.2,-61,6.5,1],[1.55,-64.6,5.5,.8]],D6="vec3(1.,.82,.60)",U6="vec3(.62,.35,.70)",th=Mr.w/Jf,Gm=Mr.d/Jf,V0=new Uint8Array(th*Gm*4),Dd=(n,t,e)=>n.reduce((i,[o,s,r,a])=>{const c=Math.hypot(t-o,e-s)/r+(Oc(t*.9,e*.9)-.5)*.22;return i+a*(1-st(.05,1,c))**1.4},0);for(let n=0;n<Gm;n++)for(let t=0;t<th;t++){const e=Mr.x+(t+.5)*Jf,i=Mr.z+(n+.5)*Jf,o=(n*th+t)*4;V0[o]=Qt((pn(e,i)+Qf)/(Qf*2)*255,0,255),V0[o+1]=Qt(Dd(P6,e,i)*255,0,255),V0[o+2]=Qt(Dd(L6,e,i)*255,0,255),V0[o+3]=Qt(Dd(I6,e,i)*255,0,255)}const eh=new Rh(V0,th,Gm);eh.magFilter=eh.minFilter=po;eh.needsUpdate=!0;const bs=32,dr=4,N3=new Uint8Array((bs*dr)**2);for(let n=0;n<bs*dr;n++)for(let t=0;t<bs*dr;t++){const e=t/dr,i=n/dr,o=Math.floor(e),s=Math.floor(i),r=st(0,1,e-o),a=st(0,1,i-s),c=(u,f)=>Yi(u%bs+.5,f%bs+.5),l=(c(o,s)*(1-r)+c(o+1,s)*r)*(1-a)+(c(o,s+1)*(1-r)+c(o+1,s+1)*r)*a;N3[n*bs*dr+t]=l*255}const ga=new Rh(N3,bs*dr,bs*dr,Bl);ga.wrapS=ga.wrapT=Xf;ga.magFilter=po;ga.minFilter=_r;ga.generateMipmaps=!0;ga.needsUpdate=!0;const Wm={uPlace:{value:eh},uGrain:{value:ga},uPlaceT:{value:0},uLamp:{value:1},uSink:{value:1},uFineOn:Bm,uHero:{value:new z}},N6=`uniform sampler2D uPlace,uGrain;uniform float uPlaceT,uLamp,uSink,uFineOn;uniform vec3 uHero;varying vec3 vPlace;
vec4 placeAt(vec2 p){return texture2D(uPlace,(p-vec2(${Mr.x.toFixed(1)},${Mr.z.toFixed(1)}))/vec2(${Mr.w.toFixed(1)},${Mr.d.toFixed(1)}));}
float grainAt(vec2 p){return texture2D(uGrain,p/${bs}.).r;} // 0~1의 부드러운 얼룩. 한 칸이 1미터다
float placeIn(vec2 p){return step(-300.,p.y)*step(p.y,40.);}`,F6=`if(placeIn(vPlace.xz)>.5){
  vec4 q=placeAt(vPlace.xz);
  float s=q.r*${(Qf*2).toFixed(1)}-${Qf.toFixed(1)};
  if(uFineOn>.5){
  vec2 w=vPlace.xz*.085+vec2(uPlaceT*.045,uPlaceT*.02);
  float veil=smoothstep(.42,.72,grainAt(w)*.68+grainAt(w*2.7+4.-uPlaceT*.03)*.32);
  outgoingLight*=1.-veil*${Ev.toFixed(2)};
  }else outgoingLight*=${(1-Ev*.4).toFixed(2)}; // 최저 품질에서는 흐르지 않는다
  outgoingLight*=mix(vec3(1.),${E6},smoothstep(${T6.toFixed(1)},${A6.toFixed(1)},s)*uSink*(1.-.8*q.a));
  float face=.35+.65*saturate(dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float low=1.-smoothstep(1.2,4.6,vPlace.y);
  outgoingLight+=diffuseColor.rgb*(${R6}*q.g*1.5+${C6}*q.b*1.3)*face*low*uLamp;
  outgoingLight+=diffuseColor.rgb*${D6}*(q.a*uLamp*smoothstep(.4,2.2,vPlace.y)*(.25+1.5*saturate(dot(normal,(viewMatrix*vec4(${U6},0.)).xyz))));
}`;function k6(n){Object.assign(n.uniforms,Wm),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;`).replace("#include <project_vertex>",`#include <project_vertex>
      {vec4 w=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      vPlace=(modelMatrix*w).xyz;}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${N6}`).replace("#include <opaque_fragment>",`${F6}
#include <opaque_fragment>`)}const l0={value:new St("#ffcf96")},u0={value:.75},$m={value:new St(1,1,1)},Sa={value:0},Xm={value:0},qm={value:1.5},g1="vec3(.93,.91,.87)";function In({each:n=null,dust:t=1,fine:e=1,edge:i=null,edgeS:o={value:1.5},place:s=!1,lift:r=null,...a}={}){const c=new wa({flatShading:!0,vertexColors:!0,roughness:.62,metalness:.22,...a});return c.onBeforeCompile=l=>{n==null||n.patch(l),p6(l,t,e),l.uniforms.uRim=i?{value:new St(i)}:l0,l.uniforms.uShade=$m,r&&(l.uniforms.uLift=r),l.uniforms.uRimS=i?o:u0,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimS;uniform vec3 uShade;uniform float uLift;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=uShade;`).replace("#include <opaque_fragment>",`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      float up=smoothstep(-.1,.9,dot(normal,(viewMatrix*vec4(-.45,.75,-.48,0.)).xyz));
      outgoingLight+=uRim*fr*uRimS*(.25+up);
      ${r?z6:""}
      #include <opaque_fragment>`),s&&k6(l)},c.customProgramCacheKey=()=>`iron${(n==null?void 0:n.key)??""}${s?" place":""}${r?" lift":""}`,c}const z6=`float crown=smoothstep(.05,.8,dot(normal,(viewMatrix*vec4(-.2,.95,-.1,0.)).xyz));
      float line=smoothstep(.45,.85,1.-saturate(dot(normal,normalize(vViewPosition))));
      outgoingLight+=uLift*(diffuseColor.rgb*${g1}*(.16+1.05*crown)+${g1}*line*(.05+.2*crown));`,Gl=In({place:!0}),Bc=In({side:Me,place:!0}),uo={x:-15,z:-85,w:32,d:101},nh=28,T0=2.3,F3=Math.PI*2,O6=12,B6=34,H6=40,V6=[[4.6,.4],[1.2,-11.4],[-5.2,-39.2],[-5.4,-58.6],[5.6,-70]],G6=-8,W6="vec3(4.6,1.5,.30)",Hc=document.createElement("canvas");Hc.width=uo.w*nh;Hc.height=uo.d*nh;const fn=Hc.getContext("2d");fn.fillStyle="#000";fn.fillRect(0,0,Hc.width,Hc.height);fn.scale(nh,nh);fn.translate(15,85);fn.globalCompositeOperation="lighter";fn.lineCap="round";let Tv=0;const Tn=(n=0,t=1)=>n+(t-n)*Yi(++Tv*.37,Tv*1.13),ol=(n,t,e,i)=>`rgba(${n*255},${t*255},${e*255},${i})`;function El(n,t,e,i,o=1,s=1,r=0){fn.save(),fn.translate(n,t),fn.rotate(r),fn.scale(1,s);const a=fn.createRadialGradient(0,0,0,0,0,e);a.addColorStop(0,ol(...i,o)),a.addColorStop(.55,ol(...i,o*.6)),a.addColorStop(1,ol(...i,0)),fn.fillStyle=a,fn.fillRect(-e,-e,e*2,e*2),fn.restore()}function Ud(n,t){for(let e=0;e<60;e++){const i=Tn(uo.x,uo.x+uo.w),o=Tn(uo.z+2,uo.z+uo.d-3),s=pn(i,o);if(s<t&&s>n)return[i,o]}return null}function $6(n,t,e){const i=Tn(0,F3);for(let o=0,s=4+Tn(0,4);o<s;o++){const r=Tn(-1,1)*e*1.2;El(n+Math.cos(i)*r+Tn(-.3,.3)*e,t+Math.sin(i)*r+Tn(-.3,.3)*e,e*Tn(.5,1),[0,1,0],.62,Tn(.6,1),i)}El(n,t,e*2.1,[1,0,0],.3)}function X6(n,t){for(const e of[-.42,.42]){let i=0;for(const[o,s,,r,a]of Vm){const c=Math.hypot(r-o,a-s);if(c<.1)continue;const l=(r-o)/c,u=(a-s)/c,f=Math.atan2(u,l);for(let h=0;h<c;h+=.2,i+=.2){const d=Math.sin(i*.21+n*3)*.7+n+e;Math.sin(i*.37+n*7)<-.45||(fn.save(),fn.translate(o+l*h-u*d,s+u*h+l*d),fn.rotate(f+Math.cos(i*.21+n*3)*.15),fn.fillStyle=ol(1,0,0,t*Tn(.5,1)),fn.fillRect(-.045,-.15,.1,.3),fn.restore())}}}}function q6(n,t){const e=Tn(0,F3),i=Tn(1.2,4),o=Tn(-.5,.5);for(let s=0,r=2+Tn(0,4);s<r;s++){const a=Tn(-.35,.35),c=Tn(0,.5);fn.strokeStyle=ol(0,0,1,Tn(.35,.9)),fn.lineWidth=Tn(.02,.055),fn.beginPath();const l=u=>[n+Math.cos(e+o*u)*i*u-Math.sin(e)*a,t+Math.sin(e+o*u)*i*u+Math.cos(e)*a];fn.moveTo(...l(c*.5)),fn.quadraticCurveTo(...l(.5),...l(1-c*.6)),fn.stroke()}}{for(const[n,t]of[[-1.1,.5],[.9,.42],[.1,.3]])X6(n,t);for(let n=0;n<H6;n++){const t=Ud(-9,.4);t&&El(...t,Tn(.7,2.4),[1,0,0],Tn(.2,.55),Tn(.5,1),Tn(0,3))}for(let n=0;n<B6;n++){const t=Ud(-10,-.6);t&&q6(...t)}for(let n=0;n<O6;n++){const t=Ud(n%4?-2.6:-7,-.3);t&&t[1]<G6&&$6(...t,Tn(.45,1.15))}}const Nh=new x3(Hc);Nh.flipY=!1;Nh.anisotropy=4;function Y6(n,t,e){const[i,o]=V6.reduce((a,c)=>Math.hypot(c[0]-n,c[1]-t)<Math.hypot(a[0]-n,a[1]-t)?c:a),s=Math.hypot(i-n,o-t)||1,r=Math.min(s,.5+e)/s;El(i+(n-i)*r,o+(t-o)*r,e*2.2,[1,0,0],.38,.45,0),El(i+(n-i)*r,o+(t-o)*r,e*1.1,[1,0,0],.25,.6,0),Nh.needsUpdate=!0}const K6="uniform sampler2D uDecal;",j6=`if(vPlace.z<20.&&vPlace.y<.3){
  vec2 p=vPlace.xz;
  vec4 d=texture2D(uDecal,(p-vec2(${uo.x.toFixed(1)},${uo.z.toFixed(1)}))/vec2(${uo.w.toFixed(1)},${uo.d.toFixed(1)}));
  float up=smoothstep(.6,.9,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float fine=grainAt(p*3.1),grit=.5,wide=.5;
  if(uFineOn>.5){grit=grainAt(p*11.+5.);wide=grainAt(p*.45+9.);}
  float s=placeAt(p).r*24.-12.;
  // 판마다 조금씩 다른 밝기, 이음매에 낀 때
  float row=floor((p.y+84.)/${T0}+.5);
  vec2 cell=vec2(fract((p.x+16.-mod(row,2.)*${T0/2})/${T0}+.5),fract((p.y+84.)/${T0}+.5));
  vec2 e2=min(cell,1.-cell)*${T0};
  float seam=min(e2.x,e2.y);
  float grime=(1.-smoothstep(.03,.16+.34*fine,seam))*.34;
  grime+=smoothstep(.45,.85,wide*.75+fine*.25)*.22; // 넓게 밴 얼룩
  grime+=smoothstep(.10,.95,d.r*(.45+.8*fine)+.10*(1.-smoothstep(0.,.3,seam))*d.r)*.62;
  // 길 가장자리로 갈수록 쌓인 흙과 재
  float drift=smoothstep(-1.7,.1,s+(fine-.5)*1.7+(wide-.5)*1.4);
  vec3 c=diffuseColor.rgb;
  c=mix(c,c*vec3(.44,.39,.40),saturate(grime)*up);
  c=mix(c,vec3(.115,.088,.066)*(.75+.5*grit),drift*.72*up);
  // 쓸려서 벗겨진 줄과 많이 밟아 닳은 가운데
  c=mix(c,c*1.55+.02,smoothstep(.22,.6,d.b*(.4+grit))*.6*up);
  c*=1.26+.32*(1.-smoothstep(-5.,-1.5,s))*(1.-grime)*up;
  c*=.965+.07*grit;
  // 젖은 자리: 둘레는 짙게 배고 안쪽은 물이 고였다
  float wet=d.g+(fine-.5)*.3+d.g*.22*(1.-smoothstep(0.,.35,seam)); // 이음매를 따라 스민다
  float damp=smoothstep(.10,.42,wet)*up;
  water=smoothstep(.42,.52,wet)*up;
  c*=mix(vec3(1.),vec3(.50,.47,.50),damp);
  c=mix(c,vec3(.045,.038,.036),water*.72);
  // 주인공 둘레가 조금 밝아 어디 서 있는지 보인다
  vec3 halo=${W6};
  c*=.88+(.12+halo.z)*uHero.z*smoothstep(halo.x,halo.y,distance(p,uHero.xy));
  diffuseColor.rgb=c;
  rimWet=smoothstep(.36,.41,wet)*(1.-smoothstep(.42,.47,wet))*up;
  roughnessFactor=mix(mix(.86,.55,damp),.27,water);
}`,Z6=`if(water>.01){
  vec2 r=vPlace.xz+normalize(vViewPosition).xy*2.;
  float cloud=smoothstep(.3,.72,grainAt(vec2(r.x*.55+uPlaceT*.05,r.y*1.1-uPlaceT*.02)));
  // 해가 그대로 비치면 흰 종이처럼 뜨므로 구름결만큼만 남긴다
  outgoingLight=mix(outgoingLight,min(outgoingLight,vec3(.46,.29,.15)*(.06+cloud*cloud)),water);
  outgoingLight+=rimWet*fogColor*.10;
  outgoingLight+=water*fogColor*vec3(1.2,.95,.72)*(.03+.36*cloud*cloud);
}`,J6=n=>{n.uniforms.uDecal={value:Nh},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${K6}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float water=0.,rimWet=0.;
${j6}`).replace("#include <opaque_fragment>",`${Z6}
#include <opaque_fragment>`)},k3=In({dust:.35,metalness:.05,place:!0,each:{key:"floor",patch:J6}});function Dr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},r={},a=n[0].morphTargetsRelative,c=new nn;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(f)}for(const u in s){const f=Av(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<r[u].length;++_)d.push(r[u][_][h]);const g=Av(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Av(n){let t,e,i,o=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),a=new Hn(r,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<e;g++){const _=u.getComponent(h,g);a.setComponent(h+f,g,_)}}else r.set(u.array,c);c+=u.count*e}return o!==void 0&&(a.gpuType=o),a}const A=(n,t,e,i=.05)=>{i=Math.min(i,n/3,t/3,e/3);const o=new vi,s=n/2-i,r=t/2-i;o.moveTo(-s,-r),o.lineTo(s,-r),o.lineTo(s,r),o.lineTo(-s,r);const a=new Ri(o,{depth:e-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1});return a.translate(0,0,-e/2+i),a},Pn=(n,t=10)=>new Fm(n.map(e=>new ct(e[0],e[1])),t),rn=(n,t,e=9)=>Pn([[n*.78,-t/2],[n*1.18,-t/2],[n*1.18,-t/2+.12],[n,-t/2+.14],[n,t/2-.14],[n*1.18,t/2-.12],[n*1.18,t/2],[n*.78,t/2],[n*.78,-t/2]],e),Ec=(n,t)=>Pn([[0,-t/2],[n,-t/2],[n,-t*.2],[n*1.06,-t*.17],[n,-t*.14],[n,t*.14],[n*1.06,t*.17],[n,t*.2],[n,t/2],[n*.9,t/2],[n*.9,t/2-.06],[0,t/2-.06]],11),z3=n=>{const t=new vi;[[-.3,-.35],[.3,-.35],[.3,-.24],[.07,-.24],[.07,.24],[.3,.24],[.3,.35],[-.3,.35],[-.3,.24],[-.07,.24],[-.07,-.24],[-.3,-.24]].forEach((i,o)=>o?t.lineTo(...i):t.moveTo(...i));const e=new Ri(t,{depth:n,bevelEnabled:!1});return e.translate(0,0,-n/2),e},Ym=(n,t,e,i=28)=>{const o=new vi;o.absarc(0,0,n,0,Math.PI*2);const s=new Zf;s.absarc(0,0,t,0,Math.PI*2,!0),o.holes.push(s);const r=.035,a=new Ri(o,{depth:e-2*r,curveSegments:i,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:1});return a.translate(0,0,-e/2+r),a},p=(n,t,e,i=0,o=0,s=0,r=1)=>new pe().compose(I(n,t,e),new Vn().setFromEuler(new $n(i,o,s)),typeof r=="number"?I(r,r,r):r),Vu=new St;function L(n,t,e,i=0,o=.09){n=n.index?n.toNonIndexed():n.clone(),e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);Vu.set(t);const a=1+V(-o,o);for(let c=0;c<s.count;c+=3){const l=a*(1+V(-.05,.05));for(let u=0;u<3;u++){const f=s.getY(c+u),h=l*(i?W(.34,1,st(-.2,i,f)):1);r.set([Vu.r*h,Vu.g*h,Vu.b*h],(c+u)*3)}}return n.setAttribute("color",new Hn(r,3)),n}const wt=(n,t=Gl)=>{const e=new Gt(n.length>1?Dr(n):n[0],t);return e.castShadow=e.receiveShadow=!0,e},x={k0:"#1d1915",k1:"#2c2620",k2:"#40372e",k3:"#5b4e40",r0:"#542d1c",r1:"#74432b",r2:"#8a5536",b0:"#7a5b2c",b1:"#a67c3a",s:"#c9bda6",g0:"#4c443b",g1:"#5a5045"},io=(n,t,e)=>{const i=e.clone().sub(t),o=i.length()||.01;n.position.copy(t).addScaledVector(i,.5),n.quaternion.setFromUnitVectors(n.up0,i.divideScalar(o)),n.scale.set(1,o,1)},Q6=[{z:-8,big:["#5a3526","#4d3a2e","#44332a"],rust:"#7d4327",dirt:"#38302b",tile:["#6b5d50","#66594c"]},{z:-25,big:["#4b4a40","#403f37","#56503f"],rust:"#70422a",dirt:"#37322a",tile:["#6b6353","#645b4b"]},{z:-43,big:["#50302a","#3b2b28","#472d27"],rust:"#7a3524",dirt:"#332622",tile:["#665044","#5e4a3f"]},{z:-65,big:["#35302e","#2c2726","#423630"],rust:"#6e3d26",dirt:"#2d2624",tile:["#696056","#61584e"]},{z:-999,big:["#62584a","#554c40","#6c6150"],rust:"#74482f",dirt:"#433a30",tile:["#7a6c59","#726451"]}],tR=7,Tl=(n,t)=>Q6.find(e=>t+(Oc(n*.12+40,t*.12)-.5)*tR>e.z),O3=n=>1.06-.34*st(-2.6,.4,n);function Km(n,t){return[1,3,5].map(e=>Math.min(255,Math.round(parseInt(n.slice(e,e+2),16)*t)).toString(16).padStart(2,"0")).join("")}const G0=2.3,eR=.02,nR=.2,iR=.9,oR=.05;function sR(n){const t=n.attributes.position,e=n.attributes.color,i=new St;for(let o=0;o<t.count;o+=3){const s=t.getX(o),r=t.getZ(o);i.set(Tl(s,r).dirt).multiplyScalar(.9+.2*Yi(s,r));for(let a=0;a<3;a++)e.setXYZ(o+a,i.r,i.g,i.b)}}const B3=[];{const n=[],r=[],a=(d,g)=>{const _=-36+d*1.06+(Yi(d,g)-.5)*.5,m=-114+g*1.06+(Yi(g,d)-.5)*.5;return[_,Ye(_,m),m]};for(let d=0;d<74;d++)for(let g=0;g<142;g++){const _=a(d,g),m=a(d+1,g),v=a(d,g+1),w=a(d+1,g+1);r.push(..._,...v,...m,...m,...v,...w)}const c=new nn;c.setAttribute("position",new ie(r,3)),c.setAttribute("uv",new ie(new Float32Array(r.length/3*2),2));const l=L(c,"#fff",null,0,0);sR(l);const u=wt([l]);u.castShadow=!1,vt.add(u);let f=0;for(let d=-84;d<13;d+=G0,f++)for(let g=-16+f%2*G0*.5;g<18;g+=G0){const _=pn(g,d);if(_>.6)continue;const m=G0-.07,v=st(-2.5,.5,_),w=Tl(g,d),S=Yi(Math.round(g*9)+.5,Math.round(d*9)+.5),y=W(eR,nR,st(-4,-.5,_)),H="#"+Km(w.tile[0],O3(_)*(Yi(d,g)<.06?iR:1-oR*(S*97%1)));if(S<y){B3.push({x:g,z:d,c:H,k:S/y});continue}const P=p(g,-.05-v*.02,d,V(-.01,.01)*(1+v*3),V(-.012,.012)*(1+v*4),V(-.01,.01)*(1+v*3));if(Yi(g,d)<.3)for(const U of[-1,1])n.push(L(A(m/2-.03,.12,m,.035),H,P.clone().multiply(p(U*m/4,0,0)),0,.05));else n.push(L(A(m,.12,m,.035),H,P,0,.05));if(Yi(d+3,g)<.22)for(const U of[-1,1])for(const F of[-1,1])n.push(L(new q(.05,.07,.05,6,1),x.k2,p(g+U*m*.42,.03,d+F*m*.42)))}const h=wt(n,k3);h.castShadow=!1,vt.add(h)}const rR=.26,aR=13,cR=6,lR=.18,H3=[[0,.8],[0,1.6],[0,2.5],[-.5,1.5],[.5,1.5]],uR=3.2,uc=64,sl=new Rh(new Uint8Array(uc*uc),uc,uc,Bl);sl.needsUpdate=!0;const fR={value:sl};function hR(n){n.uniforms.uGone=fR,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float oid;uniform sampler2D uGone;`).replace("#include <project_vertex>",`#include <project_vertex>
      int id=int(oid+.5);if(texelFetch(uGone,ivec2(id%${uc},id/${uc}),0).r>.5)gl_Position=vec4(2.,2.,2.,1.);`)}const dR=new en({colorWrite:!1,transparent:!0,side:Me,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function pR(n){const t=n.clone();return t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,t.transparent=!0,t.forceSinglePass=!0,t}const ih=[],jm=()=>{const n={id:ih.length,parts:[],extra:[],a:1,hold:0,ball:new Ks};return ih.push(n),n};function V3(n,t,e=!0){const i={o:t,solid:t.material,order:t.renderOrder,ghost:null,depth:null};(e?n.parts:n.extra).push(i)}function wi(n,t){const e=t??jm();return n.traverse(i=>i.isMesh&&V3(e,i,!t)),e}function mR(n,t,e,i,o){const s=new nn;for(const l in t.attributes)s.setAttribute(l,t.attributes[l]);s.setDrawRange(e,i);const r=new Nr,a=I();for(let l=e;l<e+i;l++)r.expandByPoint(a.fromBufferAttribute(t.attributes.position,l));s.boundingBox=r,s.boundingSphere=r.getBoundingSphere(new Ks);const c=new Gt(s,o);c.receiveShadow=!0,c.userData.lone=!0,V3(n,c)}function v1(n,t){const e=t<.995,{o:i}=n;i.userData.lone&&(e&&!i.parent&&vt.add(i),!e&&i.parent&&vt.remove(i)),e&&!n.ghost&&(n.ghost=pR(n.solid),i.isInstancedMesh||(n.depth=new Gt(i.geometry,dR),n.depth.renderOrder=20,i.add(n.depth))),n.depth&&(n.depth.visible=e),i.material=e?n.ghost:n.solid,i.renderOrder=e?21:n.order,e&&(n.ghost.opacity=t,n.ghost.color.copy(n.solid.color),n.solid.emissive&&n.ghost.emissive.copy(n.solid.emissive))}const Nd=new R3,rl=I(),x1=I(),_1=I(),Rv=I(),Cv=I(),Gu=new Ks,Fd=[],M1=H3.map(()=>({d:I(),far:0}));function gR(n){const{o:t}=n;t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),Gu.copy(t.geometry.boundingSphere),t.userData.lone||Gu.applyMatrix4(t.matrixWorld);const e=Math.max(0,Math.min(x1.length(),Cv.copy(Gu.center).sub(rl).dot(_1)));if(Cv.addScaledVector(_1,-e).length()>Gu.radius+uR)return!1;for(const i of M1)if(Nd.set(rl,i.d),Nd.far=i.far,Fd.length=0,t.raycast(Nd,Fd),Fd.length)return!0;return!1}let Rf=0;function vR(){const n=e=>e.o.userData.lone,t=ih.flatMap(e=>e.parts);for(const e of[t.find(n),t.find(i=>!n(i))])if(e){v1(e,Rf?1:.98);for(const i of[e.o,e.depth])i&&(i.frustumCulled=!!Rf)}Rf++}function xR(n,t){Rf<2&&vR();const e=E.mode==="play"||E.mode==="wake";e&&(rl.copy(re.position),Rv.setFromMatrixColumn(re.matrixWorld,0),x1.copy(n).setY(n.y+1.5).sub(rl),_1.copy(x1).normalize(),H3.forEach(([o,s],r)=>{const{d:a}=M1[r];a.copy(n).addScaledVector(Rv,o),a.y+=s,a.sub(rl),M1[r].far=a.length()-.5,a.normalize()}));let i=!1;for(const o of ih){e&&o.parts.some(gR)?o.hold=lR:o.hold-=t;const s=e&&o.hold>0?rR:1;if(o.a===s)continue;o.a=ne(o.a,s,s<1?aR:cR,t),Math.abs(o.a-s)<.006&&(o.a=s);for(const a of o.parts)v1(a,o.a);for(const a of o.extra)v1(a,o.a);const r=o.a<.995?255:0;sl.image.data[o.id]!==r&&(sl.image.data[o.id]=r,i=!0)}i&&(sl.needsUpdate=!0)}const _R=26,MR=In({roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-4}),yR=In({side:Me,place:!0,each:{key:"tall",patch:hR}}),wR={tall:yR,floor:k3,oil:MR},ea={};let y1=null;function Zm(n,t,e,i){var s;e&&(t=e.z??(e.z=t));const o=ea[s=`${n} ${Math.floor(t/_R)}`]??(ea[s]=new Map);o.has(e)||o.set(e,[]),o.get(e).push(...i)}const G3=n=>n==="tall"?y1??jm():null,sn=(n,t,...e)=>Zm(n,t,G3(n),e),SR=(n,t,...e)=>Zm("tall",t,n,e);function Ps(n){const t=y1=jm();return n(),y1=null,t}function bR(){for(const n in ea){const t=n.split(" ")[0],e=wt([...ea[n].values()].flat(),wR[t]);if(e.castShadow=t==="tall",t==="tall"){const i=new Float32Array(e.geometry.attributes.position.count);e.geometry.setAttribute("oid",new Hn(i,1));let o=0;for(const[s,r]of ea[n]){const a=r.reduce((c,l)=>c+l.attributes.position.count,0);i.fill(s.id,o,o+a),mR(s,e.geometry,o,a,Bc),o+=a}}t!=="oil"&&Mo.shape(e.geometry),vt.add(e),delete ea[n]}}const _o=(n,t,e,i=0,o=0,s=0,r=1)=>new pe().compose(I(n,t,e),new Vn().setFromEuler(new $n(-o,i,s,"YXZ")),I(r,r,r)),ER=I(0,1,0),Pt=(n,t,e,i=4,o=e)=>{const s=I(t[0]-n[0],t[1]-n[1],t[2]-n[2]),r=s.length(),a=new q(o,e,r,i);return a.applyQuaternion(new Vn().setFromUnitVectors(ER,s.divideScalar(r))),a.translate((n[0]+t[0])/2,(n[1]+t[1])/2,(n[2]+t[2])/2),a},ni=(n,t,e,i=G3(n))=>(o,s,r,a=0)=>Zm(n,t,i,[L(o,s,r?e.clone().multiply(r):e,a)]);function cs(n,t,e){for(let o=0;o<30;o++){const s=pn(n,t)-e,r=(pn(n+.05,t)-pn(n-.05,t))/(2*.05),a=(pn(n,t+.05)-pn(n,t-.05))/(2*.05);if(Math.abs(s)<.02)break;n-=r*s*.8,t-=a*s*.8}return[n,t]}const fc="#15110f",Ii=Math.PI/2,Wu=()=>new q(.045,.06,.06,5,1),Cf=(n,t,e=12)=>new q(n,n,t,e,1,!0),Gi=(n,t,e=12)=>new q(n,n,t,e),Pv={box(n,t,e){const i=V(2.6,3.4),o=V(1.3,1.8),s=V(1.5,1.9);n(A(i-.12,o-.1,s-.12,.03),t,p(0,o/2,0));for(const a of[.07,o-.07])for(const c of[-1,1])n(A(i,.16,.16,.03),e,p(0,a,c*(s-.14)/2));for(const a of[-1,1]){for(const c of[-1,1])n(A(.17,o,.17,.03),e,p(a*(i-.15)/2,o/2,c*(s-.15)/2));n(A(.14,.15,s,.03),e,p(a*(i-.12)/2,o-.07,0))}const r=Math.round(i/.42);for(let a=1;a<r;a++)for(const c of[-1,1])n(A(.15,o-.3,.1,.03),t,p(-i/2+a*i/r,o/2,c*(s/2-.05)));for(const a of[-1,1])n(A(.07,o-.3,.06,.015),e,p(i/2-.02,o/2,a*.14))},tank(n,t,e){const i=V(.8,1.15),o=V(2.6,3.4),s=p(0,i*.82,0,0,0,Ii),r=(a,c,l)=>n(a,c,l?s.clone().multiply(l):s);r(Pn([[i*.9,-o/2+.1],[i*.92,-o/2],[i,-o/2],[i,o/2],[i*.72,o/2+i*.26],[i*.3,o/2+i*.36],[0,o/2+i*.36]],14),t),r(new Pr(i*.95,14),fc,p(0,-o/2+.06,0,Ii));for(const a of[-o/2+.12,0,o/2-.05])r(Gi(i*1.05,.16,14),e,p(0,a,0));r(Gi(i*.34,.16,8),e,p(0,o/2+i*.34,0)),r(Cf(i*.22,.6,8),t,p(0,o*.2,-i-.2,Ii)),r(Gi(i*.32,.1,8),e,p(0,o*.2,-i-.45,Ii));for(let a=0;a<7;a++)for(const c of[-o/2+.12,0])r(Wu(),x.b0,p(Math.cos(a*.9)*i*1.06,c,Math.sin(a*.9)*i*1.06,Ii,0,Ii-a*.9))},duct(n,t,e){const i=V(.42,.62),o=V(3,4.2),s=p(0,i,0,0,0,Ii),r=(a,c,l)=>n(a,c,l?s.clone().multiply(l):s);r(Cf(i,o),t);for(const a of[-1,1]){r(Pn([[i*.86,-.08],[i*1.28,-.08],[i*1.28,.08],[i*.86,.08]],12),e,p(0,a*o/2,0)),r(new Pr(i*.95,12),fc,p(0,a*(o/2-.05),0,-a*Ii));for(let c=0;c<6;c++)r(Wu(),x.b0,p(Math.cos(c*1.047)*i*1.12,a*(o/2+.1),Math.sin(c*1.047)*i*1.12))}r(Gi(i*1.07,.1),e,p(0,o*.12,0))},slab(n,t,e){const i=V(2.6,3.6),o=V(1.7,2.3);n(A(i,.1,o,.03),t,p(0,.1,0));for(const s of[-1,1]){n(A(i,.14,.14,.03),e,p(0,.2,s*(o/2-.1))),n(A(.14,.14,o-.2,.03),e,p(s*(i/2-.1),.2,0));for(const r of[-.3,.3])n(Wu(),x.b0,p(r*i,.29,s*(o/2-.1)))}for(const s of[-.17,.17])n(A(.12,.12,o-.3,.03),t,p(s*i,.19,0))},truss(n,t,e){const i=V(4,5.6),o=.85,s=Math.round(i/.9);for(const r of[.1,o])n(A(i,.18,.26,.03),t,p(0,r,0));for(let r=0;r<s;r++){const a=-i/2+.15+r*(i-.3)/s,c=a+(i-.3)/s;n(Pt([a,r%2?.1:o,0],[c,r%2?o:.1,0],.075),t),n(A(.3,.24,.32,.03),e,p(a,r%2?.12:o-.02,0))}},engine(n,t,e){n(A(2.3,.2,1.5,.04),e,p(0,.1,0)),n(A(1.9,1.05,1.15,.08),t,p(0,.7,0)),n(A(1.2,.62,.08,.02),fc,p(-.2,.7,.58));for(let i=0;i<4;i++)n(A(1.24,.08,.14,.02),e,p(-.2,.48+i*.15,.6,.5));for(const i of[-.5,.25])n(Gi(.34,.5,10),t,p(i,1.4,0)),n(Gi(.42,.12,10),e,p(i,1.3,0)),n(Gi(.24,.2,8),x.b0,p(i,1.72,0));n(Cf(.2,1.1,8),e,p(.82,1.5,-.2)),n(Gi(.28,.1,8),e,p(.82,2.05,-.2));for(const i of[-1,1])for(const o of[-.6,.6])n(Wu(),x.b0,p(i,.24,o))},spool(n,t,e){const i=V(.85,1.1),o=1,s=p(0,i,0,Ii,0,0),r=(a,c,l)=>n(a,c,s.clone().multiply(l));for(const a of[-1,1])r(Gi(i,.12,14),t,p(0,a*o/2,0)),r(Gi(i*.78,.06,14),e,p(0,a*(o/2+.07),0)),r(Gi(i*.24,.12,8),x.b0,p(0,a*(o/2+.12),0));for(let a=0;a<4;a++)r(Gi(i*(a%2?.66:.71),o/4,12),fc,p(0,-o/2+(a+.5)*(o/4),0))}},Lv={plate(n,t){const e=V(1.1,1.8),i=V(.2,.8);n(A(e,.08,.8,.02),t,p(0,.06,-.35)),n(A(e,.08,.7,.02),t,p(0,.06+Math.sin(i)*.33,.05+Math.cos(i)*.33,-i))},crate(n,t,e){const i=V(.7,1.1),o=V(.6,.9);n(A(i,o,.8,.05),t,p(0,o/2,0)),n(A(i+.1,.1,.9,.03),e,p(0,o-.1,0)),n(A(i*.6,o*.4,.05,.01),fc,p(0,o*.42,.41))},pipe(n,t,e){const i=V(.16,.26),o=V(1.6,2.6);n(Cf(i,o,8),t,p(0,i,0,0,0,Ii));for(const s of[-1,1])n(Gi(i*1.4,.1,8),e,p(s*(o/2-.05),i,0,0,0,Ii)),n(new Pr(i*.8,8),fc,p(s*(o/2+.01),i,0,0,s*Ii))},beam:(n,t)=>n(z3(V(1.8,3)),t,p(0,.35,0,0,Ii)),drum:(n,t)=>n(Ec(.48,1.15),t,Xe()<.5?p(0,.57,0):p(0,.48,0,Ii))},Iv=1.45,TR=3.4,AR=1.9,Dv=11.5,RR=.32,kd=[-22,24],zd=[-98,20],Jm=[[-14,-24,1.5,19],[-17,-36,1.8,24],[-9,-70,1.6,21],[13.5,-88,1.9,13],[-9.5,-101,1.7,16],[22,-101,1.7,17],[4,-113,1.7,9],[-19,-90,2,30],[-15,3,1.5,18]],Uv=[[-10,-8,1.9,5,1.1,"#74402a"],[-13,-50,2.3,6,.3,"#4f443a"],[10,-30,1.6,4.5,.8,"#6b4c2a"],[13,-66,2,5,2.2,"#5a3123"],[-8,-84,2.2,6,1.3,"#5d5344"]],$u=(n,t,e,i,o,s)=>{const a=(Ye(n+.8,t)-Ye(n-.8,t))/1.6,c=(Ye(n,t+.8)-Ye(n,t-.8))/(2*.8);return p(n,Ye(n,t)-e,t,-Math.atan(c)+V(-1,1)*o,0,Math.atan(a)+V(-1,1)*o,s).multiply(p(0,0,0,0,i))},Od=()=>Fe+ee([0,0,Math.PI/2])+V(-.4,.4);{const n=(i,o,s,r,a,c,l,u)=>{const f=ni("tall",r,a);i[o]((h,d,g)=>f(h,d,g,u),c,l)},t=(i,o,s)=>{const r=Xe(),a=r<.5?A(V(.3,.7),V(.2,.45),V(.3,.6),.04):A(V(.5,1),.07,V(.4,.8),.02);ni("tall",o,$u(i,o,-.08,V(0,6),.35,1))(a,s,null,Ye(i,o)+.7)};for(let i=kd[0];i<kd[1];i+=Iv)for(let o=zd[0];o<zd[1];o+=Iv){const s=i+V(-.5,.5),r=o+V(-.5,.5),a=pn(s,r);if(a<1.2||a>Dv+1||Xe()<.12)continue;const c=Tl(s,r),l=A(V(1.1,2.3),V(.1,.24),V(.9,1.7),.04);ni("tall",r,$u(s,r,-.03,Od(),.13,1))(l,"#"+Km(ee(c.big),V(.42,.62)))}const e=[];for(let i=0;i<5e3;i++){const o=V(...kd),s=V(...zd),r=pn(o,s);if(r<AR||r>Dv||e.some(_=>Math.hypot(_[0]-o,_[1]-s)<TR)||Uv.some(_=>Math.hypot(_[0]-o,_[1]-s)<_[3]*.62)||Oc(o*.17,s*.17+9)<RR&&r>3)continue;e.push([o,s]);const a=Vl(o,s),c=Tl(o,s),l=ee(c.big),u=a<.4,f=Ye(o,s),h=ee(u?["slab","duct","truss","slab"]:Object.keys(Pv)),d=W(.72,1.3,a)*V(.85,1.15)*(r<3?.8:1);n(Pv,h,o,s,$u(o,s,.3*d,Od(),.16,d),l,ee([x.k1,x.k2,c.rust]),f+1.5);const g=2+(Xe()*3|0);for(let _=0;_<g+3;_++){const m=V(0,6.3),v=V(1.5,2.3),w=o+Math.cos(m)*v,S=s+Math.sin(m)*v;pn(w,S)<1.1||(_<g?n(Lv,ee(Object.keys(Lv)),w,S,$u(w,S,.12,Od(),.3,W(.75,1.15,a)),Xe()<.22?c.rust:ee(c.big),x.k1,Ye(w,S)+1):t(w,S,ee(c.big)))}}for(const[i,o,s,r,a,c]of Uv){const l=ni("tall",o,p(i,Ye(i,o)+s*.6,o,0,a-Math.PI/2+0).multiply(p(0,0,0,0,0,Math.PI/2))),u=Ye(i,o)+s;l(Pn([[0,-r/2-s*.45],[s*.6,-r/2-s*.32],[s,-r/2],[s,r/2],[s*.6,r/2+s*.32],[0,r/2+s*.45]],18),c,null,u);const f=(h,d,g,_)=>l(Pn([[s*.98,-g],[s*d,-g],[s*d,g],[s*.98,g]],18),_,p(0,h,0),u);for(const h of[-.46,0,.46])f(h*r,1.06,.13,x.k2);for(const h of[-.23,.23])f(h*r,1.02,.05,x.k1);for(let h=0;h<18;h++)for(const d of[-.46,.46])l(new q(.05,.08,.08,5,1),x.b0,p(0,d*r,0,0,(h+.5)*.349).multiply(p(0,0,s*1.07,Math.PI/2)));for(const h of[-1,1])l(new q(s*.42,s*.46,.16,12),x.k2,p(0,h*(r/2+s*.38),0)),l(A(s*.7,.08,.12,.02),x.b0,p(0,h*(r/2+s*.38+.1),0));l(new q(s*.26,s*.32,1,10),x.k2,p(s*1.15,r*.22,0,0,0,-Math.PI/2)),l(new q(s*.38,s*.38,.14,10),x.k1,p(s*1.15+.5,r*.22,0,0,0,-Math.PI/2))}for(const[i,o,s,r]of Jm){const a=Ye(i,o)-1,c=ni("tall",o,p(i,a,o));c(Pn([[s*1.25,0],[s*1.25,1.6],[s,1.9],[s*.74,r],[s*.95,r+.1],[s*.95,r+1],[s*.6,r+1],[s*.55,r-2]],14),x.k2,null,a+7);for(let u=1;u<6;u++){const f=W(s,s*.74,u/6)*1.06;c(new q(f,f,.3,14),u%2?"#5a3123":x.k1,p(0,r*u/6,0))}const l=p(0,0,0,0,Fe+.5);for(const u of[-.24,.24])c(A(.07,r*.8,.07,.01),x.k3,l.clone().multiply(p(u,r*.5,s+.12)));for(let u=r*.12;u<r*.88;u+=.55)c(A(.46,.05,.05,.01),x.k3,l.clone().multiply(p(0,u,s+.12)))}}const Qn=new t6("#cfc0ab","#3d3128",2.1);vt.add(Qn);const qe=new i6("#ffdcb4",3.5);qe.castShadow=!0;qe.shadow.mapSize.set(2048,2048);Object.assign(qe.shadow.camera,{left:-38,right:27,top:27,bottom:-27,near:1,far:80});qe.shadow.bias=-6e-4;qe.shadow.normalBias=.035;qe.shadow.radius=3;vt.add(qe,qe.target);const CR=new wa({color:0,emissive:"#ffb04e",emissiveIntensity:2.4,roughness:1}),PR=[[-5.6,-.5],[-3.6,-13],[9.8,-21],[-7,-34],[-9.2,-49],[9.6,-56],[-4,-69.4],[9.6,-73]].map(([n,t])=>{const e=Ye(n,t)-.2,i=wt([L(A(.5,.3,.5),x.k1,p(0,.1,0)),L(new q(.06,.1,4,6),x.k1,p(0,2,0)),L(A(1,.09,.09,.02),x.k1,p(.45,3.95,0)),L(new q(.06,.36,.32,8),x.b0,p(.9,3.75,0))]),o=new Gt(new wn(.15,10,8),CR);return o.position.set(.9,3.55,0),i.add(o),i.position.set(n,e,t),i.rotation.y=Math.atan2(t-(t-0),-n)*0+(n>0?Math.PI:0),vt.add(i),wi(i),Mo.mesh(i),I(n+(n>0?-.9:.9),e+3.4,t)}),Pf=[0,1].map(()=>{const n=new Fs("#ffab5e",30,13,1.8);return vt.add(n),n}),Wl=new Le({transparent:!0,depthWrite:!1,blending:ti,side:Me,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 w;uniform float t,k;void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);float s=.7+.3*sin(u.x*17.+w.z+t*.3)*sin(u.x*7.-t*.2);gl_FragColor=vec4(vec3(1.,.74,.44)*e*s*smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y)*.13*k,1.);}"});for(const[n,t,e]of[[-3,-5,3],[1,-14,4],[6,-19,2.4],[-4,-33,2.6],[-5,-50,4],[3,-55,5],[5,-72,3.4]]){const i=new Gt(new He(e,17),Wl);i.position.set(n-3,6.6,t-2.5),i.rotation.set(-.42,Fe,.5,"YXZ"),i.renderOrder=5,vt.add(i)}function LR(n){const t=[...PR].sort((e,i)=>e.distanceToSquared(n)-i.distanceToSquared(n));Pf.forEach((e,i)=>{e.position.copy(t[i]);const o=t[i].distanceTo(n);e.intensity=22*st(20,10,o)*(.93+.07*Math.sin(E.time*13+i*4))*(E.mode==="sky"?1-st(4,9,E.cin)*.45:1)}),qe.target.position.copy(n).add(I(zi[0]*3,0,zi[1]*3)),qe.position.copy(qe.target.position).add(I(-17,25,-15))}const Qm=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 stars(vec3 d,float S,float dens,float r,float t){vec3 p=d*S,i=floor(p),f=fract(p)-.5;float h=h31(i);if(h>dens)return vec3(0.);
  vec3 o=vec3(h31(i+7.),h31(i+13.),h31(i+29.))-.5;float k=length(f-o*.6);float m=h31(i+41.);float b=smoothstep(r,0.,k);b*=b*(.35+2.6*m*m*m*m);b*=.75+.25*sin(t*(1.+3.*m)+h*400.);
  return b*mix(vec3(.55,.74,1.),mix(vec3(1.),vec3(1.,.86,.7),step(.86,m)),h31(i+3.));}
vec3 galaxy(vec3 d,float t,float big){
  vec3 n=big>.5?normalize(vec3(.74,-.66,.0)):normalize(vec3(.72,.42,.36));float b=dot(d,n);float q=fbm(d*4.+3.);b+=(q-.5)*.2;
  float band=exp(-b*b*16.),core=exp(-b*b*70.);float cl=fbm(d*7.+11.),dust=smoothstep(.42,.68,fbm(d*9.+vec3(5.,1.,8.)));
  vec3 c=mix(vec3(.010,.022,.075),vec3(.025,.085,.25),smoothstep(.7,-.1,d.y)*(1.-big)+big*.35);
  c+=band*(.25+cl)*vec3(.07,.17,.46)*1.25;c+=core*cl*vec3(.36,.47,.80)*.62;c+=core*smoothstep(.5,.8,cl)*vec3(.55,.30,.44)*.38;
  c*=1.-dust*band*.68;
  float D=.10+.55*band;
  if(big>.5){c+=stars(d,13.,.16+.2*band,.2,t)*5.+stars(d+3.,26.,.18+.4*band,.24,t)*3.+stars(d+6.,46.,.2+.6*band,.32,t)*1.6;}
  else{c+=stars(d,55.,.05+.09*band,.22,t)*4.5+stars(d+2.,120.,D*.55,.3,t)*2.+stars(d+5.,230.,D,.42,t)*1.1;}
  return c;}`,ca=4.4,IR=new z(-.12,.62,-1).normalize(),We={t:{value:0},flow:{value:0},slit:{value:0},dusk:{value:0},glow:{value:.12},star:{value:1},fog:{value:Ir.clone()}},DR=n=>`vec3(${n.toArray().map(t=>t.toFixed(5))})`,$l=new Gt(new wn(380,48,32),new Le({side:Si,depthWrite:!1,uniforms:We,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,flow,slit,dusk,glow,star;uniform vec3 fog;${Qm}
 const vec3 SD=${DR(IR)};const float GAP=${ca.toFixed(2)};
 // 머리 위에 평평하게 깔린 연기 층에서의 위치
 vec2 sheet(vec3 v,float h){return v.xz/(max(v.y,0.)+h)*1.5;}
 // 가까운 연기: 두 덩어리가 왼쪽 밖에서 들어와 빠르게 지나간다
 float nearSmoke(vec3 v){
  vec2 u=sheet(v,.16)*.55-vec2(flow*1.7,0.);
  float band=smoothstep(-3.4,-4.2,u.x)*smoothstep(-6.4,-5.4,u.x)+smoothstep(-11.4,-12.2,u.x)*smoothstep(-14.6,-13.4,u.x)*.8;
  if(band<=0.)return 0.;
  float s=fbm(vec3(u*vec2(1.5,2.4),4.)+fbm(vec3(u*2.2,9.))*.8);
  return smoothstep(.36,.62,s*(.45+.55*band)+.12*band)*band*smoothstep(0.,.16,v.y)*.92;}
 void main(){vec3 v=normalize(d);vec2 p=sheet(v,.32);
  // 먼 연기
  vec3 q=vec3(p-vec2(flow,0.),t*.035);float s=fbm(q+vec3(fbm(q*1.4)*1.2,t*.03,0.));
  vec3 sm=fog*mix(.5,1.35,smoothstep(.25,.75,s));sm=mix(fog,sm,smoothstep(.02,.3,v.y));
  sm*=mix(vec3(1.),vec3(.35,.45,.75),dusk);
  // 틈: b는 틈의 끝에서 바람이 불어오는 쪽으로 잰 거리, w는 그 자리의 폭
  vec2 o=p-sheet(SD,.32);float b=flow-GAP-o.x;
  float w=.17*smoothstep(-.1,.5,b)+.95*pow(max(b-1.2,0.),1.5);
  float m=min(b*.7,w-abs(o.y))+(.5-s)*mix(.35,1.5,smoothstep(1.,3.,b));
  if(slit>0.)m=(min(min(b,slit-b)*.4,.3-abs(o.y-.1))+(.5-s)*.6)*1.8;
  float k=smoothstep(0.,.3,m),e=smoothstep(-.3,0.,m)*(1.-k);
  vec3 g=vec3(0.);
  if(k>0.){g=galaxy(v,t,0.)*glow;float r=length(v-SD);
   g+=vec3(.72,.86,1.)*star*(exp(-r*r*4e4)*7.+exp(-r*110.)*.55)*(.9+.1*sin(t*2.1));}
  vec3 c=mix(sm+e*vec3(.05,.11,.26)*glow,g,k);
  if(flow>0.)c=mix(c,sm*.55,nearSmoke(v));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));$l.renderOrder=-10;$l.frustumCulled=!1;vt.add($l);const UR=I(9,.5,1.2);function W3(n,t){const e=new nn,i=new Float32Array(n*3),o=new Float32Array(n*4),s=new Float32Array(n*3);e.setAttribute("position",new Hn(i,3)),e.setAttribute("dat",new Hn(o,4)),e.setAttribute("col",new Hn(s,3));const r=new Le({transparent:!0,depthWrite:!1,blending:t?ti:aa,uniforms:{H:{value:900}},vertexShader:"attribute vec4 dat;attribute vec3 col;uniform float H;varying vec4 v;varying vec3 c;void main(){v=dat;c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=dat.x*H*projectionMatrix[1][1]*.5/-p.z;}",fragmentShader:t?"varying vec4 v;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*v.y,1.);}":`varying vec4 v;varying vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float q=n(p*5.+v.z*30.)*.6+n(p*11.+v.z*50.)*.4;float a=smoothstep(1.,.15,r+(q-.5)*.9);if(a*v.y<.003)discard;vec3 k=c*mix(.72,1.18,clamp(.5-p.x*.5-p.y*.9+(q-.5)*.5,0.,1.));gl_FragColor=vec4(k,a*v.y);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}),a=new v3(e,r);a.frustumCulled=!1,a.renderOrder=t?8:6,vt.add(a);const c=[];return{m:r,emit(l){c.length>=n&&c.shift(),c.push({p:I(),v:I(),l:1,s0:.3,s1:1,a:.5,c:x.s,g:0,dr:1,sd:Math.random(),...l,t:0,cc:new St(l.c??x.s)})},up(l){for(let u=c.length-1;u>=0;u--){const f=c[u];if(f.t+=l,f.t>f.l){c.splice(u,1);continue}f.v.y-=f.g*l,f.v.multiplyScalar(Math.exp(-f.dr*l)),f.p.addScaledVector(f.v,l),!t&&E.wind&&f.p.addScaledVector(UR,E.wind*l*(.8+f.sd*.4)),t&&f.p.y<.04&&f.g&&(f.p.y=.04,f.v.y*=-.4)}for(let u=0;u<n;u++){const f=c[u];if(!f){o[u*4+1]=0,o[u*4]=0;continue}const h=f.t/f.l;i.set([f.p.x,f.p.y,f.p.z],u*3),o.set([W(f.s0,f.s1,Math.sqrt(h)),f.a*Math.min(1,h*8)*(1-h)*(t?1:1-h*.3),f.sd,0],u*4),s.set([f.cc.r,f.cc.g,f.cc.b],u*3)}for(const u in e.attributes)e.attributes[u].needsUpdate=!0},L:c}}const Ae=W3(340,!1),ba=W3(260,!0),gn=(n,t,e=1.5,i={})=>{for(let o=0;o<t;o++)Ae.emit({p:n.clone().add(dn(.2)),v:dn(e).add(I(0,e*.5,0)),l:.6+Math.random()*.7,s0:.3,s1:1.7,a:.42,c:"#bba98d",dr:2.4,...i})},Gn=(n,t,e="#ffb65a",i=7)=>{for(let o=0;o<t;o++)ba.emit({p:n.clone(),v:dn(i).add(I(0,3,0)),l:.35+Math.random()*.5,s0:.2,s1:.05,a:3,c:e,g:16,dr:1.2})},Yn={t:{value:0},c:{value:I()},H:{value:900},k:{value:1},w:{value:0}};{const t=new nn,e=new Float32Array(420*3);for(let o=0;o<420*3;o++)e[o]=Math.random()*30;t.setAttribute("position",new Hn(e,3));const i=new v3(t,new Le({transparent:!0,depthWrite:!1,blending:ti,uniforms:Yn,vertexShader:"uniform float t,H,w;uniform vec3 c;varying float a;void main(){vec3 q=position+vec3(sin(t*.4+position.y)*.8+t*.5+w*(.7+.6*fract(position.y*3.)),-t*.32,cos(t*.3+position.x)*.8);q=mod(q-c,30.)-15.+c;vec4 p=viewMatrix*vec4(q,1.);a=.35+.65*fract(position.x*7.);gl_Position=projectionMatrix*p;gl_PointSize=(.05+.06*fract(position.z*5.))*H*projectionMatrix[1][1]*.5/max(-p.z,9.);}",fragmentShader:"varying float a;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.8,.55)*a*k*.5*smoothstep(1.,.2,length(gl_PointCoord-.5)*2.),1.);}"}));i.frustumCulled=!1,i.renderOrder=7,vt.add(i)}function $3(n,t,e,i){const o=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{o.call(n,s,r),s.uniforms.uGlow=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;uniform float uGlow;`).replace("#include <opaque_fragment>",`{float g=uGlow*(${e});outgoingLight+=${i};}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>o.toString()+e+i,n}const NR=[[0,1],[.66,.52],[1,.02],[.74,-.74],[0,-1],[-.74,-.74],[-1,.02],[-.66,.52]],Wa=([n,t,e,i,o=0],s)=>{const[r,a]=NR[(s+8)%8];return[o+r*t,n,a*(a>0?e:i)]};function Jn(n,{from:t=0,to:e=8,cap:i=!0}={}){const o=[],s=(a,c,l)=>o.push(...a,...c,...l);for(let a=0;a+1<n.length;a++)for(let c=t;c<e;c++){const l=Wa(n[a],c),u=Wa(n[a],c+1),f=Wa(n[a+1],c+1),h=Wa(n[a+1],c);s(l,u,f),s(l,f,h)}if(i&&e-t===8)for(const[a,c]of[[n[0],!1],[n.at(-1),!0]]){const l=[a[4]??0,a[0],(a[2]+a[3])*.4];for(let u=0;u<8;u++){const f=Wa(a,u),h=Wa(a,u+1);c?s(l,f,h):s(l,h,f)}}const r=new nn;return r.setAttribute("position",new ie(o,3)),r.setAttribute("uv",new ie(new Float32Array(o.length/3*2),2)),r}function Fr(n,t,e=1.9){const i=n.attributes.position,o=n.attributes.color;for(let s=0;s<i.count;s++){const r=1+(e-1)*t(i.getX(s),i.getY(s),i.getZ(s));o.setXYZ(s,o.getX(s)*r,o.getY(s)*r*.97,o.getZ(s)*r*.92)}return n}const Ue=(n,t,e=null)=>{n=n.index?n.toNonIndexed():n,e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const{r:i,g:o,b:s}=new St(t),r=n.attributes.position.count;return n.setAttribute("color",new ie(Array.from({length:r},()=>[i,o,s]).flat(),3)),n},Al=(n,t,e,i,o=.014)=>Ue(new hs(o),i,p(n,t,e)),oh=(n,t,e,i,o=12)=>Ue(new q(n,n,t,o),i,p(0,e,0)),X3=[0,.35,-.02],Nv=(n,t,e)=>Math.abs(n)<.02&&e>0?1:0,q3=(n,t,e,i)=>{const o=(r,a,c)=>L(r,a,c?i.clone().multiply(c):i,0,.03),s=(r,a,c)=>Fr(L(r,a,null,0,.03),c).applyMatrix4(i);return[s(Jn([[0,.12,.14,.12],[.09,.19,.31,.18],[.2,.225,.415,.225]]),t,(r,a,c)=>Nv(r,a,c)*.7),o(Jn([[.2,.228,.3,.228],[.36,.232,.3,.24]],{from:2,to:6}),n),o(Jn([[.2,.19,.3,.2],[.36,.19,.3,.2]]),"#0d0b09"),s(Jn([[.345,.25,.385,.25],[.385,.252,.375,.262],[.47,.215,.27,.25],[.565,.13,.1,.2],[.61,.035,-.02,.12]]),n,(r,a,c)=>Math.max(Nv(r,a,c)*.8,a<.39&&c>.1?.55:0)),o(A(.045,.07,.34,.015),e,p(0,.575,-.05,.33)),...[-1,1].flatMap(r=>[o(new q(.062,.062,.05,8),e,p(r*.245,.35,-.02,0,0,Math.PI/2)),o(new q(.026,.026,.04,6),x.k0,p(r*.275,.35,-.02,0,0,Math.PI/2)),o(new q(.03,.036,.3,6),x.k0,p(r*.09,.2,-.24,.12))]),o(new q(.075,.1,.16,7),x.k0,p(0,-.04,-.02))]},sh=n=>.435-(n-.18)*.22,Y3=(n,t,e)=>{const i=e.clone().multiply(p(-0,-.35,.02)),o=(s,r,a,c)=>L(Jn([[s,.243,sh(s)+a,.2],[r,.256,sh(r)+a,.2]],{from:-2,to:2}),c,i,0,.03);return[o(.18,.375,.012,n),o(.18,.205,.026,t),o(.36,.385,.026,t)]},FR=()=>[.25,.305].map(n=>Jn([[n,.249,sh(n)+.018,.2],[n+.022,.25,sh(n+.022)+.018,.2]],{from:-1,to:1}).translate(-0,-.35,.02));function Fh(n,t,e=new pe){return[...q3(n,t,x.b0,e),...Y3(x.k3,x.b0,e.clone().multiply(p(...X3)))]}const kR=n=>{const t=(i,o,s)=>Ue(new hs(.013),n,p(i,o,s)),e=[];for(const i of[-1,1]){for(const[o,s]of[[.055,.352],[.13,.266],[.2,.17],[.252,.07]])e.push(t(i*o,.405,s));for(let o=0;o<3;o++)e.push(Ue(A(.012,.014,.075,.004),"#0d0b09",p(i*(.152-o*.008),.15-o*.034,.235-o*.014,.1,i*-.72)));e.push(Ue(A(.014,.1,.02,.004),x.k0,p(i*.236,.44,-.09,-.2,0,i*.3)))}return e},zR=()=>{const n={t:We.t,lit:{value:1},off:{value:new ct}},t=new Le({side:Me,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,lit;uniform vec2 off;${Qm}
     void main(){vec2 u=vec2(p.x*3.4,(p.y-.275)*3.4);vec3 d=normalize(vec3(u*.62+off,-1.));
      vec3 c=galaxy(d,t,1.)*1.1+vec3(.015,.09,.42);float e=1.-smoothstep(.14,.215,abs(p.x));
      gl_FragColor=vec4(c*(.45+.75*e)*lit+vec3(.012,.01,.008),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`});return{o:new Gt(Jn([[.195,.222,.4,.2],[.35,.236,.365,.2]],{from:-2,to:2}),t),u:n}};function Xl({open:n=!1,broken:t=!1,color:e="#3f372f",dark:i="#28221c",trim:o=x.b0,m:s=In({side:Me}),eye:r}={}){const a=new Zt,c=new Zt,{o:l,u}=zR();r??(r=new en({color:new St("#ff9430").multiplyScalar(1.6),side:Me})),a.add(wt([...q3(e,i,o,new pe),...kR(o)],s),l,c),c.position.set(...X3),c.add(wt(Y3(x.k3,o,new pe),s));for(const d of FR())c.add(new Gt(d,r));const f=d=>{c.rotation.x=-1.32*d,l.visible=d>.01};f(n?1:0);const h=new Nn;return h.position.set(0,.275,.39),a.add(h),a.userData.eye=h,t&&(c.rotation.set(-.5,.12,-.62),c.position.x-=.03,c.position.y+=.02,l.visible=!0,u.lit.value=.35,r.color.set("#0d0b09")),{g:a,lid:c,eye:r,m:s,u,spot:h,openTo:f,lit:d=>u.lit.value=d}}const w1="#1d1a19",Rl="#5a5856",Fv=.13,OR=()=>[oh(.106,.045,-.4,Rl),oh(.08,.05,.29,Rl),Ue(A(.012,.56,.012,.003),w1,p(0,-.08,.094,.03)),Ue(A(.012,.56,.012,.003),w1,p(0,-.08,-.094,-.03)),...[-.3,-.12,.06].flatMap(n=>[Al(.034,n,.092,x.b1,.012),Al(.034,n,-.092,x.b1,.012)]),Ue(new q(.014,.014,.66,6),x.b1,p(-.112,-.06,0)),Ue(new q(.025,.025,.28,7),x.k2,p(-.112,-.22,0))],BR=()=>[oh(.086,.035,-.28,Rl),oh(.079,.035,.27,Rl),...[-.12,.08].map(n=>Al(0,n,-.074,x.b1,.012))],HR=n=>[...[[1.3,.296,.254,.232],[1.63,.328,.274,.246]].flatMap(([t,e,i,o])=>[Ue(Jn([[t-.024,e,i,o],[t+.024,e,i,o]]),Rl),...[-.16,-.055,.055,.16].map(s=>Al(s,t,-o*(1.02-Math.abs(s)*.6),x.b1,.015))]),Ue(A(.014,.66,.014,.003),w1,p(0,1.47,-.238)),...[-1,1].map(t=>Ue(A(.055,.86,.02,.006),n,p(0,1.52,-.262-t*.008,0,0,t*.4)))];function kv(n,t,e,i,o=0){const s=new Ve(n,t,7,18).toNonIndexed(),r=s.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),u=r.getZ(a),f=Math.atan2(l,c),h=Math.cos(f)*n,d=Math.sin(f)*n,g=Math.atan2(u,Math.hypot(c,l)-n),_=1+Fv*Math.sin(f*3+g*2+o)+Fv*.6*Math.sin(f*7-g*3);r.setXYZ(a,h+(c-h)*_,d+(l-d)*_,u*_)}return Ue(s,e,i)}const Vc="#787874",mo="#29221c",Gs="#434248",zv={from:-2,to:2},K3=n=>(t,e,i)=>Math.abs(t)<.02&&i>0?n:0,VR=(n,t,e=.7)=>(i,o,s)=>Math.max(o<n+.01||o>t-.01?e:0,K3(.6)(i,o,s)),Gc=(n,t,e,i)=>Fr(L(Jn(n,e),t,null,0,.03),VR(n[0][0],n.at(-1)[0],i)),al=(n,t)=>n.applyMatrix4(t),cl=(n,t,e,i=.02)=>L(new hs(i),x.b1,p(n,t,e)),j3=(n,t,e)=>L(new Ih(new Nm(n.map(i=>I(...i))),8,t,5),e),GR=()=>[L(Jn([[1,.15,.13,.13],[1.16,.21,.17,.17]]),mo),L(Jn([[1.12,.16,.13,.13],[1.4,.18,.15,.15]]),mo),...[1.2,1.28,1.36].map((n,t)=>Gc([[n-.045,.185+t*.012,.19+t*.015,.1],[n+.035,.2+t*.012,.2+t*.015,.1]],Gs,zv,.5)),L(Jn([[1.36,.19,.17,.16],[1.52,.3,.27,.21],[1.74,.37,.31,.25],[1.92,.3,.18,.22],[2,.15,.11,.13]]),Gs),Gc([[1.44,.27,.27,.1],[1.6,.345,.36,.1],[1.76,.36,.35,.1],[1.88,.29,.23,.1]],Vc,zv),...[-1,1].flatMap(n=>[cl(n*.27,1.8,.17),cl(n*.27,1.6,.19),j3([[n*.12,1.42,.2],[n*.27,1.32,.12],[n*.25,1.4,-.14]],.024,x.b0)]),L(Pn([[.13,1.96],[.23,2],[.25,2.1],[.2,2.1],[.13,2.02]],8),mo),L(new Ve(.205,.034,5,10),x.r1,p(0,1.13,0,Math.PI/2,0,0,I(1,.86,1))),L(A(.15,.13,.05,.02),x.b1,p(0,1.13,.19)),...[[.17,.13,.55],[-.17,.13,-.55],[.2,-.08,1.9],[-.2,-.08,-1.9]].flatMap(([n,t,e])=>{const i=p(n,1.1,t,0,e).multiply(p(0,0,.02,-.3));return[al(L(A(.2,.24,.03,.012),Vc,p(0,-.12,0),0,.03),i),al(L(A(.15,.1,.03,.012),x.r1,p(0,-.28,0),0,.03),i),al(cl(0,-.05,.02),i)]})],Z3=n=>{const t=p(n*.4,1.9,0,0,0,n*-.32),e=(i,o,s,r)=>al(Fr(L(Pn([[i,-r],[i*.96,0],[i*.68,i*.55],[.02,i*.78]],7),s,p(n*.05,o,0),0,.03),(a,c)=>c<o-r+.01?.8:0),t);return[e(.2,-.11,Gs,.06),e(.215,0,Vc,.05),al(cl(n*.05,.17,0,.035),t)]},ll=.54,WR=n=>[L(new q(.075,.05,ll,6),mo,p(0,-ll/2,0)),Gc([[-.45,.075,.085,.06],[-.28,.1,.115,.08],[-.08,.105,.12,.09]],Gs,{},.5),L(new q(.068,.068,.17,7),x.b0,p(0,-ll,0,0,0,Math.PI/2)),L(new q(.02,.02,.34,5),x.b1,p(n*.1,-.3,-.05,.1))],t2=.46,$R=.12,XR=()=>[L(new q(.05,.04,.5,6),mo,p(0,-.25,0)),Gc([[-.46,.075,.085,.075],[-.28,.105,.115,.11],[-.1,.1,.14,.08],[.07,.06,.15,.02]],Vc,{},.6),L(new Ve(.1,.018,4,8),x.b1,p(0,-.36,0,Math.PI/2)),L(new wn(.068,7,5),x.b0,p(0,-t2,0))],qR=()=>[Fr(L(Jn([[-.12,.1,.25,.13],[-.06,.105,.26,.13],[.02,.08,.1,.09]]),mo),K3(.8)),L(new q(.045,.065,.12,7),x.b0,p(0,.03,-.14,.7))],kh=()=>[L(new q(.05,.055,1,6),mo),Gc([[-.3,.078,.078,.078],[.3,.07,.07,.07]],Gs,{},.5),L(new q(.066,.066,.16,7),x.b0,p(0,.48,0)),...BR()],e2=()=>[L(new q(.042,.05,1,6),mo),Gc([[-.42,.1,.1,.1],[.1,.092,.092,.092],[.42,.066,.066,.066]],Vc,{},.6),L(new q(.076,.076,.07,7),x.b1,p(0,.38,0)),...OR()],n2=()=>[L(A(.13,.13,.15,.03),mo),Fr(L(A(.14,.06,.13,.02),Vc,p(0,.06,.01),0,.03),()=>.25),L(A(.05,.1,.06,.015),mo,p(.07,-.02,.05))],YR=()=>[L(new q(.17,.2,.2,9),x.k2,p(-.42,1.86,0,0,0,Math.PI/2)),L(new Ve(.19,.035,5,10),x.b1,p(-.5,1.86,0,0,Math.PI/2)),...[0,1,2,3,4].map(n=>{const t=n*1.257;return cl(-.54,1.86+Math.cos(t)*.19,Math.sin(t)*.19,.032)}),L(A(.34,.06,.3,.02),x.r1,p(-.36,2.03,-.02,0,.1,.3),0,.03),L(A(.1,.34,.03,.01),x.r0,p(-.2,1.72,.32,-.2,-.45,.5),0,.03)],KR=()=>[L(Pn([[.09,.1],[.17,.02],[.15,-.12],[.1,-.1]],6),Gs,p(-.42,1.86,0,0,.3,-1.1)),...[[-.62,1.52,.05,x.b1],[-.54,1.42,-.06,x.r1],[-.68,1.62,-.03,mo]].map(([n,t,e,i])=>j3([[-.44,1.86,0],[(n-.5)/2,1.8,e],[n,t,e*2]],.016,i))],jR=1.2,Ov=1.45,Bv="#8d8272",ZR="#a3957d",JR=I(0,1.5,0),QR=I(0,.68,0),J3=[-.06,.13,.32],Q3={value:0},i2=n=>$3(In({side:Me,roughness:.55,metalness:.25,lift:Sa}),Q3,`(${n})*(1.5+.18*uGlow)/max(uGlow,.01)`,"mix(vec3(.01,.2,.7),vec3(.05,.32,.98),smoothstep(1.5,2.1,g))*g*.42"),o2=i2(J3.map((n,t)=>`step(${(n-.055).toFixed(3)},vLocal.y)*step(vLocal.y,${(n+.055).toFixed(3)})*step(.206,length(vLocal.xz))*step(length(vLocal.xz),.275)*smoothstep(${t}.,${t+1}.,uGlow)`).join("+")),tC=i2("smoothstep(1.2,1.5,vLocal.y)*.9*smoothstep(1.,2.,uGlow)"),eC=i2("1.25*smoothstep(2.,3.,uGlow)+.18*smoothstep(1.,2.,uGlow)*step(uGlow,2.6)"),Rn=new Zt;Rn.scale.setScalar(jR);const Ls=(n,t,e,i,o,s=9)=>L(new q(t,n,i-e,s),o,p(0,(e+i)/2,0)),tM=(n,t)=>Fr(n,t,1.8);Rn.add(wt([Ls(.17,.19,-.34,-.2,x.k1),Ls(.2,.2,-.2,.5,x.k0),...J3.map(n=>L(new Ve(.222,.05,6,14),"#575047",p(0,n,0,Math.PI/2))),...[-.17,.035,.225,.42].map(n=>Ls(.225,.225,n-.03,n+.03,x.b0)),L(Pn([[.19,.44],[.25,.52],[.25,.6],[.18,.7],[.13,.7],[.13,.5]],9),x.b1),tM(L(Jn([[-.4,.07,.03,.05],[-.24,.11,.05,.1],[.3,.12,.05,.11],[.5,.07,.04,.06]]),x.r1,p(0,0,-.2),0,.03),(n,t,e)=>e<-.28?.5:0),L(A(.14,.07,.03,.01),x.b1,p(0,.2,-.32)),L(A(.14,.07,.03,.01),x.b1,p(0,-.1,-.315)),...[-1,1].map(n=>L(new q(.035,.035,.66,6),x.b0,p(n*.17,.12,.17))),L(rn(.05,.3,7),x.k3,p(.12,-.32,-.2,-.9)),L(rn(.05,.24,7),x.k3,p(-.12,-.3,-.2,-.9)),...[-1,1].map(n=>L(new q(.1,.1,.2,8),x.k3,p(n*.27,.46,0,Math.PI/2))),...[-1,1].map(n=>L(new q(.05,.05,.25,6),x.b1,p(n*.27,.46,0,Math.PI/2)))],o2));const eM=wt([Ls(.115,.115,-.3,.74,x.k3),Ls(.135,.135,.68,.76,x.b1)],o2),rh=wt([Ls(.07,.07,-.78,.86,Bv,7),Ls(.11,.11,-.84,-.74,x.b1),Ls(.12,.17,.78,.88,x.b0),Ls(.17,.17,.88,.94,x.b1),tM(L(Pn([[.1,.9],[.19,.98],[.15,1.2],[0,1.56]],4),Bv,p(0,0,0,0,0,0,I(1,1,.72)),0,.03),(n,t,e)=>Math.abs(n*e)<.002?.6:0),...[-1,1].map(n=>L(A(.07,.2,.05,.015),x.r1,p(n*.17,.95,0,0,0,n*.5)))],tC);Rn.add(eM,rh);const Hv=(n,t,e,i)=>{const o=new Ri(new vi(n.map(s=>new ct(...s))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2);return L(o,e,i,0,.02)};function nM(n,t){const e=new Zt,i=.13+n*.05,o=(a,c)=>[a*i*t,c*n],s=[o(-.5,0),o(-1,.2),o(-1.15,.5),o(-.9,.8),o(.3,1),o(.35,.72),o(.6,.3),o(.55,0)],r=[o(-.4,-.04),o(-.62,.2),o(-.7,.5),o(-.4,.76),o(.1,.72),o(.45,.3),o(.45,-.04)];return e.add(wt([Hv(s,.022,ZR)],eC)),e.add(wt([Hv(r,.07,x.k3),...[.22,.42,.6].map(a=>L(new q(.03,.03,.09,6),x.b1,p(-.12*i*t,a*n,0,Math.PI/2))),L(A(.05,n*.42,.09,.012),x.r1,p(i*.2*t,n*.3,0,0,0,t*.05))],o2)),e.position.set(t*.27,.46,0),Rn.add(e),e}const nC=nM(1.75,-1),iC=nM(.95,1);function iM(n,t){rh.position.y=n*Ov,eM.position.y=n*Ov*.45,nC.rotation.z=3.02*(1-t)-.05*t,iC.rotation.z=-3.02*(1-t)-.42*t}iM(0,0);const oC=1.14,oM=1.12,S1=I(.42,1.84,0),Ei=new Zt;vt.add(Ei);const Ht=new Zt;Ht.scale.setScalar(oC);Ei.add(Ht);const jr={value:0,base:0},Qi=$3(In({side:Me,roughness:.5,metalness:.3,lift:Sa}),jr,"vLocal.y>.54?.3+exp(-pow(abs(vLocal.y-1.6)/.42,2.)):.4","mix(mix(vec3(.6,.03,.0),vec3(1.5,.42,.05),smoothstep(.15,.65,g)),vec3(2.1,1.25,.5),smoothstep(.7,1.1,g))*pow(g,1.1)"),s2=wt([...GR(),...Z3(1)],Qi);Ht.add(s2);const ql=[],b1=[],Wc=[-1,1].map(n=>{const t=new Zt,e=new Zt,i=new Zt;return t.position.set(n*.17,oM,0),e.position.y=-ll,i.position.y=-t2,i.add(wt(qR(),Qi)),e.add(wt(XR(),Qi),i),t.add(wt(WR(n),Qi),e),Ht.add(t),ql.push(e),b1.push(i),t}),ls=Xl({open:!0,color:"#7d7d78",dark:"#35343a",trim:x.b1,m:In({side:Me,lift:Sa}),eye:new en({color:"#0d0b09"})}),Bn=ls.g;ls.lid;const sC=ls.u;Bn.position.set(0,2.07,.02);Ht.add(Bn);const sM=3,yo=new Fs("#5c97ff",sM,5,1.7);vt.add(yo);function rC(n){ls.lit(n),yo.intensity=sM*n}const Yl=n=>{const t=wt(n,Qi);return t.up0=I(0,1,0),t},di=new Zt,os=new Zt;di.add(wt(n2(),Qi));os.add(wt(n2(),Qi));const rM=Yl(kh()),aM=Yl(e2());Ht.add(rM,aM,di);const ss={whole:new Zt,torn:new Zt,armed:new Zt},r2=Yl(kh()),a2=Yl(e2()),cM=Yl(kh()),lM=wt(Z3(-1),Qi);ss.whole.add(lM,r2,a2,os);ss.torn.add(wt(KR(),Qi));ss.armed.add(wt(YR(),Qi),cM,Rn);Ht.add(ss.whole,ss.torn,ss.armed);ss.whole.visible=ss.torn.visible=!1;const M={p:I(0,0,4),v:I(),yaw:Math.PI+Fe,hp:4,st:"sleep",t:0,combo:0,rush:!1,inv:0,cool:0,walk:0,heat:0,power:1,burst:0,hits:new Set,head:0,lean:0,down:1},Vv=.8,ks={from:-2,to:2},yi=(n,t,e)=>{const i=n[0][0],o=n.at(-1)[0];return Fr(L(Jn(n,e),t,null,0,.04),(s,r,a)=>r<i+.01||r>o-.01?Vv:Math.abs(s)<.02&&a>0?Vv*.7:0)},$c=(n,t,e,i,o,s)=>{const r=(c,l,u,f)=>L(new wn(i*c,8,3,0,Math.PI*2,0,Math.PI/2),f,p(t,e-l,0,0,.2,-n*u,I(1,.85,1.12)));return[r(1,0,.38,o),r(1.12,i*.42,.38*.7,s),L(new Ve(i*1.02,i*.07,4,12),x.b0,p(t,e,0,Math.PI/2,n*.38,0,I(1,1.12,1))),...[-.7,0,.7].map(c=>L(new hs(i*.09),x.b1,p(t+n*Math.cos(c)*i*.86,e+i*.22,Math.sin(c)*i*1.02)))]},Ws=(n,t,e,i=9)=>L(new Ih(new Nm(n.map(o=>I(...o))),i,t,5),e),Kl=(n,t=.035)=>n.map(e=>L(new hs(t),x.b1,p(...e))),ah=(n,t,e,i,o=.055)=>[...Array(i)].map((s,r)=>L(new Ve(o,o*.32,4,6),x.k0,p(n,t-r*o*1.75,e,0,r%2*1.57))),uM=(n,t,e,i,o)=>{const s=[L(new q(e*.9,e*.9,t,14),x.k0,p(n,0,0,0,0,Math.PI/2))];for(let r=0;r<i;r++){const a=r/i*Math.PI*2;s.push(L(A(t*1.04,e*.22,e*.3,.02),o,p(n,Math.cos(a)*e*.95,Math.sin(a)*e*.95,a)))}for(const r of[-1,1]){s.push(L(new q(e*.68,e*.68,.05,12),x.k2,p(n+r*t*.5,0,0,0,0,Math.PI/2)),L(new Ve(e*.66,.03,4,14),x.b0,p(n+r*(t*.5+.03),0,0,0,Math.PI/2)));for(let a=0;a<5;a++){const c=a/5*Math.PI*2;s.push(L(A(.05,e*.5,.09,.015),x.k3,p(n+r*(t*.5+.03),Math.cos(c)*e*.36,Math.sin(c)*e*.36,c)))}}return s},Xc=(n,t,e,i)=>{const o=(r,a,c,l,u,f,h)=>L(new q(a,r,c,7),h,p(l,u,f)),s=wt([o(n*.82,n*.82,1,0,0,0,x.k0),o(n*1.25,n*1.1,.42,0,-.14,0,t),o(n*1.38,n*1.38,.06,0,-.34,0,x.b0),o(n*1.24,n*1.24,.06,0,.1,0,x.b0),o(n*.3,n*.3,.86,0,0,n*1.35,x.b1),o(n*.5,n*.5,.36,0,.18,n*1.35,x.k2),L(new wn(n*e,7,5),x.k3,p(0,-.5,0))],i);return s.up0=I(0,1,0),s};function aC(n,t,e){const i=new Zt,o=(r,a,c)=>L(r,a,c);i.add(wt([o(new q(.15*t,.12*t,.24*t,8),x.b0,p(0,0,-.03,Math.PI/2)),o(A(.36*t,.16*t,.18*t,.03),x.k2,p(0,0,.1*t)),o(new q(.17*t,.17*t,.05*t,8),x.k0,p(0,0,-.13*t,Math.PI/2)),o(A(.07*t,.09*t,.26*t,.02),x.k3,p(0,-.12*t,.22*t,.3))],n));const s=[-1,1].map(r=>{const a=new Zt;return a.position.set(r*.13*t,0,.1*t),a.add(wt([o(new q(.075*t,.075*t,.2*t,7),x.b0,p(0,0,0)),o(A(.09*t,.16*t,.32*t,.025),e,p(r*.07*t,0,.14*t,0,r*.42)),o(A(.075*t,.13*t,.32*t,.025),x.k3,p(r*.07*t,0,.38*t,0,-r*.4)),o(new Vo(.055*t,.15*t,4),"#8d8272",p(r*-.02*t,0,.57*t,Math.PI/2,0,r*.5))],n)),i.add(a),a});return{cl:i,jaws:s}}const na=Math.PI/2,E1="#7d432a",Bd="#675543",fM="#241f1a",cC={wheel:()=>uM(0,1,.46,13,x.k3),body:()=>[...[-1,1].flatMap(n=>[L(A(.1,.78,.3,.03),x.k2,p(n*.62,.74,-.02,.05)),L(new q(.13,.13,.12,8),x.b0,p(n*.66,.46,0,0,0,na))]),...[-.95,-.45,.05,.55].map(n=>L(A(1.16,.06,.32,.02),E1,p(0,.46+Math.cos(n)*.62,Math.sin(n)*.62,n))),yi([[.98,.42,.36,.42],[1.5,.62,.48,.52],[1.98,.76,.42,.56]],fM),yi([[1.02,.47,.44,.4],[1.3,.58,.56,.46]],x.k2,ks),yi([[1.62,.72,.68,.5],[2.04,.84,.5,.56]],Bd,ks),yi([[1.95,.8,.46,.62],[2.08,.62,.36,.5]],x.k3),L(A(1.02,.12,.88,.04),x.b0,p(0,.98,0)),L(A(.62,.05,.1,.02),x.b0,p(0,1.33,.55)),L(A(.7,.05,.1,.02),x.b0,p(0,1.62,.6)),...[-.24,.24].map(n=>L(A(.05,.3,.1,.015),x.k3,p(n,1.47,.55,0,n>0?.5:-.5))),...$c(-1,-.84,1.86,.36,Bd,x.k2),...$c(1,.84,1.86,.36,Bd,x.k2),L(new q(.29,.29,1.12,10),E1,p(0,1.72,-.66,0,0,na)),...[-.4,0,.4].map(n=>L(new q(.315,.315,.07,10),x.k0,p(n,1.72,-.66,0,0,na))),...[-.58,.58].map(n=>L(new q(.2,.2,.08,8),x.b0,p(n,1.72,-.66,0,0,na))),L(rn(.12,.95,8),x.k1,p(.4,2.36,-.66,-.12)),L(rn(.085,.6,7),x.k1,p(.12,2.2,-.68,-.12)),L(new Vo(.2,.14,8),x.k3,p(.4,2.92,-.73,-.12)),Ws([[-.5,1.6,-.7],[-.86,1.4,-.5],[-.72,1.2,0],[-.45,1.1,.25]],.05,x.k0),Ws([[.5,1.6,-.7],[.84,1.45,-.45],[.66,1.15,-.05],[.42,1.05,.2]],.04,x.b0),...Kl([[-.5,1.75,.42],[.5,1.75,.42],[-.34,1.1,.37],[.34,1.1,.37],[-.2,1.9,.52],[.2,1.9,.52]]),...ah(-.48,.92,.36,4),L(new Ve(.09,.028,4,7,4.2),x.k3,p(-.48,.52,.36,0,0,2.6))]},lC={wheel:()=>[-1,1].flatMap(n=>uM(n*.52,.42,.52,11,x.k2)),body:()=>[...[-1,1].flatMap(n=>[...[-.85,-.3,.25,.8].map(t=>L(A(.56,.08,.38,.02),E1,p(n*.54,.46+Math.cos(t)*.68,Math.sin(t)*.68,t))),L(A(.1,.6,.5,.03),x.k1,p(n*.24,.78,0)),L(new q(.17,.17,.1,8),x.b0,p(n*.78,.46,0,0,0,na)),L(rn(.17,1.9,9),x.k1,p(n*.72,2.95,-.86,-.1,0,-n*.13)),L(new q(.27,.19,.24,9),x.k3,p(n*.84,3.9,-.96,-.1,0,-n*.13)),L(new q(.21,.21,.1,9),x.b0,p(n*.7,2.75,-.84,-.1,0,-n*.13)),...$c(n,n*.98,1.98,.54,x.r1,x.r0),L(A(.14,.62,.62,.05),x.r0,p(n*.46,2.32,.36,.1,n*.25,n*.12)),L(A(.17,.08,.66,.03),x.b0,p(n*.43,2.63,.38,.1,n*.25,n*.12)),Ws([[n*.5,1.4,-.7],[n*.98,1.2,-.4],[n*.86,1.1,.2],[n*.5,1.2,.5]],.075,x.k0)]),yi([[.92,.52,.5,.6],[1.35,.78,.72,.82],[1.95,.88,.7,.98],[2.4,.66,.3,.9]],fM),yi([[.98,.58,.6,.5],[1.25,.76,.8,.6]],x.r0,ks),yi([[1.72,.9,.9,.7],[2.14,.84,.66,.7]],x.r1,ks),L(A(1.3,.16,1.16,.05),x.b0,p(0,.96,-.02)),L(A(.92,.07,.14,.02),x.b0,p(0,1.3,.75)),L(A(1.02,.07,.14,.02),x.b0,p(0,1.7,.8)),...[-.36,.36].map(n=>L(A(.07,.42,.14,.02),x.k3,p(n,1.5,.7,0,n>0?.5:-.5))),...Kl([[-.62,1.85,.52],[.62,1.85,.52],[-.3,1.95,.72],[.3,1.95,.72],[-.44,1.1,.5],[.44,1.1,.5]],.05),...uC(),...ah(-.62,.92,.5,5,.07),...ah(.56,.92,.52,3,.07)]};function uC(){const n=[L(A(1.24,.12,.84,.03),x.k3,p(0,1.62,-1.08))];for(const e of[2.2,2.78]){for(const i of[-.68,-1.5])n.push(L(A(1.3,.08,.06,.02),e>2.5?x.b0:x.k3,p(0,e,i)));for(const i of[-.63,.63])n.push(L(A(.06,.08,.86,.02),e>2.5?x.b0:x.k3,p(i,e,-1.09)))}for(let e=0;e<5;e++)if(n.push(L(new Pe(.05,1.2,.05),x.k2,p(-.6+e*.3,2.2,-1.5))),e<3)for(const i of[-.63,.63])n.push(L(new Pe(.05,1.2,.05),x.k2,p(i,2.2,-.7-e*.38)));const t=["#8d7b62","#7c6a53","#6b5a45"];return[[-.32,2.35,-1.15,.5,.6,.5],[.3,2.5,-1.05,-.7,2.4,.4],[.02,2.75,-1.22,.9,-.5,-.5]].forEach(([e,i,o,s,r,a],c)=>n.push(...Fh(t[c],x.k1,p(e,i,o,s,r,a,1.05)))),[[.1,2.1,-1.1,1.2,.3],[-.35,2.7,-1.2,.5,-.6],[.42,2.8,-1.3,-.4,.5],[.2,3,-.95,.2,-.9]].forEach(([e,i,o,s,r],a)=>n.push(L(new q(.06,.08,1,6),t[a%3],p(e,i,o,s,0,r)),L(A(.2,.15,.2,.03),x.b0,p(e,i,o,s,0,r).multiply(p(0,.5,0))))),n}const fC=n=>n?[...[0,1,2].map(t=>[.62-t*.05,.05,0,1.6-t*.1,.8,0]),...[-.72,.72].map(t=>[.3,.09,t*1.14,3.98,-.98,-na]),[.9,.07,0,2.43,-.3,-1.2]]:[...[0,1].map(t=>[.4,.05,0,1.53-t*.1,.59,0]),...[-.2,.2].flatMap(t=>[0,1].map(e=>[.24,.055,t,2-e*.035,-.6-e*.12,-na+.2-e*.5]))],hC=[{color:"#6f5d49",dark:"#3b3128",size:1.55,at:[0,2.62,.12]},{color:x.r2,dark:"#2a1a13",size:1.45,at:[0,2.42,.5]}],mn=[];function pr(n,t,e={}){const i=e.big?1.45:1,o=e.big?lC:cC,s=In({side:Me,dust:.2,edge:"#ff6a24",edgeS:qm,lift:Xm}),r=new en({color:"#ff9a35",side:Me}),a=new Zt,c=new Zt,l=new Zt;a.add(c,l),l.position.y=.46,l.add(wt(o.wheel(),s)),c.add(wt(o.body(),s));for(const[S,y,H,P,U,F]of fC(e.big)){const R=new Gt(new He(S,y),r);R.position.set(H,P,U),R.rotation.x=F,c.add(R)}const u=new Zt,{color:f,dark:h,size:d,at:g}=hC[e.big?1:0],_=Xl({color:f,dark:h,m:s,eye:r});u.position.set(...g),_.g.scale.setScalar(d),_.g.position.y=-.3*d,u.add(_.g),c.add(u);const m=[-1,1].map(S=>{const y=Xc(e.big?.15:.1,e.big?x.r0:x.k2,1.6,s),H=Xc(e.big?.17:.095,e.big?x.r1:x.k3,1.45,s),{cl:P,jaws:U}=aC(s,e.big?1.35:1.05,e.big?x.r1:x.k2);return c.add(y,H,P),{s:S,a:y,f:H,cl:P,jaws:U,h:I(S*.95,1.1,.5)}});a.scale.setScalar(i),a.position.set(n,0,t),vt.add(a);const v=new Gt(new c0(.1,1,28,1,-.6,1.2),new en({color:"#ffa23c",transparent:!0,opacity:0,depthWrite:!1,blending:ti}));v.rotation.x=-Math.PI/2,v.position.y=.06,vt.add(v);const w={g:a,b:c,h:u,rg:l,arms:m,m:s,mg:r,mark:v,k:i,big:!!e.big,p:I(n,0,t),home:I(n,0,t),v:I(),yaw:V(0,6),hp:e.hp??(e.big?8:3),max:e.hp??(e.big?8:3),st:e.sleep?"sleep":"idle",t:0,flash:0,drop:e.drop,grp:e.grp||0,rise:e.sleep?0:1,alive:!0,grip:null,tint:new St("#ff9430")};return mn.push(w),w}let be,ns,Xu=!1,Po,hM,A0,R0;const dM=[],pM=.4;function jl(){if(be)return;try{be=new(window.AudioContext||window.webkitAudioContext)}catch{return}ns=be.createGain(),ns.gain.value=.55,ns.connect(be.destination);const n=be.createBuffer(1,be.sampleRate*3,be.sampleRate),t=n.getChannelData(0);let e=0;for(let s=0;s<t.length;s++)e=e*.985+(Math.random()*2-1)*.015,t[s]=e*7;jl.n=n,Po=be.createGain(),Po.gain.value=0,Po.connect(ns);const i=be.createBufferSource();i.buffer=n,i.loop=!0;const o=be.createBiquadFilter();o.type="lowpass",o.frequency.value=320,i.connect(o).connect(Po),i.start(),hM=o;for(const s of[41,61.7,82.6]){const r=be.createOscillator(),a=be.createGain();r.type="triangle",r.frequency.value=s,a.gain.value=.1,r.connect(a).connect(Po),r.start(),dM.push(r)}Po.gain.linearRampToValueAtTime(pM,be.currentTime+4)}function Nt(n,t,e=.2,i="sine",o=n,s=0){if(!be)return;const r=be.currentTime+s,a=be.createOscillator(),c=be.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(Math.max(20,o),r+t),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(e,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(c).connect(ns),a.start(r),a.stop(r+t+.05)}function ue(n,t,e,i=1){if(!be)return;const o=be.currentTime,s=be.createBufferSource(),r=be.createBiquadFilter(),a=be.createGain();s.buffer=jl.n,r.type="bandpass",r.frequency.value=e,r.Q.value=i,a.gain.setValueAtTime(t,o),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(r).connect(a).connect(ns),s.start(o,Math.random()*2),s.stop(o+n)}function qc(n,t){if(!be)return;const e=be.currentTime,i=Po.gain.value;Po.gain.cancelScheduledValues(e),Po.gain.setValueAtTime(i,e),Po.gain.linearRampToValueAtTime(pM*n,e+t)}function mM(n){if(!be)return;const t=be.currentTime,e=(i,o)=>{const s=i.value;i.cancelScheduledValues(t),i.setValueAtTime(s,t),i.linearRampToValueAtTime(o,t+n)};e(Po.gain,0),e(hM.frequency,50);for(const i of dM)e(i.detune,-1400);[0,.16,.38,.68].forEach((i,o)=>Nt(78-o*9,.3,.3-o*.05,"triangle",34,i*n))}function c2(n,t){if(!be)return;const e=be.currentTime,i=be.createBufferSource(),o=be.createBiquadFilter(),s=be.createGain();i.buffer=jl.n,i.loop=!0,o.type="bandpass",o.frequency.setValueAtTime(1500,e),o.frequency.linearRampToValueAtTime(3200,e+n),s.gain.setValueAtTime(t,e),s.gain.setValueAtTime(t,e+n),s.gain.linearRampToValueAtTime(0,e+n+.05),i.connect(o).connect(s).connect(ns),i.start(e),i.stop(e+n+.1)}function Zl(n,t){if(!be)return;if(!A0){if(n<=0)return;const i=be.createBufferSource();i.buffer=jl.n,i.loop=!0,R0=be.createBiquadFilter(),R0.type="bandpass",R0.Q.value=.9,A0=be.createGain(),A0.gain.value=0,i.connect(R0).connect(A0).connect(ns),i.start()}const e=.5+.3*Math.sin(t*.9)+.2*Math.sin(t*2.3);A0.gain.setTargetAtTime(n*(.6+.5*e),be.currentTime,.2),R0.frequency.setTargetAtTime(220+n*260+e*160,be.currentTime,.3)}const ke=(n=1)=>{for(const[t,e]of[[1,.16],[2.76,.1],[5.4,.06],[8.9,.03]])Nt(210*t*n*(.96+Math.random()*.08),.35/Math.sqrt(t),e,"triangle");ue(.12,2,1800)},gi=(n=1)=>{Nt(105,.16+.1*n,.42*n,"sine",34),Nt(58,.1,.16*n,"triangle",30),ue(.09,3*n,170,.6)},zh=(n=1)=>{ue(.32,3.2*n,520,.5),ue(.2,1.6*n,2100,.8),Nt(130,.24,.16*n,"sawtooth",45)},dC=()=>{ue(.85,3,2600,.6),ue(.6,2.4,900,.6),Nt(880,.5,.05,"triangle",420)},pC=n=>{Nt(180,.7,.12,"sine",700+n*160),Nt(362,.7,.05,"triangle",1400+n*320),Nt(98+n*14,.7,.3,"sine",60,.62)},mC=n=>[1,1.5,2].slice(0,n).forEach((t,e)=>Nt(880*t,.4,.05,"sine",870*t,e*.02)),gC=(n=0)=>[523,659,784,988,1175].forEach((t,e)=>Nt(t*(1+n*.122),1.8,.1,"sine",t*(1+n*.122),e*.09));let Hd=0,qu=0;const gM=(n,t=1)=>{if(Hd-=n,Hd>0)return;const e=[[220,277,330,415],[185,277,330,440],[147,220,277,370],[165,247,330,415]][Math.floor(qu/8)%4];qu%8==0&&e.forEach(i=>{Nt(i/2,5.4,.07*t,"triangle"),Nt(i,5.4,.035*t)}),Nt(e[[0,2,3,1,2,3,1,2][qu%8]]*2,2.4,.075*t),qu++,Hd=.62};fe("mute").onclick=()=>{Xu=!Xu,ns&&(ns.gain.value=Xu?0:.55),fe("mute").textContent=Xu?"소리 켜기":"소리 끄기",fe("mute").blur()};const vC={move:'<span class="wasd"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>',attack:'<kbd class="mouse"></kbd><kbd>J</kbd>',mash:'<kbd class="mouse mash"></kbd><kbd class="mash">J</kbd>',dash:'<kbd class="space"></kbd>'},xC={move:"stick",attack:"bA",mash:"bA",dash:"bD"},Gv={};function Tc(n,t=5){if(!Gv[n]){if(Gv[n]=!0,document.body.classList.contains("touch")){const e=fe(xC[n]);e.classList.add("hint"),no(t,()=>e.classList.remove("hint"));return}fe("guide").innerHTML=vC[n],fe("guide").classList.remove("off"),E.guideT=t}}function Ea(){E.guideT=0,fe("guide").classList.add("off")}const kr=()=>{[...fe("hp").children].forEach((n,t)=>n.classList.toggle("x",t>=M.hp)),[...fe("sh").children].forEach((n,t)=>n.classList.toggle("on",t<E.got))};function _C(n){E.guideT>0&&(E.guideT-=n)<=0&&Ea()}const MC=new wa({color:"#2f6fe8",emissive:"#1a55ff",emissiveIntensity:1.15,flatShading:!0,roughness:.25}),yC=(()=>{const n=new vi;for(let e=0;e<8;e++){const i=e%2?.15:.46,o=e*Math.PI/4;e?n.lineTo(Math.sin(o)*i,Math.cos(o)*i):n.moveTo(0,i)}const t=new Ri(n,{depth:.04,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:1});return t.translate(0,0,-.02),t})(),ia=[],wC=new Le({transparent:!0,depthWrite:!1,blending:ti,uniforms:{t:We.t},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float r=length(u)*2.;float a=smoothstep(1.,0.,r);float w=smoothstep(.05,0.,abs(r-fract(t*.35)))*(1.-r);gl_FragColor=vec4(vec3(.12,.32,.95)*(a*a*.5+w*.6),1.);}"});function vM(n,t,e=1.15){const i=new Zt,o=new Gt(yC,MC);o.position.y=e,i.add(o);const s=new Gt(new He(4.6,4.6),wC);s.rotation.x=-Math.PI/2,s.position.y=.07,s.renderOrder=4,i.add(s);const r=new Fs("#4b8cff",9,8,1.6);r.position.y=1.2,i.add(r),i.position.set(n,0,t),vt.add(i);const a={g:i,m:o,p:I(n,0,t),t:0};return ia.push(a),a}function SC(n){for(const t of ia)t.t+=n,t.m.rotation.y+=n*1.6,t.m.position.y=1.2+Math.sin(E.time*2)*.12+Math.max(0,.6-t.t)*3,E.mode==="play"&&t.t>.4&&M.p.distanceTo(t.p)<1.5&&M.st!=="dead"&&(t.dead=!0,vt.remove(t.g),E.got=Math.min(3,E.got+1),M.hp=Math.min(4,M.hp+1),kr(),gC(E.got),Gn(M.p.clone().setY(2.6),30,"#5b9bff",5),E.cp=M.p.clone());for(let t=ia.length-1;t>=0;t--)ia[t].dead&&ia.splice(t,1)}const bC=.5,Yu=.95,Cl=(n,t)=>n?n.clone().multiply(t):t;function l2(n,t,e,i=x.k3){for(const o of[-.26,.26])n(A(.08,e,.08,.01),i,Cl(t,p(o,e/2,0)));for(let o=.3;o<e;o+=bC)n(new Pe(.5,.05,.05),i,Cl(t,p(0,o,0)))}function Yc(n,t,e,i=x.k3){e.forEach(([o,s,r],a)=>{n(new q(.04,.05,Yu,5),i,Cl(t,p(o,s+Yu/2,r)));const c=e[a+1];if(c)for(const[l,u]of[[Yu,.05],[Yu*.5,.03]])n(Pt([o,s+l,r],[c[0],c[1]+l,c[2]],u,5),i,t)})}const EC=(n,t,e,i=0,o=Math.PI*2)=>[...Array(e+1)].map((s,r)=>{const a=i+(o-i)*r/e;return[Math.sin(a)*n,t,Math.cos(a)*n]}),xM=(n=.07)=>new q(n*.75,n,n*1.2,6,1);function va(n,t,e,i,o,s=.07,r=x.b0){for(let a=0;a<o;a++){const c=o>1?a/(o-1):0;n(xM(s),r,Cl(t,p(e[0]+(i[0]-e[0])*c,e[1]+(i[1]-e[1])*c,e[2],Math.PI/2)))}}function u2(n,t,e,i,o,s=.08,r=x.b0){for(let a=0;a<o;a++)n(xM(s),r,Cl(t,p(0,i,0,0,a*6.283/o).multiply(p(0,0,e,Math.PI/2))))}const _M=(n,t,e)=>{const i=new vi;i.moveTo(0,0),i.lineTo(n,0),i.lineTo(0,t);const o=new Ri(i,{depth:e,bevelEnabled:!1});return o.translate(0,0,-e/2),o},Wv=4.6,ei=8.6,hc="#5c2a1e",W0="#4b4138",Is="#241d19";function f2(n,t=0){const e=[];return n((i,o,s,r=t)=>e.push(L(i,o,s,r))),wt(e)}const TC=()=>f2(n=>{for(const t of[-1,1]){const e=t*Wv;n(A(1.7,.5,2.3,.08),Is,p(e,.2,0)),n(A(1.35,.5,2,.08),W0,p(e,.62,0));for(const i of[-.62,.62])n(A(.92,ei,.42,.06),W0,p(e,ei/2,i),2);n(A(.6,ei,.9,.04),Is,p(e+t*.1,ei/2,0),2),n(A(.16,7.4,.5,.03),x.b0,p(e-t*.5,4.4,0));for(const i of[1.6,3.2,6.4])n(A(1.08,.26,1.84,.04),hc,p(e,i,0)),va(n,null,[e-.36,i,.94],[e+.36,i,.94],3,.06);for(const i of[-.7,.7])n(_M(1.5,1.5,.16),hc,p(e-t*.45,ei-.5,i,Math.PI,t>0?Math.PI:0));n(rn(.17,6,8),x.b0,p(e+t*.72,4.6,.35)),n(A(.5,.9,.5,.05),Is,p(e+t*.72,2,.35))}n(A(10.9,1.05,1.5,.08),hc,p(0,ei,0));for(const t of[-.55,.55])n(A(11.2,.18,2.1,.04),W0,p(0,ei+t,0));for(let t=-4;t<=4;t++)n(A(.16,.95,1.9,.03),hc,p(t*1.22,ei,0));va(n,null,[-4.9,ei+.55,1.05],[4.9,ei+.55,1.05],9,.06);for(const t of[-1.9,1.9])n(new q(.72,.78,1.5,12),W0,p(t,ei+1.35,0)),n(new q(.86,.86,.2,12),x.b0,p(t,ei+.75,0)),n(new q(.5,.86,.35,12),Is,p(t,ei+2.2,0));n(Pt([-1.9,ei+1.7,.2],[1.9,ei+1.7,.2],.16,8),x.b0),l2(n,p(Wv+.05,.9,.98),ei-.7,x.k3),Yc(n,p(0,ei+.64,0),[[3.1,0,.9],[5.4,0,.9],[5.4,0,-.9],[3.1,0,-.9]])}),AC=()=>f2(n=>{n(A(7.6,.95,2.3,.1),W0,p(0,.75,0)),n(A(7.75,.34,2.7,.06),"#8b6a35",p(0,.17,0)),n(A(7.2,.2,1.9,.05),hc,p(0,1.28,0));for(let t=-4;t<=4;t++)n(A(.18,.72,2.5,.04),hc,p(t*.86,.74,0));va(n,null,[-3.4,.19,1.36],[3.4,.19,1.36],9,.07,Is);for(const t of[-1,1])n(A(.5,.8,.9,.05),Is,p(t*3.85,.75,0)),n(rn(.4,4.2,12),"#8f7040",p(t*1.9,3.2,0)),n(new q(.62,.78,.4,12),Is,p(t*1.9,1.5,0))}),RC=()=>{const n=f2(t=>{t(A(7.9,.06,2.9,.02),Is,p(0,.03,0)),t(A(7.2,.06,2.4,.02),"#6e4d28",p(0,.06,0));for(let e=-3;e<=3;e++)t(A(.34,.03,2.2,.01),Is,p(e,.095,0,0,.5))});return n.castShadow=!1,n},CC=1.35,la=[],PC=In({side:Me});function LC(n,t,e=1,i=I()){for(let s=0;s<t;s++){const r=wt([L(ee([()=>A(V(.2,.5),V(.12,.35),V(.2,.5),.03),()=>rn(V(.07,.14),V(.4,.8),6),()=>A(V(.3,.7),.05,V(.3,.5),.015)])(),ee([x.k2,x.k3,x.r1,x.b0]))]);r.position.copy(n).add(dn(.5)),r.position.y+=1,vt.add(r),la.push({m:r,v:dn(5*e).add(I(0,5,0)).addScaledVector(i,11),w:dn(9),t:0,r:.12})}const o=wt(Fh("#3a322a",x.k0),PC);o.geometry.translate(0,-.3,0),o.position.copy(n).add(I(0,2.5*e,0)),o.scale.setScalar(e*CC),vt.add(o),la.push({m:o,v:dn(3).add(I(0,6,0)).addScaledVector(i,9),w:dn(6),t:0,r:.3,keep:!0})}function IC(n,t,e){for(let i=0;i<t;i++){const o=wt([L(ee([()=>A(V(.12,.26),.05,V(.1,.2),.015),()=>rn(V(.04,.07),V(.2,.35),6),()=>A(.13,.13,.13,.03)])(),ee([x.b1,x.k3,x.r1]))]);o.position.copy(n).add(dn(.3)),vt.add(o);const s=dn(3).addScaledVector(e,V(3,8));s.y=V(3,7),la.push({m:o,v:s,w:dn(14),t:4,r:.07})}}function DC(n){for(let t=la.length-1;t>=0;t--){const e=la[t];e.t+=n,e.v.y-=22*n,e.m.position.addScaledVector(e.v,n);const i=Math.exp(-(e.m.position.y<=e.r+.02?5:0)*n);e.m.rotation.x+=e.w.x*n,e.m.rotation.y+=e.w.y*n,e.m.rotation.z+=e.w.z*n,e.m.position.y<e.r&&(e.m.position.y=e.r,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w.multiplyScalar(.6)),e.v.x*=i,e.v.z*=i,e.w.multiplyScalar(i),e.t>7&&!e.keep&&(e.m.position.y-=n*.5+.02,e.r=-9,e.t>8.5&&(vt.remove(e.m),e.m.geometry.dispose(),la.splice(t,1)))}}const h2=420,UC=.05,d2=new nn;d2.setAttribute("position",new ie([-.5,0,0,.2,-.5,0,.5,0,0,.2,.5,0],3));d2.setIndex([0,1,2,0,2,3]);const Es=new eo(d2,new en({transparent:!0,depthWrite:!1,side:Me,blending:ti,fog:!1}),h2);Es.frustumCulled=!1;Es.renderOrder=9;vt.add(Es);const ws=[],$v=new pe,Ku=I(),Vd=I(),ju=I(),MM=new St;for(let n=0;n<h2;n++)Es.setColorAt(n,MM.set("#000"));function f0(n){ws.length>=h2&&ws.shift(),ws.push({g:0,dr:3,w:.07,l:.2,b:1.6,c:"#ffe0b0",...n,t:0})}function $s(n,t,e,{sp:i=20,spread:o=.45,c:s="#ffe0b0",...r}={}){for(let a=0;a<e;a++){const c=t.clone().add(I((Math.random()-.5)*2,Math.random()*1.1-.15,(Math.random()-.5)*2).multiplyScalar(o)).normalize().multiplyScalar(i*(.35+Math.random()*.85));f0({p:n.clone(),v:c,l:.1+Math.random()*.2,g:26,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,...r})}}function NC(n){for(let t=ws.length-1;t>=0;t--)(ws[t].t+=n)>ws[t].l&&ws.splice(t,1);ws.forEach((t,e)=>{t.v.y-=t.g*n,t.v.multiplyScalar(Math.exp(-t.dr*n)),t.p.addScaledVector(t.v,n),t.g&&t.p.y<.05&&(t.p.y=.05,t.v.y*=-.4);const i=1-t.t/t.l,o=t.v.length()||.001;Ku.copy(t.v).divideScalar(o),ju.copy(re.position).sub(t.p).normalize(),Vd.crossVectors(ju,Ku).normalize(),ju.crossVectors(Ku,Vd),$v.makeBasis(Ku.multiplyScalar(t.len??.08+o*UC),Vd.multiplyScalar(t.w*i),ju).setPosition(t.p),Es.setMatrixAt(e,$v),Es.setColorAt(e,MM.set(t.c).multiplyScalar(t.b*Math.min(1,i*2)))}),Es.count=ws.length,Es.instanceMatrix.needsUpdate=!0,Es.instanceColor.needsUpdate=!0}const yM=14,Jl={in:[1,.62,.2],out:[.85,.1,.01]},p2={in:[.4,.68,1.1],out:[.02,.09,.8]},FC=new c0(.2,1,72,1),wM=[...Array(yM)].map(()=>{const n={k:{value:0},w:{value:.3},sd:{value:0},cut:{value:-2},a:{value:I()},b:{value:I()}},t=new Gt(FC,new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:n,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float k,w,sd,cut;uniform vec3 a,b;float h(float x){return fract(sin(x*127.1+sd)*43758.5);}
       void main(){float r=length(p),an=atan(p.x,p.y);if(p.y/r<cut)discard;
        float s=an*7.,i=floor(s),f=fract(s),jag=mix(h(i),h(i+1.),f);
        float th=w*pow(1.-k,1.4)*(.45+jag),d=(.98-r)/max(th,.001);
        if(d>1.||r>.98||h(floor(an*13.)+9.)<k*k*.9)discard;
        gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);}`}));return t.visible=!1,t.renderOrder=9,vt.add(t),{o:t,u:n,t:1,l:1,r:1}});let kC=0;const zC=I(0,0,1),OC=I(0,1,0);function xa(n,t,{r:e=2,l:i=.22,w:o=.35,c:s=Jl,flat:r=!1,cut:a=-2}={}){const c=wM[kC++%yM];c.o.position.copy(n),r?c.o.quaternion.setFromEuler(new $n(-Math.PI/2,0,Math.atan2(-t.x,-t.z),"XYZ")):c.o.quaternion.setFromUnitVectors(zC,t.lengthSq()?t:OC),c.u.sd.value=Math.random()*50,c.u.w.value=o,c.u.cut.value=a,c.u.a.value.fromArray(s.in),c.u.b.value.fromArray(s.out),c.t=0,c.l=i,c.r=e}function BC(n){for(const t of wM){if(t.t+=n,t.o.visible=t.t<t.l,!t.o.visible)continue;const e=t.t/t.l;t.u.k.value=e,t.o.scale.setScalar(t.r*(.25+.75*(1-(1-e)**3)))}}const SM=["#fff0c8","#ffb347","#ff6a1a","#e0300c"],bM=["#dbe8ff","#6fa4ff","#2f66ff"];function EM(n,t,e,i,o=!0){$s(n,t,i?34:16,{sp:i?34:24,spread:i?.6:.5,c:SM,w:i?.13:.1}),e&&$s(n,t,e*(i?8:4),{sp:28+e*3,spread:.35,c:bM,w:.1});const s=e>1?p2:Jl;o?(HC(n,t,e,i),xa(n,t,{r:1.3+e*.15,l:.16,w:.24,c:s})):VC(n,t,e),i&&GC(n,t)}function HC(n,t,e,i){const o=Math.random()<.5?1:-1;for(const[s,r,a]of[[1,1,e?"#dce8ff":"#fff0d6"],[.7,1.9,e?"#1f58ff":"#ff5a14"]])f0({p:n.clone().addScaledVector(t,(1-s)*.6),v:I(t.z,.35*o,-t.x).normalize().multiplyScalar(.01),len:((i?5.2:3.6)+e*.4)*s,w:(i?.2:.14)*r,l:i?.15:.11,c:a,b:1.5,dr:0})}function VC(n,t,e){for(let i=0;i<3;i++)xa(n.clone().addScaledVector(t,i*1.3-.2),t,{r:(2.3-i*.55)*(1+e*.08),l:.2+i*.05,w:.36,c:e>i?p2:Jl})}function GC(n,t){xa(n.clone().setY(.12),t,{r:4.4,l:.3,w:.2,flat:!0,cut:.1});for(let e=0;e<12;e++){const i=e*.524;gn(n.clone().setY(.15),1,.1,{v:I(Math.cos(i)*8,.4,Math.sin(i)*8).addScaledVector(t,4),l:.4+Math.random()*.25,s0:.3,s1:1.5,a:.34,dr:5})}}function WC(n,t,e,i=1){$s(n,I(0,1,0).addScaledVector(t,.7),40,{sp:24*i,spread:1,c:SM,w:.15,l:.45}),e&&$s(n,I(0,1,0),e*10,{sp:20,spread:1,c:bM,w:.12,l:.4}),xa(n,I(0,1,0),{r:3.6*i,l:.3,w:.2,c:e?p2:Jl}),xa(n,t,{r:2.6*i,l:.24,w:.34});for(let o=0;o<16;o++){const s=o<8;Ae.emit({p:n.clone().add(dn(.4)),v:dn(4.5*i).add(I(0,s?3:5,0)).addScaledVector(t,3),l:s?.28+Math.random()*.2:.7+Math.random()*.6,s0:.5*i,s1:(s?1.5:2.3)*i,a:s?.95:.55,c:s?"#ff6a12":"#1d1612",dr:3.2})}}function TM(n,t){Lr||E.kick.copy(n).setY(0).multiplyScalar(t)}function $C(n){BC(n),E.kick.multiplyScalar(Math.exp(-11*n))}const XC=.4,qC=4.5,YC=1;function KC(n){n.fly=XC,n.flyHit=new Set([n])}function AM(n,t){if(n.fly>0&&(n.fly-=t,Math.random()<.6&&gn(n.p.clone().setY(.15),1,.8,{a:.3}),!(n.v.length()<qC)))for(const e of mn){if(!e.alive||e.rise<.8||n.flyHit.has(e))continue;const i=e.p.clone().sub(n.p).setY(0);i.length()>1.15*(n.k+e.k)||(n.flyHit.add(e),Bh(e,YC,i.lengthSq()?i.normalize():I(0,0,1)),n.v.multiplyScalar(.55),E.shake=Math.max(E.shake,.4),gi(1))}}const jC=5,ZC=.28,JC=.55,QC=.4,tP=.35;function eP(n){let t=!1;for(const e of mn)!e.alive||e.p.distanceTo(M.p)>jC||!(e.st==="lunge"&&!e.did)&&!(e.st==="wind"&&n(e)<ZC)||(t=!0,e.did=!0,e.miss=!0);t&&(E.focus=JC,M.heat=Math.min(.95,M.heat+tP),Nt(1250,.5,.09,"sine",420),ue(.45,1.5,3200,.8),$s(M.p.clone().setY(1.6),I(0,.3,0),14,{sp:14,spread:1,c:"#cfe0ff",g:0,l:.25}))}function nP(n){mn.some(t=>t.alive&&t.rise>0&&t.p.distanceTo(n)<16)||(E.focus=Math.max(E.focus,QC))}const iP=24;function Oh(n,t,e){const i=Math.abs(t.x*Math.sin(n.yaw)+t.z*Math.cos(n.yaw));n.sq={t:0,n:e,front:i}}function RM(n,t){const e=n.sq;if(!e)return;e.t+=t;const i=e.n*Math.exp(-7*e.t)*Math.cos(iP*e.t),o=e.front;n.g.scale.set(n.k*(1+i*(o-(1-o))),n.k*(1+i*.35),n.k*(1-i*(o-(1-o)))),e.t>.8&&(n.sq=null,n.g.scale.setScalar(n.k))}const Kc=[{dmg:1,reach:3.4,push:1,slash:.8,light:0,drip:0},{dmg:1.2,reach:3.7,push:1.15,slash:.95,light:1.5,drip:2},{dmg:1.4,reach:4.1,push:1.3,slash:1.1,light:3,drip:5},{dmg:1.7,reach:4.6,push:1.5,slash:1.3,light:5,drip:10}],oP=.75,sP=.3,Xv=10,ul=I(),$a=I(),T1=new Fs("#4b8cff",0,9,1.6);vt.add(T1);let Xa=0,ch=0,C0=1,Lf=0,Gd=0,dc=[];function rP(){for(let n=0;n<Xv;n++){const t=n/Xv*Math.PI*2;dc.push({from:M.p.clone().add(I(Math.cos(t)*2.6,.3+n%3*.9,Math.sin(t)*2.6)),a:t,t:-(n%6)*.05})}pC(E.got)}function aP(n){for(const t of dc){t.t+=n;const e=Qt(t.t/(oP-.25),0,1);if(t.t<0)continue;const i=e*e,o=Math.sin(e*Math.PI)*.8;$a.copy(t.from).lerp(ul,i),$a.x+=Math.cos(t.a+e*7)*o,$a.z+=Math.sin(t.a+e*7)*o,t.last&&f0({p:$a.clone(),v:$a.clone().sub(t.last).multiplyScalar(8),l:.16,w:.09,c:"#9dc0ff",dr:0}),t.last=$a.clone(),e>=1&&(t.done=!0)}dc.length&&dc.every(t=>t.done)&&(dc=[],ch=E.got,Lf=2.2,$s(ul,I(0,.4,0),12+ch*4,{sp:12,spread:1,c:"#c5daff"}))}function cP(n){rh.updateWorldMatrix(!0,!1),ul.copy(JR).applyMatrix4(rh.matrixWorld),E.got>ch&&!dc.length&&rP(),aP(n),Xa=ne(Xa,ch,9,n),Lf*=Math.exp(-4*n),C0=ne(C0,E.mode==="sky"?sP:1,1.2,n);const t=Kc[Math.floor(Xa)],e=Kc[Math.ceil(Xa)],i=o=>W(t[o],e[o],Xa%1);for(Q3.value=Xa*C0+Lf*.5,T1.position.copy(ul),T1.intensity=i("light")*C0*(1+Lf),Gd+=i("drip")*n*C0;Gd>1;Gd--)f0({p:ul.clone().add(I((Math.random()-.5)*.4,0,(Math.random()-.5)*.4)),v:I((Math.random()-.5)*2.5,.5+Math.random(),(Math.random()-.5)*2.5),l:.35+Math.random()*.25,w:.05,c:"#a9c8ff",g:14,dr:.5})}const lP=.07,uP=.15,fP=11,hP=4.5,dP=1.9,pP=.4,mP=1,m2=(n,t=9,e=1)=>{if(M.inv>0||M.st==="dodge"||M.st==="dead"||E.mode!=="play")return;M.hp=Math.max(0,M.hp-e),kr(),M.inv=1.1,M.st="hurt",M.t=0;const i=M.p.clone().sub(n).setY(0).normalize();M.v.copy(i.multiplyScalar(t)),E.shake=.55,E.slow=.09,ke(.6),Gn(M.p.clone().setY(1.4),14),gn(M.p.clone().setY(1),5),M.hp<=0&&(M.st="dead",M.t=0,Nt(160,1.2,.25,"sawtooth",40))},Bh=(n,t,e,i=!1)=>{var l;if(t>0&&((l=n.guard)!=null&&l.call(n,e,i)))return;const o=Kc[E.got],s=E.got;n.hp-=t;const r=n.hp<=0,a=r||i;n.flash=1,n.v.addScaledVector(e,(n.big?hP:fP)*o.push*(i?dP:1)),E.slow=a?uP:lP,E.shake=Math.max(E.shake,a?.65:.26),TM(e,a?mP:pP);const c=n.p.clone().setY(1.6*n.k);Oh(n,e,i?.5:.34),IC(c,i?5:2,e),EM(c.clone().addScaledVector(e,-.7*n.k),e,s,a,!i),i&&KC(n),ke(n.big?.7:1),gi(a?1.3:.8),mC(s),n.struck?n.struck(i):(n.st!=="wind"||!n.big)&&(n.st="stun",n.t=0),r&&(n.alive=!1,vt.remove(n.g,n.mark),WC(c,e,s,n.k),LC(n.p,n.big?16:9,n.k,e),Nt(90,.5,.4,"sine",35),ue(.7,3,500,.5),nP(n.p),n.drop&&no(.65,()=>vM(n.p.x,n.p.z)))},Ds=I(-1.2,0,-12.6),A1=4,qv=.2,R1=.42,Yv=.1,gP=.6,Kv=1.1,vP=1,xP=2,lh=1.4,Pl=1.15,to=I(Math.sin(Fe),0,Math.cos(Fe)),zs=I(Math.cos(Fe),0,-Math.sin(Fe)),_P=Ds.clone().addScaledVector(to,-1.75),Te={p:Ds,y:A1,st:"open",t:0,onHit:null};let If,Ac,$0;function MP(){const n=new Zt;n.position.copy(Ds),n.rotation.y=Fe,vt.add(n);const t=wt([L(A(1.7,6.3,.8,.08),x.k2,p(0,3,-1.75),1.6),L(A(2,.9,2.7,.1),x.r0,p(0,6,-.7)),...[1.3,2.9,4.5].map(o=>L(A(1.8,.16,.9,.03),x.b0,p(0,o,-1.75))),L(rn(.13,4.6,7),x.k1,p(1.02,2.8,-1.7))]),e=wt([L(A(3.1,.14,2.5,.03),"#7d5a2a",p(0,.05,0)),...[-1.2,-.6,0,.6,1.2].map(o=>L(A(.24,.03,2.3,.01),x.k0,p(o,.13,0,0,.4)))]);e.castShadow=!1,n.add(e),If=wt([L(A(lh*2,.75,Pl*2,.1),x.k3,p(0,.42,0)),L(A(lh*2+.1,.2,Pl*2+.1,.04),x.b1,p(0,.1,0))]),Ac=wt([L(new q(.3,.3,1,10),x.b0,p(0,.5,0))]),$0=new Gt(new wn(.17,10,8),new en),$0.position.set(0,6.05,.72),n.add(t,If,Ac,$0);const i=wi(t);Mo.mesh(t),wi(Ac,i),wi($0,i),wi(If),CM()}function CM(){If.position.y=Te.y+(Te.st==="warn"?Math.sin(E.time*60)*.05:0),Ac.position.y=Te.y+.7,Ac.scale.y=Math.max(.1,5.6-Ac.position.y);const n=Te.st==="warn"?4:Te.st==="open"?.5:1.8;$0.material.color.set("#ff9430").multiplyScalar(n)}const PM=n=>{const t=n.clone().sub(Ds);return Math.abs(t.dot(zs))<lh&&Math.abs(t.dot(to))<Pl};function LM(){Te.st==="open"&&(Te.st="warn",Te.t=0,Nt(90,R1,.25,"sawtooth",150),ue(R1,1.6,700))}const IM=n=>m2(n,13,M.st==="held"?xP:vP);function yP(){var t;const n=st(24,8,M.p.distanceTo(Ds));E.shake=Math.max(E.shake,.6*n),Nt(58,.6,.6*n,"sine",28),ke(.42),Gn(Ds.clone().addScaledVector(to,Pl).setY(.4),18);for(let e=0;e<16;e++){const i=e%2?1:-1;Ae.emit({p:Ds.clone().addScaledVector(zs,i*lh).addScaledVector(to,V(-1,1)).setY(.25),v:zs.clone().multiplyScalar(i*V(2,5)).setY(V(.3,1.3)),l:.9,s0:.35,s1:1.6,a:.4,c:"#b09c7f",dr:2.6})}PM(M.p)&&IM(Ds.clone().addScaledVector(to,-1)),(t=Te.onHit)==null||t.call(Te)}const wP=(n,t,e)=>{const i=n.x-t.x,o=n.z-t.z,s=Math.hypot(i,o);s<e&&s>0&&(n.x+=i/s*(e-s),n.z+=o/s*(e-s))};function SP(n){Te.t+=n;const t=i=>{Te.st=i,Te.t=0};Te.st==="warn"&&Te.t>R1?t("fall"):Te.st==="fall"?(Te.y=W(A1,qv,Math.min(1,Te.t/Yv)**2),Te.t>=Yv&&(t("shut"),yP())):Te.st==="shut"&&Te.t>gP?t("rise"):Te.st==="rise"&&(Te.y=W(qv,A1,st(0,Kv,Te.t)),Te.t>=Kv&&t("open")),CM();for(const i of[M.p,...mn.filter(o=>o.alive).map(o=>o.p)])wP(i,_P,1.4);(Te.st==="shut"||Te.st==="rise"&&Te.y<3.7)&&PM(M.p)&&M.p.addScaledVector(to,Pl-M.p.clone().sub(Ds).dot(to)),E.mode==="play"&&U3(M.p,.5,!0)}const Hh=[-31.5,-37].map((n,t)=>{const e=TC(),i=AC(),o=RC();return e.position.set(-3,0,n),i.position.set(-3,4,n),o.position.set(-3,0,n),vt.add(e,i,o),wi(e),Mo.mesh(e),wi(i),{h:i,z:n,ph:t*1.7,y:4,prev:4,s:0}});function bP(n){if(SP(n),!E.halt)for(const t of Hh){const e=(E.time+t.ph)%3.5;let i;if(e<1.7?i=4:e<2.2?i=4-.12+Math.sin(E.time*60)*.05:e<2.32?i=W(3.9,.1,((e-2.2)/.12)**2):e<2.75?i=.1:i=W(.1,4,st(0,.75,e-2.75)),t.y>.4&&i<=.4){const o=st(20,6,Math.abs(M.p.z-t.z));if(E.shake=Math.max(E.shake,.34*o),o>.1){Nt(62,.5,.5*o,"sine",30),ke(.45);for(let s=0;s<14;s++)Ae.emit({p:I(-3+V(-3.5,3.5),.2,t.z+(s%2?1.4:-1.4)),v:I(V(-1,1),V(.3,1.4),(s%2?1:-1)*V(2,5)),l:.9,s0:.4,s1:1.9,a:.42,c:"#b09c7f",dr:2.6})}Math.abs(M.p.z-t.z)<1.55&&IM(I(M.p.x,0,t.z+(M.p.z>t.z?-.1:.1)))}i<2.6&&i>=t.y&&Math.abs(M.p.z-t.z)<1.7&&Math.abs(M.p.x+3)<4.2&&E.mode==="play"&&(M.p.z=t.z+(M.p.z>t.z?1.7:-1.7)),t.y=i,t.h.position.y=i}}const Wd=4.75,xi=5,mr="#6b3825",fl="#4a4138",Zr="#241e1a";function EP(){const n=[],t=(e,i,o)=>n.push(L(e,i,o,1.4));t(A(7.7,4.1,.22,.03),Zr,p(0,2.05,0));for(let e=-4;e<=4;e++)t(A(.62,4,.34,.07),e%2?fl:"#544a3f",p(e*.84,2.05,.06));for(const e of[.45,3.65])t(A(7.8,.42,.62,.06),mr,p(0,e,0)),va(t,null,[-3.6,e,.33],[3.6,e,.33],10,.075);for(const e of[-1,1])t(Pt([e*3.5,.7,.3],[e*.85,1.75,.3],.15),mr);for(const e of[-1,1])t(Pt([e*3.5,3.4,.3],[e*.85,2.35,.3],.15),mr);t(A(1.9,1.5,.62,.14),fl,p(0,2.05,.05)),t(A(1.35,.95,.72,.1),Zr,p(0,2.05,.05));for(const e of[-.36,0,.36])t(A(.2,.62,.8,.04),x.b0,p(e,2.05,.05));return wt(n)}function TP(n){const t=ni("tall",n.elements[14],n);for(const e of[-1,1]){const i=e*Wd;t(A(2.1,.6,2.3,.1),Zr,p(i,.2,0)),t(A(1.6,xi+.2,1.7,.1),fl,p(i,xi/2+.2,0),2);for(const[o,s]of[[-1,-1],[1,-1],[-1,1],[1,1]])t(A(.3,xi+.3,.3,.05),mr,p(i+o*.74,xi/2+.2,s*.8),2);t(A(1,1.5,.1,.03),Zr,p(i,2.1,.86));for(let o=0;o<4;o++)t(A(1,.1,.14,.02),x.k3,p(i,1.6+o*.33,.92,.5));t(A(2.2,.3,2.2,.06),mr,p(i,xi+.4,0)),t(new q(.55,.55,.34,12),x.b0,p(i,xi+1.05,0,Math.PI/2)),t(new q(.66,.66,.08,12),Zr,p(i,xi+1.05,.2,Math.PI/2)),t(new q(.66,.66,.08,12),Zr,p(i,xi+1.05,-.2,Math.PI/2));for(const o of[-.36,.36])t(A(.24,.9,.12,.03),fl,p(i,xi+.95,o));t(Pt([i+e*.55,xi+1,0],[i+e*.55,1.6,0],.05,5),Zr),t(A(.7,1.2,.9,.08),mr,p(i+e*1.15,1.4,0)),t(_M(1.2,1.2,.3),mr,p(i-e*.8,xi,0,Math.PI,e>0?Math.PI:0))}t(A(Wd*2-1.2,.5,.8,.06),fl,p(0,xi+.25,0)),t(A(Wd*2-1.2,.14,1.05,.03),mr,p(0,xi+.55,0)),va(t,null,[-3.4,xi+.25,.42],[3.4,xi+.25,.42],8,.07)}function AP(n,t,e){TP(p(n,0,t,0,e));const i=EP();return i.position.set(n,0,t),i.rotation.y=e,vt.add(i),wi(i),i}const RP=AP(1.55,-64.6,-.14);function CP(n){E.got>=3&&E.gateY>-5&&(E.gateY===0&&(E.shake=.4,ue(1.6,2.5,200)),E.gateY-=n*2.6,RP.position.y=E.gateY,Math.random()<.5&&gn(I(1.5+V(-3,3),.2,-64),1,1.4))}const DM={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ta{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PP=new Cm(-1,1,1,-1,0,1);class LP extends nn{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const IP=new LP;class Ll{constructor(t){this._mesh=new Gt(IP,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,PP)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class UM extends Ta{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ml.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ll(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jv extends Ta{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class DP extends Ta{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class UP{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ct);this._width=i.width,this._height=i.height,e=new Ji(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fo}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new UM(DM),this.copyPass.material.blending=Us,this.clock=new s6}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jv!==void 0&&(r instanceof jv?i=!0:r instanceof DP&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class NP extends Ta{constructor(t,e,i=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=o}}const FP={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class jc extends Ta{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ji(s,r,{type:Fo}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Ji(s,r,{type:Fo});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ji(s,r,{type:Fo});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}const a=FP;this.highPassUniforms=Ml.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ct(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=DM;this.copyUniforms=Ml.clone(u.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new en,this.fsQuad=new Ll(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ct(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=jc.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=jc.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}jc.BlurDirectionX=new ct(1,0);jc.BlurDirectionY=new ct(0,1);const kP={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zP extends Ta{constructor(){super();const t=kP;this.uniforms=Ml.clone(t.uniforms),this.material=new QA({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===Qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===H_?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===V_?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===G_?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===W_?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$_&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const NM=8,OP=4,BP=`float(uFine>.5?${NM}:${OP})`,Zv=1.3,HP=1.45,VP=.5,Xo={uFine:Bm,tDiffuse:{value:null},tDepth:{value:null},tShade:{value:null},px:{value:new ct},hpx:{value:new ct},nf:{value:new ct},focal:{value:1},far:{value:100}},GP="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",FM=`varying vec2 u;uniform sampler2D tDepth;uniform vec2 px,nf;uniform float focal,far,uFine;
  float inv(vec2 p){float d=texture2D(tDepth,p).x;return 1./nf.x-d*(1./nf.x-1./nf.y);}`,kM=n=>new Le({uniforms:Xo,depthTest:!1,depthWrite:!1,vertexShader:GP,fragmentShader:n}),WP=kM(`${FM}
  void main(){
    float i=inv(u),z=1./i;
    if(z>far){gl_FragColor=vec4(0.,z,0.,1.);return;}
    float zz=z*z,ao=0.;
    vec2 c=mod(floor(gl_FragCoord.xy),4.);
    float n=(mod(c.x*5.+c.y*11.,16.)+.5)/16.; // 4x4 안에서 겹치지 않는 열여섯 값
    float r0=${Zv.toFixed(2)}*focal*i; // 화면 높이를 1로 볼 때의 반지름
    float pairs=${BP};
    for(int k=0;k<${NM};k++){
      if(float(k)>=pairs)break;
      float t=(float(k)+.25+.75*n)/pairs,g=float(k)*2.39996+n*3.14159;
      vec2 o=vec2(cos(g),sin(g))*t*r0*vec2(px.x/px.y,1.);
      float a=(inv(u+o)-i)*zz,b=(inv(u-o)-i)*zz,w=${Zv.toFixed(2)}*t;
      ao+=clamp((a+b)*.5/w,0.,1.)*smoothstep(3.6,1.4,max(abs(a),abs(b)));
    }
    gl_FragColor=vec4(min(ao/pairs*${HP.toFixed(2)},.8),z,0.,1.);
  }`),$P=kM(`${FM}
  uniform sampler2D tDiffuse,tShade;uniform vec2 hpx;
  void main(){
    vec4 c=texture2D(tDiffuse,u);
    // 계산이 깨진 점은 여기서 끊는다. 그대로 두면 다음 순서인 빛 번짐이 화면 넓게 퍼뜨린다
    if(any(isnan(c.rgb))||any(greaterThan(abs(c.rgb),vec3(6e4))))c.rgb=vec3(0.);
    float i=inv(u),z=1./i;
    if(z>far){gl_FragColor=c;return;}
    float zz=z*z;
    // 모서리: 바로 옆 픽셀과 비교한다. 물건의 테두리처럼 깊이가 끊긴 곳은 약하게 한다
    float e=0.;
    for(int k=0;k<2;k++){
      vec2 o=(k==0?vec2(1.,.35):vec2(-.35,1.))*px*1.3;
      float a=(i-inv(u+o))*zz,b=(i-inv(u-o))*zz;
      float s=(a+b)*.5,lim=z*.0011;
      e+=clamp(s/lim,-1.,1.)*(1.-.75*smoothstep(lim*5.,lim*16.,max(abs(a),abs(b))));
    }
    e*=.5;
    // 4x4 평균. 깊이가 다른 물건의 그늘은 섞지 않는다
    float ao=0.,sum=1e-4;
    vec2 base=(floor(u/hpx-.5)+.5)*hpx;
    // 최저 품질에서는 넷만 평균 낸다
    if(uFine<.5)for(int k=0;k<4;k++){
      vec2 q=texture2D(tShade,base+vec2(k<2?-.5:1.5,k%2==0?-.5:1.5)*hpx).rg;
      float w=max(0.,1.-abs(q.g-z)/(z*.02))+1e-3;
      ao+=q.r*w;sum+=w;
    }else for(int y=-1;y<3;y++)for(int x=-1;x<3;x++){
      vec2 q=texture2D(tShade,base+vec2(float(x),float(y))*hpx).rg;
      float w=max(0.,1.-abs(q.g-z)/(z*.02))+1e-3;
      ao+=q.r*w;sum+=w;
    }
    ao/=sum;
    float near=1.-smoothstep(far*.45,far,z);
    // 그늘은 검정이 아니라 어두운 자줏빛으로 간다
    c.rgb*=mix(vec3(1.),vec3(.26,.20,.25),ao*near);
    float l=dot(c.rgb,vec3(.3,.59,.11));
    c.rgb*=1.+near*(e>0.?e*${VP.toFixed(2)}*smoothstep(1.6,.15,l):e*.38);
    gl_FragColor=c;
  }`);class XP extends Ta{constructor(t,e){super(),this.scene=t,this.camera=e,this.quad=new Ll($P),this.half=new Ll(WP),this.rt=new Ji(4,4,{type:Fo,format:wm,minFilter:bi,magFilter:bi,depthBuffer:!1})}setSize(t,e){this.rt.setSize(Math.ceil(t/2),Math.ceil(e/2))}render(t,e,i){const{camera:o,scene:s,rt:r}=this;Xo.tDiffuse.value=i.texture,Xo.tDepth.value=i.depthTexture,Xo.tShade.value=null,Xo.px.value.set(1/i.width,1/i.height),Xo.hpx.value.set(1/r.width,1/r.height),Xo.nf.value.set(o.near,o.far),Xo.focal.value=o.projectionMatrix.elements[5]*.5,Xo.far.value=s.fog.far,t.setRenderTarget(r),this.half.render(t),Xo.tShade.value=r.texture,t.setRenderTarget(this.renderToScreen?null:e),this.quad.render(t)}}const qP=new Ji(4,4,{type:Fo,samples:4,depthTexture:new Lm(4,4,Cr)}),Xs=new UP(Oo,qP);Xs.addPass(new NP(vt,re));Xs.addPass(new XP(vt,re));const YP=new jc(new ct(4,4),.42,.75,.86);Xs.addPass(YP);Xs.addPass(new zP);const go=new UM({uniforms:{tDiffuse:{value:null},t:{value:0},r:{value:new ct(1,1)},vg:{value:1},hurt:{value:0},mul:{value:new z(1,1,1)},low:{value:new z},sat:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,vg,hurt,sat;uniform vec3 mul,low;uniform vec2 r;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12*sat)*mul;c=mix(c,c*c*(3.-2.*c),.3);
  // 그늘은 차분한 자줏빛, 밝은 곳은 따뜻하게 나눈다
  c+=(vec3(.030,.012,.026)+low)*(1.-smoothstep(0.,.45,l));c*=mix(vec3(1.),vec3(1.05,1.,.9),smoothstep(.35,.9,l));
  vec2 q=(u-.5)*vec2(min(r.x/r.y,1.6),1.);c*=1.-smoothstep(.36,1.05,length(q))*.62*vg;c=mix(c,vec3(.45,.13,.04),hurt*smoothstep(.3,1.,length(q)));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`});Xs.addPass(go);let gr=Math.min(devicePixelRatio||1,1.75);function g2(){const n=innerWidth,t=innerHeight;Oo.setPixelRatio(gr),Oo.setSize(n,t,!1),Xs.setPixelRatio(gr),Xs.setSize(n,t),re.aspect=n/t,re.updateProjectionMatrix();for(const e of[Ae.m.uniforms.H,ba.m.uniforms.H,Yn.H])e.value=t*gr;go.uniforms.r.value.set(n,t)}addEventListener("resize",g2);g2();function KP(){var n;return gr<=.7?!1:(gr=Math.max(.7,gr*.8),g2(),gr<1&&(Bm.value=0),gr<1&&qe.shadow.mapSize.x>1024&&(qe.shadow.mapSize.set(1024,1024),(n=qe.shadow.map)==null||n.dispose(),qe.shadow.map=null),!0)}const Ni=I(-.6,0,-74.4),qa=[Ni.x-.7,Ni.z+4.6],jP=()=>[{from:0,to:1.3,p:I(Un.x+4.1,3.4,Un.z+5.5),f:I(Un.x-.3,1.7,Un.z),fov:[40,56]},{from:ae.hush,to:ae.stacks[0],p:I(qa[0],.75,qa[1]),f:I(Ni.x+.9,5,Ni.z-6),fov:[58,74]},{from:ae.wind,to:ae.star,p:I(qa[0],.65,qa[1]),f:I(Ni.x+.6,5.4,Ni.z-6),fov:[46,62]},{from:ae.open,to:ae.end-1,p:I(qa[0],.45,qa[1]),f:I(Ni.x+.6,5.3,Ni.z-6),fov:[52,66]}];let zM,OM,BM,HM;function VM(n,t=jP()){zM=t,OM=re.position.clone(),BM=n.clone(),HM=re.fov}function ZP(n){re.position.copy(OM),n.copy(BM),re.fov=HM;for(const t of zM){const e=st(t.from,t.to,E.cin);if(!e)break;re.position.lerp(t.p,e),n.lerp(t.f,e),re.fov=W(re.fov,t.fov[re.aspect<1?1:0],e)}}const Xi={p:I(0,5,10),f:I(),fov:35},on=I(0,0,600),ko=I(0,0,1e3),GM={slide:U3,floorY:()=>0,room:Mo.dist};let ua=GM;const JP=n=>ua=n??GM,Zc=(n,t,e)=>ua.slide(n,t,e),WM=(n,t)=>ua.room(n,t),_a=n=>ua.floorY(n),QP=(n,t)=>{var e;return((e=ua.clear)==null?void 0:e.call(ua,n,t))??!0},$M={},us={now:null},X0={},XM=n=>$M[n.id]=n,tL=n=>{var t;return n.visible&&!n.isLight&&!n.isPoints&&n!==Ei&&n!==$l&&!((t=n.material)!=null&&t.transparent)};function eL(){var t,e;const n=vt.children.filter(tL);for(const i of n)i.visible=!1;X0[us.now.id]={hidden:n,enemies:mn.splice(0)},(e=(t=us.now).leave)==null||e.call(t)}function Vh(n){var e,i;const t=$M[n];if(us.now&&eL(),Ae.L.length=ba.L.length=0,us.now=t,E.zone=n,JP(t.bounds),X0[n]){for(const o of X0[n].hidden)o.visible=!0;mn.push(...X0[n].enemies),delete X0[n]}else(e=t.build)==null||e.call(t);(i=t.enter)==null||i.call(t)}const q0=46,Jv=.2,Co=M.p.clone(),jo=I(),pc=(n,t,e)=>I(Math.sin(e)*Math.cos(t)*n,Math.sin(t)*n,Math.cos(e)*Math.cos(t)*n);function qM(n){const t=Qt(1.35/re.aspect,1,1.75);if(E.mode==="title"||E.mode==="wake"){const e=E.mode==="wake"?st(0,2.6,E.wakeT):0,i=Math.sin(E.time*.16)*.12*(Lr?0:1),o=pc(12*W(1,t,.8),.2,Fe-.35+i),s=pc(q0*t,Af,Fe),r=M.p.clone().add(I(re.aspect>1?-1.9:0,re.aspect>1?1.7:.3,0)),a=M.p.clone().add(I(zi[0]*1.2,.9,zi[1]*1.2));jo.copy(r).lerp(a,e);const c=W(o.length(),s.length(),e),l=W(.2,Af,e),u=W(Fe-.35+i,Fe,e);re.position.copy(jo).add(pc(c,l,u)),re.fov=W(30,26,e),Co.copy(M.p)}else if(E.mode==="play"||E.mode==="scene"&&!E.close){Co.x=ne(Co.x,M.p.x+M.v.x*Jv,5,n),Co.z=ne(Co.z,M.p.z+M.v.z*Jv,5,n),jo.set(Co.x+zi[0]*1.2,.9,Co.z+zi[1]*1.2),re.position.copy(jo).add(pc(q0*t,Af,Fe));const[e,i]=us.now.fog??[Dh,Uh];vt.fog.near=e+q0*(t-1),vt.fog.far=i+q0*(t-1),re.fov=26}else E.mode==="open"||E.mode==="scene"?(re.position.copy(Xi.p),jo.copy(Xi.f),re.fov=Xi.fov):ZP(jo);re.lookAt(jo),re.position.add(E.kick),E.shake>.002&&!Lr&&(re.position.x+=Math.sin(E.time*71)*E.shake*.45,re.position.y+=Math.sin(E.time*83+1)*E.shake*.45),E.shake*=Math.exp(-6.5*n),re.updateProjectionMatrix(),$l.position.copy(re.position)}function nL(n){const t=I(n.x+zi[0]*1.2,.9,n.z+zi[1]*1.2);return{f:t,p:t.clone().add(pc(q0*Qt(1.35/re.aspect,1,1.75),Af,Fe)),fov:[26,26]}}const ae={lock:2,hush:2.6,stacks:[5.8,7.3,8.8],wind:10.4,star:15,open:18.2,end:29},iL=3,Il=8.8,P0=[[ae.wind,0],[ae.star,ca],[ae.open,ca+1],[ae.open+Il,ca+6]],oL=n=>{let t=0;for(let e=1;e<P0.length;e++)t+=(P0[e][1]-P0[e-1][1])*st(P0[e-1][0],P0[e][0],n);return t},sL=n=>st(ae.wind,ae.wind+1.5,n)*(1-.65*st(ae.star-1,ae.star,n)+.65*st(ae.open-.5,ae.open+1.5,n))*(1-.8*st(ae.open+Il-2,ae.open+Il+1,n));function YM(){E.mode="sky",E.cin=0,M.st="walkto",M.v.set(0,0,0),fe("hud").classList.add("off"),fe("pad").style.display="none",Ea(),c2(ae.lock,1.6),VM(jo)}function KM(n){if(M.st!=="walkto"||E.cin<ae.lock+.5)return;const t=Ni.clone().sub(M.p).setY(0),e=t.length();e>.15?(M.v.copy(t.multiplyScalar(2.4/e)),M.yaw=Ti(M.yaw,Math.atan2(M.v.x,M.v.z),6,n),M.p.addScaledVector(M.v,n)):(M.v.set(0,0,0),M.yaw=Ti(M.yaw,Math.PI,3,n))}function rL(n){const t=e=>E.cin>=e&&E.cin-n<e;t(ae.lock)&&(ke(.7),E.shake=.3),t(ae.hush)&&(mM(iL),E.halt=!0);for(const e of ae.stacks)t(e)&&ue(1.6,.9,240,.6);t(ae.end)&&(fe("end").classList.remove("off"),fe("again").disabled=!1)}function aL(){const n=st(ae.wind,ae.star,E.cin)*.45+st(ae.open,ae.open+Il,E.cin)*.55;jM(n),We.glow.value=W(.12,1,st(ae.open-.5,ae.open+4,E.cin)),We.star.value=W(1,.15,st(ae.open+1,ae.open+Il,E.cin)),Wl.uniforms.k.value=1-st(ae.wind,ae.star,E.cin),Yn.k.value=1-st(ae.wind+1.5,ae.star,E.cin)*.9}function jM(n){We.dusk.value=n,vt.fog.color.copy(Ir).lerp(a6,n),vt.fog.near=W(Dh,14,n),vt.fog.far=W(Uh,120,n),We.fog.value.copy(Ir).lerp(new St("#4a4138"),n),qe.color.set("#ffdcb4").lerp(new St("#7fa8ff"),n),qe.intensity=W(3.5,1.7,n),Qn.color.set("#cfc0ab").lerp(new St("#4a78d8"),n),Qn.groundColor.set("#3d3128").lerp(new St("#0a1024"),n),Qn.intensity=W(2.1,.8,n),l0.value.set("#ffcf96").lerp(new St("#7db0ff"),n),u0.value=W(.75,1.1,n),go.uniforms.vg.value=W(1,.6,n)}function cL(n){E.cin+=n,rL(n),KM(n),E.wind=sL(E.cin),Zl(E.wind,E.cin),We.flow.value=oL(E.cin),Yn.w.value+=E.wind*n*8,aL(),E.cin>ae.star&&gM(n,W(.6,1,st(ae.open,ae.open+5,E.cin)))}const h0="#4fe3b0",ZM=(n=1.2)=>new en({color:new St(h0).multiplyScalar(n)}),qs="#4b8c78",lL=.17;function Ql({worn:n=.4,lit:t=0}={}){const e={value:t};return{m:In({each:{key:"worn",patch:s=>{s.uniforms.uLit=e,s.uniforms.uWorn={value:n},s.uniforms.uGuide={value:new St(h0).multiplyScalar(lL)},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit,uWorn;uniform vec3 uGuide;float chip;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // 넓게 닳은 자리와 잘게 일어난 조각을 섞는다
          float wide=paintNoise(vPaint*1.7+4.),bits=paintNoise(vPaint*8.),fine=paintNoise(vPaint*23.+9.);
          chip=wide*.5+bits*.36+fine*.14-uWorn;
          if(chip<0.)discard;
          // 벗겨진 가장자리는 바래고 때가 끼었다
          diffuseColor.rgb*=mix(.55,1.,smoothstep(0.,.07,chip))*(.8+.35*bits);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uGuide*uLit*smoothstep(0.,.12,chip);`)}},roughness:.8,metalness:0,dust:.5,side:Me,polygonOffset:!0,polygonOffsetFactor:-3}),lit:e}}const Uo=I(.2,0,-78.3),Li=1.55,uL=1.95,fL=1.2,Qv=.75,hL=[-1,0,1].map(n=>{const t=Li+.95;return{x:Uo.x-Math.sin(Fe)*t+Math.cos(Fe)*n,z:Uo.z-Math.cos(Fe)*t-Math.sin(Fe)*n,r:.6}}),_n={open:!1,k:0,lit:0,going:-1,lid:null,glow:null,from:null};function dL(){const n=new Zt,t=Math.PI/2,e=[];n.position.copy(Uo),n.rotation.y=Fe,e.push(L(new Ve(Li+.14,.17,5,20),"#574c40",p(0,.06,0,t)));for(let u=0;u<8;u++)e.push(L(A(.3,.16,.42,.03),x.r0,p(0,.12,0,0,(u+.5)*(t/2)).multiply(p(0,0,Li+.16))));for(const u of[-1,1])e.push(L(A(.3,.3,.5,.04),x.b0,p(u*.6,.15,-Li-.3)));const i=wt(e),o=new Gt(new Pr(Li,28).rotateX(-t),new en({color:"#050403"}));o.position.y=.1;const s=new Zt;s.position.set(0,.13,-Li-.25);const r=[L(new q(Li+.05,Li+.05,.16,20),"#4a4138",p(0,0,Li+.25))];for(const u of[-.7,0,.7])r.push(L(A(.2,.1,2.5,.02),x.r1,p(u,.11,Li+.25)));r.push(L(new Ve(.34,.06,5,12),x.b0,p(0,.13,Li+.25,t))),s.add(wt(r));const{m:a,lit:c}=Ql({worn:.36}),l=wt([Ue(new Ve(Li+.14,.185,6,28),qs,p(0,.06,0,t))],a);l.castShadow=!1,_n.glow=c,n.add(i,o,s,l),vt.add(n),_n.lid=s,Mo.mover(()=>_n.open?hL:[])}function pL(){_n.open=!0,ke(.5),ue(.9,2.6,500);for(let n=0;n<16;n++){const t=n/16*Math.PI*2;Ae.emit({p:Uo.clone().add(I(Math.sin(t)*Li,.2,Math.cos(t)*Li)),v:I(Math.sin(t)*3,1.4,Math.cos(t)*3),l:1,s0:.3,s1:1.8,a:.45,dr:2})}}function mL(n){_n.going+=n;const t=st(0,.35,_n.going);M.p.x=_n.from.x+(Uo.x-_n.from.x)*t,M.p.z=_n.from.z+(Uo.z-_n.from.z)*t;const e=Math.max(0,_n.going-.12);M.p.y=1.2*Math.sin(Math.min(1,_n.going/.3)*Math.PI)*.5-16*e*e}function gL(){E.mode="scene",E.close=!1,E.scene=mL,_n.going=0,_n.from=M.p.clone(),M.st="walkto",M.v.set(0,0,0),zh(.5),gn(M.p.clone().setY(.2),5,1.5),no(Qv-.35,()=>fe("black").classList.remove("off")),no(Qv+.25,()=>Vh(2))}function vL(n){_n.k=ne(_n.k,_n.open?1:0,4,n),_n.lid.rotation.x=-2.05*_n.k,_n.lit=ne(_n.lit,_n.open?fL*(.8+.2*Math.sin(E.time*3.2)):0,5,n),_n.glow.value=_n.lit,_n.open&&E.mode==="play"&&M.st!=="dead"&&M.p.distanceTo(Uo)<uL&&gL()}const Mn={wind:4.2,star:7,shut:9.4,hatch:11.6,back:13,end:14.6},v2=.75,xL=.4,_L=.012;let JM=0;const ML=ca+v2*.5,yL=n=>W(0,ML-.12,st(Mn.wind,Mn.star,n))+.24*st(Mn.star,Mn.shut,n)+(v2+2.4)*st(Mn.shut-.3,Mn.hatch+.4,n);function wL(){const n=[Ni.x-.7,Ni.z+4.6];return[{from:0,to:1.3,p:I(Un.x+4.1,3.4,Un.z+5.5),f:I(Un.x-.3,1.7,Un.z),fov:[40,56]},{from:ae.hush+.4,to:Mn.star-.6,p:I(n[0],.65,n[1]),f:I(Ni.x+.6,5.4,Ni.z-6),fov:[46,62]},{from:Mn.hatch-.9,to:Mn.hatch+.2,p:I(Uo.x+4.6,5.2,Uo.z+9),f:I(Uo.x-.2,.7,Uo.z+.8),fov:[40,56]},{from:Mn.back,to:Mn.end,...nL(Ni)}]}function SL(){E.mode="sky",E.star=!0,E.cin=0,M.st="walkto",M.v.set(0,0,0),fe("hud").classList.add("off"),Ea(),c2(ae.lock,1.6),We.slit.value=v2,JM=We.glow.value,We.glow.value=_L,VM(jo,wL())}function bL(n){const t=e=>E.cin>=e&&E.cin-n<e;t(ae.lock)&&(ke(.7),E.shake=.3),t(ae.hush)&&(mM(2.4),E.halt=!0),[220,330,415].forEach((e,i)=>t(Mn.star+.1+i*.7)&&Nt(e,3.4,.08,i?"sine":"triangle")),t(Mn.shut+.4)&&ue(2.2,1.6,180,.6),t(Mn.hatch)&&(pL(),gi(1),E.shake=.3)}function EL(n){E.cin+=n,bL(n),KM(n);const t=E.cin,e=st(Mn.wind+1,Mn.star,t)*(1-st(Mn.shut,Mn.hatch,t));E.wind=st(Mn.wind,Mn.wind+1,t)*(1-.6*st(Mn.star-.8,Mn.star,t))*(1-st(Mn.hatch,Mn.back,t)),Zl(E.wind,t),We.flow.value=yL(t),Yn.w.value+=E.wind*n*8,Yn.k.value=1-e*.9,jM(e*xL),t>=Mn.end&&TL()}function TL(){E.mode="play",E.star=!1,E.wind=0,Zl(0,0),We.flow.value=We.slit.value=0,We.glow.value=JM,M.st="idle",M.v.set(0,0,0),E.atk=E.dod=0,E.cp=M.p.clone(),Co.copy(M.p),fe("hud").classList.remove("off")}const AL=-69.5,RL=I(2.2,0,-67.5),tx=1.5,CL=1,PL=.12,LL=.9,IL=[[2.4,-79],[-.5,-77.5],[7.4,-76.5],[-1.6,-73],[7.8,-72.5]],DL=[[.8,-78.6],[7.6,-75.5],[-2,-75],[6.5,-70]],UL=[3,-77],fi={st:"wait",first:[],second:[]},$d=(n,t,e)=>{const i=pr(n,t,{sleep:!0,...e});return i.g.visible=!1,i};function NL(){fi.first=IL.map(([n,t])=>$d(n,t,{hp:tx})),fi.second=[...DL.map(([n,t])=>$d(n,t,{hp:tx})),$d(...UL,{big:!0})]}function ex(n){n.forEach((t,e)=>{t.g.visible=!0,t.st="rise",t.t=-e*PL}),E.shake=Math.max(E.shake,.6),Nt(50,1,.5,"sawtooth",35),ke(.5)}const Xd=n=>n.filter(t=>t.alive).length;function FL(){fi.st="open",E.shake=Math.max(E.shake,.35),ke(.6),ue(1.4,2.6,700)}function kL(){E.mode==="play"&&(fi.st==="wait"&&E.got>=3&&M.p.z<AL?(fi.st="first",E.cp=RL.clone(),ex(fi.first)):fi.st==="first"&&Xd(fi.first)<=CL?(fi.st="second",ex(fi.second)):fi.st==="second"&&!Xd(fi.first)&&!Xd(fi.second)&&(fi.st="clear",no(LL,FL)))}const Dl=()=>fi.st==="open",qd="#3f8a72",Ya="#574c40",Yd="#241e1a",Zu="#6b3825",Ul=In({cut:!0,roughness:.5,emissive:h0,emissiveIntensity:0});function zL(n){const t=[],e=(s,r,a)=>t.push(L(s,r,a,1.2)),i=Math.PI/2;e(new q(1.75,1.85,.3,8),Yd,p(0,.1,-.1,0,.39)),e(new q(1.35,1.45,.3,8),Ya,p(0,.35,-.1,0,.39)),e(rn(.46,1.5,12),Ya,p(0,1.1,0)),e(new wn(.74,12,8),Zu,p(0,1.95,0)),e(new q(.6,.6,.18,12),Ya,p(0,1.95,.5,i)),u2(e,p(0,1.95,.5,i),.6,0,8,.05),e(new q(.17,.17,.8,8),x.b0,p(0,1.95,.6,i));for(const s of[-1,1])e(new q(.62,.62,.2,12),Ya,p(s*.72,1.95,0,0,0,i)),e(rn(.44,1.7,12),Zu,p(s*1.55,1.95,0,0,0,i)),e(new q(.62,.62,.16,12),Ya,p(s*2.35,1.95,0,0,0,i)),e(new wn(.46,10,7),Zu,p(s*2.7,1.95,0)),e(Pt([s*2.7,1.95,0],[s*2.7,0,-.1],.42,12),Ya),e(Pt([s*2.7,1.95,0],[s*2.2,3.2,-4],.42,12),Zu),e(Pt([s*1.4,2.3,0],[s*1.4,2.8,.1],.07,6),x.b0),e(new q(.34,.34,.16,12),x.b0,p(s*1.4,3.02,.16,i-.4)),e(new q(.27,.27,.04,12),x.s,p(s*1.4,3.05,.25,i-.4)),e(A(.04,.22,.03,.005),Yd,p(s*1.4+.05,3.09,.28,-.4,0,s*.7));e(A(5.8,.24,1.3,.05),Yd,p(0,.05,-.5)),Yc(e,p(0,.1,0),[[-3.4,0,.5],[-3.4,0,-1.2]]),Yc(e,p(0,.1,0),[[3.4,0,.5],[3.4,0,-1.2]]);const o=wt(t);o.position.copy(n),vt.add(o),wi(o),Mo.mesh(o)}function OL(){const n=[L(new Ve(.95,.12,8,24),qd)];for(let t=0;t<5;t++)n.push(L(Pt([0,0,0],[Math.sin(t*1.257)*.95,Math.cos(t*1.257)*.95,0],.09,6,.06),qd));return n.push(L(new q(.24,.28,.34,10),qd,p(0,0,0,Math.PI/2))),wt(n,Ul)}const Un=I(5,0,-79.6),br=new Zt;zL(Un);br.add(OL());br.position.set(Un.x,1.95,Un.z+.98);vt.add(br);Mo.mesh(br);const QM=9,ji={hp:3,spin:0,done:!1,fl:0};function BL(){ji.hp--,ji.spin+=6,ji.fl=1,E.shake=.4,E.slow=.08,ke(1.3),Gn(I(Un.x,2,Un.z+.9),20);for(let n=0;n<8;n++)Ae.emit({p:I(Un.x,2,Un.z+.6),v:dn(1.5).add(I(0,2,3)),l:1.3,s0:.3,s1:2.4,a:.6});ji.hp<=0&&(ji.done=!0,SL())}function HL(n){if(ji.spin*=Math.exp(-2*n),E.mode==="sky")return VL(n);br.rotation.z-=ji.spin*n,Ul.emissiveIntensity=ne(Ul.emissiveIntensity,Dl()&&!ji.done?.85+(Lr?0:.35*Math.sin(E.time*4)):0,5,n),Dl()&&(Ju=ne(Ju,0,.8,n),Math.random()<n*QM*(1+Ju*5)&&ty(1+Ju*.8))}let Ju=1;function ty(n){Ae.emit({p:I(Un.x+.45,2.1,Un.z+.3),v:I(1.6,2.6,1.4).multiplyScalar(.5+n*.7).add(dn(.3)),l:.9,s0:.15,s1:1.5*n,a:.5,dr:1.2})}let nx=0;function VL(n){Ul.emissiveIntensity=ne(Ul.emissiveIntensity,0,3,n);const t=ae.lock-E.cin;t>0?(br.rotation.z-=n*(2.5+5*st(0,ae.lock,t)),Math.random()<n*QM*3&&ty(1.2),nx=br.rotation.z):br.rotation.z=nx+(Lr?0:.16*Math.exp(7*t)*Math.sin(-t*34))}const Wi={},Os={x:0,y:0,on:!1},ey=.32,tu=()=>E.atk=ey,x2=()=>E.dod=ey,ys={x:0,y:0,id:null};addEventListener("keydown",n=>{/^(Arrow|Space)/.test(n.code)&&n.target.tagName!=="BUTTON"&&n.preventDefault(),!n.repeat&&(Wi[n.code]=1,E.mode==="play"&&(["KeyJ","KeyZ","KeyX"].includes(n.code)&&(tu(),Os.on=!1),["Space","ShiftLeft","KeyK"].includes(n.code)&&x2()))});addEventListener("keyup",n=>Wi[n.code]=0);addEventListener("blur",()=>{for(const n in Wi)Wi[n]=0});fe("c").addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&(tu(),Os.on=!0,Os.x=n.clientX,Os.y=n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());matchMedia("(pointer:coarse)").matches&&(document.body.classList.add("touch"),fe("keys").innerHTML="<dt>이동</dt><dd>왼쪽 원을 끌기</dd><dt>공격, 대시</dt><dd>오른쪽 버튼</dd>");{const n=fe("stick"),t=n.firstChild,e=o=>{const s=n.getBoundingClientRect();let r=(o.clientX-s.left-64)/50,a=(o.clientY-s.top-64)/50,c=Math.hypot(r,a);c>1&&(r/=c,a/=c),ys.x=r,ys.y=a,t.style.transform=`translate(${r*38}px,${a*38}px)`},i=()=>{ys.x=ys.y=0,ys.id=null,t.style.transform=""};n.onpointerdown=o=>{n.setPointerCapture(o.pointerId),ys.id=o.pointerId,e(o)},n.onpointermove=o=>ys.id===o.pointerId&&e(o),n.onpointerup=n.onpointercancel=i,fe("bA").onpointerdown=()=>{tu(),Os.on=!1},fe("bD").onpointerdown=x2}const ny=.22,GL=.13,WL=.6,$L=.3,XL=.2,qL=.35,YL=.6,KL=.5,jL=.1;let iy=0,Jc=!1;const _2=n=>{M.heat=Math.min(1,M.heat+n),Jc=M.heat>=1,iy=0},ZL=()=>_2(GL),JL=()=>{_2(ny),M.power=1+qL*M.heat},QL=()=>{_2(ny),M.burst=M.heat,M.power=1+YL*M.heat,M.heat*=XL,Jc=!1};function oy(){M.st="idle",Jc&&(Jc=!1,M.st="vent",M.t=0,M.combo=0,M.heat=jL,dC())}function tI(n){M.st==="dead"&&(M.heat=0,Jc=!1),(iy+=n)>WL&&(M.heat=Qt(M.heat-$L*n,0,1)),M.heat<1&&(Jc=!1)}const ix=.78,eI=.5,nI=.45,iI=16,oI=20,sI=5,rI=.72,aI=26;let ox=0,Kd=0,jd=0;const cI=()=>M.st==="atk"&&M.combo===3&&M.t<Aa[2].wind,C1=()=>E.mode==="play"&&M.heat>=rI;function lI(n){const t=M.heat-ox;ox=M.heat,t>.05&&(Kd=eI,Nt(170+430*M.heat,.16,.05+.05*M.heat,"triangle",230+620*M.heat)),Kd*=Math.exp(-8*n),jd-=n,C1()&&jd<=0&&(jd=.24,Nt(1500+500*M.heat,.2,.035,"sine",1750+500*M.heat));const e=cI(),i=e?M.burst**ix+nI:M.heat**ix,o=M.st==="vent"?3.5:i>jr.base?iI:M.st==="atk"?oI:sI;jr.base=ne(jr.base,i,o,n);const s=C1()?.3*Math.sin(E.time*aI):0;jr.value=Math.max(0,jr.base+(M.st==="atk"&&M.combo===3?0:Kd)+s)}const uI=46,fI=.12,hI=.3,P1=1.35,dI=95,d0=new Zt;d0.add(wt([L(new q(.19,.19,.62,9),x.k2,p(0,1.55,-.42,0,0,Math.PI/2)),L(new q(.215,.215,.07,9),x.b1,p(-.2,1.55,-.42,0,0,Math.PI/2)),L(new q(.215,.215,.07,9),x.b1,p(.2,1.55,-.42,0,0,Math.PI/2)),L(rn(.06,.6,7),x.k1,p(-.2,1.92,-.46)),L(rn(.06,.42,7),x.k1,p(.2,1.83,-.46)),L(A(.3,.12,.1,.02),x.k0,p(0,1.55,-.62))],Qi));d0.scale.setScalar(P1);d0.position.set(0,1.55*(1-P1),.42*(P1-1)-.04);Ht.add(d0);const sy=new en({color:"#000"});for(const n of[1.525,1.575]){const t=new Gt(new Pe(.24,.025,.02),sy);t.position.set(0,n,-.675),d0.add(t)}let Zd=0;const pI=[I(-.2,2.22,-.46),I(.2,2.04,-.46)],mI=n=>d0.localToWorld(pI[n].clone()),Rc=n=>I(-Math.sin(M.yaw)*n,0,-Math.cos(M.yaw)*n),L1=(n,t,e)=>Ae.emit({p:mI(n).add(dn(.05)),v:t,c:"#e2cba6",dr:2,...e});function gI(n,t){Rn.updateWorldMatrix(!0,!1);const e=QR.clone().applyMatrix4(Rn.matrixWorld);for(let i=0;i<n;i++){const o=i%2?1:-1,s=I(Math.cos(M.yaw)*o,.35,-Math.sin(M.yaw)*o).multiplyScalar(t*(.4+Math.random()*.8));Ae.emit({p:e.clone(),v:s.add(Rc(t*.35)),l:.3+Math.random()*.3,s0:.16,s1:1.1,a:.6,c:"#e0c7a2",dr:5})}}let Ka=2;function vI(){if(!Bs())return;const n=Aa[M.combo-1],t=M.t-n.wind;t<0?Ka=0:(Ka===0&&t>.03||Ka===1&&t>n.swing+.05)&&(gI(Ka?8:14,Ka?6:11),Ka++)}function xI(){Ht.updateWorldMatrix(!0,!1);const n=M.combo===3?M.burst:.15,t=6+Math.round(n*34);n>hI&&xa(M.p.clone().setY(.14),I(Math.sin(M.yaw),0,Math.cos(M.yaw)),{r:2+n*5,l:.2+n*.16,w:.07+n*.05,flat:!0});for(let e=0;e<t;e++)L1(e%2,Rc(4+Math.random()*13*n).add(dn(1.2)),{l:.45+Math.random()*.45,s0:.25,s1:1.1+n*1.8,a:.5+n*.3,c:"#eadcc4"});for(let e=0;e<t;e++)ba.emit({p:M.p.clone().add(Rc(-1.6)).setY(1.3).add(dn(.2)),v:Rc(-6-Math.random()*9).add(dn(2)),l:.2+Math.random()*.25,s0:.3,s1:.05,a:2.4,c:"#ff9a3c",dr:3})}function _I(n){vI();const t=M.st==="vent",e=M.heat,i=jr.value,o=C1();sy.color.setRGB(.05+3*i,.012+1.35*i*i,.003+.4*i*i*i),Ht.updateWorldMatrix(!0,!1);const s=t?dI*Math.max(0,1-M.t/.65):e>fI&&E.mode==="play"?uI*e+2:0;for(Zd+=s*n;Zd>1;Zd--){const r=Math.random()<.5?0:1;t?L1(r,Rc(1.5+Math.random()*2).add(I((r?1:-1)*Math.cos(M.yaw)*3.5,5+Math.random()*4,(r?-1:1)*Math.sin(M.yaw)*3.5)).add(dn(.8)),{l:.6+Math.random()*.6,s0:.25,s1:2,a:.6}):L1(r,Rc(.6+e).add(I(0,1.6+e*5,0)).add(dn(o?2.4:.3)),{l:.45+e*.5,s0:.14+e*.16,s1:.6+e*1.2,a:.4+e*.35,c:"#eadcc4"})}}const Aa=[{wind:.07,swing:.09,link:.21,end:.36},{wind:.07,swing:.09,link:.21,end:.36},{wind:.13,swing:.08,link:9,end:.42}],MI=.4,yI=[1,1,2],sx=6.5,wI=1.7,SI=1.25,bI=1.1,EI=1.6,rx=24,TI=.02,ax=new R3,AI=new lr(I(0,1,0),0);let I1=0,nc=5,uh=!1;const Bs=()=>M.st==="atk"&&(M.combo===3||M.rush),M2=()=>Kc[E.got].reach*(M.combo===3?1.2:1),RI=()=>M.st==="atk"&&M.combo<3&&M.t>Aa[M.combo-1].link,cx=(n,t)=>{let e=null,i=n;for(const o of mn)if(o.alive&&o.rise>.8){const s=o.p.distanceTo(M.p);s<i&&(!t||Math.cos(Math.atan2(o.p.x-M.p.x,o.p.z-M.p.z)-M.yaw)>.7)&&(i=s,e=o)}return e&&{e,d:i}};function CI(n){E.atk=0,M.rush=M.st==="dodge",M.combo=M.st==="atk"||I1>0?M.combo%3+1:1,M.st="atk",M.t=0,M.hits.clear(),uh=!1,I1=M.combo===3?0:MI;let t;if(Os.on){ax.setFromCamera(new ct(Os.x/innerWidth*2-1,1-Os.y/innerHeight*2),re);const e=I();ax.ray.intersectPlane(AI,e)&&(M.yaw=Math.atan2(e.x-M.p.x,e.z-M.p.z)),t=cx(sx,!0)}else n!==null&&(M.yaw=n),t=cx(sx),t&&(M.yaw=Math.atan2(t.e.p.x-M.p.x,t.e.p.z-M.p.z));nc=t?Qt((t.d-wI*t.e.k)*9,1,22):7,M.rush&&(nc=Math.max(nc,t?Math.min(rx,t.d*9):rx)),M.combo===3?(nc=Math.max(nc,11),QL()):JL()}function PI(){uh=!0,M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(nc),ue(.2,1.8,Bs()?700:1300),Bs()&&(zh(M.combo===3?.6+M.burst*.4:.4),xI())}function LI(){const n=M2(),t=M.combo===3,e=Math.sin(M.yaw),i=Math.cos(M.yaw);for(const o of mn)if(o.alive&&o.rise>.8&&!M.hits.has(o)){const s=o.p.clone().sub(M.p).setY(0),r=s.length(),a=s.x*e+s.z*i,c=Math.abs(s.x*i-s.z*e),l=r<1.4&&a>-.3,u=o.big?.5:0;r<n+u&&(l||(t?a>0&&c<SI+u:a/r>.1))&&(M.hits.add(o),Bh(o,yI[M.combo-1]*Kc[E.got].dmg*M.power*(M.rush?EI:1),r>0?s.normalize():I(e,0,i),t||M.rush))}!ji.done&&Dl()&&!M.hits.has(ji)&&M.p.distanceTo(Un)<n+bI&&(M.hits.add(ji),EM(I(Un.x,2,Un.z+.9),I(e,0,i),E.got,t,!Bs()),BL())}function II(n){if(M.st!=="atk"){M.st!=="dodge"&&(I1-=n);return}const t=Aa[M.combo-1];M.v.multiplyScalar(Math.exp(-(uh?9:16)*n)),!uh&&M.t>=t.wind&&PI(),M.t>t.wind+TI&&M.t<t.wind+t.swing+.05&&LI(),M.st==="atk"&&M.t>t.end&&oy()}const eu=40,DI=3.2,ry=new He(1,1).rotateX(-Math.PI/2),hl=new yl(new Float32Array(eu*2).fill(1),2);ry.setAttribute("age",hl);const Qc=new eo(ry,new Le({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec2 age;varying vec2 p,v;void main(){p=uv-.5;v=age;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p,v;float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}
     float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){float q=n(p*7.+v.y*40.);float a=smoothstep(1.,.25,length(p)*2.+(q-.5)*.8);
      float hot=smoothstep(.1,0.,v.x)*smoothstep(.55,1.15,a*.8+q*.45);
      gl_FragColor=vec4(mix(vec3(.012,.009,.007),vec3(.34,.06,.008),hot),a*.85*smoothstep(1.,.45,v.x));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`}),eu);Qc.frustumCulled=!1;Qc.renderOrder=3;vt.add(Qc);const vr=new Nn;vr.scale.setScalar(0);vr.updateMatrix();for(let n=0;n<eu;n++)Qc.setMatrixAt(n,vr.matrix);let Qu=0;function y2(n,t,e){vr.position.set(n.x,.045,n.z),vr.rotation.y=t,vr.scale.set(e,1,e*1.5),vr.updateMatrix(),Qc.setMatrixAt(Qu,vr.matrix),Qc.instanceMatrix.needsUpdate=!0,hl.setXY(Qu,0,Math.random()),Qu=(Qu+1)%eu}function UI(n){for(let t=0;t<eu;t++)hl.setX(t,Math.min(1,hl.getX(t)+n/DI));hl.needsUpdate=!0}const oa=.5,Lo=30,NI=.3,ay=1.6,cy=.5,FI=.25,Ro=Lo*2+1,ly=[[1,0],[-1,0],[0,1],[0,-1]],lx=new Map;function ux(n,t,e,i,o,s=0){const r=Math.hypot(e-n,i-t),a=Math.ceil(r/NI);for(let c=1;c<=a;c++){const l=r-r*c/a<s?Math.min(o,cy):o;if(WM(n+(e-n)*c/a,t+(i-t)*c/a)<l)return!1}return!0}function kI(n,t,e){const i={x:n.x,z:n.z,time:e,steps:new Int16Array(Ro*Ro).fill(-1)},o=[Lo*Ro+Lo];i.steps[o[0]]=0;for(let s=0;s<o.length;s++){const r=o[s],a=r%Ro,c=(r-a)/Ro;for(const[l,u]of ly){const f=a+l,h=c+u,d=h*Ro+f;if(f<0||h<0||f>=Ro||h>=Ro||i.steps[d]>=0)continue;const g=Math.hypot(f-Lo,h-Lo)*oa<ay?cy:t;WM(i.x+(f-Lo)*oa,i.z+(h-Lo)*oa)<g||(i.steps[d]=i.steps[r]+1,o.push(d))}}return i}function zI(n,t,e,i){const o=Math.atan2(t.x-n.x,t.z-n.z);if(ux(n.x,n.z,t.x,t.z,e*.8,ay))return o;let s=lx.get(e);(!s||i<s.time||i-s.time>FI)&&lx.set(e,s=kI(t,e,i));const r=(d,g)=>d<0||g<0||d>=Ro||g>=Ro?-1:s.steps[g*Ro+d];let a=Math.round((n.x-s.x)/oa)+Lo,c=Math.round((n.z-s.z)/oa)+Lo,l=null,u=1e9,f=a,h=c;for(let d=-2;d<=2;d++)for(let g=-2;g<=2;g++){const _=r(a+d,c+g);_>=0&&_+Math.hypot(d,g)<u&&([u,f,h]=[_+Math.hypot(d,g),a+d,c+g])}if(u===1e9)return o;for([a,c]=[f,h];;){const d=s.x+(a-Lo)*oa,g=s.z+(c-Lo)*oa;if(l&&!ux(n.x,n.z,d,g,e*.9))break;l=[d,g];const _=r(a,c),m=ly.find(([v,w])=>r(a+v,c+w)>=0&&r(a+v,c+w)<_);if(!m)break;a+=m[0],c+=m[1]}return Math.atan2(l[0]-n.x,l[1]-n.z)}const OI=3,BI=.9,uy=1.35,fy=.35,fx=3.6,HI=9,hx=12,VI=2.7,GI=.9,xr=.4,hy=.12,WI=1,Ne={e:null,t:0,n:0,atk:0,kick:0,press:null,thr:-1};function $I(n){let t=n.distanceTo(Te.p)<hx?{small:!0}:null,e=t?n.distanceTo(Te.p):hx;for(const i of Hh){const o=Math.hypot(n.x-Qt(n.x,-5,-1),n.z-i.z);o<e&&(e=o,t={b:i,side:n.z>i.z?1:-1})}return t}function XI(n){const{small:t,b:e,side:i}=Ne.press;if(t){const o=n.p.clone().sub(Te.p).setY(0).normalize();return Te.p.clone().addScaledVector(o,.35).addScaledVector(to,.25)}return I(Qt(n.p.x,-5,-1),0,e.z+i*(e.y>3?.7:VI))}function qI(n){Ne.e||E.mode!=="play"||M.inv>0||M.st==="dodge"||M.st==="dead"||(Object.assign(Ne,{e:n,t:0,n:0,atk:E.atk,kick:0,thr:-1,press:$I(n.p)}),n.st="hold",n.t=0,n.glow=3,n.v.set(0,0,0),M.st="held",M.t=0,M.inv=0,M.v.set(0,0,0),E.shake=Math.max(E.shake,.35),E.slow=.08,ke(.8),Nt(130,.3,.2,"square",70),Gn(M.p.clone().setY(1.7),10),Tc("mash",4))}function D1(n){const t=Ne.e;Ne.e=null,M.p.y=0,Ht.rotation.z=0,M.st==="held"&&(M.st="idle",M.t=0),t.alive&&t.st==="hold"&&(t.st=n,t.t=0),Ea()}function YI(n){const t=M.p.clone().sub(n.p).setY(0).normalize();D1("stagger"),M.inv=BI,M.v.copy(t).multiplyScalar(9),n.v.copy(t).multiplyScalar(-6),E.shake=Math.max(E.shake,.4),E.slow=.08,ke(1.3),ue(.5,2.4,900),Gn(M.p.clone().setY(1.6),24),gn(n.p.clone().setY(2),6,2.4)}function KI(n,t){const e=XI(n),i=e.clone().sub(n.p).setY(0),o=i.length(),s=uy*n.k;n.yaw=Ti(n.yaw,Math.atan2(i.x,i.z),5,t);const r=Qt((o-s)*5,-fx,fx);n.p.x+=Math.sin(n.yaw)*r*t,n.p.z+=Math.cos(n.yaw)*r*t,n.rg.rotation.x+=r*t*2.1,Ne.press.small&&M.p.distanceTo(e)<.7&&LM()}function jI(n){return Ne.thr+=n,Ne.thr<xr?W(fy,2.2,st(0,xr,Ne.thr)):W(2.2,0,Math.min(1,(Ne.thr-xr)/hy))}function dy(n){const t=Ne.e;if(!t)return;if(M.st!=="held"||!t.alive||t.st!=="hold"||E.mode!=="play")return D1("rest");if(Ne.t+=n,E.atk>Ne.atk&&E.atk>0&&(Ne.n++,Ne.kick=1,E.atk=0,E.shake=Math.max(E.shake,.12),ke(1+Ne.n*.12),Gn(M.p.clone().setY(M.p.y+1.5),6)),Ne.atk=E.atk,Ne.n>=OI&&Ne.thr<xr)return YI(t);Ne.kick=ne(Ne.kick,0,9,n);let e=fy;Ne.thr>=0?e=jI(n):Ne.press&&Ne.t<HI?KI(t,n):Ne.t>GI&&(Ne.thr=0,ue(xr,1.8,600),Nt(180,xr,.12,"sawtooth",420));const i=uy*t.k,o=Math.sin(E.time*34)*(.03+Ne.kick*.13);Zc(t.p,.8*t.k,!0),M.p.set(t.p.x+Math.sin(t.yaw)*i,ne(M.p.y,e,Ne.thr>=xr?60:14,n),t.p.z+Math.cos(t.yaw)*i);const{x:s,z:r}=M.p;Zc(M.p,.5,!0),t.p.x+=M.p.x-s,t.p.z+=M.p.z-r,M.v.set(0,0,0),M.yaw=Ti(M.yaw,t.yaw+Math.PI,10,n),Ht.rotation.z=o,Wc.forEach((a,c)=>a.rotation.x=Math.sin(E.time*13+c*Math.PI)*(.3+Ne.kick*.6)),t.b.rotation.z=o*.8,t.glow=3+Ne.kick*2,t.grip={x:.4+Ne.kick*.16,y:(M.p.y+1.35)/t.k,z:1.3,jaw:.1+Ne.kick*.3,lean:.12},Ne.thr>xr+hy&&(D1("rest"),M.p.y=0,m2(t.p,12,WI),gn(M.p.clone().setY(.2),12,3),E.shake=Math.max(E.shake,.6),Nt(70,.4,.4,"sine",32))}const py=n=>n.big?.72:.52,ZI=n=>py(n)-n.t,JI=.55,QI=17,dx=1.3,tD=["act","hold"];function eD(n){const t=Qt(n.t/JI,0,1);n.g.visible=n.t>0,n.rise=0,n.g.position.set(n.p.x,_a(n.p)+QI*(1-t*t),n.p.z),n.g.rotation.y=n.yaw,!(t<1)&&(n.rise=1,n.st="chase",n.t=0,E.shake=Math.max(E.shake,n.k>1.3?.6:.28),Oh(n,I(0,0,1),.4),gn(n.p.clone().setY(.2),8,2.6),ke(.55),Nt(70,.4,.35,"sine",32))}function nD(n,t){if(!n.alive)return;if(n.up)return n.up(n,t);n.t+=t,n.flash=Math.max(0,n.flash-t*14);const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,o=n.big?3.6:2.7;if(n.st==="sleep"){n.g.position.set(n.p.x,-3.6*n.k,n.p.z),n.rise=0;return}if(n.st==="rise"&&(n.rise=Qt(n.t/1.1,0,1),Math.random()<.5&&gn(n.p.clone().setY(.2),1,1.6),n.rise>=1&&(n.st="chase",n.t=0)),n.st==="drop")return eD(n);const s=d=>n.yaw=Ti(n.yaw,Math.atan2(e.x,e.z),d,t);let r=.8,a=0;const c=M.st!=="dead"&&E.mode==="play";if(n.st==="idle")n.yaw+=Math.sin(n.t*.6)*.4*t,c&&i<9&&(n.st="chase",n.t=0,Nt(300,.25,.12,"square",480));else if(n.st==="chase")n.yaw=Ti(n.yaw,zI(n.p,M.p,.8*n.k,E.time),5,t),a=n.big?4:5,r=1.3,c||(a=0),Ne.e&&i<4.5&&(a=0),c&&!Ne.e&&i<o*.86&&n.t>.3&&(n.st="wind",n.miss=!1,n.t=0,Nt(220,.5,.1,"sawtooth",620));else if(n.st==="wind"){const d=py(n);n.t<d*.75&&s(5),r=1.4+n.t/d*5,n.t>d&&(n.st="lunge",n.t=0,n.did=!!n.miss,n.v.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(n.big?16:14),ue(.25,2.4,500))}else n.st==="lunge"?(r=5,!n.did&&n.t<.26&&i<o*.8&&(e.x*Math.sin(n.yaw)+e.z*Math.cos(n.yaw))/i>.35&&(n.did=!0,qI(n)),n.st==="lunge"&&n.t>.3&&(n.st=n.miss?"stagger":"rest",n.miss=!1,n.t=0,n.big&&(E.shake=Math.max(E.shake,.3),gn(n.p.clone().setY(.2),6,3)))):n.st==="rest"?(r=.4,n.t>(n.big?1:.95)&&(n.st="chase",n.t=0)):n.st==="stun"?(r=.2,n.t>(n.big?.22:.42)&&(n.st="chase",n.t=.1)):n.st==="stagger"?(r=.25+.6*(Math.sin(n.t*40)>0),n.t>dx&&(n.st="chase",n.t=0)):(n.st==="act"||n.st==="hold")&&(r=n.glow);tD.includes(n.st)||(n.grip=null),n.v.multiplyScalar(Math.exp(-6*t)),n.p.addScaledVector(n.v,t),a&&(n.p.x+=Math.sin(n.yaw)*a*t,n.p.z+=Math.cos(n.yaw)*a*t,n.rg.rotation.x+=a*t*2.1),n.rg.rotation.x+=Math.hypot(n.v.x,n.v.z)*t*1.5;for(const d of mn)if(d!==n&&d.alive&&d.rise>.5){const g=n.p.clone().sub(d.p),_=g.length(),m=1.25*(n.k+d.k)*.5*1.4;_<m&&_>0&&n.p.addScaledVector(g.divideScalar(_),(m-_)*.5)}Zc(n.p,.8*n.k,!0),n.g.position.set(n.p.x+(n.st==="stun"?Math.sin(E.time*70)*.05:0),_a(n.p)-3.6*n.k*(1-st(0,1,n.rise)),n.p.z),n.g.rotation.y=n.yaw,RM(n,t),AM(n,t);const l=n.st==="wind"?st(0,.5,n.t):0,u=n.st==="lunge"?1:n.st==="rest"?1-st(0,.5,n.t):0,f=n.grip,h=n.st==="stagger"?1-st(.5,dx,n.t):0;n.b.rotation.x=ne(n.b.rotation.x,-l*.34+u*.5+(n.st==="stun"?-.35:0)+(a?.08:0)+(f?f.lean:0)-h*.4,16,t),n.b.rotation.z=ne(n.b.rotation.z,Math.sin(n.t*9)*.32*h,20,t),n.b.position.y=Math.sin(E.time*9+n.home.x)*.018,n.h.rotation.y=Math.sin(E.time*1.4+n.home.z)*(f?0:.18)+Math.sin(n.t*13)*.5*h;for(const d of n.arms){const g=f?I(d.s*f.x,f.y,f.z):I(d.s*W(W(.98,1.55,l),.62,u),W(W(1.05,2.1,l),1.3,u),W(W(.62,.25,l),1.65,u)),_=f?f.jaw:Math.max(l,n.st==="lunge"?1:0)*.75+h*.5;d.jaws.forEach((w,S)=>w.rotation.y=ne(w.rotation.y,(S?1:-1)*_,18,t)),d.h.lerp(g,1-Math.exp(-(u?30:10)*t));const m=I(d.s*.78,1.85,0),v=m.clone().lerp(d.h,.5).add(I(d.s*.3,.12,-.12));io(d.a,m,v),io(d.f,v,d.h),d.cl.position.copy(d.h),d.cl.rotation.set(u||f?0:.3-l,-d.s*.25,0)}n.mg.color.copy(n.tint).multiplyScalar(r),n.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5),n.mark.material.opacity=l*.4,l&&(n.mark.position.set(n.p.x,_a(n.p)+.07,n.p.z),n.mark.rotation.z=n.yaw-Math.PI/2,n.mark.scale.setScalar(o+1.1)),n.hp<n.max*.6&&Math.random()<t*9&&Ae.emit({p:n.p.clone().add(I(0,2.4*n.k,0)),v:I(.4,1.6,0),l:1.3,s0:.2,s1:1.1,a:.5,c:"#4a4037"})}const iD=38,Df=.3,oD=.4,sD=.08,rD=.7,U1={k:{value:0},t:{value:0}},aD=new q(.02,.085,1,8,4,!0).rotateX(-Math.PI/2).translate(0,0,-.5),cD=new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:U1,vertexShader:"uniform float t;varying float d;void main(){d=-position.z;vec3 q=position;q.xy=vec2(q.x,q.y)*(1.+.2*sin(t*120.+d*14.));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"uniform float k;varying float d;void main(){vec3 c=mix(vec3(1.5,1.25,.95),vec3(1.,.36,.07),smoothstep(0.,.45,d));gl_FragColor=vec4(c*k*smoothstep(1.,.3,d),1.);}"}),lD=[-1,1].map(n=>{const t=new Gt(aD,cD);return t.position.set(n*.2,.32,-.15),t.renderOrder=8,t.visible=!1,Ei.add(t),t}),N1=I(),uD=()=>M.cool<=0,fD=()=>M.st==="dodge"&&M.t>sD;function hD(n){E.dod=0,M.st="dodge",M.t=0,M.cool=oD,n!==null&&(M.yaw=n),M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(iD),ZL(),zh(.8);const t=M.p.clone().setY(.2),e=I(-Math.sin(M.yaw),.12,-Math.cos(M.yaw));$s(t,e,16,{sp:22,spread:.4,c:"#ffb066"});for(let i=0;i<7;i++)gn(t,1,.8,{v:e.clone().multiplyScalar(3+Math.random()*6),c:"#8a7458",s1:1.3,a:.38});eP(ZI),y2(M.p,M.yaw,1.5),N1.copy(M.p)}function dD(n){const t=M.st==="dodge",e=t?st(0,.04,M.t)*(1-st(Df*.6,Df,M.t)):0;U1.t.value=E.time,U1.k.value=e;for(const i of lD)i.visible=e>.01,i.scale.set(1,1,.4+1.7*e);if(t){if(M.v.multiplyScalar(Math.exp(-4.6*n)),M.p.distanceTo(N1)>rD&&(y2(M.p,M.yaw,.7+.5*e),N1.copy(M.p)),n>.004){const i=Math.sin(M.yaw),o=Math.cos(M.yaw);for(const s of[-.2,.2])f0({p:I(M.p.x+o*s-i*.7,.2+Math.random()*.25,M.p.z-i*s-o*.7),v:I(-i*7+(Math.random()-.5)*4,Math.random()*2,-o*7+(Math.random()-.5)*4),l:.12+Math.random()*.16,w:.06,c:"#ff9a4a",g:12});gn(M.p.clone().setY(.2),1,.5,{c:"#5e5042",s0:.25,s1:1,a:.26,l:.45})}M.t>Df&&oy()}}const pD=.95,F1={c:{value:new St},k:{value:0}},my=new q(pD,.12,1,28,1,!0);my.translate(0,.5,0);const Ts=new Gt(my,new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:F1,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c*k*(.5-.32*y)*smoothstep(1.,.86,y),1.);}"}));Ts.frustumCulled=!1;Ts.renderOrder=8;Ts.visible=!1;vt.add(Ts);const mD=I(0,1,0);function gD(n,t,e,i){if(Ts.visible=i>.01,!Ts.visible)return;const o=t.clone().sub(n),s=o.length()||.01;Ts.position.copy(n),Ts.quaternion.setFromUnitVectors(mD,o.divideScalar(s)),Ts.scale.set(1,s+.5,1),F1.c.value.set(e),F1.k.value=i}const Gh="#4c93ff",vD=()=>[yi([[-.5,.36,.3,.32],[-.18,.25,.2,.22],[.3,.37,.3,.28],[.56,.42,.2,.28]],"#33291f"),yi([[.02,.33,.34,.2],[.5,.44,.3,.26]],x.r1,ks),yi([[-.56,.42,.38,.3],[-.26,.29,.27,.2]],x.k3,ks),L(A(.62,.09,.48,.03),x.b0,p(0,-.2,0)),L(new q(.07,.09,.34,7),x.k0,p(0,.7,0)),...$c(1,.46,.44,.2,x.k3,x.r0),...Kl([[-.3,.42,.22],[.3,.42,.22],[0,.1,.35]],.028),Ws([[-.36,.42,.05],[-.62,.3,.12],[-.6,-.1,.1],[-.72,-.35,.16]],.035,x.k0),Ws([[-.36,.4,-.04],[-.52,.15,0],[-.46,-.2,.05]],.025,x.b1),L(new q(.09,.07,.48,7),x.k2,p(.2,-.74,0,.1)),L(new wn(.1,7,5),x.b0,p(.2,-1,0)),L(new q(.06,.08,.42,7),x.k1,p(.2,-1.2,0,.12)),L(A(.19,.13,.38,.03),x.k0,p(.2,-1.42,.05)),L(new q(.09,.07,.4,7),x.k2,p(-.2,-.7,0,-.2)),L(new q(.03,.03,.2,5),x.b1,p(-.2,-.95,.06,-.3)),L(new q(.07,.08,.5,7),x.k2,p(.56,.15,0,0,0,.18)),L(new wn(.09,7,5),x.b0,p(.61,-.12,0)),L(new q(.06,.05,.44,7),x.k1,p(.62,-.34,.04,.15)),L(A(.13,.17,.11,.03),x.b0,p(.62,-.6,.08))],xD=1.75;function _D(){const n=new Zt,t=new Zt,e=new Zt;n.add(t,e),t.add(wt(vD()));const i=[[-1.1,.6,t],[-.45,.7,t],[.2,.9,t],[.4,.8,e]],o=Xl({open:!0,color:"#6d5946",dark:"#4a3a2c"});o.lid.visible=!1,o.g.scale.setScalar(xD),e.add(o.g),o.g.add(wt([L(A(.13,.15,.02,.008),x.r1,p(.13,.46,.2,-.75,.55,.3)),L(A(.05,.22,.03,.008),x.k0,p(-.16,.45,.17,-.7,-.6,.5))])),e.position.y=.95,vt.add(n);const s=I();return Mo.mover(()=>i.filter(([,,r])=>r===e||t.scale.z>.5).map(([r,a,c])=>(s.set(0,r,0).applyQuaternion(c.quaternion).add(c.position).applyQuaternion(n.quaternion).add(n.position),{x:s.x,z:s.z,r:a}))),{g:n,light:r=>o.lit(r*1.5*(.85+.15*Math.sin(E.time*9)*Math.sin(E.time*23))),crush:r=>{t.scale.set(W(1,1.5,r),1,W(1,.16,r)),e.rotation.set(-2.26*r,0,.3*r),e.position.set(.1*r,W(.95,2.15,r),.2*r)},eye:I(0,1.45,.4)}}function MD(n,t){const e=[];[[0,.12,0,.1,0],[.5,.3,.35,-.12,.9],[-.25,.48,.1,.16,2.1],[.25,.68,-.1,-.2,3.6]].forEach(([o,s,r,a,c],l)=>{e.push(L(A(1.35,.13,.95,.04),[x.r1,x.k3,x.r0,x.k2][l],p(o,s,r,a,c,0))),e.push(...Fh([x.k3,x.k2,"#6d5946",x.r1][l],x.k1,p(o+Math.cos(c)*.7,s+.05,r+.5,-.5+a,c,.4-a*3,1.25)))});const i=wt(e);i.position.copy(n),i.rotation.y=t,vt.add(i),wi(i),Mo.mesh(i)}const yD=.9,wD=.88,SD=9,bD=7.5,tf=.45,ED=.95,k1=1.65,z1=2.1,TD=.16,gy=2.1,Jd=1.25,px=1.85,mx=2.75,AD=3.3,vy=50,RD=18,CD=3.5,PD=5,gx=1.6,O1="#ffd7a0",B1="#ff5a1c",LD=new St("#ff9430"),xy=2.75,ID=.55,DD=1.35,UD=I(0,0,4),Mt={st:"wait",t:0,hit:-1,e:null,junk:null,look:-1,lit:!1,alarm:-1,beam:0},fa=new Fs(Gh,0,7,1.6),fh=n=>Math.atan2(n.x,n.z);function ND(n){MP(),MD(Te.p.clone().addScaledVector(zs,-2.3).addScaledVector(to,.9),Fe+.3),Mt.e=n,Mt.junk=_D(),vt.add(fa),n.st="act",n.hp+=vy,n.p.copy(Te.p).addScaledVector(zs,xy).addScaledVector(to,.1),n.yaw=fh(zs),n.tint.set(O1),n.glow=.9,_y(0)}const vx=n=>{const t=n.clone().project(re);return Math.abs(t.x)<yD&&Math.abs(t.y)<wD};function FD(){return E.mode!=="play"?!1:M.p.distanceTo(UD)>SD&&vx(Te.p.clone().setY(2))&&vx(Mt.e.p.clone().setY(2.5))||M.p.distanceTo(Mt.e.p)<bD}function _y(n){const{e:t,junk:e}=Mt,i=st(tf,tf+.5,n),o=st(ED,k1,n),s=st(k1,z1,n),r=fh(zs),a=r-Math.PI*o;t.yaw=a,t.p.copy(Te.p).addScaledVector(zs,xy-ID*s).addScaledVector(to,.1);const c=W(W(.55,2.05,i),.42,s);t.grip={x:W(.75,.42,st(.05,tf,n)),y:c+.15,z:W(1.3,1.55,s),jaw:.7*(1-st(.1,tf,n)),lean:W(.35,.05,i)+s*.3};const l=DD+.55*s;e.g.position.set(t.p.x+Math.sin(a)*l,c,t.p.z+Math.cos(a)*l),e.g.rotation.set(W(W(-1.15,.1,i),1.42,s),Fe,Math.sin(n*7)*.09*i*(1-s),"YXZ")}const Y0=n=>{Mt.junk.light(n),fa.color.set(Gh),fa.intensity=9*n,fa.position.copy(Mt.junk.g.localToWorld(Mt.junk.eye.clone())).add(I(to.x*.5,.7,to.z*.5))};function kD(){Mt.e.hp>Mt.e.max&&(Mt.e.hp=Math.max(1,Mt.e.hp-vy)),Mt.hit=0,Gn(Mt.junk.g.localToWorld(Mt.junk.eye.clone()),14,Gh,4),Nt(740,gy,.1,"sine",70)}function zD(n){const{e:t}=Mt,e=Mt.hit,i=M.p.clone().sub(t.p).setY(0),o=i.length()<PD,s=o?Jd+.35:px;if(t.grip={x:.95,y:1.05,z:.6,jaw:.25,lean:e<Jd?.12:0},e>Jd&&(Mt.look<0&&(Mt.look=e,Nt(110,.5,.12,"sawtooth",180)),t.yaw=Ti(t.yaw,fh(i),o?9:6,n)),e>s&&!Mt.lit&&Math.abs(ma(t.yaw-fh(i)))<.35&&(Mt.lit=!0,Mt.alarm=e+(o?.45:mx-px),Nt(1400,.05,.12,"square",900),ue(.15,1,2400),Gn(H1(),10,Gh,2.5)),Mt.lit){const r=st(Mt.alarm-.06,Mt.alarm+.06,e);e>Mt.alarm&&e-n<=Mt.alarm&&(t.tint.set(B1),E.shake=Math.max(E.shake,.12),Nt(300,.25,.14,"square",480),Nt(300,.25,.14,"square",480,.3)),t.glow=W(3,5,r),r>0&&(t.grip={x:1.45,y:2,z:.5,jaw:.75,lean:-.15}),e>Mt.alarm+(AD-mx)&&(t.st="chase",t.t=0)}}const H1=()=>M.p.clone().setY(2.95);function OD(n){const t=Mt.lit&&Mt.e.p.distanceTo(M.p)<RD&&Mt.e.alive&&["act","chase"].includes(Mt.e.st)&&E.mode==="play";Mt.beam=Math.max(0,Math.min(1,Mt.beam+(t&&Mt.e.st==="act"?n*7:-n*1.6))),t||(Mt.beam=0);const e=Mt.hit>Mt.alarm,i=Mt.e.p.clone().add(I(Math.sin(Mt.e.yaw)*.35,2.75,Math.cos(Mt.e.yaw)*.35));gD(i,H1(),e?B1:O1,Mt.beam*(e?1.1:.6)),Mt.lit&&(fa.color.set(e?B1:O1),fa.intensity=Mt.beam*16,fa.position.copy(H1()).add(I(-zi[0],.4,-zi[1])))}function BD(n){const t=Te.p.clone().sub(M.p).setY(0),e=t.length();Mt.e.st!=="act"||Mt.lit||e<1||e>16||Co.addScaledVector(t.divideScalar(e),Math.min(CD,e*.5)*4.5*n*(Mt.st==="work"?st(0,.6,Mt.t):1))}function HD(n){const t=Mt.junk.g;Mt.t+=n,t.position.y=Math.max(.35,t.position.y-Mt.t*14*n),t.rotation.x=W(t.rotation.x,1.45,1-Math.exp(-7*n)),Y0(1-st(.2,gx,Mt.t)),Mt.t>gx+.1&&(Mt.st="done")}function VD(n){const t=Mt.e;if(t.st!=="act"&&t.tint.lerp(LD,1-Math.exp(-1.2*n)),Mt.st==="done"&&!Mt.beam)return;Mt.hit<0&&Mt.st!=="drop"&&t.st==="stun"&&(t.st="act",t.v.set(0,0,0));const e=t.alive&&t.st==="act";if(Mt.st==="wait")t.t=0,Y0(1),e?FD()&&(Mt.st="work",Mt.t=0,Te.onHit=()=>Mt.st==="fed"&&kD(),ke(.7),ue(.6,1.6,700),Nt(120,k1,.13,"sawtooth",240),gn(Mt.junk.g.position.clone(),6,2)):Mt.st="drop";else if(Mt.st==="work")Mt.t+=n,e?(_y(Math.min(Mt.t,z1)),Mt.t>=z1&&(Mt.st="fed",LM())):(Mt.st="drop",Mt.t=0),Y0(1);else if(Mt.st==="fed")if(Mt.hit<0)e&&(t.p.addScaledVector(zs,n*1.2),t.grip={x:.8,y:.9,z:1,jaw:.6,lean:.1}),Y0(1);else{Mt.hit+=n,Mt.junk.crush(st(0,TD,Mt.hit)),e&&zD(n);const i=1-st(.35,gy,Mt.hit);Mt.lit?Mt.junk.light(i):Y0(i*(Mt.hit<1&&Math.sin(Mt.hit*47)>.55?.35:1)),!e&&i<=0&&(Mt.st="done")}else Mt.st==="drop"&&HD(n);(Mt.st==="work"||Mt.st==="fed")&&BD(n),OD(n)}function GD(){vM(0,-5.2);const n=pr(4,-18,{drop:!0,grp:1});pr(-5,-54,{grp:2,sleep:!0}),pr(5,-56,{grp:2,sleep:!0}),pr(0,-60,{grp:2,sleep:!0}),pr(0,-57,{grp:3,sleep:!0,big:!0,drop:!0}),ND(n),NL()}function WD(){if(E.wave===0&&M.p.z<-47&&E.mode==="play"){E.wave=1,E.cp=I(-2,0,-45);for(const n of mn)n.grp===2&&(n.st="rise",n.t=-Math.abs(n.home.x)*.08)}E.wave===1&&!mn.some(n=>n.grp===2&&n.alive)&&(E.wave=2,no(.9,()=>{for(const n of mn)n.grp===3&&(n.st="rise",n.t=0,E.shake=.6,Nt(50,1,.5,"sawtooth",35))}))}function $D(){E.mode==="play"&&(E.got===0&&E.time>1&&Tc("move"),M.p.z<-9.5&&Tc("attack"),M.p.z<-24&&Tc("dash"))}function XD(){M.hp=4,M.st="idle",M.inv=1,M.v.set(0,0,0),M.p.copy(E.cp).setY(0),kr(),us.now.respawn?us.now.respawn():qD(),Co.copy(M.p),fe("black").classList.add("off")}function qD(){for(const n of mn)n.alive&&n.st!=="sleep"&&(n.p.copy(n.home),n.hp=n.max,n.st="chase",n.t=0,n.v.set(0,0,0))}const V1=9.4;function YD(n){var f;M.t+=n,M.inv-=n,M.cool-=n,M.st!=="vent"&&(E.atk-=n,E.dod-=n);let t=(Wi.KeyD||Wi.ArrowRight?1:0)-(Wi.KeyA||Wi.ArrowLeft?1:0)+ys.x,e=(Wi.KeyS||Wi.ArrowDown?1:0)-(Wi.KeyW||Wi.ArrowUp?1:0)+ys.y,i=Math.hypot(t,e);i>1&&(t/=i,e/=i,i=1);const{area:o}=E,s=(o==null?void 0:o.yaw)??Fe,r=o?o.bound:Zc;E.mode!=="play"&&!o&&(t=e=i=0);const a=t*Math.cos(s)+e*Math.sin(s),c=-t*Math.sin(s)+e*Math.cos(s),l=M.st==="idle",u=i>.1?Math.atan2(a,c):null;if(E.mode==="play"&&(E.dod>0&&uD()&&(l||M.st==="atk")?hD(u):E.atk>0&&(l||RI()||fD())&&CI(u)),o&&(E.atk>0||E.dod>0)&&(E.atk>0&&((f=o.act)==null||f.call(o)),E.atk=E.dod=0),tI(n),dD(n),II(n),M.st==="idle"?(M.v.x=ne(M.v.x,a*V1,18,n),M.v.z=ne(M.v.z,c*V1,18,n),u!==null&&(M.yaw=Ti(M.yaw,u,20,n))):M.st==="dodge"||M.st==="atk"||(M.st==="vent"?(M.v.multiplyScalar(Math.exp(-10*n)),M.t>KL&&(M.st="idle")):M.st==="hurt"?(M.v.multiplyScalar(Math.exp(-6*n)),M.t>.32&&(M.st="idle")):M.st==="dead"?(M.v.multiplyScalar(Math.exp(-5*n)),M.t>1.1&&M.t-n<=1.1&&fe("black").classList.remove("off"),M.t>1.8&&XD()):M.v.multiplyScalar(Math.exp(-8*n))),M.st!=="walkto"&&(M.p.addScaledVector(M.v,n),r(M.p,.5)),M.st!=="dodge"){for(const h of mn)if(h.alive&&h.rise>.5){const d=M.p.clone().sub(h.p).setY(0),g=d.length(),_=1.05*h.k+.1;g<_&&g>0&&(M.p.addScaledVector(d.divideScalar(g),_-g),Zc(M.p,.5))}}}const KD=55,jD=13,ZD=60,JD=.32,Uf=[1.85,.12],Qd=[1.75,-2.75],QD=[{from:[.55,-1.75],to:[1.95,.75],rest:[1.8,.4]},{from:[.7,1.5],to:[1.75,-.95],rest:[1.75,-.4]}],tU=new Vn,eU=I(),nU=new $n,xx=S1.clone().setX(-S1.x),ef=[...Uf];let tp=0,L0=0,ep=0;const Pi=(n,t,e,i,o,s,r,a)=>{n.position.lerp(eU.set(t,e,i),a),n.quaternion.slerp(tU.setFromEuler(nU.set(o,s,r,"YXZ")),a)},_x=(n,t,e,i,o)=>{const s=e.clone().lerp(i,.5).add(I(o*.12,-.08,-.16));io(n,e,s),io(t,s,i)};function nu(){_x(rM,aM,S1,di.position,1),_x(r2,a2,xx,os.position,-1),io(cM,xx,Rn.position)}function iU(n,{run:t,dr:e,vt:i,act:o,thrust:s,wind:r,hit:a,rec:c,lean:l}){const u=-Math.cos(M.walk),f=1-Math.exp(-(o?45:14)*n),h=1-Math.exp(-(a||s&&M.rush?400:o?70:e?120:13)*n),d=Math.sin(E.time*2)*.015;if(M.down>.4?Pi(di,.5,1.12,.42,1,0,0,f):s?Pi(di,.6,W(1.35,1.5,a),W(.45,-.5,a),1.2,0,0,f):o?Pi(di,.72,1.5,W(.1,-.35,a),.6,0,-.6,f):i?Pi(di,.42,1.02,.5,1.2,0,0,f):e?Pi(di,.62,1.35,-.5,.6,0,0,f):Pi(di,.54-.08*t,1.08+.3*t+d,.08-u*.5*t,.3+t,0,-.1,f),M.down>.4?Pi(os,-.5,1.12,.42,1,0,0,f):Pi(os,-.54+.08*t,1.08+.3*t+d,.08+u*.5*t,.3+t,0,.1,f),s)Pi(Rn,W(-.5,-.16,a),1.42,W(-.75*r,.5,a),1.54-l,-Ht.rotation.y,0,h);else if(o){const{from:_,to:m,rest:v}=QD[M.combo-1];ef.forEach((y,H)=>{ef[H]=a?W(W(_[H],m[H],a),v[H],c):ne(y,_[H],ZD,n)});const[w,S]=ef;Pi(Rn,Math.sin(S)*.5-.16,W(1.42,1.72,r*(1-a)),Math.cos(S)*.5,w-l*Math.cos(S),S,0,h)}else i?Pi(Rn,-.62,1.4,.3,2.05,0,0,h):M.down>.4?Pi(Rn,-.68,1.3,.1,1.72,.25,0,h):e?Pi(Rn,-.6,1.5,-.25,2.3,-2.95,0,h):Pi(Rn,-.66,1.4+d,W(.12,-.2,t)+u*.12*t,W(Uf[0],Qd[0],t)+d*2,W(Uf[1],Qd[1],t)+u*.1*t,0,h);(!o||s)&&Uf.forEach((_,m)=>ef[m]=o?[1.54,0][m]:W(_,Qd[m],t));const g=o?st(o.wind+o.swing+.07,o.end,M.t):1;ep=s?a?Math.min(1,a*1.12)*(1-g):-.12*r:ne(ep,0,16,n),o&&!s?L0=JD:L0=s?0:L0-n,tp=ne(tp,L0>0?1:0,L0>0?KD:jD,n),iM(ep,Qt(tp,0,1)),nu()}const p0=Ht.scale.x,ja=ll*p0,$r=t2*p0,Mx=$R*p0,oU=.25*p0,sU=.14*p0,mc=oM*p0,ic=1.25,yx=[2.6,1.25],wx=[.16,.5],rU=.45,aU=[[-1.4,.25],[-1.55,.7]],My=[-1,1].map(n=>({x:n*.24,y:0,z:0,p:0})),gc={y:mc,z:0},w2=n=>W(yx[0],yx[1],n);function cU(n,t){const e=(n/(Math.PI*2)%1+1)%1,i=ic*w2(t)/(Math.PI*2),o=ic*(.5-.08*t);if(e<i){const r=e/i;return{z:o-ic*r,y:0,p:r<.2?-.3*(1-r/.2):.75*st(.55,1,r)}}const s=(e-i)/(1-i);return{z:o-ic+ic*st(.05,.95,s),y:W(wx[0],wx[1],t)*Math.sin(Math.PI*s**.75),p:W(.75+.35*t,-.3,st(.1,.95,s))}}function lU(n){const{run:t,act:e,thrust:i,wind:o,hit:s,sd:r,dr:a,vt:c,rec:l}=n,u=(d,g,_=0,m=0)=>({x:d,y:_,z:g,p:m});if(i)return{f:[u(-.26,W(-.3,-.62,s),0,.6*s),u(.24,W(.12,.72,s),.16*o*(1-s))],y:W(W(mc,1.03,o),W(.93,1.06,l),s),z:W(-.2*o,W(.17,.08,l),s),rate:45};if(e){const d=u(0,W(.1,.5,s),.12*o*(1-s)),g=u(0,W(-.18,-.42,s),0,.45*s),_=r>0?[d,g]:[g,d];return _[0].x=-.29,_[1].x=.29,{f:_,y:W(W(mc,1.14,o),W(1.05,1.15,l),s),z:W(-.1*o,W(.12,.05,l),s),rate:45}}if(a)return{f:[u(-.2,-.85,.3,1),u(.2,-.6,.42,1.1)],y:.98,z:.1,rate:40};if(c)return{f:[u(-.38,.16),u(.38,-.12)],y:1,z:-.06,rate:20};if(M.st==="hurt")return{f:[u(-.28,-.42,0,.35),u(.28,.2,0,-.3)],y:1.12,z:-.16,rate:30};if(M.st==="held")return{f:[u(-.2,.05,0,.6),u(.2,-.1,0,.7)],y:mc,z:0,rate:16};const f=st(0,.2,t),h=ic*w2(t)/2;return{f:[0,1].map(d=>{const g=d?1:-1,_=cU(M.walk+d*Math.PI,t);return u(g*W(.24,.15,f),W(d?-.1:.08,_.z,f),_.y*f,_.p*f)}),y:W(mc-.045,1.13-.07*Math.cos(2*M.walk-h)*t,f)+n.breathe,z:0,rate:t>.05?60:15,walking:f>.5}}const I0=new Vn,Sx=new Vn,nf=new Vn,bx=new Vn,uU=new $n,np=I(1,0,0),ip=I(0,1,0),fU=I(0,0,1),op=I(),or=I();function Wh(){const n=Math.min(1,M.down);Ht.position.copy(op.set(0,-mc,0).applyQuaternion(Ht.quaternion)),Ht.position.y=(Ht.position.y+gc.y)*(1-n)-M.down*1.05,Ht.position.z=(Ht.position.z+gc.z)*(1-n),Ht.position.x*=1-n,Ht.updateMatrix(),Sx.copy(Ht.quaternion).invert(),My.forEach((t,e)=>{const i=e?1:-1,o=i*.16;op.copy(Wc[e].position).applyMatrix4(Ht.matrix);const s=t.p>0?oU:-sU,r=Math.cos(t.p),a=Math.sin(t.p);or.set(t.x,t.y+Mx*r+s*a,t.z+s-s*r+Mx*a).sub(op),or.applyAxisAngle(ip,-o);const c=Qt(or.length(),Math.abs(ja-$r)+.02,(ja+$r)*.999),l=Math.acos(Qt((c*c-ja*ja-$r*$r)/(2*ja*$r),-1,1)),u=Math.atan2(or.x,-or.y),f=Math.atan2(-or.z,Math.hypot(or.x,or.y))-Math.atan2($r*Math.sin(l),ja+$r*Math.cos(l));nf.setFromAxisAngle(ip,o).multiply(I0.setFromAxisAngle(fU,u)).multiply(I0.setFromAxisAngle(np,f));const[h,d]=aU[e];Wc[e].quaternion.copy(Sx).multiply(nf).slerp(bx.setFromEuler(uU.set(h,0,i*.05)),n),ql[e].rotation.set(W(l,d,n),0,0),nf.multiply(I0.setFromAxisAngle(np,l)).invert(),b1[e].quaternion.copy(nf.multiply(I0.setFromAxisAngle(ip,o)).multiply(bx.setFromAxisAngle(np,t.p))),b1[e].quaternion.slerp(I0.identity(),n)})}function hU(n,t){const e=lU(t),i=1-Math.exp(-e.rate*n);e.f.forEach((o,s)=>{const r=My[s],a=Math.hypot(o.x-r.x,o.z-r.z);r.x+=(o.x-r.x)*i,r.z+=(o.z-r.z)*i,r.p+=(o.p-r.p)*i;const c=e.walking?o.y:Math.max(o.y,Math.min(.15,a*rU));r.y=Math.max(0,ne(r.y,c,Math.max(e.rate,30),n))}),gc.y=ne(gc.y,e.y,Math.max(e.rate,18),n),gc.z=ne(gc.z,e.z,Math.max(e.rate,18),n),Wh()}const Ex=.55,dU=I();function pU(n,t){const e=ma(Fe-M.yaw),i=E.mode==="play"||E.mode==="wake",o=i&&Math.abs(e)<2.2?Qt(e,-Ex,Ex):0,s=i?Math.max(0,Math.cos(e)):0;M.head=Ti(M.head,E.mode==="sky"?.7:o,E.mode==="sky"?2:10,n),Bn.rotation.y=M.head-Ht.rotation.y*.8,Bn.rotation.x=ne(Bn.rotation.x,M.down*.55-s*.3-(E.mode==="sky"?.6:0)-Ht.rotation.x*.6,9,n),Bn.rotation.z=Math.sin(E.time*1.3)*.03+M.down*.2,ls.openTo(1+Math.sin(M.walk*2)*.05*t-.25*Math.min(1,M.down)),rC(1-.75*Math.min(1,M.down)),sC.off.value.set(Math.sin(M.p.x*.09)*.2+Math.sin(M.head)*.08,Math.sin(M.p.z*.09)*.2),Ht.updateWorldMatrix(!0,!1),yo.position.copy(dU.set(0,2.3,.75).applyMatrix4(Ht.matrixWorld))}function yy(n){const t=Math.hypot(M.v.x,M.v.z),e=M.st==="idle"||M.st==="walkto"?Qt(t/V1,0,1):0,i=M.walk;M.walk+=t*n*w2(e),e>.3&&Math.floor(i/Math.PI)!==Math.floor(M.walk/Math.PI)&&(ue(.07,.9,420,2),Nt(150,.06,.05,"triangle",90),e>.8&&gn(M.p.clone().setY(.1),1,.5,{a:.2,s1:.9})),Ei.position.copy(M.p),Ei.rotation.y=M.yaw,M.down=ne(M.down,M.st==="sleep"?1:M.st==="dead"?1.25:0,M.st==="sleep"?20:3.2,n);const o=M.st==="atk"?Aa[M.combo-1]:null,s=Bs(),r={run:e,act:o,thrust:s,dr:M.st==="dodge"?Math.sin(Math.sqrt(Qt(M.t/Df,0,1))*Math.PI):0,vt:M.st==="vent"?1:0,wind:o?1-(1-Qt(M.t/o.wind,0,1))**2:0,hit:o?1-(1-Qt((M.t-o.wind)/o.swing,0,1))**3:0,rec:o?st(o.wind+o.swing+.05,o.end+.04,M.t):0,sd:M.combo%2?-1:1,lean:0,breathe:Math.sin(E.time*2)*.012},{dr:a,vt:c,wind:l,hit:u,sd:f,rec:h}=r;r.lean=o?(s?W(-.2*l,.5,u):W(-.16*l,.4,u))*(1-.5*h):0,Ht.rotation.x=ne(Ht.rotation.x,e*.34+a*.95+c*.5-M.down*.1+(M.st==="hurt"?-.45:0)+r.lean,o?40:a?26:14,n),o&&!u?Ht.rotation.y=ne(Ht.rotation.y,s?-.85:f,s?30:60,n):s?Ht.rotation.y=W(-.85,.55,u)*(1-.45*h):o?Ht.rotation.y=W(1,-.5,u)*f*(1-.4*h):Ht.rotation.y=ne(Ht.rotation.y,-Math.cos(M.walk)*.2*e,14,n),Ht.rotation.z=c*Math.sin(E.time*75)*.025*(1-M.t),s2.rotation.x=Math.sin(M.walk*2)*.02*e,hU(n,r),pU(n,e),iU(n,r),Ei.visible=!(M.inv>0&&M.st!=="hurt"&&M.st!=="dead"&&Math.sin(E.time*40)>.3)}const mU=.24,oc={k:{value:0},a:{value:0},dir:{value:1},lv:{value:0}},wy=(n,t)=>{const e=new Gt(n,new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:oc,vertexShader:"varying vec3 p;varying vec2 w;void main(){p=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;varying vec2 w;uniform float k,a,dir,lv;"+t}));return e.visible=!1,e.renderOrder=9,e.position.y=1.45,Ei.add(e),e},Sy=`float h(float x){return fract(sin(x*127.1)*43758.5);}
 vec3 ramp(float d){float q=clamp(lv/3.,0.,1.);
  vec3 deep=mix(vec3(.95,.07,.01),vec3(.03,.06,.95),smoothstep(0.,.4,q)),
   mid=mix(vec3(1.1,.34,.02),vec3(.05,.34,1.15),smoothstep(.2,.8,q)),
   core=mix(vec3(1.1,.95,.66),vec3(.72,.92,1.15),q);
  return d<.3?deep*(.5+d*1.6):d<.72?mix(deep,mid,(d-.3)/.2>1.?1.:(d-.3)/.2):mix(mid,core,smoothstep(.72,.84,d));}`,sp=wy(new c0(.3,1.08,96,6).rotateX(-Math.PI/2),`${Sy}
   void main(){float r=length(p.xz),an=atan(p.x,p.z)*dir,b=(mix(-2.1,1.75,k)-an)/2.9;
   if(b<0.||b>1.)discard;
   if(r>1.){float e=1.045-abs(b-.25)*.05;if(abs(r-e)>.011*a||b>.62||h(floor(an*9.))<b*.9)discard;gl_FragColor=vec4(ramp(.55),1.);return;}
   float th=.6*a*smoothstep(0.,.1,b)*pow(1.-b,1.15),d=(r-(.985-th))/max(th,.001);
   if(d<0.||r>.985)discard;
   float line=floor(r*34.),cut=h(line);
   if(d<.8&&b>.18+cut*.75+.25*d)discard;
   if(d<.45&&h(line+7.)<.3)discard;
   gl_FragColor=vec4(ramp(d)*(1.-.35*b),1.);}`),gU=.7,Tx=new He(2,1,1,1).rotateX(Math.PI/2).translate(0,0,.5),G1=wy(Dr([Tx,Tx.clone().rotateZ(Math.PI/2)]),`const float TIP=${gU};${Sy}
   void main(){float v=p.z,x=(w.x-.5)*2.,s=abs(x);if(v>k||v<TIP*.38)discard;
   float wd=a*(v<TIP?.3+.26*smoothstep(TIP*.3,TIP,v):.56*pow(max((1.-v)/(1.-TIP),0.),1.3)),d=1.-s/max(wd,.001);
   if(d<0.||(v<TIP&&d>.62-.3*(v/TIP)))discard;
   float line=floor(x*20.);
   if(v<TIP*(.4+.5*h(line))||(d<.4&&h(line+3.)<.3))discard;
   gl_FragColor=vec4(ramp(v<TIP?d*1.1:.3+d*.62)*.75,1.);}`);G1.material.depthTest=!1;function vU(){const n=M.st==="atk",t=n&&Aa[M.combo-1],e=n?M.t-t.wind:-1;if(sp.visible=e>0&&!Bs(),G1.visible=e>0&&Bs(),e<=0)return;oc.k.value=1-(1-Qt(e/t.swing,0,1))**(Bs()?4:2),oc.a.value=(1-st(t.swing,t.swing+.13,e))*Kc[E.got].slash,oc.dir.value=M.combo%2?1:-1,oc.lv.value=E.got,sp.rotation.z=mU*-oc.dir.value;const i=M2();sp.scale.setScalar(i+.2);const o=(.95+E.got*.16)*(1+M.burst*.3);G1.scale.set(o,o,i+.7)}const by="#6e3020",dl="#3d2418",Ey={from:-2,to:2},xU=I(0,1.16,0),_U=.95,MU=.35,Ty=In({side:Me,roughness:.95,metalness:0,fine:.35,lift:Sa}),yU=wt([L(Jn([[1,.19,.17,.17],[1.2,.27,.24,.22],[1.6,.32,.27,.24],[1.86,.29,.2,.21],[2,.15,.11,.13]]),Gs),L(new q(.15,.2,.12,8),mo,p(0,2.03,0)),L(new q(.095,.095,.2,8),x.k2,p(.35,1.86,0,0,0,Math.PI/2)),L(new wn(.115,8,6),Gs,p(.43,1.86,0)),...HR(dl)],Qi),Ay=wt([L(new wn(.115,8,6),Gs,p(-.43,1.86,0))],Qi),wU=wt([Fr(L(Jn([[1.12,.29,.29,.1],[1.4,.31,.31,.1],[1.72,.24,.29,.1]],Ey),by,null,0,.03),(n,t)=>t>1.71?.4:0),...[-1,1].map(n=>L(A(.055,.42,.025,.008),dl,p(n*.17,1.86,.17,-.62,0,n*.1))),L(new Ve(.29,.032,5,12),dl,p(0,1.17,0,Math.PI/2,0,0,I(1,.86,1))),L(A(.2,.15,.03,.012),dl,p(0,1.5,.3))],Ty),$h=new Zt;$h.position.copy(xU);$h.add(wt([L(Jn([[-.64,.35,.33,.06],[-.3,.33,.32,.08],[0,.29,.28,.1]],Ey),by,null,0,.03),L(A(.2,.2,.03,.012),dl,p(.13,-.24,.25,0,.6))],Ty));const Ry=new Zt;Ry.add(wU,$h);const iu=new Zt;iu.add(yU,Ay,Ry);iu.visible=!1;Ht.add(iu);const of=I();let rp=0;function SU(){if(!iu.visible)return;let n=0;Wc.forEach((t,e)=>{ql[e].getWorldPosition(of),Ht.worldToLocal(of).sub(t.position),n=Math.max(n,Math.atan2(of.z,-of.y))}),rp+=(Math.min(1.5,n*_U)-rp)*MU,$h.rotation.x=-rp}const bU=5,EU=.2,TU=.12,AU=4,Ax=I(),Za=I(),Wo=I();function Cy({pins:n,rows:t,seg:e,flare:i=0,push:o,drag:s=.95,wind:r=1,material:a}){const c=n.length,l=[];for(let P=0;P<t;P++)for(let U=0;U<c;U++)l.push({p:I(0,0,0),q:I(),r:P,c:U});const u=(P,U)=>l[P*c+U],f=[];for(let P=1;P<t;P++)for(let U=0;U<c;U++)f.push([u(P-1,U),u(P,U),e(P,U),P===1?0:.5]),U&&f.push([u(P,U-1),u(P,U),n[U].distanceTo(n[U-1])*(1+i*P/t),.5]);const h=new nn;h.setAttribute("position",new Hn(new Float32Array(l.length*3),3));const d=l.flatMap(P=>[P.c/(c-1),P.r/(t-1)]);h.setAttribute("uv",new ie(d,2));const g=[];for(let P=0;P+1<t;P++)for(let U=0;U+1<c;U++){const F=P*c+U;g.push(F,F+c,F+1,F+1,F+c,F+c+1)}h.setIndex(g);const _=new Gt(h,a);_.frustumCulled=!1,_.castShadow=_.receiveShadow=!0,vt.add(_);const m=()=>n.forEach((P,U)=>u(0,U).p.copy(P).applyMatrix4(Ht.matrixWorld));function v(){for(const P of l)if(P.r){const U=u(P.r-1,P.c);P.p.copy(U.p).addScaledVector(Wo,.05),P.p.y-=e(P.r,P.c),P.p.y<.08&&(P.p.y=.08,P.p.addScaledVector(Wo,e(P.r,P.c))),P.q.copy(P.p)}}let w=!0,S=!0;function y(P){P&&!S&&(w=!0),S=P,_.visible=P&&Ei.visible}function H(P){if(!S)return;Ht.updateWorldMatrix(!0,!1),Wo.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),Ax.copy(n[0]).applyMatrix4(Ht.matrixWorld);const U=w||Ax.distanceTo(u(0,0).p)>AU;w=!1,m(),U&&v();const F=Math.min(P,.033),R=F*F*2,b=1+Math.sin(E.time*1.7)*.7,k=Math.hypot(M.v.x,M.v.z);for(const j of l){if(!j.r)continue;Za.copy(j.p).sub(j.q).multiplyScalar(F?s:0),j.q.copy(j.p);const X=Math.sin(E.time*6-j.r*.9+j.c*.7)*(1.4+k*.5);j.p.add(Za),j.p.x+=((1.6*b+X*.5)*r+Wo.x*(2+k*.5)-Wo.z*X)*R,j.p.z+=(.7*r+Wo.z*(2+k*.5)+Wo.x*X)*R,j.p.y+=(-9+k*.35+X*.5)*R}let O=-1/0,B=-1/0;for(let j=0;j<c;j++){const{p:X}=u(0,j);O=Math.max(O,X.y+EU),B=Math.max(B,TU-X.dot(Wo))}for(let j=0;j<bU;j++){for(const[X,at,J,ut]of f){Za.copy(at.p).sub(X.p);const ht=Za.length()||.001,bt=(J-ht)/ht;at.p.addScaledVector(Za,bt*(1-ut)),ut&&X.p.addScaledVector(Za,-bt*ut)}for(const X of l){if(!X.r)continue;X.p.y=Math.max(.08,Math.min(O,X.p.y));const at=-X.p.dot(Wo)-B;at>0&&X.p.addScaledVector(Wo,at);const J=X.p.x-M.p.x,ut=X.p.z-M.p.z,ht=Math.hypot(J,ut);ht<o[1]&&ht>0&&X.p.y<o[0]+Ht.position.y&&(X.p.x=M.p.x+J/ht*o[1],X.p.z=M.p.z+ut/ht*o[1])}m()}const{array:G}=h.attributes.position;l.forEach((j,X)=>j.p.toArray(G,X*3)),h.attributes.position.needsUpdate=!0,_.visible=Ei.visible}return{up:H,show:y,pins:n}}const Py="#d9c08e",RU=172;for(let n=0;n<RU;n++)Xe();const Ly=(n,t)=>{const e=new wa({color:n,roughness:.95,side:Me,flatShading:!0});return e.onBeforeCompile=i=>{i.uniforms.uLift=Sa,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uvs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uvs=uv;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 uvs;uniform float uLift;
        float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4371.5);}
        float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        float line(float x,float at,float w){return 1.-smoothstep(w*.5,w,abs(x-at));}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 c=diffuseColor.rgb;${t}diffuseColor.rgb=c;}`).replace("#include <opaque_fragment>",`outgoingLight+=uLift*diffuseColor.rgb*${g1}*(.45+.5*saturate(normal.y));
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t,e},CU=`float n=soft(uvs*vec2(9.,13.)),b=soft(uvs*vec2(2.5,3.)+3.);
  c*=mix(.72,1.3,b*.7+n*.3);
  c=mix(c,c*.36,smoothstep(.68,1.,uvs.y+(n-.5)*.3));
  float st=step(.42,fract(uvs.y*26.));
  c=mix(c,vec3(.27,.13,.07),(line(uvs.x,.075,.012)+line(uvs.x,.925,.012))*st*.7);
  float pa=step(.36,uvs.x)*step(uvs.x,.68)*step(.34,uvs.y)*step(uvs.y,.62);
  c=mix(c,c*.62,pa);
  float pe=max(max(line(uvs.x,.36,.012),line(uvs.x,.68,.012))*step(.34,uvs.y)*step(uvs.y,.62),max(line(uvs.y,.34,.012),line(uvs.y,.62,.012))*step(.36,uvs.x)*step(uvs.x,.68));
  c=mix(c,vec3(.27,.13,.07),pe*step(.4,fract((uvs.x+uvs.y)*30.))*.75);`,PU=`float n=soft(uvs*vec2(5.,40.));
  c*=mix(.8,1.1,n);
  c*=1.-.12*step(.8,fract(uvs.y*7.));
  c=mix(c,c*vec3(.5,.42,.36),smoothstep(.6,1.,uvs.y));`;Ht.add(wt([kv(.19,.075,Py,p(0,2.05,0,Math.PI/2+.14,0,0)),kv(.16,.055,"#b99f70",p(.01,2.13,0,Math.PI/2-.1,.12,0),2)],In({side:Me,roughness:.95,metalness:0,lift:Sa})));const Iy=Cy({pins:[I(-.22,2.14,-.14),I(-.1,2,-.25)],rows:12,seg:()=>.24,flare:1.1,push:[2.2,.48],drag:.955,material:Ly(Py,PU)}),LU=[.8,1.05,.86,1.12,.84,1.06,.72],ou=Cy({pins:[I(-.1,2,-.23),I(.06,2.04,-.26),I(.24,2.05,-.27),I(.4,2.05,-.23),I(.55,2.02,-.14),I(.63,1.98,0),I(.6,1.95,.15)],rows:8,seg:(n,t)=>.25*(n>5?LU[t]**3:1),flare:.9,push:[2.2,.56],drag:.95,wind:.7,material:Ly("#7d3022",CU)});function IU(n){Iy.up(n),ou.up(n),SU()}const DU=520,UU=14,NU=41,W1="#1b1612",FU=[[3,-17,7.2],[0,-53,9.6],[3,-74,6.4]],kU=[[0,-53,1.5],[3,-17,1.1],[3,-73.5,1.1],[-.6,1.2,.7]];function zU(){const n=G0-.07,t=n/2;for(const{x:e,z:i,c:o,k:s}of B3){const r=ni("floor",i,p(e,0,i));if(s<.3){r(A(n,.05,n,.01),W1,p(0,-.09,0));for(const a of[-1,1])r(A(.16,.12,n,.02),x.k2,p(a*(t-.08),-.04,0)),r(A(n,.12,.16,.02),x.k2,p(0,-.04,a*(t-.08)));for(let a=-3;a<=3;a++)r(A(.1,.08,n-.2,.01),x.k3,p(a*.27,-.04,0))}else{const a=V(-.4,.4),c=ee([0,Math.PI/2]);for(const[l,u]of[[-t,a-.05],[a+.05,t]])r(A(u-l,.12,n,.03),o,p(0,-.08+V(-.03,.02),0,0,c).multiply(p((l+u)/2,0,0,V(-.03,.03),V(-.04,.04),V(-.03,.03))))}}}function OU(){for(let n=0,t=0;n<900&&t<UU;n++){const e=V(-11,13),i=V(-80,9),o=pn(e,i);if(!(o>-.6||o<-4&&Xe()<.7)){t++,Y6(e,i,V(.4,1.1)*(o<-4?.7:1));for(let s=0;s<NU;s++)Xe()}}}function BU(){for(const[n,t,e]of kU){sn("floor",t,L(new q(e,e,.05,20),W1,p(n,.02,t))),sn("floor",t,L(Ym(e+.18,e-.04,.1,10),x.k2,p(n,.03,t,Math.PI/2)));for(let i=-e+.2;i<e-.1;i+=.24){const o=2*Math.sqrt(e*e-i*i)-.08;sn("floor",t,L(A(.1,.07,o,.01),x.k3,p(n+i,.035,t)))}}for(const[n,t,e]of FU){const i=Math.round(e*6.283/1.5);for(let o=0;o<i;o++){const s=o/i*6.283,r=n+Math.cos(s)*e,a=t+Math.sin(s)*e;if(pn(r,a)<-1.6||Xe()<.3)continue;const c=p(r,.012,a,0,-s);sn("floor",a,L(A(.5,.05,1.36,.01),W1,c));for(let l=-2;l<=2;l++)sn("floor",a,L(A(.52,.06,.09,.01),x.k2,c.clone().multiply(p(0,.012,l*.27))))}}}function HU(){const n=[2.3,11],t=[4.6,-9.5],e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=Math.atan2(t[0]-n[0],t[1]-n[1]),o=(s,r,a)=>p(n[0]+(t[0]-n[0])*s/e,a,n[1]+(t[1]-n[1])*s/e,0,i).multiply(p(r,0,0));for(let s=.4;s<e;s+=.95){const r=o(s,V(-.05,.05),.02);Xe()<.9&&sn("floor",r.elements[14],L(A(2,.07,.3,.02),ee(["#33291f","#3b2d22"]),r.multiply(p(0,0,0,0,V(-.05,.05)))))}for(const s of[-.66,.66])for(let r=1.2;r<e;r+=2.4){const a=r>e-3?.12:0,c=o(r,s,.09+a*.3).multiply(p(0,0,0,-a,a*s));sn("floor",c.elements[14],L(A(.1,.11,2.36,.02),x.k3,c))}}function VU(){for(let n=0;n<DU;n++){const t=V(-13,15),e=V(-84,13),i=pn(t,e);if(i<-1.5||i>.9||Xe()>(i+1.6)/1.8)continue;const o=Xe(),s=V(.7,1.3),r=p(t,.06,e,V(-.25,.25),V(0,6.3),V(-.25,.25),s);let a;o<.4?a=A(V(.15,.5),.05,V(.15,.4),.01):o<.6?a=new q(.09,.09,.09,6):o<.75?a=Ym(.2,.12,.08,5).rotateX(Math.PI/2):o<.9?a=rn(.07,V(.4,.9),5).rotateX(Math.PI/2):a=Pt([-.4,0,0],[.4,.06,0],.035),sn("floor",e,L(a,ee([x.k1,x.k2,x.k3,x.r1,x.r2,x.b0]),r))}}function GU(){zU(),OU(),BU(),HU(),VU()}const ap=1.9,Rx=.3,WU=.13,$U=.5,cp=[5,-79.6,2.2];function XU(){const n=[];let[t,e]=cs(14,4,Rx);const i=t,o=e;for(let s=0;s<400;s++){const a=pn(t+.05,e)-pn(t-.05,e),c=pn(t,e+.05)-pn(t,e-.05),l=Math.hypot(a,c)||1,[u,f]=cs(t+c/l*ap,e-a/l*ap,Rx);if(n.push({x:(t+u)/2,z:(e+f)/2,yaw:Math.atan2(u-t,f-e),l:Math.hypot(u-t,f-e),n:[a/l,c/l]}),[t,e]=[u,f],s>5&&Math.hypot(t-i,e-o)<ap*.8)break}return n}function qU(){for(const{x:n,z:t,yaw:e,l:i,n:o}of XU()){const s=Tl(n,t),r=Vl(n,t),a="#"+Km(s.tile[0],O3(.1)*1.08);if(Math.hypot(n-cp[0],t-cp[1])<cp[2])continue;const c=Xe()<.14;if(Xe()>WU){const l=ni("floor",t,p(n,0,t,0,e+(c?V(-.12,.12):0),c?V(-.14,.14):0));l(A(.52,.42,i-.06,.07),a,p(0,.03,0)),l(A(.3,.05,.1,.02),"#1c1714",p(0,.245,i*.28))}if(r>.75&&Oc(n*.11+7,t*.11)>$U&&Ye(n+o[0],t+o[1])<2){const u=ni("tall",t,p(n+o[0]*.55,0,t+o[1]*.55,0,e)),f=ee(s.big);u(A(.2,1.25,i+.04,.03),f,p(0,1.25/2,0),.9),u(A(.36,.14,i+.06,.03),"#51463a",p(0,1.25,0)),u(A(.4,1.25+.25,.26,.05),"#3c332a",p(0,1.25/2,i/2),.9),u(A(.1,1.25*.5,i*.62,.03),f,p(-.12,1.25*.5,0),.6),u(A(.1,1.25*.5,i*.62,.03),f,p(.12,1.25*.5,0),.6)}}}const YU=420,Cx=18,KU=.9,jU=9,is=["#87765e","#77664f","#665540","#6f4a34"],ZU=[[-7,5,1],[7,-6,.7],[-6,-24,1.1],[11,-13,.8],[-8,-43,1],[6,-45,.7],[-7,-62,1.1],[11,-52,.8],[-5,-77,1],[11,-77,.8]],lp=(n,t)=>{const e=new vi;e.absarc(0,0,.7,n,t),e.absarc(0,0,.48,t,n,!0);const i=new Ri(e,{depth:.2,curveSegments:10,bevelEnabled:!1});return i.translate(0,0,-.1),i},Ja=(n,t)=>(e,i,o)=>L(e,o??t,i?n.clone().multiply(i):n,0,.05),Zi={ring:(n,t)=>{const e=Ja(n,t);return[e(lp(0,6.28)),e(new Pe(.24,.16,.2),p(0,-.72,0),x.b0)]},broken:(n,t)=>{const e=V(0,6);return[Ja(n,t)(lp(e,e+V(3,5)))]},lid:(n,t)=>{const e=Ja(n,t);return[e(lp(0,6.28)),e(new q(.5,.5,.06,12),p(0,0,0,Math.PI/2),x.k0),...[-.27,0,.27].map(i=>e(new Pe(2*Math.sqrt(.23-i*i),.12,.18),p(0,i,0)))]},torso:(n,t)=>{const e=Ja(n,t);return[e(Pn([[.12,.7],[.34,.56],[.34,.1],[.26,-.2],[.44,-.62]],7)),e(A(.62,.12,.54,.02),p(0,-.2,0),x.b0),e(new q(.07,.08,.3,5),p(0,.8,0),x.k0)]},arm:(n,t)=>{const e=Ja(n,t);return[e(new q(.08,.1,.85,5),p(0,.4,0)),e(new q(.06,.08,.8,5),p(.24,-.3,0,0,0,.7),x.k1),e(A(.24,.18,.22,.02),p(.52,-.6,0,0,0,.7),x.b0),e(A(.08,.42,.12,.02),p(.56,-.88,0,0,0,.15)),e(A(.08,.42,.12,.02),p(.78,-.72,0,0,0,1.2))]},leg:(n,t)=>{const e=Ja(n,t);return[e(new q(.07,.09,1.1,5),p(0,.2,0)),e(new wn(.13,5,4),p(0,.75,0),x.b0),e(A(.22,.14,.46,.02),p(0,-.38,.1))]}},Dy=["broken","lid","torso","torso","arm","arm","leg"];function JU(n){const t=ee(is),e=(...o)=>n.clone().multiply(_o(...o)),i=[...Zi.torso(e(0,.75,0,0,.35,0),t),...Zi[Xe()<.35?"lid":"broken"](e(V(-.15,.15),2.2,-.35,V(-.5,.5),V(.1,.5),V(-.7,.7)),t)];for(const o of[-1,1])Xe()<.8&&i.push(...Zi.leg(e(o*.24,.28,.7,o*.25,-1.45,0),t)),Xe()<.65&&i.push(...Zi.arm(e(o*.52,.75,.05,o>0?0:Math.PI,0,.1,.9),t));return i}function QU(){for(let n=0;n<Cx;n++){const[t,e]=cs(n%2?14:-14,9-n/Cx*92,V(.9,2.3)),i=Math.max(0,Ye(t,e));pn(t,e)<.6||sn("tall",e,...JU(_o(t,i+.12,e,Fe+V(-.8,.8),V(-.1,.3),V(-.2,.2),V(1,1.15))))}}function Uy(n,t,e,i,o=1){const r=n==="ring"||n==="broken"||n==="lid"?_o(t,e,i,Fe+V(-.9,.9),V(.35,1.25),V(-.6,.6),o):_o(t,e,i,V(0,6.3),V(-1.4,1.4),V(-1.4,1.4),o);sn("tall",i,...Zi[n](r,ee(is)))}function t8(){for(let n=0;n<YU;n++){const t=V(-19,21),e=V(-90,14),i=pn(t,e);i<KU||i>jU||Xe()>W(.42,.16,Vl(t,e))||Uy(ee(Dy),t,Ye(t,e)+V(.35,.85),e,V(.95,1.25))}}function e8(){for(const[n,t,e]of ZU){const[i,o]=cs(n,t,1.9*e+.5);for(let s=0;s<15*e;s++){const r=V(0,6.3),a=Math.sqrt(Xe())*1.7*e,c=(1-a/(1.7*e))*1.7*e*(.5+.5*Vl(i,o)),l=i+Math.cos(r)*a,u=o+Math.sin(r)*a;Uy(ee(Dy),l,Math.max(0,Ye(l,u))+.3+c*V(.6,1),u,V(1,1.2))}}}const sc={x:-9.5,z:-19.5,h:13,tip:[-8.6,12,-31.5]};function up(n,t,e,i,o,s){const r=[t,e].map(_=>[_[0],_[1],_[2]]),a=[0,1,2].map(_=>r[1][_]-r[0][_]),c=Math.hypot(...a),l=Math.abs(a[1])<c*.5,u=l?[-a[2]/Math.hypot(a[0],a[2]),0,a[0]/Math.hypot(a[0],a[2])]:[1,0,0],f=l?[0,1,0]:[0,0,1],h=(_,m,v)=>[0,1,2].map(w=>r[0][w]+a[w]*_+(u[w]*m+f[w]*v)*i),d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],g=Math.round(c/o);for(let _=0;_<4;_++){sn("tall",n,L(Pt(h(0,...d[_]),h(1,...d[_]),.12),s));for(let m=0;m<g;m++){const v=d[(_+1)%4],w=m%2?[d[_],v]:[v,d[_]];sn("tall",n,L(Pt(h(m/g,...w[0]),h((m+1)/g,...w[1]),.055),x.k1))}}}function n8(){const{x:n,z:t,h:e,tip:i}=sc,o=Ye(n,t)-.5,s=[n,e-1,t],r=[i[0]-n,i[2]-t],a=Math.hypot(...r),c=[n-r[0]/a*6,e-.8,t-r[1]/a*6],l=Math.atan2(r[0],r[1]);sn("tall",t,L(A(4,1.4,4,.12),x.k2,p(n,o+.4,t,0,l),o+2));const u=ni("tall",t,p(n,o,t,0,l));u(A(4.4,.3,4.4,.06),x.k1,p(0,.1,0)),u(A(2.6,.3,2.6,.06),x.r0,p(0,1.2,0)),u2(u,null,1.65,1.15,8,.12),l2(u,p(0,1.2,.95),e-o-2.6),up(t,[n,o,t],s,1.7,1.7,x.r1),up(t,s,i,1.2,1.5,x.r1),up(t,s,c,1.2,1.5,x.r0);const f=ni("tall",t,p(n,e-1,t,0,l));f(A(2.6,2.1,2.8,.12),x.k3,p(.2,1.4,0)),f(A(2.8,.25,3.2,.05),x.r0,p(.2,2.6,0)),f(A(2,.9,.1,.02),"#15110d",p(.2,1.6,1.42));for(const d of[-.5,.5])f(A(.1,.9,.16,.02),x.r0,p(.2+d,1.6,1.46));f(A(3.4,.16,4,.04),x.k1,p(.2,.32,.2)),Yc(f,p(.2,.4,.2),[[1.6,0,-1.9],[1.6,0,1.9],[-1.6,0,1.9],[-1.6,0,-1.9]]),f(A(2.2,2,1.8,.1),x.k1,p(0,-.5,-5.6));for(const d of[-.7,0,.7])f(A(.2,2.1,1.95,.04),x.k2,p(d,-.5,-5.6));f(A(2.4,.2,2,.04),x.r0,p(0,.5,-5.6));const h=[n,e+4.2,t];sn("tall",t,L(Pt(s,h,.16),x.k2));for(const d of[.55,.95])sn("tall",t,L(Pt(h,[n+r[0]*d,e-.6,t+r[1]*d],.045),x.k0));sn("tall",t,L(Pt(h,c,.045),x.k0))}const Xh={from:[17,6,-41.5],to:[2.4,3,-35.2],w:1.9},$1={x:-13.2,z:-61,yaw:1.05};let Nf;const Ny=new en({color:"#ff8a2e"});function i8(){const[n,t]=cs(9,1,2.1),e=ni("tall",t,_o(n,Math.max(0,Ye(n,t))+.95,t,.5,0,1.15));e(A(2.2,.14,3.2,.03),x.k2,p(0,-.6,0));for(const i of[-1,1]){e(A(.14,1.3,3.2,.03),x.r1,p(i*1.1,0,0,0,0,-i*.14)),e(A(2.2,1.3,.14,.03),x.r0,p(0,0,i*1.55));for(const o of[-1,1])e(new q(.42,.42,.16,10),x.k0,p(i*.75,-.9,o,0,0,Math.PI/2))}for(let i=0;i<9;i++){const o=n-.8-Xe()*1.4,s=t+V(-1.4,1.8);sn("tall",s,...Zi[ee(["ring","broken","lid","torso"])](_o(o,Math.max(0,Ye(o,s))+V(.2,.7),s,V(-.6,1),V(.6,1.4)),ee(is)))}}function o8(){const{from:n,to:t,w:e}=Xh,i=t[0]-n[0],o=t[2]-n[2],s=Math.hypot(i,o),r=[-o/s,i/s],a=(_,m,v=0)=>[n[0]+i*_+r[0]*m,n[1]+(t[1]-n[1])*_+v,n[2]+o*_+r[1]*m],c=(n[2]+t[2])/2,l=Math.atan2(i,o),u=Math.atan2(t[1]-n[1],s),f=Math.hypot(s,t[1]-n[1]),h=a(.5,0);sn("tall",c,L(A(e-.2,.14,f,.03),"#211b15",_o(...h,l,u)));for(const _ of[-1,1]){sn("tall",c,L(A(.2,.46,f+.4,.04),x.r1,_o(...a(.5,_*e/2,.04),l,u)));for(let m=.06;m<1;m+=.29){const v=a(m,_*e/2,-.1),w=a(m,_*e*.75);if(w[1]=Ye(w[0],w[2])-.3,sn("tall",c,L(Pt(w,v,.13),x.k2)),_>0){const S=a(m,-e*.75*_/1);S[1]=w[1]+.8,sn("tall",c,L(Pt(S,v,.06),x.k1))}}}for(let _=.02;_<1;_+=.09)sn("tall",c,L(Pt(a(_,-e/2,-.16),a(_,e/2,-.16),.13,6),x.k3));Yc((_,m,v)=>sn("tall",c,L(_,m,v)),null,[.08,.28,.48,.68,.88].map(_=>a(_,e/2+.05,.22)),x.k3);const d=ni("tall",c,p(...a(.72,e/2+.75,-.3),0,l));d(A(.9,.8,1.5,.08),x.r0,p(0,0,0));for(let _=-2;_<=2;_++)d(A(.96,.7,.08,.02),x.k1,p(0,0,_*.26));d(new q(.3,.3,.5,10),x.b0,p(0,0,.95,Math.PI/2));const g=ni("tall",c,p(t[0]-.5,0,t[2]+.1,0,l));for(const _ of[-1,1])g(A(.14,2.5,1.9,.03),x.k3,p(_*1.05,1.15,0,0,0,-_*.12),1.6),g(A(2.1,2.3,.14,.03),x.k2,p(0,1.05,_*.9),1.6);g(A(2.5,.18,.18,.03),x.b0,p(0,2.2,1))}function s8(){const{x:n,z:t,yaw:e}=$1,i=Ye(n,t)-.4,o=p(n,i,t,0,e),s=ni("tall",t,o);s(Pn([[3.7,0],[3.7,.8],[3.1,1.1],[3.4,3.2],[2.9,5.6],[1.6,7.6],[1.35,10.5],[1.7,10.7],[1.7,11.5],[1.2,11.5],[1.1,9.5]],12),x.r1,null,i+3);for(const[c,l]of[[3.5,2.4],[3.25,4.4],[2.05,7]])s(Pn([[c-.2,-.16],[c+.12,-.16],[c+.12,.16],[c-.2,.16]],12),x.k1,p(0,l,0));for(const[c,l]of[[3.62,2.4],[3.37,4.4]])u2(s,null,c,l,24,.09);s(new q(4.1,4.1,.16,16),x.k2,p(0,5,0)),s(new q(4.2,4.2,.1,16),x.k1,p(0,4.88,0));for(let c=0;c<8;c++){const l=.39+c*.785;s(Pt([Math.sin(l)*3.2,3.9,Math.cos(l)*3.2],[Math.sin(l)*4,4.85,Math.cos(l)*4],.1),x.k1)}Yc(s,null,EC(4,5.06,14,.62,6.1)),l2(s,p(Math.sin(.4)*4.12,.6,Math.cos(.4)*4.12,0,.4),5.2);for(const c of[-.9,.95,2.4]){const l=p(0,6.5,0,0,c);s(new q(.42,.5,1.2,10),x.k2,l.clone().multiply(p(0,0,2.6,.9))),s(new q(.56,.56,.16,10),x.b0,l.clone().multiply(p(0,.36,3.05,.9)))}s(A(2.5,.4,1,.06),x.k1,p(0,3,3.1));for(const c of[-1,1])s(A(.42,2.7,1,.06),x.k1,p(c*1.15,1.7,3.1));va(s,null,[-1.05,3,3.62],[1.05,3,3.62],5,.09);for(const c of[-1,1])va(s,null,[c*1.15,.8,3.62],[c*1.15,2.6,3.62],4,.08);s(A(3,.24,1.3,.05),x.r0,p(0,3.3,3.15,.15)),s(A(2.2,.5,2.4,.06),x.k2,p(0,.4,3.7,.1));for(const c of[-.5,0,.5])s(A(.13,2.4,.13,.02),x.k0,p(c,1.8,3.62));Nf=new Gt(new He(1.95,2),Ny),Nf.position.set(0,1.8,3.43);const r=new Zt;r.applyMatrix4(o),r.add(Nf),vt.add(r);for(let c=0;c<9;c++)s(A(V(.7,1.4),.22,V(.6,1.2),.06),c%3?x.k0:"#8a3f16",p(V(-.8,.8),.45-c*.03,4.6+c*.2,.05,V(0,3),.05));const a=(c,l,u,f)=>sn("tall",t,L(Pt(c,l,u,9),f));a([n,i+8.6,t],[n+1.5,i+9.4,t-4],.62,x.b0),a([n+1.5,i+9.4,t-4],[n+3.8,i+7.4,t-8],.62,x.r0);for(const[c,l]of[[-2.9,.4],[2.9,.2],[-2.2,-2]])s(rn(.26,6,7),x.k3,p(c,3,l))}function r8(){const t=[Ps(()=>{}),Ps(()=>{})],e=(s,r)=>SR(t[s<4?0:1],-67.3,r),i=[[-.95,.42,x.k3],[0,.56,x.r1],[.98,.34,x.b0]],o=(s,r)=>{const a=Ye(s,-67.3)-.4;for(const c of[-1,1])e(s,L(Pt([s-.7,a,-67.3+c*1.9],[s,r,-67.3+c],.17),x.k2)),e(s,L(Pt([s+.7,a,-67.3+c*1.9],[s,r,-67.3+c],.17),x.k2));e(s,L(Pt([s,(a+r)/2,-67.3-1.5],[s,r-.4,-67.3+1.2],.08),x.k1)),e(s,L(A(.5,.35,3.4,.05),x.r0,p(s,r,-67.3)))};o(-18,6.4),o(-10.2,6.4),o(19,6.4);for(const[s,r,a]of i){const c=V(-7.6,-6),l=6.55+r;e(-30,L(Pt([-30,l,-67.3+s],[c,l-.15,-67.3+s],r,9),a)),e(c,L(Pt([c,l-.15,-67.3+s],[c+.7,l-1.5,-67.3+s+V(-.3,.3)],r,9,r*.8),a));for(let f=-28;f<c-1;f+=3.4)e(f,L(Pt([f,l,-67.3+s],[f+.3,l,-67.3+s],r*1.2,9),x.k1));const u=[V(9.6,11.5),0,-67.3+s*1.5+V(-.5,.5)];u[1]=Math.max(0,Ye(u[0],u[2]))+r*.7,e(34,L(Pt([34,l,-67.3+s],[18.4,l,-67.3+s],r,9),a)),e(18.4,L(Pt([18.4,l,-67.3+s],u,r,9),a));for(const f of[.3,.62,.93]){const h=g=>18.4+(u[0]-18.4)*g,d=g=>[h(g),l+(u[1]-l)*g,-67.3+s+(u[2]- -67.3-s)*g];e(18,L(Pt(d(f),d(f+.03),r*1.2,9),x.k1))}}}function a8(){Ps(i8),Ps(n8),Xh.thing=Ps(o8),$1.thing=Ps(s8),wi(Nf,$1.thing),r8()}const c8=[[-9,-4,3],[13,-20,2.6],[-9,-40,2.6],[12,-58,2.6],[12,-78,2.4]],l8=1.3,u8=[[-7,2],[8,-12],[-6,-29],[3,-44],[-9,-57],[10,-50],[-3,-70],[11,-71]],Fy=3.4,f8=26,h8=[[-6,-9.5,1.7,4.6],[8,-45,1.7,5],[-6,-80,1.6,5]],X1=6,d8=.045,p8=new St("#d8480e"),ky=[],zy=[],Oy=[];let ur,Qa=1,q1=0,Px=0;const m8=(n,t,e,i)=>{const o=wt(n,Bc);return o.position.set(t,e,i),vt.add(o),wi(o),o};function g8(){const n=[L(new q(.26,.26,.4,8),x.b0,p(0,0,0,Math.PI/2))];for(let e=0;e<4;e++)n.push(L(A(.8,1.05,.07,.02),x.b0,p(0,0,0,0,0,e*1.5708).multiply(p(0,.72,0,0,.5))));const t=wt(n,Bc).geometry;for(const[e,i,o]of c8){const[s,r]=cs(e,i,o),a=_o(s,Ye(s,r)+1.5,r,Fe+V(-.4,.4),.6),c=Ps(()=>{const f=ni("tall",r,a);for(const h of[-1,1])f(A(.3,3.3,1,.05),x.k3,p(h*1.5,0,0)),f(A(2.8,.3,1,.05),x.k3,p(0,h*1.5,0));f(new Pe(2.8,2.8,.1),"#15110d",p(0,0,-.44)),f(A(2.9,.07,.07,.01),x.k1,p(0,.5,.42)),f(A(2.9,.07,.07,.01),x.k1,p(0,-.5,.42)),f(A(2.4,1.6,.8,.08),x.k2,p(0,-1.5,-.5))}),l=new Gt(t,Bc);l.receiveShadow=!0;const u=new Zt;u.applyMatrix4(a),u.add(l),vt.add(u),wi(u,c),ky.push(l)}}function Lx(n,t,e,i,o=[]){const s=[];for(let a=0;a*.3<i;a++)s.push(L(new Ve(.15,.045,3,6),x.k1,p(0,-a*.3-.15,0,0,a%2*1.57,0,I(.75,1.25,1))));s.push(L(new Ve(.28,.08,4,8,4.4),x.b0,p(0,-i-.3,0,0,0,-2.4)));const r=m8([...s,...o],n,t,e);zy.push({m:r,ph:n*1.7,w:1.9/Math.sqrt(i)})}function v8(){const[n,t,e]=sc.tip,i=.9,o=sc.x+(n-sc.x)*i,s=sc.z+(e-sc.z)*i;Lx(o,t-.4,s,5.4,[...Zi.torso(p(0,-7,0,.2,.4,.25,1.3),is[0]),...Zi.arm(p(.55,-7.4,0,0,.4,.2,1.2),is[1]),...Zi.broken(_o(-.1,-5.6,.1,.5,.3,0,1.2),is[0])]);for(const[r,a,c,l]of h8){const[u,f]=cs(r,a,c),h=Math.max(0,Ye(u,f));Ps(()=>{for(let d=0;d<3;d++){const g=d*2.094+.4;sn("tall",f,L(Pt([u+Math.cos(g)*1.3,h-.4,f+Math.sin(g)*1.3],[u,h+l,f],.1),x.k3))}}),Lx(u,h+l-.1,f,l*.5,Zi[ee(["ring","lid"])](_o(0,-l*.5-1.1,0,Fe,.2),ee(is)))}}function x8(){for(const[n,t]of u8){const[e,i]=cs(n,t,.7),[o,s]=cs(n,t,2.6),r=Math.max(0,Ye(e,i));Ps(()=>{sn("tall",i,L(Pt([o,r+.5,s],[e,r+.5,i],.24,7),x.k3)),sn("tall",i,L(Pt([e,r+.4,i],[e,r+1.2,i],.24,7),x.k3)),sn("tall",i,L(Pt([e,r+1.1,i],[e,r+1.3,i],.34,7),x.b0))}),Oy.push({p:I(e,r+1.35,i),t:V(0,Fy)})}}function _8(){const n=p(0,0,0),t=wt([...Zi.torso(p(0,.42,-.3,1.45,0,0),is[0]),...Zi.lid(p(0,.2,.95,-Math.PI/2+.25,0,0),is[1]),...Zi.arm(n.clone().multiply(p(.55,.3,-.2,1.4,0,.3)),is[2])]).geometry;ur=new eo(t,Bc,X1),ur.castShadow=ur.receiveShadow=!0,ur.frustumCulled=!1,vt.add(ur),wi(ur,Xh.thing)}function By(){const{from:n,to:t}=Xh,e=Math.atan2(t[0]-n[0],t[2]-n[2]),i=Math.atan2(t[1]-n[1],Math.hypot(t[0]-n[0],t[2]-n[2]));for(let o=0;o<X1;o++){const s=(q1+o/X1)%1,r=Math.max(0,s-.95)/.05;ur.setMatrixAt(o,_o(n[0]+(t[0]-n[0])*s-r*.4,n[1]+(t[1]-n[1])*s+.08-r*r*2.6,n[2]+(t[2]-n[2])*s,e+Math.sin(o*7)*.35,i-r*.8))}ur.instanceMatrix.needsUpdate=!0}function M8(){g8(),v8(),x8(),_8(),By()}function y8(n){Qa=ne(Qa,E.halt?0:1,.9,n),Px+=n*l8*Qa,ky.forEach((e,i)=>e.rotation.z=-Px*(1+i*.13)-i);const t=Lr?.015:.05+(E.wind||0)*.2;for(const e of zy)e.m.rotation.z=Math.sin(E.time*e.w+e.ph)*t+(E.wind||0)*.12,e.m.rotation.x=Math.sin(E.time*e.w*.8+e.ph*2)*t*.6;Qa>.01&&(q1=(q1+n*d8*Qa)%1,By()),Ny.color.copy(p8).multiplyScalar((1.15+.3*Math.sin(E.time*1.7)+.12*Math.sin(E.time*7.3))*(.12+.88*Qa));for(const e of Oy)e.t-=n,!(e.t>0)&&(e.t=.16,!E.halt&&E.mode!=="open"&&e.p.distanceTo(M.p)<f8&&Ae.emit({p:e.p.clone(),v:I(.5,2.4,.2),l:1.5,s0:.25,s1:1.5,a:.3,dr:.8}),(e.n=(e.n||0)+1)%6===0&&(e.t=Fy))}const fp=2.5,fr=[.5,2.02],Hy=1.95,Vy="#3c9a80",w8=1.5,Ix=1.9,S8=.34,qh={value:0},Gy=new St(h0),b8=new St("#16241f"),Dx=new St;function Ux(n,t,e,i,o){const s=new He(n,t,3,7),r=s.attributes.position,a=[];for(let c=0;c<r.count;c++){const l=.5-r.getY(c)/t,u=r.getX(c)/n,f=l>.99?[.16,-.12,.1,-.2][c%4]:0;r.setXYZ(c,e+u*n*(.35+.65*Math.min(1,l*2.2))+o*l,Hy-l*t+f,i+Math.sin(u*5)*.05*l),a.push(l*l)}return s.setAttribute("loose",new ie(a,1)),Ue(s,Vy)}const E8=In({side:Me,roughness:.95,metalness:0,dust:.3,fine:0,each:{key:"rag",patch:n=>{n.uniforms.uWind=qh,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float loose;uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float far=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;
          float gust=.55+.45*sin(uWind*.6+far);
          transformed.x+=loose*(.3*gust+.1*sin(uWind*3.1+far-loose*4.));
          transformed.z+=loose*(.18*sin(uWind*2.3+far-loose*3.));
          transformed.y+=loose*.14*gust;`)}}}),T8=In(),A8=()=>[Ue(A(.36,.24,.36,.05),x.k1,p(0,.1,0)),Ue(new q(.06,.08,fp,6),x.k3,p(0,fp/2,0)),Ue(new q(.04,.04,.72,5),x.k3,p(.28,fp-.1,0,0,0,Math.PI/2-.14))],R8=()=>[Ue(new Vo(.26,.2,7),x.k2,p(fr[0],fr[1]+.32,0)),Ue(new q(.17,.2,.09,7),x.k2,p(fr[0],fr[1]-.24,0)),...[0,1,2].map(n=>Ue(new q(.018,.018,.46,4),x.k2,p(fr[0]+Math.sin(n*2.1)*.17,fr[1],Math.cos(n*2.1)*.17)))],C8=new Le({transparent:!0,depthWrite:!1,blending:ti,polygonOffset:!0,polygonOffsetFactor:-5,vertexShader:`varying vec2 u;varying float k;void main(){u=uv*2.-1.;k=instanceColor.g;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;varying float k;uniform vec3 c;void main(){
    float f=max(0.,1.-length(u));gl_FragColor=vec4(c*k*f*f,1.);}`,uniforms:{c:{value:Gy}}});function S2(n,{to:t,pole:e=!0}){const i=n.length,o=n.map(f=>p(f.x,f.y??0,f.z,0,f.ry??0)),s=(f,h)=>{const d=new eo(f,h,i);return o.forEach((g,_)=>d.setMatrixAt(_,g)),d.frustumCulled=!1,t.add(d),d},r=s(Dr([...e?A8():[],...R8()]),T8);r.castShadow=r.receiveShadow=!0;const a=Ue(new q(.12,.13,.17,7),Vy,p(0,Hy,0));a.setAttribute("loose",new ie(new Float32Array(a.attributes.position.count),1)),s(Dr([a,Ux(.46,1.25,.04,.12,.1),Ux(.34,.85,-.05,.16,-.12)]),E8).receiveShadow=!0;const c=s(new q(.13,.15,.38,7).translate(fr[0],fr[1],0),new en),l=s(new He(Ix*2,Ix*2).rotateX(-Math.PI/2),C8);n.forEach((f,h)=>{const[d,g]=f.to??[f.x,f.z],_=Math.hypot(d-f.x,g-f.z)||1,m=Math.min(1.3,_)/_;l.setMatrixAt(h,p(f.x+(d-f.x)*m,(f.y??0)+.06,f.z+(g-f.z)*m))});const u=(f,h)=>{c.setColorAt(f,Dx.copy(b8).lerp(Gy,Math.min(1,h)).multiplyScalar(1+(w8-1)*h)),l.setColorAt(f,Dx.setScalar(h*S8)),c.instanceColor.needsUpdate=l.instanceColor.needsUpdate=!0};return n.forEach((f,h)=>u(h,0)),{set:u}}const Nx=24,P8="#35463f",L8=1.15,I8=5,Fi=[[0,5],[0,-2],[3,-16],[-3,-28],[-3,-41],[0,-53],[1.6,-64.6],[3,-74],[5,-78.4]],D8=[[-5,-4.5],[7.5,-9],[-4,-20],[-7,-54],[2.5,-27],[-8,-42],[4.5,-44],[6.5,-62],[-3,-68],[9.5,-69],[9,-79]],U8=[-28.7,-34.25,-39.8],Fx=5.2,kx=1.5,sf=.2,N8=1938227517,F8=1.25,pl=Fi.map(()=>0);for(let n=1;n<Fi.length;n++)pl[n]=pl[n-1]+Math.hypot(Fi[n][0]-Fi[n-1][0],Fi[n][1]-Fi[n-1][1]);function As(n,t){let e=1e9,i=0;for(let o=1;o<Fi.length;o++){const[s,r]=Fi[o-1],a=Fi[o][0]-s,c=Fi[o][1]-r,l=Math.min(1,Math.max(0,((n-s)*a+(t-r)*c)/(a*a+c*c))),u=Math.hypot(n-s-a*l,t-r-c*l);u<e&&([e,i]=[u,pl[o-1]+(pl[o]-pl[o-1])*l])}return i}const k8=n=>{const t=Fi.findIndex((s,r)=>r&&s[1]<=n),[e,i]=[Fi[t-1],Fi[t]],o=(n-e[1])/(i[1]-e[1]);return{x:e[0]+(i[0]-e[0])*o,yaw:Math.atan2(i[0]-e[0],i[1]-e[1])}},Ff=In({roughness:.7,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-4});{const n=Ff.onBeforeCompile;Ff.onBeforeCompile=t=>{n(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float lit;varying float vLit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vLit;uniform vec3 uGuide;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uGuide*vLit;`),t.uniforms.uGuide={value:new St(h0)}},Ff.customProgramCacheKey=()=>"guide"}const hh=[];function z8(n,t){const e=Dr(n),i=new yl(new Float32Array(t.length),1);e.setAttribute("lit",i);const o=new eo(e,Ff,t.length);t.forEach((s,r)=>o.setMatrixAt(r,s.m)),o.receiveShadow=!0,o.frustumCulled=!1,vt.add(o),hh.push({list:t,lit:i.array,set:()=>i.needsUpdate=!0})}function O8(){const n=[],t=[];for(const[i,o]of D8){const[s,r]=cs(i,o,.62),a=p(s,0,r,0,Fe),c=ni("tall",r,a);c(A(.42,.3,.42,.05),x.k1,p(0,.12,0)),c(Pt([0,0,0],[0,2.5,0],.07,6),x.k2),c(Pt([-.1,2.35,0],[.62,2.45,0],.045,5),x.k2),n.push({x:s,z:r,ry:Fe,to:[k8(Math.max(r,Fi.at(-1)[1])).x,r],t:As(s,r),kind:"way"})}hh.push({list:n,lit:n.map(()=>0),set:S2(n,{to:vt,pole:!1}).set});for(const i of U8){const{m:o,lit:s}=Ql({worn:.43}),r=Fx/2,a=kx/2,c=wt([...[-1,1].map(l=>Ue(A(Fx,.02,sf,.005),qs,p(0,0,l*a))),...[-1,1].map(l=>Ue(A(sf,.02,kx-sf,.005),qs,p(l*(r-sf/2),0,0)))],o);c.position.set(-3,.05,i),c.castShadow=!1,vt.add(c),hh.push({list:[{t:As(-3,i),kind:"pad"}],lit:[0],set:(l,u)=>s.value=u})}Hh.forEach((i,o)=>{for(const s of[-1,1])t.push({m:p(-3+s*4.6,5.3,i.z+.98),t:As(-3,i.z),kind:"press",i:o})});const e=p(1.55,0,-64.6,0,-.14);for(let i=0;i<3;i++)t.push({m:e.clone().multiply(p((i-1)*1.5,5.32,.62)),kind:"gate",i});t.push({m:p(Un.x-1.5,2.62,Un.z+.35),kind:"valve"}),z8([Ue(A(.42,.42,.24,.09),P8)],t),Om(N8)}function B8(){var n;return Dl()?As(5,-78.4):E.got>=3?As(3,-74):ia.length?Math.min(...ia.map(t=>As(t.p.x,t.p.z))):(n=mn[0])!=null&&n.alive?As(mn[0].p.x,mn[0].p.z):As(0,-53)}const H8=n=>(E.time+Hh[n].ph)%3.5;function V8(n,t,e){if(E.mode!=="play"&&E.mode!=="wake")return 0;const i=Lr?.8:.8+.2*Math.sin(E.time*3.2-(n.t??0)*.55);if(n.kind==="way"){const s=n.t-t;return e<t-2?s<1&&n.t>e-1?i:0:s>-1.5&&n.t<e+1?i*st(Nx,Nx*.6,s):0}const o=e>n.t-1&&Math.abs(n.t-t)<14;return n.kind==="pad"?o&&n.t>t-1.6?.75:0:n.kind==="press"?o&&H8(n.i)<F8&&!E.halt?1.3:0:n.kind==="gate"?E.got>n.i&&M.p.z>-67?1.2:0:Dl()?i*1.3:0}function G8(n){const t=As(M.p.x,M.p.z),e=B8();qh.value=E.time;for(const{list:i,lit:o,set:s}of hh)i.forEach((r,a)=>{o[a]=ne(o[a],V8(r,t,e)*L8,I8,n),s(a,o[a])})}const W8=.9,Y1=[{z:-9,mul:[1.02,.99,.96],low:[-.012,.002,.014],sat:1,shade:[.62,.78,1.04]},{z:-26,mul:[.95,1.03,1.02],low:[-.014,.002,.006],sat:.84,shade:[.78,.98,1.04]},{z:-44,mul:[1.01,.92,.9],low:[.014,-.004,.004],sat:1.04,shade:[.84,.74,.92]},{z:-64,mul:[.95,.98,1.02],low:[-.004,0,.012],sat:.96,shade:[.62,.72,.98]},{z:-999,mul:[1,1,1],low:[0,0,0],sat:1,shade:[.92,.95,1.06]}],$8=Y1[Y1.length-1],ao={mul:[1,1,1],low:[0,0,0],sat:1,shade:[1,1,1]};let zx=!0;function X8(n){const t=E.mode==="open"||E.mode==="sky",e=t?$8:Y1.find(o=>M.p.z>o.z),i=(o,s)=>zx?s:ne(o,s,t?3:W8,n);for(let o=0;o<3;o++)ao.mul[o]=i(ao.mul[o],e.mul[o]),ao.low[o]=i(ao.low[o],e.low[o]),ao.shade[o]=i(ao.shade[o],e.shade[o]);ao.sat=i(ao.sat,e.sat),zx=!1,go.uniforms.mul.value.fromArray(ao.mul),go.uniforms.low.value.fromArray(ao.low),go.uniforms.sat.value=ao.sat,$m.value.fromArray(ao.shade)}const Wy=32,q8=1.15,Y8=1.5,K8=.78,j8=.075,Z8=[.16,2.6],J8=[0,1.5],Q8=1,t7=.6,b2=new o6().copy(new He(2,2).rotateX(-Math.PI/2)),K1=new yl(new Float32Array(Wy*4),4);b2.setAttribute("at",K1);const Nl=new Gt(b2,new Le({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,vertexShader:"attribute vec4 at;varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position*at.w+at.xyz,1.);}",fragmentShader:`varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(.035,.022,.026,${K8}*pow(smoothstep(1.,.12,d),1.3));}`}));Nl.frustumCulled=!1;Nl.renderOrder=1;vt.add(Nl);function $y(){const n=E.mode==="play"||E.mode==="wake";Sa.value=n?Q8:E.mode==="open"&&E.area?t7:0,[Xm.value,qm.value]=n?Z8:J8,Wm.uHero.value.set(M.p.x,M.p.z,n?1:0);let t=0;const e=(i,o)=>t<Wy&&K1.setXYZW(t++,i.x,i.y+j8,i.z,o);if(Nl.visible=E.mode!=="open"&&E.mode!=="title",!!Nl.visible){M.p.y<1&&e({x:M.p.x,y:0,z:M.p.z},q8*(1-Math.max(0,M.p.y)*.6));for(const i of mn)i.alive&&i.g.visible&&e({x:i.g.position.x,y:_a(i.p),z:i.g.position.z},Y8*i.k*i.rise);b2.instanceCount=t,K1.needsUpdate=!0}}const sr={x0:-34,x1:40,z0:-111,z1:33},rf={x0:-78,x1:74,z0:-170,z1:66},rr=4,e7=620,E2=[{r:175,n:46,h:[16,44],dark:.66},{r:235,n:54,h:[32,78],dark:.82}],n7=150,Xy=E2.map(()=>new en({fog:!1})),i7=new en({color:"#c98534",fog:!1});function o7(){const n=[],t=(o,s)=>Ye(o,s)-(o>sr.x0&&o<sr.x1&&s>sr.z0&&s<sr.z1?1.2:.05);for(let o=rf.x0;o<rf.x1;o+=rr)for(let s=rf.z0;s<rf.z1;s+=rr){if(o>sr.x0&&o+rr<sr.x1&&s>sr.z0&&s+rr<sr.z1)continue;const r=(a,c)=>[o+a*rr,t(o+a*rr,s+c*rr),s+c*rr];n.push(...r(0,0),...r(0,1),...r(1,0),...r(1,0),...r(0,1),...r(1,1))}const e=new nn;e.setAttribute("position",new ie(n,3)),e.setAttribute("uv",new ie(new Float32Array(n.length/3*2),2));const i=wt([L(e,"#372e27")]);i.castShadow=!1,vt.add(i)}function s7(){var t;const n={};for(let e=0,i=0;e<9e3&&i<e7;e++){const o=V(-56,44),s=V(-128,32);if(pn(o,s)<11||o>-21&&o<23&&s>-97&&s<19&&pn(o,s)<12)continue;i++;const r=Xe(),a=V(1.6,3),c=r<.4?A(V(.7,1.7),V(.4,1.2),V(.6,1.5),.07):r<.6?A(V(1,2.4),.1,V(.8,1.7),.03):r<.78?rn(V(.2,.42),V(1.4,3.4),6):r<.9?z3(V(1.6,3.6)):Ec(.55,1.2),l=p(o,Ye(o,s)+V(0,.5)*a,s,V(-.7,.7),V(0,6.3),V(-.7,.7),a);(n[t=`${o<-20?"l":"r"}${Math.floor(s/40)}`]??(n[t]=[])).push(L(c,ee(["#2e2722","#3a312a","#443a31","#4a3024"]),l))}for(const e in n){const i=wt(n[e],Gl);i.castShadow=!1,vt.add(i)}}function r7(){const n=[];E2.forEach(({r:i,n:o,h:s,dark:r},a)=>{const c=[];for(let u=0;u<o;u++){const f=-Math.PI*(u/(o-1))+V(-.02,.02),h=Math.cos(f)*i,d=-60+Math.sin(f)*i,g=Xe(),_=V(...s)*(g<.3?1.25:1),m=V(8,17),v=p(h,_/2-6,d,0,-f+Math.PI/2);if(g<.3)c.push(L(new q(m*.13,m*.2,_,7),"#fff",v,0,0)),c.push(L(new q(m*.17,m*.17,2,7),"#fff",p(h,_-7,d),0,0));else if(c.push(L(new Pe(m,_,8),"#fff",v,0,0)),g<.6?c.push(L(new Pe(m*.5,_*.3,6),"#fff",p(h,_-5,d,0,-f+Math.PI/2),0,0)):g<.8&&c.push(L(new q(0,m*.6,_*.2,4),"#fff",p(h,_*1.1-6,d,0,.8-f),0,0)),a===0)for(let w=0;w<6;w++)n.push([h,d,f,V(-m*.38,m*.38),V(_*.35,_*.9)-6])}const l=wt(c,Xy[a]);l.castShadow=l.receiveShadow=!1,l.renderOrder=-9+(1-a),l.userData.dark=r,vt.add(l)});const t=new eo(new He(.7,1),i7,Math.min(n7,n.length)),e=new Nn;for(let i=0;i<t.count;i++){const[o,s,r,a,c]=n[Math.floor(i*n.length/t.count)];e.position.set(o-Math.sin(r)*a-Math.cos(r)*4.3,c,s+Math.cos(r)*a-Math.sin(r)*4.3),e.rotation.y=-r-Math.PI/2,e.updateMatrix(),t.setMatrixAt(i,e.matrix)}t.frustumCulled=!1,vt.add(t)}function a7(){o7(),s7(),r7()}function c7(){E2.forEach((n,t)=>Xy[t].color.copy(vt.fog.color).multiplyScalar(n.dark))}const l7=-360495207;function u7(){Om(l7),GU(),qU(),QU(),t8(),e8(),a8(),M8(),O8(),bR(),a7()}function f7(n){y8(n),G8(n),X8(n),Wm.uPlaceT.value+=n,c7(),$y()}const h7=2,qy=[3,4,6],d7=6,p7=n=>{const t=ae.stacks[qy.indexOf(n)];return 1-st(t,t+h7,E.cin)};function m7(n){for(const t of qy){const e=Jm[t],i=p7(t);i<.04||Math.random()>n*d7*(.5+i*.5)||Ae.emit({p:I(e[0],Ye(e[0],e[1])+e[3],e[1]),v:I(.7,1.6+2.4*i,.2).add(dn(.35*i)),l:12,s0:.4+2*i,s1:1+8*i,a:.4+.45*i,c:"#33291f",dr:.1})}}function g7(n){if(E.mode==="sky")return m7(n);for(const t of Jm)if(Math.random()<n*2.2&&Math.abs(t[1]-re.position.z)<60){const e=Ye(t[0],t[1])+t[3];Ae.emit({p:I(t[0],e,t[1]),v:I(1.2,2.2,.3).add(dn(.4)),l:5,s0:2,s1:7,a:.32,c:"#75644f",dr:.1})}if(Math.random()<n*2.6){const t=M.p.x+V(-12,12),e=M.p.z+V(-12,8);pn(t,e)>-1&&Ae.emit({p:I(t,.5,e),v:I(.7,.25,.2),l:6,s0:2,s1:5.5,a:.17,c:"#a8947a",dr:.05})}Math.random()<n*2&&Ae.emit({p:I(-8.6,2.2,-7),v:I(.6,2.6,.2),l:2,s0:.3,s1:1.8,a:.3})}XM({id:1,build(){GD(),u7(),dL()},up(n){const t=ji.done&&E.mode!=="sky";SC(n),VD(n),dy(n),bP(n),WD(),kL(),CP(n),$D(),t||(HL(n),g7(n)),f7(n),vL(n)},late(){LR(E.mode==="open"?Xi.f:M.p)}});const Ss=Math.PI/2,v7="#6e3a26",vc="#4e463c",kf="#211c17",x7="#c9bc9e",af=I(0,1.55,.98),j1=I(0,1.5,1.35),_7=()=>{const n=[L(new q(.88,.88,1.7,14),v7,p(0,1.55,.05,Ss)),L(new wn(.88,14,5,0,6.3,0,Ss).scale(1,.5,1),vc,p(0,1.55,-.8,-Ss)),...[-.62,0,.62].map(t=>L(new q(.94,.94,.12,14),vc,p(0,1.55,t,Ss))),L(new q(1,1,.16,14),x.b0,p(0,1.55,.88,Ss)),L(new q(.72,.72,.1,14),"#0b0705",p(0,1.55,.95,Ss)),L(A(1.5,.26,1.3,.05),kf,p(0,.78,0)),L(rn(.24,1.5,9),kf,p(.42,2.9,-.45,-.18,0,-.12)),L(new q(.4,.26,.28,9),vc,p(.52,3.72,-.6,-.18,0,-.12)),L(A(1.05,.62,.6,.05),vc,p(-.12,2.1,-.98,.15)),...Kl([[-.7,2.05,.6],[.7,2.05,.6],[-.7,1.05,.6],[.7,1.05,.6]],.06),...ah(-.6,.95,.72,4,.07),Ws([[-.7,1.4,-.7],[-1.12,1.2,-.3],[-1.05,1.05,.4],[-.72,1.2,.8]],.08,kf)];for(let t=0;t<6;t++)n.push(L(new He(.5,.66),x7,p(-.4+t*.13,2.45+t%3*.1,-1+t%2*.16,.2-t*.12,.3*t,.4-t*.16)));return n},M7=()=>[L(new q(.9,.86,.2,14),vc,p(.9,0,0,Ss)),L(new Ve(.84,.1,5,18),x.b0,p(.9,0,.1)),...[-.42,0,.42].map(n=>L(A(1.5-Math.abs(n)*.7,.13,.14,.03),x.r0,p(.9,n,.14))),L(A(.2,.5,.3,.04),x.b0,p(.03,0,0))],y7=n=>[L(new q(.25,.32,.62,8),vc,p(0,-.28,0)),L(new q(.33,.33,.1,8),x.b0,p(0,-.55,0)),L(A(.56,.2,.86,.05),kf,p(n*.04,-.68,.1))];function w7(){const n=In({side:Me,dust:.2,edge:"#ff6a24",edgeS:qm,lift:Xm}),t=new en({color:"#ff9a35",side:Me}),e=new en({color:"#ff7a1c"}),i=new Zt,o=new Zt,s=new Zt;i.add(o),o.add(wt(_7(),n)),s.position.set(-.9,af.y,af.z+.06),s.add(wt(M7(),n));for(const d of[-.21,.21]){const g=new Gt(new He(1.05,.11),t);g.position.set(.9,d,.115),s.add(g)}const r=new Gt(new Pr(.68,14),e);r.position.set(0,af.y,af.z+.03);for(const d of[-.32,.3]){const g=new Gt(new He(.8,.12).rotateX(-Ss),t);g.position.set(0,2.47,d),o.add(g)}o.add(s,r);const a=Xl({color:"#5f5143",dark:"#2b241d",m:n,eye:t});a.g.scale.setScalar(1.25),a.g.position.set(-.12,2.35,.5),o.add(a.g);const c=[-1,1].map(d=>{const g=wt(y7(d),n);return g.position.set(d*.5,.78,0),i.add(g),g}),l=Xc(.1,x.k2,1.6,n),u=Xc(.09,x.k3,1.45,n),f=wt([L(new q(.045,.045,2.6,6),x.k0,p(0,0,.7,Ss)),L(A(.6,.1,.1,.02),x.k3,p(0,0,2)),...[-.25,0,.25].map(d=>L(new Vo(.05,.3,4),x.k3,p(d,-.14,2,Math.PI)))],n);o.add(l,u,f);const h=(d,g,_,m)=>{const v=I(.92,1.75,0),w=I(d,g,_),S=v.clone().lerp(w,.5).add(I(.35,.05,-.2));io(l,v,S),io(u,S,w),f.position.copy(w),f.rotation.x=m};return h(1.1,1.2,.5,.3),{g:i,b:o,legs:c,lid:s,m:n,mg:t,fire:e,hand:h,head:a.g}}const ha=8.6,dh=.24,S7=1.5,Yy={value:I()},Ky={value:1};function b7(){const n=M.p.clone().setY(M.p.y+1.1).project(re),t=M.p.clone().setY(M.p.y+1.1+S7).project(re);Ky.value=re.aspect,Yy.value.set(n.x*re.aspect,n.y,t.y-n.y)}const E7=`float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`,T7=new q(Math.tan(dh)*ha,.16,ha,18,10,!0).rotateX(Math.PI/2).translate(0,0,ha/2).scale(1,.72,1),Ox=new c0(.4,ha,20,1,Math.PI/2-dh,dh*2).rotateX(-Math.PI/2).rotateY(Math.PI);function A7(){const n={t:{value:0},k:{value:0},l:{value:0},hole:Yy,asp:Ky},t=new Gt(T7,new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:n,vertexShader:`varying float d,a;varying vec4 at;uniform float t;void main(){d=position.z/${ha.toFixed(1)};a=atan(position.y,position.x);vec3 q=position;q.xy*=1.+.14*sin(d*13.-t*26.)*d;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);at=gl_Position;}`,fragmentShader:`varying float d,a;varying vec4 at;uniform float t,k,l,asp;uniform vec3 hole;${E7}
      void main(){float s=n(vec2(sin(a)*2.2+a,d*7.-t*9.))*.6+n(vec2(cos(a)*4.,d*15.-t*15.))*.4;
       float f=s+.38-d*.62;f*=smoothstep(l,l-.12,d);
       // 붓으로 나눈 듯 세 단으로 끊는다
       float q=floor(clamp(f,0.,1.)*4.+.3)/4.;if(q<.2)discard;
       vec3 c=mix(vec3(.42,.05,.005),vec3(1.,.27,.03),smoothstep(.25,.5,q));c=mix(c,vec3(1.35,.78,.26),smoothstep(.6,.85,q));
       float w=distance(vec2(at.x/at.w*asp,at.y/at.w),hole.xy)/hole.z;
       gl_FragColor=vec4(c*k*.62*mix(.1,1.,smoothstep(.45,1.1,w)),1.);}`}));t.renderOrder=8,t.frustumCulled=!1;const e=new Gt(Ox,new en({color:"#ff8a2c",transparent:!0,opacity:0,depthWrite:!1,blending:ti}));e.renderOrder=3;const i=new Gt(Ox,e.material.clone());return i.renderOrder=3,t.visible=!1,{jet:t,mark:e,fill:i,u:n}}const R7=1.1,C7=.4;let jy=()=>{};const P7=n=>jy=n,t0=n=>I(Math.sin(n.yaw),0,Math.cos(n.yaw));function L7(n,t){const e=t0(n),i=n.p.clone().addScaledVector(e,j1.z*n.k*.5),o=ha*Math.min(1,n.t/.25),s=a=>{const c=a.clone().sub(i).setY(0),l=c.length();return l<o&&l>0&&Math.acos(Qt(c.dot(e)/l,-1,1))<dh+.35/Math.max(l,.6)};if(s(M.p)&&QP(i,M.p)&&m2(n.p,8,1),n.tick-=t,n.tick<0){n.tick=C7;for(const a of mn)a===n||!a.alive||a.rise<.8||!s(a.p)||(a.hp-=R7,a.flash=1,a.v.addScaledVector(e,5),Gn(a.p.clone().setY(1.6),8),a.hp<=0&&Bh(a,0,e.clone()))}const r=(a,c)=>i.clone().addScaledVector(e,a).add(I(e.z,0,-e.x).multiplyScalar(c));if(jy(r(3.4,0).setY(1.6)),Math.random()<t*22){const a=Math.random()*o;y2(r(a,(Math.random()-.5)*a*.4),n.yaw,.7+a*.12)}for(let a=0;a<2;a++)f0({p:r(.6,0).setY(1.6),v:e.clone().multiplyScalar(18+Math.random()*14).add(I((Math.random()-.5)*8,Math.random()*4-1,(Math.random()-.5)*8)),l:.2+Math.random()*.25,w:.07,c:"#ff9a3c"});Math.random()<t*14&&Ae.emit({p:r(o*(.6+Math.random()*.4),(Math.random()-.5)*2).setY(1.6),v:I(e.x*3,2.4,e.z*3),l:1.2,s0:.7,s1:2.6,a:.4,c:"#2b221b"}),n.roar<=0&&(n.roar=.22,ue(.36,2.6,420,.5),ue(.3,1.1,1500,.6)),n.roar-=t}const Ze=I(0,0,-900),En=-13.5,rs={a:{x:-.6,z:0,w:6.4,d:6.4,r:6.4,y:0},ab:{x:13,z:0,w:9,d:2.9,y:0},b:{x:25,z:0,w:4.8,d:4.8,y:0},c:{x:22,z:19.5,w:12,d:9,y:-3},w:{x:4,z:22,w:8,d:3,y:-3},d:{x:31,z:43,w:6.5,d:6.5,y:-6},e:{x:4,z:43,w:8.5,d:6.5,y:-6},f:{x:4,z:69,w:14.5,d:11.5,y:-9},g:{x:-21,z:70,w:6.5,d:5.6,y:-9}},Yh=[{kind:"stair",half:2.3,pts:[[26,0,2.6],[26,0,5],[26,-3,10.4],[26,-3,12.8]]},{kind:"stair",half:2,pts:[[-1,-3,22.6],[-1,-3,25.4],[-1,-6,33],[-1,-6,38.6]]},{kind:"stair",half:2.2,pts:[[31,-3,26],[31,-3,28.9],[31,-6,35.6],[31,-6,38.6]]},{kind:"bridge",half:1.7,gate:"bridge",pts:[[26.6,-6,44],[10.4,-6,44]]},{kind:"stair",half:2.6,pts:[[4,-6,47],[4,-6,49.8],[4,-9,56.8],[4,-9,59.4]]},{kind:"hall",half:1.7,gate:"shelf",pts:[[-8,-9,70],[-17,-9,70]]}],si={gate:!1,bridge:!1,shelf:!1},T2=[{x:17,z:0,w:.5,d:3.2,when:()=>!si.gate}],ri=n=>(T2.push(n),n),A2=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,o=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(o,0))+Math.min(Math.max(i,o),0)},D0={d:0,y:0};function Ur(n,t){D0.d=1e9;const e=(i,o)=>i<D0.d&&(D0.d=i,D0.y=o);for(const i in rs){const o=rs[i];e(o.r?Math.hypot(n-o.x,t-o.z)-o.r:A2(n,t,o),o.y)}for(const i of Yh)if(!(i.gate&&!si[i.gate]))for(let o=1;o<i.pts.length;o++){const[s,r,a]=i.pts[o-1],[c,l,u]=i.pts[o],f=c-s,h=u-a,d=Qt(((n-s)*f+(t-a)*h)/(f*f+h*h),0,1);e(Math.hypot(n-s-f*d,t-a-h*d)-i.half,W(r,l,d))}return D0}function I7(n,t){let e=Ur(n,t).d;for(const i of T2)i.when&&!i.when()||(e=Math.max(e,i.r?i.r-Math.hypot(n-i.x,t-i.z):-A2(n,t,i)));return e}function D7(n,t){for(let e=1;e<12;e++){const i=W(n.x,t.x,e/12)-Ze.x,o=W(n.z,t.z,e/12)-Ze.z;if(T2.some(s=>s.wall&&A2(i,o,s)<0))return!1}return!0}const Zy=(n,t)=>-I7(n-Ze.x,t-Ze.z),Jy=(n,t)=>Hm(Zy,n,t),Qy=n=>Ur(n.x-Ze.x,n.z-Ze.z).y,Bo={y:0},U7=n=>Qy(n)-Bo.y,su=(n,t,e=0)=>I(n+Ze.x,e,t+Ze.z),cn=new Zt,R2=()=>cn.position.set(Ze.x,-Bo.y,Ze.z),N7=()=>(vt.add(cn),R2()),_e=["#8b8172","#7d7467","#958a79","#6f675c"],ru="#3a342d",vo=["#4d3626","#3f2c20","#5a412d"],xc=["#d3c7ac","#c2b498","#b3a487","#dcd2ba"],yn="#3b352e",Ie=Math.PI/2,Ee=()=>{const n=[],t=(e,i,o,s=0,r=.07)=>n.push(L(e,i,o,s,r));return t.list=n,t.box=(e,i,o,s,r,a,c,l=0,u=.05)=>t(A(r,a,c,u),e,p(i,o,s,0,l)),t};function ye(n,{tall:t=!1,cast:e=!0,to:i=cn,m:o=Bc,with:s}={}){if(!n.list.length)return null;const r=wt(n.list,o);return r.castShadow=e,i.add(r),t&&(r.userData.thing=wi(r,s)),r}const t5=2.1,e5=["#80776a","#776f63","#8a8071"],F7=["#4c4f48","#434640","#575a51","#3c3f3a"],k7=["#3a2a20","#32251d","#46342a"],z7=["#5a3d28","#4e3524","#664731"],O7=["#39352f","#8f8574"],Bx=(n,t,e)=>"#"+[1,3,5].map(i=>Math.round(W(parseInt(n.slice(i,i+2),16),parseInt(t.slice(i,i+2),16),e))).map(i=>i.toString(16).padStart(2,"0")).join("");function zf({x:n,z:t,w:e,d:i,y:o},s,r,{gap:a=.07,tilt:c=.008,sink:l=.05}={}){const u=Ee(),f=Math.round(e*2/s),h=Math.round(i*2/s),d=e*2/f,g=i*2/h;for(let _=0;_<f;_++)for(let m=0;m<h;m++){const v=n-e+(_+.5)*d,w=t-i+(m+.5)*g,S=_===0||m===0||_===f-1||m===h-1,y=Xe()<.12?l:0;u(A(d-a,.2,g-a,.04),r(v,w,S,_+m),p(v,o-.1-y,w,V(-c,c),0,V(-c,c)),0,.045)}ye(u,{cast:!1})}function Hx({x:n,z:t,w:e,d:i,y:o},s,r){const a=Ee(),c=r?e:i,l=r?i:e,u=Math.round(l*2/.62),f=l*2/u;for(let h=0;h<u;h++)for(let d=-c-V(0,2);d<c;){const g=V(2.4,4.6),_=Math.max(d,-c),m=Math.min(d+g,c);if(d+=g,m-_<.3)continue;const v=-l+(h+.5)*f,w=(_+m)/2,S=A(r?m-_-.05:f-.05,.2,r?f-.05:m-_-.05,.03);a(S,ee(s),p(n+(r?w:v),o-.1-V(0,.03),t+(r?v:w)),0,.05)}ye(a,{cast:!1})}function B7({x:n,z:t,r:e,y:i}){const o=Ee();o(new q(1.15,1.15,.2,12),_e[2],p(n,i-.1,t));for(let s=0,r=1.22;r<e-.1;s++){const a=Math.min(1.35,e-r),c=Math.round((r+a/2)*2.6);for(let l=0;l<c;l++){const u=new vi,f=Math.PI/c-.035/(r+a/2);u.absarc(0,0,r+a-.06,-f,f),u.absarc(0,0,r,f,-f,!0);const h=new Ri(u,{depth:.2,bevelEnabled:!1,curveSegments:3}).rotateX(Math.PI/2);o(h,r+a>e-.2?_e[2]:ee(e5),p(n,i-(Xe()<.1?.05:0),t,0,l*2*Math.PI/c+s*.3),0,.045)}r+=a}ye(o,{cast:!1})}const Vx=[16.4,13.5],H7={a:B7,c:n=>zf(n,t5,(t,e)=>{const i=1-st(3,13,Math.hypot(t-Vx[0],(e-Vx[1])*1.15)+V(-2,2));return Bx(ee(["#7d6d5a","#736350","#867460"]),"#120e0c",i)},{sink:.07}),w:n=>Hx(n,k7,!0),d:n=>zf(n,1.35,()=>ee(F7),{gap:.1,tilt:.035,sink:.13}),e:n=>Hx(n,z7,!1),f:n=>zf(n,2.4,(t,e,i,o)=>i?_e[3]:Bx(O7[o%2],"#5e564a",V(0,.3)))},V7=n=>zf(n,t5,(t,e,i)=>i?_e[2]:Xe()<.08?"#6a6054":ee(e5)),n5=(n,t)=>(H7[n]??V7)(t),ph=.35,G7=4.4,i5=["#80776a","#776f63","#8a8071"],W7=(n,t)=>{const e=new vi,i=n/2;return e.moveTo(-i,0),e.lineTo(i,0),e.lineTo(i,t-i),e.absarc(0,t-i,i,0,Math.PI),e.lineTo(-i,0),new Lh(e,8)};function Gx(n,t,e,i,o,s){const r=p(t,0,e,0,s),a=o-En,c=Math.max(1,Math.round(i/G7)),l=i/c,u=(f,h,d,g)=>n(f,h,r.clone().multiply(d),0,g);for(let f=0;f<=c;f++){const h=-i/2+f*l;u(A(.75,a,.5,.08),ee(_e),p(h,En+a/2-.4,.12)),u(A(1,.35,.7,.06),_e[2],p(h,o-1.1,.16))}for(let f=0;f<c;f++){const h=-i/2+(f+.5)*l;u(W7(l-1.3,a-1.6),"#0c0a09",p(h,En,.06),0),u(A(l-1.5,.3,.3,.04),_e[3],p(h,o-1.45,.1))}}function $7(n){const t=Ee(),{x:e,z:i,r:o,y:s}=n,r=s-En;t(new q(o-.1,o+.2,r-.6,32),ru,p(e,(En+s)/2-.35,i)),t(new q(o+ph*.6,o+ph*.6,.42,32),_e[1],p(e,s-.32,i)),t(new q(o+.25,o+.25,.3,32),_e[3],p(e,s-1.5,i));for(let a=0;a<16;a++){const c=a/16*Math.PI*2,l=p(e,0,i,0,c);t(A(.8,r,.6,.08),ee(_e),l.clone().multiply(p(0,En+r/2-.4,o+.05)))}ye(t,{cast:!1}),n5("a",n)}function X7(n,t){if(t.r)return $7(t);const e=Ee(),{x:i,z:o,w:s,d:r,y:a}=t;e.box(ru,i,(En+a)/2-.35,o,s*2-.1,a-En-.6,r*2-.1,0,.02),e.box(_e[1],i,a-.32,o,s*2+ph,.42,r*2+ph,0,.08),Gx(e,i,o+r,s*2,a,0),Gx(e,i+s,o,r*2,a,Math.PI/2),ye(e,{cast:!1}),n5(n,t)}const o5=.3,Wx=1.15;function $x(n,t,e,i,o,s){if(o-i<.05)return;const r=o-i,a=Math.round(s*2/Wx),c=Math.max(1,Math.round(r/Wx)),l=(f,h,d,g,_,m,v,w)=>n.list.push(Ue(A(_,m,v,w),f,p(h,d,g)));for(let f=0;f<a;f++)for(let h=0;h<c;h++)l(i5[(f*2+h)%3],t-s+(f+.5)*s*2/a,e-.11,i+(h+.5)*r/c,s*2/a-.05,.2,r/c-.05,.03);const u=(i+o)/2;if(l(_e[1],t,e-.4,u,s*2+.3,.42,r+.1,.06),l(ru,t,(En+e)/2-.4,u,s*2-.3,e-En-.4,r,.04),!(r<1.5))for(const f of[-1,1])l(_e[0],t+f*(s+.02),e+.19,u,.42,.42,r-.06,.07)}function q7({half:n,pts:t}){const[,e,i]=t,o=Ee(),[s,r,a]=e,[,c,l]=i,u=Math.round((r-c)/o5),f=(l-a)/u;for(let m=0;m<u;m++){const v=r-(m+.5)*((r-c)/u);o.box(ee(i5),s,v-.32,a+(m+.5)*f,n*2,.62,f+.05,0,.05)}const h=Object.values(rs).find(m=>m.y===c&&Math.abs(s-m.x)<m.w&&t[3][2]>m.z-m.d),d=Object.values(rs).find(m=>m.y===r&&Math.abs(s-m.x)<m.w&&t[0][2]<m.z+m.d);$x(o,s,c,l,h.z-h.d,n),$x(o,s,r,d.z+d.d,a,n);const g=Math.hypot(l-a,c-r),_=Math.atan2(r-c,l-a);for(const m of[-1,1])o(A(.42,.9,g+.5,.08),_e[0],p(s+m*(n+.18),(r+c)/2+.02,(a+l)/2,_));o.box(ru,s,(r+En)/2-1.9,(a+l)/2,n*2-.6,r-En-3.6,(l-a)*.5,0,.05),ye(o)}const Y7=1.7;function K7(n){const t=Ee(),{x:e,z:i,w:o,d:s,y:r}=n;if(n.r){for(let c=0;c<24;c++){const l=c/24*Math.PI*2,u=Math.sin(l),f=Math.cos(l);Ur(e+u*(n.r+.8),i+f*(n.r+.8)).d<.4||t.box(ee(_e),e+u*(n.r-.12),r+.19,i+f*(n.r-.12),1.55,.42,.5,l,.07)}return ye(t)}const a=(c,l,u)=>{const f=Math.round(l/Y7);for(let h=0;h<f;h++){const d=-l/2+(h+.5)*l/f,[g,_,m,v,w]=u(d);if(Ur(g+v*.9,_+w*.9).d<.4||j7(g,_))continue;const S=Xe()<.12?.22:.42;t.box(ee(_e),g,r+S/2-.02,_,l/f-.08,S,.5,m+V(-.02,.02),.07)}};a(0,o*2,c=>[e+c,i+s-.12,0,0,1]),a(1,o*2,c=>[e+c,i-s+.12,0,0,-1]),a(2,s*2,c=>[e+o-.12,i+c,Math.PI/2,1,0]),a(3,s*2,c=>[e-o+.12,i+c,Math.PI/2,-1,0]),ye(t)}const j7=(n,t)=>Yh.some(e=>e.gate&&e.pts.some(()=>Math.abs(t-e.pts[0][2])<e.half+.3&&n>e.pts[1][0]-.5&&n<e.pts[0][0]+.5));function Z7(n,t,e,i,o){const s=Ee(),r=i-En;s(new q(e,e*1.08,r,10),ee(_e),p(n,En+r/2,t,0,V(0,1))),s(new q(e*1.5,e*1.6,1.2,10),_e[3],p(n,En+.4,t));for(let a=En+3;a<i-1;a+=3.4)s(new q(e*1.06,e*1.06,.28,10),_e[3],p(n,a,t));o?s(new Vo(e*.9,1.1,7),ee(_e),p(n+.2,i+.3,t,V(-.2,.2),1,V(-.3,.3))):(s(new q(e*1.75,e,1.2,8),_e[2],p(n,i+.5,t)),s.box(_e[1],n,i+1.4,t,e*3.6,.7,e*3.6)),ye(s,{tall:!0})}const s5=[[-12,-7,1.3,9,0],[-3,-13,1.3,9,0],[9,-12,1.3,9,0],[21,-13,1.3,9,0],[33,-12,1.3,9,0],[-13,8,1.2,5,1],[2,11,1.1,-3.6,1],[-14,34,1.2,1,1],[-15,50,1.2,-1,1],[19,35,1.1,-7.5,1],[18,52,1.1,-8,1],[40,32,1.1,-5.5,1],[38,12,1.2,-5,1],[28,60,1.1,-10.5,1]];function J7(){for(const n in rs)X7(n,rs[n]),K7(rs[n]);for(const n of Yh)n.kind==="stair"&&q7(n);for(const n of s5)Z7(...n)}function r5(n,t){const e={t:{value:0},k:{value:1}};return{m:new Gt(new He(n,t),new Le({uniforms:e,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float t,k;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        float y=p.y/${t.toFixed(1)}+.5;
        float a=n(vec2(p.x*1.1,p.y*.7-t*1.7))*.6+n(vec2(p.x*2.6+4.,p.y*1.6-t*2.9))*.4;
        float f=smoothstep(.0,.55,a+.62-y*.95);
        // 붓으로 나눈 듯 세 단으로 끊는다
        float s=floor(f*4.+.35)/4.;f=mix(f,s,.65);
        float c=smoothstep(.2,.1,y)*smoothstep(.35,.65,n(p*3.2+vec2(0.,t*.1)));
        vec3 q=mix(vec3(.16,.022,.004),vec3(1.05,.24,.03),smoothstep(.1,.55,f));
        q=mix(q,vec3(1.5,.62,.12),smoothstep(.6,1.,f));
        q=mix(q,vec3(.12,.02,.0),c*.8);
        gl_FragColor=vec4(q*k,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),u:e}}const U0=256,C2="#2d231b",ui=(n,t,e=7)=>{n.lineWidth=e,n.beginPath(),t.forEach(([i,o],s)=>s?n.lineTo(i,o):n.moveTo(i,o)),n.stroke()},a5=(n,t)=>{n.beginPath(),t.forEach(([e,i],o)=>o?n.lineTo(e,i):n.moveTo(e,i)),n.closePath(),n.fill()},hp=(n,t,e,i,o)=>{const s=r=>r.map(([a,c])=>[t+a*i,e+c*i]);n.fillStyle=C2,n.beginPath(),n.ellipse(t+(o?3*i:0),e-84*i,11*i,14*i,o?.35:0,0,7),n.fill(),a5(n,s([[-5,-72],[5,-72],[17,-64],[13,-30],[24,22],[8,26],[-8,25],[-23,21],[-13,-30],[-17,-64]])),ui(n,s([[-8,20],[-9,54],[-15,56]]),8*i),ui(n,s([[8,20],[10,54],[17,56]]),8*i),ui(n,s([[-14,-60],[-22,-32],[-20,-8]]),7*i),ui(n,s(o?[[13,-60],[(13+o[0])/2+5,(o[1]-60)/2+4],o]:[[14,-60],[22,-32],[20,-8]]),7*i)},Q7={hand(n){ui(n,[[92,214],[88,150],[58,116],[66,104],[98,128],[92,62],[106,60],[116,116],[122,46],[136,46],[138,116],[154,58],[167,62],[160,124],[182,84],[193,90],[172,160],[164,214]],8)},face(n){n.fillStyle=C2,a5(n,[[78,118],[72,78],[94,42],[136,30],[172,48],[186,86],[180,122],[170,84],[140,70],[104,76],[90,96],[88,122]]),ui(n,[[88,104],[90,148],[106,182],[130,198],[154,186],[172,154],[178,112]],6),ui(n,[[110,188],[108,226],[70,240]],6),ui(n,[[160,180],[164,222],[204,238]],6),ui(n,[[100,108],[112,103],[122,108]],5),ui(n,[[146,108],[156,103],[168,108]],5),ui(n,[[103,119],[112,116],[121,119]],4),ui(n,[[147,119],[156,116],[165,119]],4),ui(n,[[136,112],[142,144],[130,147]],4),ui(n,[[116,165],[132,163],[148,165]],5)},family(n){hp(n,88,172,1),hp(n,158,190,.62),ui(n,[[107,162],[124,176],[146,182]],6)},sky(n){hp(n,88,186,1,[52,-112]),n.fillStyle="#2f62c9";for(const[t,e,i]of[[166,58,9],[204,40,5],[130,34,5],[212,88,6],[178,104,4],[92,46,4],[54,70,5],[188,22,4]])n.beginPath(),n.arc(t,e,i,0,7),n.fill();n.strokeStyle="#2f62c9",ui(n,[[54,70],[92,46],[130,34],[166,58],[204,40]],2.5)}},dp={};function tN(n){if(dp[n])return dp[n];const t=document.createElement("canvas");t.width=t.height=U0;const e=t.getContext("2d");e.fillStyle="#d6cab0",e.fillRect(0,0,U0,U0);for(let o=0;o<9;o++)e.fillStyle=`rgba(120,96,62,${.05+o%3*.03})`,e.beginPath(),e.arc(o*97%U0,o*61%U0,26+o*37%40,0,7),e.fill();e.strokeStyle=C2,e.lineCap=e.lineJoin="round",Q7[n](e);const i=new x3(t);return i.colorSpace=$i,i.anisotropy=4,dp[n]=new wa({map:i,roughness:.95,side:Me})}const eN=new He(1,1);function _c(n,t,e,i=cn){const o=new Gt(eN,tN(n));return o.applyMatrix4(t),o.scale.setScalar(e),o.receiveShadow=!0,i.add(o),o}const nN=["#5f5545","#6c604e","#544b3d"],iN=["#93866c","#a39477","#7f735c"];function K0(n,t=[0,0,-1]){const e=Ee();for(const[i,o,s,r,a,c]of n)for(let l=0;l<a;l++){const u=V(0,6.28),f=Math.sqrt(Xe())*r,h=c*(1-f/r)**1.4*Xe(),d=i+Math.cos(u)*f,g=s+Math.sin(u)*f,_=new He(V(.38,.62),V(.5,.75)).rotateX(-Math.PI/2),m=ee(h<.12?nN:iN),v=p(d,o+.03+h+l*6e-4,g,V(-.3,.3)*(h+.1),V(0,6),V(-.3,.3)*(h+.1));Math.hypot(d-t[0],g-t[1])>t[2]&&e(_,m,v)}ye(e,{cast:!1})}function Rs(n,t,e,i,o,s=0){for(let r=0;r<o;r++){const a=s+V(-.35,.35);n.box(ee(["#5b2f22","#4a3b2a","#3e4038","#6a5236"]),t,e+.09+r*.17,i,.72,.15,.52,a,.02),n(A(.66,.1,.5,.01),xc[1],p(t,e+.09+r*.17,i,0,a).multiply(p(.05,0,.02)))}}const c5=[];function Ki(n,t,e,i,o,s=0,{tall:r=o>1.4,solid:a=!0,to:c=cn}={}){const l=Ee(),u=p(n,t,e,0,s),f=(_,m,v)=>l(_,m,u.clone().multiply(v),.8),h=.95;for(let _=0;_<=Math.round(i/2.2);_++)f(A(.16,o,h,.03),ee(vo),p(-i/2+_*i/Math.round(i/2.2),o/2,0));f(A(i,o,.1,.02),"#2a1d15",p(0,o/2,-h/2+.05));const d=Math.max(1,Math.round(o/.95));for(let _=0;_<=d;_++)f(A(i+.1,.12,h+.06,.03),ee(vo),p(0,_*o/d,0));for(let _=0;_<d;_++)for(let m=-i/2+.25;m<i/2-.25;){const v=Xe(),w=V(.12,.26),S=_*o/d+.06;if(v<.3)m+=V(.3,1);else if(v<.72){const y=V(.42,.68);f(A(w,y,.6,.015),ee(["#5b2f22","#4a3b2a","#47483d","#6a5236",...xc]),p(m+w/2,S+y/2,.08,0,0,V(-.08,.08))),m+=w+.02}else f(new q(.1,.1,.7,7),ee(xc),p(m+.12,S+.1,.05,Ie)),f(new q(.1,.1,.7,7),ee(xc),p(m+.33,S+.1,.09,Ie)),f(new q(.1,.1,.7,7),ee(xc),p(m+.22,S+.28,.07,Ie)),m+=.5}const g=ye(l,{tall:r,to:c});if(a){const _=Math.abs(Math.sin(s))>.5;ri({x:n,z:e,w:_?h/2+.1:i/2,d:_?i/2:h/2+.1})}return g}const oN=[[-2.9,1.7,2],[0,2.5,3],[2.9,1.7,2]];function sN(n,t,e){const i=Ee(),o=p(n,t,e),s=(r,a,c)=>i(r,a,o.clone().multiply(c),1);for(const[r,a]of[[-4.2,.9],[-1.7,.8],[1.7,.8],[4.2,.9]])s(A(a,4.6,2.6,.12),_e[3],p(r,2.3,0));for(const r of[-2.9,2.9])s(A(2.2,2.6,2.4,.1),"#4b423a",p(r,3.4,-.1));s(A(9.6,1.1,2.9,.12),_e[1],p(0,4.4,0)),s(A(4.4,1.9,2.7,.14),"#4b423a",p(0,5.7,0)),s(A(10,.35,3.2,.06),x.r0,p(0,5.05,0)),s(A(4.8,.3,3,.06),x.r0,p(0,6.7,0)),s(A(9,4,.4,.05),"#0d0907",p(0,2,-.9)),s(A(9.2,.45,3,.06),yn,p(0,.2,.2));for(const r of[-1,1])s(rn(.8,5.4,11),yn,p(r*3,7.8,-.3)),s(new q(1,1,.3,11),x.r0,p(r*3,6.6,-.3));for(const r of[-4.2,-1.7,1.7,4.2])for(const a of[1.2,3])s(A(1,.22,2.72,.03),yn,p(r,a,0));for(const[r,a,c]of oN){for(let u=-a/2;u<=a/2+.01;u+=.36)s(A(.09,.8,.12,.02),yn,p(r+u,.85,1.2));s(A(a,.12,.16,.02),x.r1,p(r,1.28,1.2));const l=r5(a+.2,c+.4);l.m.position.set(n+r,t+c/2+.4,e+.35),cn.add(l.m),c5.push(l.u)}ye(i,{tall:!0}),ri({x:n,z:e,w:4.75,d:1.6})}function rN(){const n=Ee();n(rn(1.9,5,14),yn,p(-1.2,6.6,-6.4,.5)),n(new Ve(2.1,.24,6,16),x.r0,p(-1.2,4.6,-5.3,Ie+.5));for(const e of[-.3,.3])n.box(yn,3.6+e,4,-4.7,.09,8,.09,0,.01);for(let e=.4;e<8;e+=.5)n.box(yn,3.6,e,-4.7,.6,.06,.06,0,.01);ye(n,{tall:!0});const t=Ee();for(const[e,i,o]of[[-5.2,-3.2,1.1],[-4.4,-4.1,.8],[2,-4.9,.9]])t.box(ee([x.r1,x.k3,x.r0]),e,o*.35,i,o*1.3,o*.7,o,V(0,3)),t(rn(.18,1.8,7),x.k3,p(e+.3,.6,i+.2,V(.6,1.2),V(0,3))),ri({x:e,z:i,r:o*.75});ye(t)}const e0=[[8,-2.6,3.1],[28.6,-2.8,4.9],[14.6,-5.4,28.6]];function aN(){const n=Ee();for(const[t,e,i]of e0)n(rn(.62,1.7,11),yn,p(t,e,i,Ie)),n(new q(.48,.48,.1,11),"#070605",p(t,e,i+.84,Ie));ye(n)}function cN(n,t,e,i){const o=Ee(),s=p(n,t,e,0,i),r=(a,c,l)=>o(a,c,s.clone().multiply(l),.6);r(A(3,.16,1.5,.04),vo[2],p(0,1.05,0));for(const a of[-1,1])r(A(.7,1,1.3,.04),vo[0],p(a*1.05,.5,0));r(new q(.13,.17,.3,8),x.b0,p(1.15,1.28,-.4)),r(new q(.03,.03,.4,5),xc[1],p(1.17,1.55,-.4,.2,0,.3)),ye(o),ri({x:n,z:e,w:1.6,d:.95})}function lN(){rN(),aN(),sN(16.4,-3,12.2),Ki(32.9,-3,15.6,6,3,-Ie),K0([[12,-3,15.2,1.6,30,.7],[21.6,-3,13.6,1.5,26,.6],[32.2,-3,20.4,1.6,24,.5],[32.4,-3,13,1.4,16,.4]]),K0([[5.8,-3,20.2,1.1,14,.3],[-2.4,-3,20.3,1,12,.3]]),Ki(3.4,-6,37.2,5,3.6),Ki(9.4,-6,37.2,5,2.8),cN(8.6,-6,39.8,0),_c("family",p(8.2,-4.84,39.75,-Ie,0,.12),1.15),_c("face",p(9.35,-4.83,39.95,-Ie,0,-.35),.8);const n=Ee();Rs(n,7.3,-4.87,39.6,3),Rs(n,6.1,-6,38.6,5,.6),Rs(n,11.6,-6,39.4,4,1.2),ye(n),ri({x:6.1,z:38.6,r:.55}),ri({x:11.6,z:39.4,r:.55}),K0([[7.4,-6,38.7,1,10,.25]]);for(const[e,i,o]of[[-7.6,5.4,6],[-2.6,4.4,5.2],[10.6,4.4,5.2],[15.6,5,6]])Ki(e,-9,58.4,i,o);Ki(-9.7,-9,62.6,7.6,5,Ie),Ki(-9.7,-9,77,6.6,4.4,Ie),K0([[-7.6,-9,60.2,1.7,40,.9],[15.6,-9,60.4,1.8,40,.9],[-8.6,-9,78.4,1.7,34,.8],[17,-9,78.6,1.6,34,.8]]);const t=Ee();for(const[e,i,o]of[[17,60.4,6],[16.4,78.6,5],[-7.8,60.4,5]])Rs(t,e,-9,i,o),Rs(t,e+.9,-9,i+.4,o-2,.8),ri({x:e+.4,z:i+.2,r:.95});ye(t)}function uN(n){for(const t of c5)t.t.value=n}const Xx=new St("#1b1713"),fN=1.7,hN=9,dN=25,l5=8.5,pN=[-1.2,4.6,-.9],co={sun:["#d8cfbf",2.1],hemi:["#968d80","#2a231d",1.55],rim:["#d9c7a4",.6],mul:[1,.985,.95],low:[0,-.004,-.004],sat:.92},mN={a:[1.05,1,.8],ab:[.95,.95,1],b:[.95,.95,1],c:[.55,.74,1.7],w:[.42,.55,1.25],d:[1,1.05,.7],e:[.34,.6,1.5],f:[.8,.8,1.1],g:[.8,.9,1]},j0=[1,1,1],gN=new wa({color:0,emissive:"#ffb04e",emissiveIntensity:2.6,roughness:1}),u5=[[-5.2,0,2.9],[21.3,0,-3.6],[32.6,-3,27],[10.8,-3,18.2],[-3,-3,20.2],[36.4,-6,38],[25.6,-6,48],[-3.6,-6,37.6],[11.6,-6,48.4],[-9.2,-9,67],[17.4,-9,69],[4.6,-9,79.4]],vN=[16.4,-1,15],ml=[...u5.map(([n,t,e])=>I(n,t+2.3,e)),I(...vN)],yr=new Fs("#ffeed6",0,l5,1.5);yr.visible=!1;vt.add(yr);const Jr={p:I(),k:0},f5=[],mh={p:I(),k:0},xN=8,_N=1.9;function MN(){const n=Ee();for(const[t,e,i]of u5){n(new q(.3,.4,.25,8),yn,p(t,e+.12,i)),n(new q(.06,.08,1.9,6),yn,p(t,e+1,i)),n(new q(.4,.2,.26,8),x.r0,p(t,e+2,i));for(let s=0;s<4;s++)n(A(.05,.5,.05,.01),yn,p(t,e+2.3,i,0,s*1.57).multiply(p(0,0,.3)));const o=new Gt(new hs(.22),gN);o.position.set(t,e+2.32,i),o.scale.y=1.5,cn.add(o),ri({x:t,z:i,r:.42})}ye(n)}function yN(){vt.fog.color.copy(Xx),We.fog.value.copy(Xx),qe.color.set(co.sun[0]),qe.intensity=co.sun[1],Qn.color.set(co.hemi[0]),Qn.groundColor.set(co.hemi[1]),Qn.intensity=co.hemi[2],l0.value.set(co.rim[0]),u0.value=co.rim[1],$m.value.setRGB(1,1,1),Wl.uniforms.k.value=0,Yn.k.value=.35,yo.distance=hN,yr.visible=!0,go.uniforms.mul.value.fromArray(co.mul),go.uniforms.low.value.fromArray(co.low),go.uniforms.sat.value=co.sat}const cf=I();let qx="a";function wN(n,t){for(const e in rs){const i=rs[e];Math.abs(n.x-i.x)<i.w&&Math.abs(n.z-i.z)<i.d&&(qx=e)}mN[qx].forEach((e,i)=>j0[i]=ne(j0[i],e,2.2,t)),qe.intensity=co.sun[1]*j0[0],Qn.intensity=co.hemi[2]*j0[1]}function SN(n){const t=cf.copy(M.p).sub(Ze).setY(Bo.y);wN(t,n);const e=ml.map((o,s)=>({p:o,k:s===ml.length-1?60:26,d:o.distanceTo(t)})).concat(f5.map(o=>({p:o.p.clone().add(I(.3,.4,_N)),k:xN*o.k,d:o.p.distanceTo(t)}))).sort((o,s)=>o.d-s.d);Pf.forEach((o,s)=>{const{p:r,k:a,d:c}=e[s];o.position.set(r.x+Ze.x,r.y-Bo.y,r.z+Ze.z),o.intensity=a*j0[2]*st(24,11,c)*(.92+.08*Math.sin(E.time*11+s*4)),o.distance=14}),Jr.k=ne(Jr.k,0,8,n),Jr.k>.05&&(Pf[1].position.copy(Jr.p),Pf[1].intensity=90*Jr.k*(.85+.15*Math.sin(E.time*47))),yo.intensity*=fN;const i=E.mode==="scene"&&E.close;yr.distance=i?14:l5,i?yr.position.copy(mh.p):yr.position.copy(M.p).add(cf.fromArray(pN)),yr.intensity=i?mh.k:dN,qe.target.position.copy(M.p).setY(0).add(cf.set(zi[0]*3,0,zi[1]*3)),qe.position.copy(qe.target.position).add(cf.set(-17,25,-15))}const bN=.62,EN=.8,h5=1.75,d5=`float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`,P2="varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",Kh={t:{value:0}},p5=Object.values(rs),pp=p5.filter(n=>!n.r),Yx=[...p5.filter(n=>n.r).map(n=>[n.x,n.z,n.r,n.y]),...s5.map(([n,t,e,i])=>[n,t,e*1.2,i])];let Z1;function TN(){const n=e=>e.map(i=>new tn(...i)),t={BX:pp.length,CY:Yx.length,LI:ml.length,SP:e0.length};return new Le({uniforms:{t:Kh.t,off:{value:cn.position},fog:{value:new St("#15120f")},bx:{value:n(pp.map(e=>[e.x,e.z,e.w,e.d]))},bt:{value:pp.map(e=>e.y)},cy:{value:n(Yx)},li:{value:n(ml.map((e,i)=>[e.x,e.y,e.z,i===ml.length-1?3:1]))},sp:{value:e0.map(([e,,i])=>new ct(e,i+h5))}},vertexShader:P2,fragmentShader:`varying vec3 w;uniform float t;uniform vec3 fog,off;
    uniform vec4 bx[${t.BX}],cy[${t.CY}],li[${t.LI}];uniform float bt[${t.BX}];uniform vec2 sp[${t.SP}];${d5}
    void main(){vec3 p=w-off,V=normalize(w-cameraPosition);vec2 q=p.xz;
     // 가장 가까운 돌까지의 거리와 그쪽 방향
     float d=1e3;vec2 out2=vec2(0.);
     for(int i=0;i<${t.BX};i++){vec2 a=q-bx[i].xy,b=max(abs(a)-bx[i].zw,0.);float l=length(b);if(l<d){d=l;out2=b*sign(a)/max(l,.01);}}
     for(int i=0;i<${t.CY};i++){vec2 a=q-cy[i].xy;float r=length(a),l=r-cy[i].z;if(l<d){d=l;out2=a/max(r,.01);}}
     bool pool=p.y<${(En+.5).toFixed(1)};
     // 잔물결로 흔들린 수면
     vec2 f=vec2(n(q*vec2(.7,1.6)+t*vec2(.25,.1)),n(q*vec2(.6,1.5)+7.-t*vec2(.12,.22)))-.5;
     f+=(vec2(n(q*2.3+t*.5),n(q*2.3+9.-t*.45))-.5)*.45;
     vec2 k=f*.085;float foam=0.,ring=0.;
     if(pool){
      float e=exp(-max(d,0.)*.75);ring=sin(d*4.6-t*2.1+f.x*2.5)*e;k+=out2*ring*.085;
      for(int i=0;i<${t.SP};i++){vec2 a=q-sp[i];float r=length(a),g=exp(-r*.32);
       ring+=sin(r*4.2-t*7.)*g;k+=a/max(r,.1)*sin(r*4.2-t*7.)*g*.13;foam+=smoothstep(1.5,.3,r+f.x*1.6);}
      foam+=smoothstep(.22,.02,abs(d-.12-f.y*.25))*.22;}
     vec3 R=reflect(V,normalize(vec3(k.x,1.,k.y)));
     // 비친 단과 기둥
     float hit=1e3,top=0.;vec3 iv=1./R;
     for(int i=0;i<${t.BX};i++){vec3 c=vec3(bx[i].x,bt[i]-20.,bx[i].y),s=vec3(bx[i].z,20.,bx[i].w);
      vec3 a=(c-s-p)*iv,b=(c+s-p)*iv,lo=min(a,b),hi=max(a,b);float n0=max(max(lo.x,lo.y),lo.z),n1=min(min(hi.x,hi.y),hi.z);
      if(n0>0.&&n0<n1&&n0<hit){hit=n0;top=bt[i];}}
     for(int i=0;i<${t.CY};i++){vec2 a=q-cy[i].xy;float A=dot(R.xz,R.xz),B=dot(a,R.xz),C=dot(a,a)-cy[i].z*cy[i].z,D=B*B-A*C;
      if(D>0.){float s=(-B-sqrt(D))/A;if(s>0.&&s<hit&&p.y+R.y*s<cy[i].w){hit=s;top=cy[i].w;}}}
     vec3 deep=vec3(.010,.0095,.009),m=pool?vec3(.026,.023,.021):vec3(.20,.185,.16)*(.75+f.x);
     if(hit<900.){float y=p.y+R.y*hit,rim=smoothstep(top-3.,top,y);
      m=mix(vec3(.050,.044,.037),vec3(.150,.132,.108),rim);m*=.55+.45*smoothstep(-13.,-5.,y);}
     // 비친 등불. 보는 쪽으로 길게 늘어난다
     vec3 g=vec3(0.);float brk=.35+.65*smoothstep(.32,.62,n(vec2(dot(q,vec2(.91,-.41))*.8,dot(q,vec2(.41,.91))*2.6-t*.9)));
     for(int i=0;i<${t.LI};i++){vec3 a=li[i].xyz-p;float l=length(a);if(hit<l-1.5)continue;a/=l;
      float az=(a.x*R.z-a.z*R.x)/max(length(R.xz),.05),el=a.y-R.y;
      g+=vec3(1.,.47,.13)*li[i].w*(exp(-az*az*420.-el*el*15.)*brk+exp(-az*az*22.-el*el*12.)*.07)*smoothstep(34.,9.,l);}
     vec3 c=deep+m*${bN.toFixed(2)}+g*${EN.toFixed(2)};
     c+=vec3(.060,.053,.044)*max(ring,0.)*.8+vec3(.40,.36,.30)*min(foam,1.)*(.35+.65*n(q*5.+t));
     c=mix(c,fog*.5,smoothstep(45.,95.,length(q-vec2(8.,34.))));
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`})}function AN(n,t,e,i,o=1){const s=new Pr(i,26).rotateX(-Math.PI/2),r=s.attributes.position;for(let c=1;c<r.count;c++){const l=Math.atan2(r.getZ(c),r.getX(c)),u=1+.16*Math.sin(l*3+n)+.1*Math.sin(l*5+e);r.setXYZ(c,r.getX(c)*u,0,r.getZ(c)*u*o)}const a=new Gt(s,Z1);a.position.set(n,t+.025,e),cn.add(a)}function RN(){Z1=TN();const n=new Gt(new He(190,200).rotateX(-Math.PI/2),Z1);n.position.set(8,En,34),cn.add(n);const t=new Le({uniforms:Kh,transparent:!0,depthWrite:!1,side:Me,vertexShader:P2,fragmentShader:`varying vec2 u;uniform float t;${d5}
     void main(){float e=1.-abs(u.x-.5)*2.;float s=n(vec2(u.x*9.,u.y*5.+t*3.4))*.6+n(vec2(u.x*23.,u.y*9.+t*5.))*.4;
      float a=smoothstep(.0,.35,e)*smoothstep(.38,.6,s+e*.25);
      gl_FragColor=vec4(vec3(.50,.46,.39)*(.4+.6*s),a*.72);}`});for(const[e,i,o]of e0){const s=i-En,r=new Gt(new He(1,s,1,6),t),a=r.geometry.attributes.position;for(let c=0;c<a.count;c++)a.setZ(c,.9+.85*Math.sqrt(Math.max(0,s/2-a.getY(c))/s));r.position.set(e,i-s/2-.1,o),r.renderOrder=4,cn.add(r)}R2()}const CN=`varying vec2 u;varying vec3 w;uniform float t;uniform float k;
 void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);
  float s=.72+.28*sin(u.x*23.+t*.3)*sin(u.x*9.-t*.17);
  gl_FragColor=vec4(vec3(.98,.93,.82)*e*s*smoothstep(0.,.4,u.y)*smoothstep(1.,.7,u.y)*k,1.);}`;function PN(n){for(const[t,e,i,o,s,r]of n)for(const a of[.42,1.2]){const c=new Gt(new He(o,s),new Le({uniforms:{t:Kh.t,k:{value:r}},transparent:!0,depthWrite:!1,side:Me,blending:ti,vertexShader:P2,fragmentShader:CN}));c.position.set(t,e+s/2,i),c.rotation.set(0,a,.12),c.renderOrder=5,cn.add(c)}}let mp=0;function LN(n,t){for(Kh.t.value=t,mp+=n*5;mp>1;){mp--;const[e,,i]=e0[Math.random()*e0.length|0];Ae.emit({p:I(e+Ze.x+(Math.random()-.5),En-Bo.y+.3,i+Ze.z+h5),v:I((Math.random()-.5)*1.4,.9,.8),l:1.8,s0:.6,s1:2.4,a:.18,c:"#857b6b",dr:1})}}function IN(){const e=Ee();for(let i=0;i<=4;i++){const o=-3.4+i*3.1;if(e.box(_e[i%3],o,-3+1.6,19.15,.75,3.2,.8,0,.1),e.box(_e[2],o,-3+.2,19.15,1,.4,1,0,.06),i!==4)for(let s=0;s<7;s++){const r=s/6*Math.PI;e(A(.62,.56,.72,.06),_e[(s+i)%3],p(o+1.55-Math.cos(r)*1.35,-3+3.2+Math.sin(r)*1.1,19.15,0,0,r-Ie))}}e.box(_e[1],2.8,-3+4.85,19.15,13.6,.5,1,0,.08),ye(e,{tall:!0}),ri({x:2.8,z:19.15-.1,w:6.9,d:.45})}function DN(){const t=Ee(),e=(o,s,r,a,c,l,u,f)=>{const h=p(o,s,r,l,u,f);t(new q(a,a,c,11),ee(_e),h);for(const d of[-1,1])t(new q(a*1.08,a*1.08,.3,11),_e[3],h.clone().multiply(p(0,d*c/2-d*.2,0)))};e(36,-6+.85,46.2,.95,5,Ie,.12,0),e(39.6,-6-2.2,49.6,.95,5.4,.9,.7,.9),ye(t),ri({x:35.95,z:46.2,w:1,d:2.6});const i=Ee();for(const[o,s,r,a,c,l,u,f]of[[41,43,5,4.4,.9,.16,-.3,.3],[43.5,50,5.6,5,.1,-.24,-.2,.9],[36,54,6,4.6,.5,.26,.1,.2],[29,53.2,4,3.6,.2,.3,-.12,-.4],[47,44,3.4,3,-.1,.1,-.2,.5]]){const h=p(o,En+c,s,l,f,u);i(A(r,.9,a,.1),"#4c4b43",h);for(let d=0;d<6;d++)i(A(r/3-.12,.16,a/2-.12,.03),ee(["#5d5f55","#50534a","#686a5e"]),h.clone().multiply(p((d%3-1)*(r/3),.5,((d>>1)%2?1:-1)*(a/4))))}for(let o=0;o<12;o++)i(A(V(.5,1.2),V(.4,.9),V(.5,1.1),.1),ee(["#55574d","#474a42"]),p(V(33,44),En+.1,V(50.6,54),V(0,1),V(0,3),V(0,1)));for(const[o,s,r]of[[37,49.2,.8],[35.6,49.3,.55],[37.2,42.4,.5],[24.7,40.4,.5]])i(A(r,r*.7,r*.9,.08),ee(_e),p(o,-6+r*.25,s,V(0,.4),V(0,3),V(0,.3)));ye(i,{cast:!1});for(const o of[[29.4,-6,41.6,1.5,.7],[32.6,-6,44.4,1.9,.62],[28,-6,46,.9,.8]])AN(...o)}const Ao={x:6.5,w:8.6};function UN(){const t=Ee(),e=(a,c,l,u,f,h,d)=>{t(A(l,.05,u,.01),h,p(a,-6+.03,c,0,f)),t(A(l-.5,.05,u-.5,.01),d,p(a,-6+.045,c,0,f)),t(A(l-.8,.05,u-.8,.01),h,p(a,-6+.06,c,0,f));for(const g of[-1,0,1])t(A(.75,.05,.75,.01),d,p(a,-6+.075,c,0,f).multiply(p(g*l*.26,0,0,0,.785)))};e(3.4,41.6,6.2,4.2,.05,"#b3a27c","#5b4630"),e(7.6,41.4,2.8,2,-.2,"#8d7a55","#4a3b2b");for(const[a,c]of[[Ao.x-Ao.w/2+.05,3],[Ao.x+Ao.w/2-.05,3]])t(new q(.07,.09,c,6),vo[0],p(a,-6+c/2,39.6));t(new q(.05,.05,Ao.w,6),vo[2],p(Ao.x,-6+2.94,39.64,0,0,Ie)),ye(t,{cast:!1});const i=Ee(),o=new He(Ao.w,2.9,14,5),s=o.attributes.position;for(let a=0;a<s.count;a++){const c=s.getX(a),l=s.getY(a)/2.9+.5;s.setXYZ(a,c,-6+3.05+l*1.15-Math.sin(l*Math.PI)*.38+Math.sin(c*1.3)*.07*l,39.6-l*2.7)}o.computeVertexNormals(),i(o,"#7c6846",p(Ao.x,0,0));for(let a=0;a<15;a++)i(A(Ao.w/15-.04,V(.3,.55),.04,.01),ee(["#7c6846","#6b5a3d","#86714c"]),p(Ao.x+((a+.5)/15-.5)*Ao.w,-6+2.82,39.62));ye(i,{tall:!0});const r=Ee();for(const[a,c]of[[3,39.9],[7,39.8]])r(A(1.3,.34,.9,.14),"#6a4f33",p(a,-6+.2,c,0,V(-.3,.3))),r(A(1,.26,.7,.12),"#86714c",p(a+.05,-6+.48,c,0,V(-.4,.4)));ye(r)}function NN(){for(const i of[.5,7.5])Ki(i+(i<4?.48:-.48),-9,61.6,4.4,5.4,i<4?Ie:-Ie,{solid:!1}),Ki(i-(i<4?.48:-.48),-9,61.6,4.4,5.4,i<4?-Ie:Ie,{solid:!1}),ri({x:i,z:61.6,w:1.05,d:2.25,wall:!0});const t=Ee();t.box(ru,29,(En+-9)/2-.3,68.6,19,-9-En-.6,19,0,.05),t.box(_e[3],29,-9-.3,68.6,19.6,.4,19.6,0,.08),ye(t,{cast:!1});for(let i=0;i<4;i++)Ki(29.4+i%2*.8,-9,61.4+i*4.4,17,5.2+i%2*.6,0,{solid:!1});const e=Ee();e.box(vo[0],4,-9+5.6,60,9,.3,.4);for(const i of[-.3,.3])e(A(.09,5.2,.09,.01),vo[2],p(18.9+.2,-9+2.4,63+i,0,0,.22));for(let i=0;i<9;i++)e(A(.07,.07,.6,.01),vo[2],p(19.7-i*.12,-9+.4+i*.52,63));ye(e,{tall:!0})}function FN(){const n=new Gt(new He(22,14).rotateX(-Ie),new Le({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xz+vec2(0.,7.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){float r=length(p*vec2(.72,1.)),a=atan(p.x,p.y);
       float s=n(vec2(a*5.,r*.35))*.6+n(p*1.1)*.4;
       float k=smoothstep(.12,.55,1.-r/11.+(s-.5)*.75)*smoothstep(11.,7.5,abs(p.x));
       gl_FragColor=vec4(.012,.009,.007,min(k,1.)*.86);}`}));n.position.set(17.4,-2.975,20.6),n.renderOrder=1,cn.add(n);const t=Ee(),[e,i,o]=[16.4,15.2,5.4],s=new Gt(new He(o,.9).rotateX(-Ie),new en({color:"#a8571c"}));s.position.set(e,-2.985,i),cn.add(s);for(let r=-o/2;r<=o/2+.01;r+=.3)t.box(yn,e+r,-2.96,i,.2,.08,1,0,.01);for(const r of[-.5,.5])t.box(yn,e,-2.95,i+r,o+.3,.12,.16,0,.02);for(const[r,a,c]of[[11.6,14,1.2],[21.6,12,1.4],[23,12.6,.8]])t(new Vo(c,c*.6,9),"#26211d",p(r,-3+c*.26,a,V(-.1,.1),V(0,3)));ye(t,{cast:!1})}function kN(){IN(),DN(),UN(),NN(),FN()}const zN=new St("#2c3a34"),ON=new St(h0).multiplyScalar(1.15),Kx=19,jx=2,BN=new St;function HN(n,t){const e=new eo(n,new en,t.length);t.forEach((o,s)=>e.setMatrixAt(s,o)),e.frustumCulled=!1,cn.add(e);const i=(o,s)=>{e.setColorAt(o,BN.copy(zN).lerp(ON,s)),e.instanceColor.needsUpdate=!0};return t.forEach((o,s)=>i(s,0)),{o:e,set:i}}const n0={c:!1,d:!1,f:!1},gp=()=>n0.c,gh=[[6.4,-2.3,7,-.6,()=>!si.gate],[22.9,4.2,25,3,()=>si.gate&&!n0.c],[11.1,26.4,10,23,gp],[2,24.5,0,23.4,gp],[28,27.9,30,27,()=>gp()&&!n0.d],[25.3,41.3,26.6,43,()=>si.bridge],[.7,48.9,3,47.6,()=>!0],[-9.7,73,-8.4,70.8,()=>si.shelf]];let m5;const vp=gh.map(()=>0);function VN(){m5=S2(gh.map(([e,i,o,s])=>({x:e,y:Ur(e,i).y,z:i,ry:0,to:[o,s]})),{to:cn});for(const[e,i]of gh)ri({x:e,z:i,r:.2});const n=[];for(const{kind:e,half:i,pts:o}of Yh){if(e!=="stair")continue;const[,[s,r,a],[,c,l]]=o,u=Math.round((r-c)/o5);for(let f=0;f<u;f++)(f<jx||f>=u-jx)&&n.push(Ue(A(i*2-.3,.02,.22,.005),qs,p(s,r-(f+.5)*((r-c)/u),a+(f+1)*(l-a)/u-.14)))}const t=wt(n,Ql({worn:.42,lit:.35}).m);t.castShadow=!1,cn.add(t)}function GN(n){const t=M.p.x-Ze.x,e=M.p.z-Ze.z;qh.value=E.time,gh.forEach(([i,o,,,s],r)=>{const a=Lr?.9:.9+.1*Math.sin(E.time*2.4-r),c=st(Kx,Kx*.7,Math.hypot(i-t,o-e));vp[r]=ne(vp[r],s()&&E.mode==="play"?a*c:0,4,n),m5.set(r,vp[r])})}const WN=.13,$N=.42,XN=.5,qN=.05,YN=1.1,vh=[];function KN(n,t,e,i){const o=Ee(),s=p(n,t,e,0,i),r=(l,u,f)=>o(l,u,s.clone().multiply(f));r(A(1.5,.3,1.1,.05),yn,p(0,.15,-.2)),r(A(1.1,1.9,.7,.1),x.r0,p(0,1.1,-.3)),r(new q(.62,.62,.3,14),x.k3,p(0,1.3,.12,Ie)),r(new q(.36,.36,.34,14),"#070605",p(0,1.3,.13,Ie)),r(new q(.44,.44,.16,14),x.b0,p(0,2.45,-.1,Ie-.5)),r(new q(.36,.36,.05,14),x.s,p(0,2.49,-.01,Ie-.5)),ye(o);const a=new Zt;a.applyMatrix4(s),cn.add(a);const c=new Gt(new Pe(.05,.3,.03).translate(0,.13,0),new en({color:"#1b1511"}));return c.position.set(0,2.5,.04),c.rotation.x=-.5,a.add(c),{g:a,needle:c,ring:new Ve(.52,.085,6,22),at:I(0,1.3,.28)}}function jN(n){const t=Ee(),e=[];for(let i=1;i<n.length;i++){const[o,s]=[n[i-1],n[i]],r=I(s[0]-o[0],s[1]-o[1],s[2]-o[2]),a=r.length(),c=Math.max(1,Math.round(a/.75));t(Pt(o,s,.17,7),yn),t(new wn(.24,7,5),x.b0,p(...s));const l=new pe().makeRotationFromQuaternion(new Vn().setFromUnitVectors(I(0,0,1),r.divideScalar(a)));for(let u=0;u<c;u++)e.push(p(...o.map((f,h)=>f+(s[h]-f)*(u+.5)/c),0,0,0).multiply(l))}return ye(t,{cast:!1}),HN(new Ve(.19,.055,5,9),e)}function J1(n){const t=Ur(n.x,n.z).y,e={...n,y:t,fill:0,shown:0,rest:0,cool:0,done:!1,glow:ZM(.3),n:0};if(!n.round){const i=KN(n.x,t,n.z,n.ry??0),o=new Gt(i.ring,e.glow);o.position.copy(i.at),i.g.add(o),e.needle=i.needle,ri({x:n.x,z:n.z-.2,r:.85})}return n.pipe&&(e.marks=jN(n.pipe),e.n=e.marks.o.count),e.p=I(n.x+Ze.x,0,n.z+Ze.z),vh.push(e),e}const ZN=n=>{var t;return!n.done&&n.cool<=0&&(((t=n.ready)==null?void 0:t.call(n))??!0)};function JN(n){const t=Bs(),e=t?$N+XN*(M.combo===3?M.burst:M.heat):WN;n.fill=Math.min(1,n.fill+e),n.rest=0;const i=n.p.clone().setY(1.3),o=i.clone().sub(M.p).setY(0).normalize(),s=i.addScaledVector(o,n.round?-1.5:-.4);M.yaw=Math.atan2(o.x,o.z),E.slow=t?.1:.05,E.shake=Math.max(E.shake,t?.4:.16),TM(o,t?.7:.3),$s(s,o.clone().negate(),t?22:9,{sp:t?24:15,spread:.7,c:["#fff0c8","#ffb347"]}),gn(s,t?12:4,t?4:2,{c:"#d9cdb6"}),ke(t?.7:1.1),t&&(gi(.9),zh(.7)),Nt(180+n.fill*420,.35,.12,"triangle",240+n.fill*620),!(n.fill<.999)&&(n.cool=n.again??0,n.done=!n.again,ue(1.2,2.6,900,.7),[262,392,523].forEach((r,a)=>Nt(r,.8,.08,"triangle",r,a*.08)),n.full())}function QN(n){const t=M.st==="atk"?Aa[M.combo-1]:null,e=t&&M.t>t.wind+.02&&M.t<t.wind+t.swing+.05;for(const i of vh){const o=ZN(i),s=i.p.x-M.p.x,r=i.p.z-M.p.z,a=Math.hypot(s,r);e&&o&&!M.hits.has(i)&&a<M2()+(i.round?1.2:.3)&&(s*Math.sin(M.yaw)+r*Math.cos(M.yaw))/a>.3&&(M.hits.add(i),JN(i)),i.rest+=n,i.cool-=n,!i.done&&i.rest>YN&&(i.fill=Qt(i.fill-qN*n,0,1)),i.again&&i.cool<=0&&i.cool+n>0&&(i.fill=0),i.shown=ne(i.shown,i.fill,9,n);const c=o?.95+.35*Math.sin(E.time*4):i.done?.5:.08;i.glow.color.set("#4fe3b0").multiplyScalar(c);for(let l=0;l<i.n;l++)i.marks.set(l,Qt(i.shown*i.n-l,0,1));i.needle&&(i.needle.rotation.z=2.1-4.2*i.shown+(i.shown>.05?Math.sin(E.time*40)*.04:0)),!i.done&&i.fill>.05&&Math.random()<n*9*i.fill&&Ae.emit({p:I(i.p.x,i.y-Bo.y+2.1,i.p.z-.4),v:I(.5,2.4,0),l:.8,s0:.15,s1:1,a:.4})}}const kn={gate:null,gateY:0,planks:[],reach:0,book:null,bookZ:0},lf=17,xh=25.6,g5=11.6,_h=8,Zx=7.5,tF=3,Q1=(n,t,e)=>I(n+Ze.x,t-Bo.y,e+Ze.z),Mh=(n=.4)=>{E.shake=Math.max(E.shake,n),Nt(48,1.1,.4,"sawtooth",34),ue(1.2,2.2,260)};function eF(){const n=Ee();for(const i of[-1,1])n.box(_e[3],lf,2.3,i*3.25,1.5,4.8,1,0,.1),n.box(x.r0,lf,4.85,i*3.25,1.7,.3,1.2);n.box(yn,lf,4.6,0,.9,.5,6.2),ye(n,{tall:!0});const t=Ee();for(let i=-5;i<=5;i++)t.box(yn,0,2,i*.5,.18,4,.18,0,.03);for(const i of[.5,1.7,2.9,3.8])t.box(x.r0,0,i,0,.3,.26,5.6,0,.04);const e=new Zt;e.position.x=lf,cn.add(e),ye(t,{to:e}),kn.gate=e}function nF(){for(let n=0;n<_h;n++){const t=Ee(),e=(xh-g5)/_h;t.box(x.k3,0,-.16,0,e+.25,.22,3.5,0,.03);for(const o of[-1,1])t.box(x.r0,0,-.02,o*1.68,e+.2,.42,.2,0,.03);for(const o of[-.5,.5])t.box(yn,o*e,-.04,0,.12,.08,3.3,0,.01);const i=new Zt;i.position.set(xh,-6,44),cn.add(i),ye(t,{to:i}),kn.planks.push(i)}}function iF(){const n=Ee();for(const[e,i]of[[62.6,10.6],[76.4,8.6]])n.box(_e[1],-10.9,-6.6,e,.8,5,i,0,.1);n.box(_e[2],-10.9,-4.4,70,.9,.7,4.6),ye(n,{tall:!0});const t=Ee();t.box(_e[3],-12.6,-9.35,70,5,.66,4.2);for(let e=0;e<4;e++)t.box(_e[e%3],-11-e,-9.1,70,.94,.2,4,0,.03);ye(t,{cast:!1}),kn.book=new Zt,cn.add(kn.book),Ki(-11.6,-9,70,4.1,4,Ie,{solid:!1,to:kn.book})}const v5=[];function N0(n,t,e,i,o){const s=Ee(),r=Ur(n,t).y,a=new Zt;for(let u=-e;u<=e+.01;u+=.55)s.box(yn,u,.55,0,.16,1.1,.16,0,.03),s(new Vo(.14,.34,4),x.r1,p(u,1.25,0));s.box(x.r0,0,.75,0,e*2+.3,.14,.26,0,.03),a.position.set(n,r-1.6,t),a.rotation.y=i,cn.add(a),ye(s,{to:a});const c=Math.abs(i)>.1,l={g:a,y:r,on:o,k:0};ri({x:n,z:t,w:c?.3:e+.4,d:c?e+.4:.3,when:o}),v5.push(l)}const Sn=I(4,-9,69);function oF(){const n=Ee();n(new q(1.75,1.9,.35,14),yn,p(Sn.x,Sn.y+.17,Sn.z)),n(new q(1.25,1.25,1.5,14),x.r0,p(Sn.x,Sn.y+1,Sn.z)),n(new wn(1.25,14,5,0,6.3,0,Ie).scale(1,.45,1),x.k3,p(Sn.x,Sn.y+1.75,Sn.z)),n(rn(.2,.9,8),x.b0,p(Sn.x,Sn.y+2.5,Sn.z));for(let e=0;e<8;e++)n(A(.5,.3,.5,.05),yn,p(Sn.x,Sn.y+.42,Sn.z,0,e*Ie/2).multiply(p(0,0,1.45)));ye(n),ri({x:Sn.x,z:Sn.z,r:1.6});const t=J1({round:!0,x:4,z:69+.001,again:9,ready:()=>x5(),full:sF});t.y=Sn.y;for(const e of[.85,1.45]){const i=new Gt(new Ve(1.28,.07,5,30),t.glow);i.rotation.x=Ie,i.position.set(Sn.x,Sn.y+e,Sn.z),cn.add(i)}}let x5=()=>!1;function sF(){var t;const n=Q1(Sn.x,Sn.y,Sn.z);Mh(.8),gi(1.6),ke(.5),xa(n.clone().setY(.3),I(0,0,1),{r:Zx,l:.45,w:.5,c:Jl,flat:!0});for(let e=0;e<46;e++){const i=e/46*Math.PI*2,o=9+Math.random()*7;Ae.emit({p:n.clone().add(I(Math.sin(i)*1.4,.5,Math.cos(i)*1.4)),v:I(Math.sin(i)*o,.8,Math.cos(i)*o),l:.9+Math.random()*.4,s0:.6,s1:2.8,a:.5,c:"#cfc3ab",dr:2.2})}for(const e of[...mn]){const i=e.p.clone().sub(n).setY(0),o=i.length();!e.alive||e.rise<.8||o>Zx||((t=e.scalded)==null||t.call(e),Bh(e,tF,i.divideScalar(o||1),!0))}}function rF(n){eF(),nF(),iF(),oF(),x5=()=>n("f"),J1({x:11.4,z:-1.9,pipe:[[12.2,.3,-2.3],[14.6,.3,-2.5],[16.1,.3,-2.5],[16.1,3.2,-2.5],[16.1,4.3,-1.4],[16.1,4.3,1.6]],full:()=>(si.gate=!0,Mh())}),J1({x:27.6,z:47.4,ry:0,pipe:[[27,-5.7,47.1],[25.4,-5.7,47.1],[25.2,-5.7,45.8],[25.2,-5.7,42.2]],ready:()=>n0.d,full:()=>(si.bridge=!0,Mh())}),N0(26,11.4,2.2,0,()=>n("c")),N0(31,27.8,2.1,0,()=>n("c")),N0(10.9,22,2.8,Ie,()=>n("c")),N0(31,37.4,2.1,0,()=>n("d")),N0(4,58.4,2.6,0,()=>n("f"))}function aF(){si.shelf=!0,Mh(.3)}function cF(n){kn.gateY=ne(kn.gateY,si.gate?-4.3:0,2.2,n),kn.gate.position.y=kn.gateY,si.gate&&kn.gateY>-4&&Math.random()<.5&&gn(Q1(17,.2,(Math.random()-.5)*5),1,1.4);const t=kn.reach;kn.reach=Math.min(1,kn.reach+(si.bridge?n/1.6:0));const e=(xh-g5)/_h;kn.planks.forEach((i,o)=>i.position.x=xh+e/2-e*Math.min(o+1,st(0,1,kn.reach)*_h)),kn.reach>=1&&t<1&&(gi(1.2),ke(.6),E.shake=.4),kn.bookZ=ne(kn.bookZ,si.shelf?4.6:0,1.7,n),kn.book.position.z=kn.bookZ;for(const i of v5){const o=i.on();o&&i.k<.01&&M.p.distanceTo(Q1(i.g.position.x,i.y,i.g.position.z))<30&&ke(.8),i.k=ne(i.k,o?1:0,12,n),i.g.position.y=i.y-1.6*(1-i.k)}}const Jx=10,Qx=1.18,lF=10.5,t_=6.2,uF=2.6,fF=2.6,hF=.85,dF=1.75,pF=.8,mF=2.1,gF=.45,vF=.85,xF=.6,_F=I(0,0,1),MF={stoke:hF,fire:dF,sweep:pF,vent:mF,turn:fF},yF={stoke:1.55,fire:1.3,sweep:.35,vent:2.8,turn:1.7},Jo=(n,t)=>{n.st=t,n.t=0};function wF(n,t,e){if(n.st==="vent"||n.st==="work"||n.st==="stun"||t.dot(t0(n))>-.45)return!1;if(e&&M.burst>vF)return _5(n),!1;const i=n.p.clone().addScaledVector(t,-1.2).setY(1.7);return $s(i,t.clone().negate(),16,{sp:20,spread:.7,c:["#fff0c8","#ffb347"]}),M.v.addScaledVector(t,-9),E.slow=.06,E.shake=Math.max(E.shake,.2),Oh(n,t,.1),ke(1.7),Nt(1500,.12,.08,"square",1100),!0}function _5(n){n.alive&&(Jo(n,"vent"),n.forced=!0,ke(.6),ue(.6,2.8,700),Gn(n.p.clone().addScaledVector(t0(n),1.2).setY(1.7),22))}function SF(n,t){n.st==="work"?Jo(n,"stalk"):(n.st==="stalk"||t&&n.st!=="vent")&&Jo(n,"stun")}function bF(n,t,e,i){const o=Math.atan2(e.x,e.z),s=M.st!=="dead"&&E.mode==="play",r=Math.abs(ma(o-n.yaw)),a=(l,u=o)=>n.yaw+=Qt(ma(u-n.yaw),-l*t,l*t);let c=0;return n.st==="work"?s&&i<lF&&Math.abs(_a(n.p))<1&&(Jo(n,"stalk"),Nt(200,.5,.14,"sawtooth",340),ue(.3,1.6,900)):n.st==="stalk"?(a(n.pace.turn),s&&(c=i>t_+1?1:i<t_-1.6?-.8:0),s&&n.t>n.wait&&i<ha-.4&&r<.35&&(Jo(n,"stoke"),Nt(90,n.pace.stoke,.2,"sawtooth",210),ue(n.pace.stoke,1.5,600))):n.st==="stoke"?(n.t<n.pace.stoke*.7&&a(n.pace.turn*.7),n.t>n.pace.stoke&&(Jo(n,"fire"),n.tick=.1,n.roar=0,gi(.8),n.v.addScaledVector(t0(n),-3))):n.st==="fire"?(a(n.pace.sweep),L7(n,t),E.shake=Math.max(E.shake,.07),(n.t>n.pace.fire||!s)&&(Jo(n,"vent"),n.forced=!1,ue(1.1,2.2,1900,.7),ke(1.2))):n.st==="vent"?(Math.random()<t*26&&gn(n.p.clone().addScaledVector(t0(n),1.3).setY(1.8),1,1.6,{c:"#cbbda3",s1:1.6}),n.t>n.pace.vent&&(Jo(n,"stalk"),n.wait=.5,ke(1))):n.st==="stun"&&n.t>gF&&(Jo(n,"stalk"),n.wait=.35),c}function EF(n,t,e){const{st:i,t:o,r:s}=n,r=i==="stoke"?st(0,n.pace.stoke,o):0,a=i==="fire"?1:0,c=i==="vent"?1:0,l=i==="work"?1:0;n.step+=e*t*5,s.legs.forEach((v,w)=>{v.rotation.x=Math.sin(n.step+w*Math.PI)*.5*Math.abs(e)});const u=Math.sin(n.step)*.07*Math.abs(e);s.b.rotation.z=ne(s.b.rotation.z,u+(i==="stun"?Math.sin(o*50)*.08:0),14,t),s.b.rotation.x=ne(s.b.rotation.x,-.2*r+.08*a+.16*c-(i==="stun"?.2:0),12,t),s.b.position.y=Math.abs(Math.sin(n.step))*.07*Math.abs(e)+(a?Math.sin(E.time*70)*.025:0),s.lid.rotation.y=ne(s.lid.rotation.y,-(a*1.9+c*2.3+l*1.9),c||a?16:7,t);const f=l?Math.sin(o*2.4):0;s.hand(1.05,W(1.2,1.5,r)+f*.1,.45+f*.35-.4*a,.25-.5*r+.1*f);const h=.8+r*4+a*5-c*.55+n.flash;s.mg.color.copy(n.tint).multiplyScalar(h),s.fire.color.setRGB(1.5,.42,.06).multiplyScalar(l?1.1:.35+r+a*1.6+c*.5),s.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5);const{jet:d,mark:g,fill:_,u:m}=n.flame;m.t.value=E.time,m.k.value=a*(1-st(n.pace.fire-.18,n.pace.fire,o)),m.l.value=Math.min(1.15,o/.25*1.15),d.visible=!!a,a&&b7(),g.material.opacity=(i==="stoke"?.2:0)+a*.1,_.material.opacity=i==="stoke"?.42:0,_.scale.setScalar(Math.max(.01,Qt(o/n.pace.stoke,0,1)))}function TF(n,t){if(n.t+=t,n.flash=Math.max(0,n.flash-t*14),n.st==="sleep"){n.rise=0;return}if(n.st==="drop"){const s=Qt(n.t/xF,0,1);if(n.g.visible=n.t>0,n.rise=0,n.g.position.set(n.p.x,_a(n.p)+17*(1-s*s),n.p.z),s<1)return;n.rise=1,n.wait=.7,Jo(n,"stalk"),E.shake=Math.max(E.shake,.45),Oh(n,_F,.35),gn(n.p.clone().setY(.2),12,3),gi(1.2),ke(.5)}const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,o=bF(n,t,e,i);if(n.alive){n.v.multiplyScalar(Math.exp(-7*t)),n.p.addScaledVector(n.v,t).addScaledVector(t0(n),o*uF*t);for(const s of mn)if(s!==n&&s.alive&&s.rise>.5){const r=n.p.clone().sub(s.p),a=r.length(),c=1.1*(n.k+s.k);a<c&&a>0&&n.p.addScaledVector(r.divideScalar(a),(c-a)*.5)}Zc(n.p,1),n.g.position.set(n.p.x,_a(n.p),n.p.z),n.g.rotation.y=n.yaw,RM(n,t),AM(n,t),EF(n,t,o)}}function AF(n,t,e={}){const i=w7(),o=A7();i.g.scale.setScalar(Qx),o.jet.position.set(0,j1.y,j1.z-.2),o.mark.position.set(0,.06,.4),o.fill.position.set(0,.07,.4),i.g.add(o.jet,o.mark,o.fill),i.g.position.set(n,0,t),vt.add(i.g);const s={r:i,g:i.g,b:i.b,m:i.m,mg:i.mg,mark:new Nn,flame:o,pace:e.calm?yF:MF,k:Qx,big:!1,p:I(n,0,t),home:I(n,0,t),v:I(),yaw:e.yaw??0,hp:Jx,max:Jx,st:e.sleep?"sleep":"work",t:0,wait:.4,step:0,tick:0,roar:0,flash:0,rise:e.sleep?0:1,alive:!0,tint:new St("#ff9430"),up:TF};return s.guard=(r,a)=>wF(s,r,a),s.struck=r=>SF(s,r),s.scalded=()=>_5(s),mn.push(s),s}const RF=4.4,CF=13,PF=.16,LF=.9,IF=Math.PI/2,DF=[{id:"c",on:(n,t)=>t>13.4&&t<28&&n>10.5,cp:[26,13.6],waves:[[["b",15.6,16.8,{awake:!0,calm:!0,yaw:Math.PI}]],[["c",27,21],["c",19,25],["c",14,20]],[["b",30,16.5],["c",16,24]]]},{id:"w",on:(n,t)=>n<9.4&&t>19&&t<25,waves:[[["b",-1.6,22,{awake:!0,yaw:IF}]]]},{id:"d",on:(n,t)=>n>24.5&&t>39.2&&t<49.5,cp:[31,39.6],waves:[[["c",28,46],["c",34,46.5],["c",34.5,41]],[["c",28,40.5],["B",31,46.5]]]},{id:"f",on:(n,t)=>t>61&&t<81&&n>-10.5&&n<18.5,cp:[4,60.8],waves:[[["c",-3,66],["c",11,66],["c",4,75],["b",14.5,72]],[["c",-5,73],["c",12,63],["c",13,75],["c",-4,63]],[["b",-6.5,69],["c",14,67],["B",4,76]]]}],m0=DF.map(n=>({...n,st:"wait",n:-1,from:0,list:[]})),UF=([n,t,e,i={}])=>{const o=su(t,e),s=n==="b"?AF(o.x,o.z,{yaw:i.yaw,calm:i.calm,sleep:!i.awake}):pr(o.x,o.z,{sleep:!0,big:n==="B",hp:n==="B"?CF:RF});return s.awake=!!i.awake,s.yaw0=i.yaw??s.yaw,s.awake||(s.g.visible=!1),s};function NF(){for(const n of m0)n.list=n.waves.map(t=>t.map(UF))}function FF(n){n.alive||vt.add(n.g,n.mark),Object.assign(n,{alive:!0,hp:n.max,t:0,fly:0,sq:null,flash:0,grip:null,yaw:n.yaw0}),n.st=n.awake?"work":"sleep",n.rise=n.awake?1:0,n.g.visible=n.awake,n.g.scale.setScalar(n.k),n.p.copy(n.home),Jy(n.p,1),n.v.set(0,0,0),n.mark.material&&(n.mark.material.opacity=0)}function kF(n){n.forEach((t,e)=>{t.awake||(t.st="drop",t.t=-e*PF-.25,t.yaw=Math.atan2(M.p.x-t.p.x,M.p.z-t.p.z))}),Nt(420,.5,.06,"sine",90)}const zF=n=>n.some(t=>t.alive),OF=n=>m0.some(t=>t.id===n&&t.st==="on");function e_(n){var t;if(n.n++,n.busy=!1,n.n<n.list.length)return kF(n.list[n.n]);n.st="done",n0[n.id]=!0,(t=n.clear)==null||t.call(n)}function BF(){if(E.mode!=="play"||M.st==="dead")return;const n=M.p.x-Ze.x,t=M.p.z-Ze.z;for(const e of m0)if(e.st==="wait"&&e.on(n,t))e.st="on",e.n=e.from-1,e.cp&&(E.cp=su(...e.cp)),e_(e);else if(e.st==="on"&&!e.busy&&!zF(e.list[e.n])){e.busy=!0;const i=e.turn;no(e.n+1<e.list.length?LF:.5,()=>e.turn===i&&e_(e))}}function n_(n){for(const t of m0)t.st==="done"&&!n||(t.from=n?0:Math.max(0,t.n),t.st="wait",t.n=-1,t.busy=!1,t.turn=(t.turn??0)+1,n0[t.id]=!1,t.list.flat().forEach(FF))}const HF=(n,t)=>m0.find(e=>e.id===n).clear=t,VF=2.9,GF=.4,WF=4,hi={p:I(),t:0,glow:ZM(.4),drop:null,y:0};function $F(n,t){const e=Ur(n,t).y,i=Ee();i(new q(1.05,.8,.75,10),_e[0],p(n,e+.37,t)),i(new Ve(1,.12,5,14),_e[2],p(n,e+.75,t,Ie)),i(new q(.9,.9,.04,14),"#120d08",p(n,e+.7,t)),i(rn(.16,2.2,8),yn,p(n,e+1.1,t-1)),i(rn(.13,.9,8),yn,p(n,e+2.15,t-.6,Ie)),i(new Ve(.26,.06,5,10),x.b0,p(n,e+2.45,t-1,Ie)),ye(i);const o=new Gt(new Ve(1.02,.05,5,26),hi.glow);o.rotation.x=Ie,o.position.set(n,e+.86,t),hi.drop=new Gt(new hs(.09),new en({color:"#d9a24a"})),hi.drop.scale.y=1.7,hi.drop.position.set(n,e+2,t-.15),cn.add(o,hi.drop),hi.y=e,hi.p.copy(su(n,t)),ri({x:n,z:t,r:1.15})}function XF(n){const t=E.mode==="play"&&M.st!=="dead"&&M.p.distanceTo(hi.p)<VF,e=M.hp<WF;hi.glow.color.set("#4fe3b0").multiplyScalar(e?.9+.35*Math.sin(E.time*4):.3),hi.drop.position.y=hi.y+2-1.25*(E.time*1.3%1)**2,hi.t-=n,t&&(E.cp=su(hi.p.x-Ze.x-2.2,hi.p.z-Ze.z),!(!e||hi.t>0)&&(hi.t=GF,M.hp++,kr(),Nt(300+M.hp*90,.3,.14,"sine",420+M.hp*90),Gn(M.p.clone().setY(1.6),6,"#ffb65a",3)))}const L2=new St("#ff9430");function tm(n,t,e=0){const i=new Zt,o=new Zt,s=new Zt,r=In({side:Me});i.add(o),o.add(wt(qF(n,t,e),r)),s.position.set(0,2.02,.04),o.add(s);const a=Xl({color:["#55493c","#4a4036","#5e4a38"][e%3],dark:"#2c251f",trim:t,m:r});a.g.scale.setScalar(1.12),s.add(a.g);const c=[-1,1].map(f=>{const h=Xc(.075,n,1.5,r),d=Xc(.062,x.k2,1.5,r),g=wt([L(A(.16,.16,.18,.03),t),L(A(.06,.12,.08,.02),x.k0,p(.08,0,.06))]);return o.add(h,d,g),{s:f,a:h,f:d,fist:g}}),l=(f,h,d,g)=>{const{s:_,a:m,f:v,fist:w}=c[f],S=I(_*.46,1.78,0),y=I(_*h,d,g),H=S.clone().lerp(y,.5).add(I(_*.16,-.12,-.14));io(m,S,H),io(v,H,y),w.position.copy(y)},u=f=>a.eye.color.copy(L2).multiplyScalar(W(.3,3.4,f));return l(0,.62,1.05,.15),l(1,.62,1.05,.15),u(0),{g:i,b:o,head:s,arms:c,hand:l,look:u}}function qF(n,t,e){const i=e%2?[L(new q(.2,.2,.62,8),x.r0,p(0,1.5,-.4)),...[1.3,1.68].map(o=>L(new q(.22,.22,.05,8),t,p(0,o,-.4))),L(new q(.05,.05,.5,6),x.k0,p(.12,1.98,-.42))]:[L(A(.52,.48,.24,.05),x.k1,p(0,1.52,-.38)),...[-.16,.16].map(o=>L(A(.06,.56,.28,.02),t,p(o,1.52,-.38)))];return[yi([[1.02,.28,.24,.24],[1.3,.34,.3,.26],[1.8,.42,.28,.28],[1.98,.22,.16,.18]],"#2a231d"),yi([[1.42,.4,.37,.3],[1.86,.44,.28,.3]],n,ks),yi([[1.2,.35,.33,.26],[1.44,.38,.35,.28]],x.k3,ks),yi([[.5,.42,.4,.3],[1.14,.32,.3,.26]],["#5a3d28","#4c3826","#63452e"][e%3],ks),yi([[.62,.4,.3,.36],[1.14,.31,.26,.28]],n,{from:2,to:6}),L(A(.72,.1,.6,.03),t,p(0,1.16,0)),L(A(.16,.16,.08,.02),x.b1,p(0,1.16,.32)),...$c(-1,-.48,1.8,.2,n,x.k2),...$c(1,.48,1.8,.2,n,x.k2),...Kl([[-.28,1.72,.2],[.28,1.72,.2],[-.22,1.3,.24],[.22,1.3,.24]],.024),Ws([[.1,1.95,-.3],[.4,2.02,-.2],[.42,1.7,.1],[.26,1.5,.28]],.03,x.k0),...i,Ue(A(.016,.4,.016,.004),x.k0,p(0,1.66,.315,-.2)),Ue(A(.5,.05,.03,.01),t,p(0,1.44,.345)),...[-.2,-.07,.07,.2].map(o=>Al(o,1.44,.365,x.b1,.017)),Ue(A(.24,.2,.03,.012),x.k2,p(-.12,.9,.36,-.14)),Ue(A(.26,.05,.04,.012),t,p(-.12,1,.36,-.14)),...[-.18,.18].flatMap(o=>[L(new q(.07,.06,.9,7),x.k1,p(o,.62,0)),L(new wn(.09,6,5),x.k3,p(o,.5,.02)),L(new q(.09,.1,.24,7),x.k2,p(o,.24,0)),L(A(.2,.13,.4,.03),x.k0,p(o,.07,.07))])]}function YF(n){const t=new Zt;t.add(wt([L(new q(.035,.035,.9,6),x.b0,p(0,0,.35,Math.PI/2)),L(A(.5,.26,.26,.04),x.k3,p(0,0,.8))])),n.b.add(t);const e=wt([L(A(1.3,.9,.7,.06),x.k1,p(0,.45,0),.8),L(A(1.5,.18,.85,.04),x.b0,p(0,.95,0))]);return e.position.z=1.25,n.g.add(e),i=>{const o=W(1.3,2.75,i),s=W(.72,.3,i);n.hand(1,.4,o,s),n.hand(0,.3,1.25,.6),t.position.set(.4,o,s),t.rotation.x=W(.12,-1.1,i),n.b.rotation.x=W(.2,-.06,i)}}function i_(){const n=pr(0,0,{big:!0});return mn.pop(),vt.remove(n.mark),n.pose=(t,e,i,o,s,r,a)=>{n.rg.rotation.x+=Math.hypot(t-n.p.x,e-n.p.z)*2,n.p.set(t,0,e),n.g.position.copy(n.p),n.g.rotation.y=i,n.b.rotation.x=r;for(const c of n.arms){c.h.set(c.s*o[0],o[1],o[2]);const l=I(c.s*.78,1.85,0),u=l.clone().lerp(c.h,.5).add(I(c.s*.3,.12,-.12));io(c.a,l,u),io(c.f,u,c.h),c.cl.position.copy(c.h),c.jaws.forEach((f,h)=>f.rotation.y=(h?1:-1)*s)}n.mg.color.copy(L2).multiplyScalar(a)},n}function KF(){const n=new Zt,t=In({side:Me}),e=wt(kh(),t),i=wt(e2(),t),o=wt(n2(),t),s=I(.1,.62,0),r=I(0,1.24,0);return e.up0=i.up0=I(0,1,0),io(e,I(),s),io(i,s,r),o.position.copy(r),n.add(e,i,o),n.scale.copy(Ht.scale),n.add(wt([Ws([[0,.05,0],[.08,-.1,.04],[.02,-.26,.1]],.025,x.b1),Ws([[0,.05,0],[-.07,-.08,-.03],[-.13,-.2,0]],.02,x.k0)])),n}function jF(){const n=new q(.5,.09,1,20,1,!0);n.translate(0,.5,0);const t={k:{value:0},c:{value:L2}},e=new Gt(n,new Le({transparent:!0,depthWrite:!1,side:Me,blending:ti,uniforms:t,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*(.42-.26*y)*smoothstep(1.,.9,y),1.);}"}));e.frustumCulled=!1,e.renderOrder=8;const i=I(0,1,0);let o=!0;return{m:e,aim:(s,r,a)=>{e.visible=o||a>.01,o=!1;const c=r.clone().sub(s),l=c.length()||.01;e.position.copy(s),e.quaternion.setFromUnitVectors(i,c.divideScalar(l)),e.scale.set(1,l,1),t.k.value=a}}}const bn=-9,o_=["hand","face","family","sky"],pi={readers:[],lamps:[],sheet:null,eyes:null};function ZF(n,t,e){const i=new en({color:"#000"}),o=new Gt(new hs(.2),i),s={p:I(n,t,e),k:0,m:i};o.position.copy(s.p),o.scale.y=1.4,cn.add(o);const r=Ee();r(new q(.3,.16,.2,7),yn,p(n,t-.32,e)),r(new Vo(.32,.24,7),yn,p(n,t+.42,e)),ye(r),f5.push(s),pi.lamps.push(s)}function JF(){const n=Ee();n.box(_e[1],-21,bn+4.6,64.2,14.6,10,.7,0,.1),n.box(_e[3],-27.9,bn+4.6,70,.7,10,12,0,.1);for(const e of[-26,-21,-16])n.box(vo[1],e,bn+7.6,65.4,.5,.6,3.2);n.box(vo[0],-21,bn+6.1,64.9,13.4,.2,1),ye(n,{tall:!0}),Ki(-24.6,bn,65.2,4.6,2.1),Ki(-17.4,bn,65.2,4.6,2.1),Ki(-26.9,bn,73.4,3.6,1.9,Ie);for(let e=0;e<30;e++){const i=-26.6+e%15*.8+V(-.12,.12),o=bn+(e<15?3.15:4.2)+V(-.16,.16);_c(o_[(e*7+(e>>2))%4],p(i,o,64.58+e%3*.012,0,0,V(-.12,.12)),V(.7,1.05))}for(let e=0;e<20;e++){const i=65.4+e%10*.95+V(-.1,.1),o=bn+(e<10?3.05:4.1)+V(-.14,.14);_c(o_[(e*5+(e>>1))%4],p(-27.32+e%3*.012,o,i,0,Ie,V(-.12,.12)),V(.75,1.1))}_c("sky",p(-25.8,bn+4.55,64.68),3);const t=Ee();Rs(t,-25.6,bn,67.2,6),Rs(t,-24.7,bn,66.6,4,.7),Rs(t,-16,bn,74.6,5,.3),Rs(t,-26.4,bn,70.6,3,1);for(let e=0;e<3;e++)t(A(.9,.5,.7,.04),vo[e],p(-18.4+e*.95,bn+.25,66.6,0,Xe()));t(new q(.05,.05,1.3,6),x.b0,p(-24.7,bn+1.2,66.6,.3,0,.5)),ye(t);for(const[e,i,o]of[[-25.2,66.9,.95],[-16,74.6,.6],[-26.4,70.6,.6],[-17.4,66.6,1.3]])ri({x:e,z:i,r:o});K0([[-22,bn,70,4.5,60,.12],[-25,bn,68.5,2,40,.5]],[-21,71.2,1.15]);for(const e of[[-22.9,-6.55,65.3],[-26.8,-6.7,72.4],[-15.9,-6.55,65.4],[-26.7,-5.2,67.4],[-19.4,-6.4,65.3]])ZF(...e);pi.sheet=_c("sky",p(-23,bn+1.2,70.4,-Ie),1.25),[[-22.9,70.6,1.5],[-26.3,66,1.2],[-15.6,66.4,-.6]].forEach(([e,i,o],s)=>{const r=tm(["#6a4a35","#4f4a3c","#59402f"][s],x.b0,s);r.g.position.set(e,bn,i),r.g.rotation.y=o,s||r.g.scale.setScalar(1.22),cn.add(r.g),pi.readers.push(Object.assign(r,{yaw:o,lit:0}))}),pi.eyes=new Gt(new He(.72,.09).rotateY(Ie),new en({color:"#ff9430"})),pi.eyes.position.set(-10.42,bn+2.15,70.3),cn.add(pi.eyes)}let uf=0;function QF(n,t,e,i){uf=ne(uf,e&&t>8.5?1:0,9,n);const o=Math.sin(i*.9)>.97?.1:1;pi.eyes.visible=uf>.02,pi.eyes.scale.y=o*uf,pi.eyes.position.z=70.2+Math.sin(i*.5)*.5}function tk(){for(const n of pi.lamps)n.m.color.set("#ffb35a").multiplyScalar(.06+1.1*n.k)}const Ce={slip:2.2,look:3.6,up:7,calm:9.2,same:10.8,lamps:13,end:19},s_=[-19,71],r_=[-21,71.2],M5=-.95,ek=[-20.6,-4.2,75.6],nk=62,ik=5.2,ok=21,sk=-16.4,rk=2.6,fo={t:-1,tremble:1},Yo=(n,t,e)=>I(n+Ze.x,t-Bo.y,e+Ze.z),ff=(n,t)=>re.aspect<1?t:n,ak=new Vn().setFromEuler(new $n(1.85,.12,0,"YXZ")),ck=new Vn().setFromEuler(new $n(.62,.1,0,"YXZ")),lk=I(-.66,1.4,.12),uk=I(-.5,2,.36);function fk(n,t){const e=Yo(s_[0],0,s_[1]).setY(0),i=e.clone().sub(M.p).setY(0),o=i.length();o>.12?(M.v.copy(i.multiplyScalar(Math.min(rk,o*4)/o)),M.p.addScaledVector(M.v,t),M.yaw=Ti(M.yaw,Math.atan2(M.v.x,M.v.z),7,t)):(M.v.set(0,0,0),M.yaw=Ti(M.yaw,W(-1.5,M5,st(Ce.up-.5,Ce.up+.6,n)),4,t));const s=st(Ce.look-.8,Ce.look,n)*(1-st(Ce.up-.3,Ce.up+.6,n)),r=st(Ce.up,Ce.up+1.5,n);Ht.rotation.x=.18*s-.08*r,Wh(),Bn.rotation.x=.45*s-.62*r,Rn.quaternion.slerpQuaternions(ak,ck,r),Rn.position.lerpVectors(lk,uk,r),nu()}function y5(n){const t=1-(1-Qt((n-Ce.slip)/1,0,1))**3,e=W(1.6,.55,t);pi.sheet.position.set(W(-23,r_[0],t),bn+W(1.25,.09,Math.min(1,t*1.5))+Math.sin(t*9)*.12*(1-t),W(70.4,r_[1],t)),pi.sheet.rotation.set(-Math.PI/2+Math.sin(t*8)*.5*(1-t),0,e)}function w5(n,t){const[e,...i]=pi.readers,o=st(Ce.calm,Ce.calm+1,n),s=st(Ce.same,Ce.same+1.6,n);fo.tremble=1-o;const r=Math.sin(n*ik)*fo.tremble,a=.35+.65*st(.1,.9,Math.sin(n*1.9)),c=Math.sin(n*ok)*a*fo.tremble;e.g.position.y=bn-.3*(1-o),e.b.rotation.x=W(.42,-.04,o)+r*.022,e.g.rotation.y=W(W(2.7,1.25,st(Ce.slip-.6,Ce.slip+.5,n)),M5,st(Ce.same-.3,Ce.same+.9,n)),mh.p.copy(Yo(...ek)),mh.k=nk*W(.12,1,st(Ce.up,Ce.same,n)),e.head.rotation.x=W(.35,0,o)-.6*s+c*.012,e.head.rotation.y=Math.sin(n*1.3)*.16*fo.tremble,e.hand(0,W(.2,.55,o),W(1.35,1,o)+c*.012,W(.42,.2,o)),e.hand(1,W(W(.12,.55,o),.34,s),W(W(1.2,1,o)-c*.012,3.05,s),W(W(.46,.2,o),.95,s)),e.lit=ne(e.lit,n<Ce.slip?.05:W(.2,.75,o),5,t),e.look(e.lit*(1-.3*fo.tremble*st(-.2,1,Math.sin(n*3.1)*Math.sin(n*1.7)))),i.forEach((l,u)=>{const f=st(Ce.lamps+1+u*.9,Ce.lamps+2.4+u*.9,n);l.look(f*.7),l.g.position.y=bn-.9*(1-f),l.b.rotation.x=.5*(1-f),l.head.rotation.x=-.35*st(Ce.lamps+3.2,Ce.lamps+4.4,n)})}const hk=()=>[[0,.01,Yo(-16.4,-4,82.5),Yo(-21,-7.6,69.6),ff(30,44)],[Ce.look-.5,Ce.look+.7,Yo(-20.3,-5.4,74.6),Yo(-20.9,-8.7,71),ff(32,40)],[Ce.up-.7,Ce.up+.5,Yo(-21,-6.9,79.4),Yo(-21.3,-6.35,70),ff(33,50)],[Ce.lamps,Ce.end-.5,Yo(-20.8,-5.6,82),Yo(-21.6,-5.9,68),ff(33,52)]];function dk(n){for(const[t,e,i,o,s]of hk()){const r=st(t,e,n);if(!r)break;Xi.p.lerp(i,r),Xi.f.lerp(o,r),Xi.fov=W(Xi.fov,s,r),r>=1&&(Xi.p.copy(i),Xi.f.copy(o),Xi.fov=s)}}function pk(n,t){const e=i=>n>=i&&n-t<i;e(.3)&&(ue(.3,1.2,1500,1.4),ke(1.6)),e(Ce.slip)&&ue(.7,.9,2600,.8),e(Ce.look+.6)&&Nt(330,3,.07,"sine"),e(Ce.up+.6)&&Nt(415,3,.07,"sine"),e(Ce.same+.7)&&(Nt(554,3.4,.07,"sine"),Nt(277,3.4,.07,"triangle")),pi.lamps.forEach((i,o)=>e(Ce.lamps+o*.5)&&Nt(392+o*66,1.4,.06,"triangle")),n>Ce.lamps+1&&gM(t,.7),e(Ce.end)&&(fe("end").classList.remove("off"),fe("again").disabled=!1)}function mk(n){fo.t+=n;const{t}=fo;fk(t,n),y5(t),w5(t,n),pi.lamps.forEach((e,i)=>e.k=ne(e.k,t>Ce.lamps+i*.5?1:0,5,n)),dk(t),pk(t,n)}function gk(){fo.t>=0||!si.shelf||E.mode!=="play"||M.st==="dead"||M.p.x-Ze.x>sk||(fo.t=0,E.mode="scene",E.scene=mk,E.close=!0,M.st="walkto",M.v.set(0,0,0),E.atk=E.dod=0,fe("hud").classList.add("off"),fe("pad").style.display="none",Ea(),qc(0,2.5))}function vk(){fo.t=-1,E.close=!1;for(const n of pi.lamps)n.k=0;y5(0),w5(0,1)}const xk=20260802,_k=[0,.6],Mk=16,yk=.7,wk=1.7;let em=0,a_=1;function xp(){const n=Qy(M.p),t=Bo.y-n;if(t){Bo.y=n,R2();for(const e of Ae.L)e.p.y+=t;for(const e of ba.L)e.p.y+=t;for(const e of la)e.m.position.y+=t,e.r+=t}}function Sk(n){em+=n;const t=Qt(em/yk,0,1);M.p.y=Mk*(1-t*t),!(t<1)&&(M.p.y=0,E.mode="play",M.st="idle",E.shake=.5,gi(1.3),ke(.6),gn(M.p.clone().setY(.2),16,3.4,{c:"#a89c88"}),fe("hud").classList.remove("off"),kr())}XM({id:2,fog:[48,96],bounds:{slide:Jy,floorY:U7,room:Zy,clear:D7},build(){Om(xk),N7(),J7(),lN(),RN(),kN(),PN([[-1,0,.4,5.5,17,.2],[23,-3,20,6,20,.07],[4,-9,66,8,24,.07],[31,-6,42,4.5,18,.06]]),MN(),VN(),rF(OF),$F(8.8,45.8),JF(),NF(),HF("f",()=>no(1.1,aF)),P7(n=>{Jr.p.copy(n),Jr.k=1})},enter(){yN(),Object.assign(si,{gate:!1,bridge:!1,shelf:!1});for(const n of vh)Object.assign(n,{fill:0,shown:0,done:!1,cool:0});n_(!0),vk(),M.hp=4,M.p.copy(su(..._k)),M.yaw=1.2,M.v.set(0,0,0),M.st="walkto",E.cp=M.p.clone(),E.mode="scene",E.scene=Sk,E.close=!1,em=-.45,xp(),Co.copy(M.p),qc(.55,2),no(.05,()=>fe("black").classList.add("off"))},leave(){vt.fog.color.copy(Ir),We.fog.value.copy(Ir),qe.color.set("#ffdcb4"),qe.intensity=3.5,Qn.color.set("#cfc0ab"),Qn.groundColor.set("#3d3128"),Qn.intensity=2.1,l0.value.set("#ffcf96"),u0.value=.75,Wl.uniforms.k.value=1,Yn.k.value=1,yo.distance=5,yr.visible=!1,qc(1,1),E.close=!1,M.st="idle",M.p.y=0},respawn(){xp(),n_(!1)},up(n){fo.t<0&&xp(),dy(n),BF(),QN(n),XF(n),cF(n),GN(n),gk(),tk(),uN(E.time),LN(n,E.time),$y();const t=M.p.x-Ze.x,e=M.p.z-Ze.z;if(QF(n,Math.hypot(t+10.4,e-70),e>58&&!si.shelf,E.time),(a_-=n)<0){a_=wk*(.4+Math.random()*1.2);const i=900+Math.random()*900;Nt(i,.16,.02,"sine",i*1.5),Nt(i,.16,.008,"sine",i*1.5,.22)}},late:SN,info:()=>({zone:2,fights:m0.map(n=>n.id+n.st+n.n).join(),open:Object.values(si).map(Number).join(""),fill:vh.map(n=>n.fill.toFixed(2)).join(),end:+fo.t.toFixed(1),y:Bo.y})});const bk={whole:"whole",torn:"torn",fitted:"armed",armed:"armed"};function Ho(n){for(const e in ss)ss[e].visible=e===bk[n];const t=n==="armed";s2.visible=t,lM.visible=t,iu.visible=!t,Ay.visible=n==="whole",ou.show(t),Iy.show(t)}const ii={a:{x:-17,z:3,w:6.5,d:6,y:12},b:{x:-17,z:-14,w:6.5,d:5,y:13.2},c:{x:-17,z:-32,w:6.5,d:5,y:17},d:{x:17,z:-33,w:6.5,d:6,y:17}},oi=1.15,au=[{kind:"plank",gate:0,pts:[[-14.6,12,-1.6],[-14.6,12,-3],[-14.6,13.2,-9],[-14.6,13.2,-10.4]]},{kind:"stair",pts:[[-12.6,13.2,-17.4],[-12.6,13.2,-19],[-12.6,17,-27],[-12.6,17,-28.4]]},{kind:"pipe",gate:1,pts:[[-12,17,-32.5],[-10.5,17,-32.5],[10.5,17,-32.5],[12,17,-32.5]]},{kind:"stair",pts:[[12.6,17,-37.4],[12.6,17,-41.5],[13.4,17,-41.5],[21.6,21.5,-41.5],[23.6,21.5,-41.5]]},{kind:"stair",pts:[[23.6,21.5,-41.5],[23.6,21.5,-45],[21.6,21.5,-45],[12,26,-45],[9.6,26,-45]]},{kind:"stair",pts:[[9.6,26,-45],[9.6,26,-46.2],[9.6,30,-53],[9.6,30,-54.4],[13.4,30,-53.6],[13.4,30,-52.2],[9.6,30,-54.4]]}],Wn={x:17,y:30,z:-51,deck:5.2},zo=[{x:-20,y:12,z:.6,r:1.15,h:1.9,n:5},{x:-20.4,y:17,z:-33.4,r:1.3,h:2,n:6},{x:Wn.x,y:Wn.y,z:Wn.z,r:1.9,h:1,n:8}],Ek=[{x:-21.6,z:-15.4},{x:-21.6,z:7.2},{x:21.4,z:-29}],c_={x:-13.2,z:5.6},i0=[!1,!1,!1],Tk=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,o=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(o,0))+Math.min(Math.max(i,o),0)},F0={d:0,y:0};function Fl(n,t,e=!1){F0.d=1e9;const i=(o,s)=>o<F0.d&&(F0.d=o,F0.y=s);for(const o in ii)i(Tk(n,t,ii[o]),ii[o].y);i(Math.hypot(n-Wn.x,t-Wn.z)-Wn.deck,Wn.y);for(const o of au)if(!(!e&&o.gate!=null&&!i0[o.gate]))for(let s=1;s<o.pts.length;s++){const[r,a,c]=o.pts[s-1],[l,u,f]=o.pts[s],h=l-r,d=f-c,g=Qt(((n-r)*h+(t-c)*d)/(h*h+d*d),0,1);i(Math.hypot(n-r-h*g,t-c-d*g)-oi,W(a,u,g))}return F0}const I2=I3({box:[on.x-26,on.x+26,on.z-59,on.z+12],out:(n,t)=>Fl(n-on.x,t-on.z,!0).d,floor:(n,t)=>Fl(n-on.x,t-on.z,!0).y+on.y}),Ak=.32;for(const n of zo)I2.circle(n.x+on.x,n.z+on.z,n.r+Ak);const Rk=(n,t)=>Math.min(-Fl(n-on.x,t-on.z).d,I2.dist(n,t)),l_=.14;let Of=0;function Ck(n,t=.5){Hm(Rk,n,t),Of+=Qt(Fl(n.x-on.x,n.z-on.z).y-Of,-l_,l_),n.y=Of+on.y}function Pk(n){i0.fill(!1),Of=ii.a.y,n.set(c_.x+on.x,ii.a.y,c_.z+on.z)}let _p=7;const $e=(n=0,t=1)=>(_p=_p*16807%2147483647,n+(t-n)*_p/2147483647),Ai=n=>n[Math.floor($e(0,n.length))],S5=["#4a3226","#57402f","#3f352c","#5b4a3a","#503a2c"],cu=["#332c27","#3b322b","#453529"],Oi="#241e19",xe=(n,t,e)=>new Pe(n,t,e),Ln=(n,t,e,i=8)=>new q(n,t,e,i),lu=()=>({parts:[],win:[]}),gt=(n,t,e,i,o=0)=>n.parts.push(L(t,e,i,o));function u_(n,t,e,i,o,s,r){const a=Math.cos(i),c=-Math.sin(i),l=Math.max(1,Math.floor((o-1.2)/2.1));for(let u=s;u<r-1.5;u+=2.7)for(let f=0;f<l;f++){const h=(f-(l-1)/2)*2.1;$e()<.12||n.win.push({m:p(t+a*h,u,e+c*h,0,i),lit:$e()<.5?$e(.55,1):0})}}function f_(n,t,e,i,o,s,r,a){for(let c=0;c<a;c++){const l=$e(-o/2+.5,o/2-.5);gt(n,xe($e(.4,.7),.2,.1),r,p(t+Math.cos(i)*l,Math.round($e(1,s-1)/.25)*.25,e-Math.sin(i)*l,0,i))}}function b5(n,{x:t,z:e,w:i,d:o,h:s,near:r=!1}){const a=Ai(S5),c=Ai(cu);gt(n,xe(i,s,o),a,p(t,s/2,e),7),gt(n,xe(i+.4,1.1,o+.4),Oi,p(t,.55,e));for(let h=3.6;h<s-1;h+=2.7)gt(n,xe(i+.22,.2,o+.22),c,p(t,h,e),0);for(const h of[-1,1])for(const d of[-1,1])gt(n,xe(.7,s,.7),c,p(t+h*i/2,s/2,e+d*o/2),6);gt(n,xe(i+.7,.28,o+.7),c,p(t,s-.35,e)),gt(n,xe(i+1,.22,o+1),Oi,p(t,s-.1,e));const l=t<0?1:-1;if(u_(n,t,e+o/2,0,i,5,s),u_(n,t+l*i/2,e,l*Math.PI/2,o,5,s),!r)return;f_(n,t,e+o/2,0,i,s,c,26),f_(n,t+l*i/2,e,l*Math.PI/2,o,s,c,26);for(let h=-i/2+.7;h<i/2;h+=1.1)gt(n,xe(.22,.45,.4),Oi,p(t+h,s-.65,e+o/2+.2));for(let h=-o/2+.7;h<o/2;h+=1.1)gt(n,xe(.4,.45,.22),Oi,p(t+l*(i/2+.2),s-.65,e+h));const u=t+l*(i/2+.28),f=e+$e(-o,o)*.3;gt(n,Ln(.16,.16,s-1,7),x.r1,p(u,s/2,f));for(let h=2;h<s;h+=2.4)gt(n,Ln(.23,.23,.22,7),x.b0,p(u,h,f))}function Lk(n,{x:t,z:e,w:i,d:o,h:s,ridge:r="z"},a=.42){const c=r==="z"?i:o,l=(r==="z"?o:i)+1,u=c*a,f=Ai(cu),h=p(t,s,e,0,r==="z"?0:Math.PI/2),d=new vi;d.moveTo(-c/2,0),d.lineTo(c/2,0),d.lineTo(0,u-.15);const g=new Ri(d,{depth:l-1,bevelEnabled:!1});g.translate(0,0,-(l-1)/2),gt(n,g,Ai(S5),h);const _=Math.atan2(u,c/2),m=Math.hypot(u,c/2)+.5,v=Math.ceil(m/1.1);for(const w of[-1,1])for(let S=0;S<v;S++){const y=(S+.5)/v*m-.5,H=p(w*(c/2-Math.cos(_)*y),Math.sin(_)*y+.12,0,0,0,-w*(_-.07));gt(n,xe(m/v+.25,.13,l),S%2?f:Oi,h.clone().multiply(H))}return gt(n,xe(.4,.24,l+.15),x.k3,h.clone().multiply(p(0,u+.1,0))),u}function Ik(n,{x:t,z:e,w:i,d:o,h:s}){const r=Math.max(2,Math.round(o/3)),a=o/r;for(let c=0;c<r;c++){const l=new vi;l.moveTo(-a/2,0),l.lineTo(a/2,0),l.lineTo(a/2,1.9);const u=new Ri(l,{depth:i,bevelEnabled:!1});u.translate(0,0,-i/2);const f=e-o/2+a*(c+.5);gt(n,u,Ai(cu),p(t,s,f,0,-Math.PI/2));for(let h=-i/2+1;h<i/2;h+=1.5)n.win.push({m:p(t+h,s+1,f+a/2,0,0),lit:.8})}}function E5(n,t,e,i,o=1){const s=p(t,e,i,0,0,0,o);for(const r of[-1,1])for(const a of[-1,1])gt(n,Pt([r*1.1,0,a*1.1],[r*.85,2,a*.85],.1),x.k1,s);gt(n,xe(2.6,.16,2.6),x.k1,s.clone().multiply(p(0,2,0))),gt(n,Ln(1.3,1.4,2.5,12),x.r1,s.clone().multiply(p(0,3.3,0)));for(const r of[2.4,3.3,4.2])gt(n,Ln(1.43,1.43,.12,12),x.k0,s.clone().multiply(p(0,r,0)));gt(n,Ln(.1,1.6,.9,12),x.k2,s.clone().multiply(p(0,5,0)))}function nm(n,t,e,i,o=1){const s=p(t,e,i,0,0,0,o);gt(n,Ln(.3,.34,1,8),x.k3,s.clone().multiply(p(0,.5,0))),gt(n,Ln(.12,.62,.35,8),x.r0,s.clone().multiply(p(0,1.25,0))),gt(n,Ln(.42,.42,.1,8),x.b0,s.clone().multiply(p(0,.85,0)))}function D2(n,t,e,i=1.2){let o=t;for(let s=1;s<=6;s++){const r=s/6,a=[W(t[0],e[0],r),W(t[1],e[1],r)-i*4*r*(1-r),W(t[2],e[2],r)];gt(n,Pt(o,a,.035,3),x.k0),o=a}}function Dk(n,t,e,i,o=3.4){gt(n,Ln(.07,.1,o,5),x.k1,p(t,e+o/2,i)),gt(n,xe(1.3,.1,.1),x.k1,p(t,e+o-.3,i));for(const s of[-.5,.5])gt(n,Ln(.06,.08,.2,5),x.s,p(t+s,e+o-.15,i))}function h_(n,t,e,i,o,s=!1){gt(n,Pn([[i*1.35,0],[i*1.3,1.6],[i*1.05,2],[i*.8,o-1.6],[i*1.05,o-1.2],[i*1.05,o-.7],[i*.92,o-.6],[i*1,o],[i*.66,o],[i*.6,o-2.5]],s?16:12),x.k2,p(t,0,e));const r=u=>W(i*1.05,i*.8,u/o),a=s?1.6:4;for(let u=3;u<o-2;u+=a){const f=Math.round((u-3)/a)%3===0;gt(n,Ln(r(u)+.08,r(u)+.08,f?.34:.14,s?16:12),f?x.r0:x.k1,p(t,u,e))}const c=t+i*.35,l=u=>e+Math.sqrt(Math.max(0,r(u)**2-(i*.35)**2))+.22;for(const u of[-.25,.25])gt(n,Pt([c+u,2,l(2)],[c+u,o-1,l(o-1)],.04),x.b0);for(let u=2.5;u<o-1;u+=s?.5:1.2)gt(n,xe(.5,.05,.05),x.b0,p(c,u,l(u)))}const ar=9.6,d_=[26,-66],T5=[[-31,-23,1.6,27],[32,-31,1.6,25],[-13,-64,1.8,30],[32,-68,1.9,33],[3,-86,2.1,30],[-36,-78,2,28],[48,-92,2.1,34],[20,-106,2,31]],Uk=[...Object.values(ii).map(n=>[n.x,n.z,n.w+.6,n.d+.6]),[-14,-23,4.5,4.5],[16.5,-48,9.5,11]],Nk=(n,t,e,i)=>!Uk.some(o=>Math.abs(n-o[0])<o[2]+e/2&&Math.abs(t-o[1])<o[3]+i/2);function Fk(n,t,e){const{x:i,z:o,w:s,d:r,h:a}=t;for(const[c,l,u,f]of[[i,o+r/2,s,.3],[i,o-r/2,s,.3],[i-s/2,o,.3,r],[i+s/2,o,.3,r]])gt(n,xe(u+.3,.7,f+.3),Ai(cu),p(c,a+.3,l));s>6&&$e()<.5&&E5(n,i-s*.2,a,o-r*.15,$e(.7,1));for(let c=0;c<e;c++)nm(n,i+$e(-s,s)*.38,a,o+$e(-r,r)*.38,$e(.8,1.4));if($e()<.6){const c=[i-s*.35,a+.45,o+r*.3],l=[i+s*.35,a+.45,o+r*.3];gt(n,Pt(c,l,.16,7),x.r1),gt(n,Pt(l,[l[0],l[1],o-r*.3],.16,7),x.r1),gt(n,new wn(.26,7,5),x.b0,p(...l))}}function kk(n,t){b5(n,t);const e=$e();if(e<.4){const i=Lk(n,t,$e(.3,.45)),o=t.x+t.w*.25;gt(n,xe(.9,i+1.4,.9),x.r0,p(o,t.h+i*.5+.4,t.z-t.d*.2)),gt(n,xe(1.15,.2,1.15),Oi,p(o,t.h+i+1,t.z-t.d*.2));for(const s of[-.22,.22])gt(n,Ln(.14,.18,.5,7),x.r1,p(o+s,t.h+i+1.3,t.z-t.d*.2))}else e<.65?Ik(n,t):Fk(n,t,3)}function zk(n){for(let t=-ar+1;t<ar;t+=1.9)for(let e=22;e>-76;e-=1.9)gt(n,xe(1.82,.12,1.82),Ai([x.g0,x.g1,"#534a40"]),p(t,-.06+$e(-.02,.02),e));gt(n,xe(280,.1,280),x.k1,p(0,-.2,-70));for(const t of[-1,1])for(let e=20;e>-76;e-=3.4)gt(n,xe(1.1,.3,3.3),x.k3,p(t*(ar-.4),.1,e));for(const[t,e,i]of[[12.4,-19,.5],[10.2,-20.4,.28],[11,-47,.55],[14,-62,.4]]){gt(n,Pt([-ar-1,t,e],[ar+1,t,e],i,10),x.r1);for(let o=-8;o<=8;o+=4)gt(n,Ln(i*1.25,i*1.25,.3,10),x.b0,p(o,t,e,0,0,Math.PI/2))}for(let t=4;t>-70;t-=13)D2(n,[-ar,9.6,t],[ar,9,t-3],.7)}const Ok=[{p:[-9.1,7.5,-21.6],r:2,ry:Math.PI/2,v:.8},{p:[9.1,8.6,-12],r:2.4,ry:Math.PI/2,v:-.6},{p:[9.1,6.4,-7],r:1.4,ry:Math.PI/2,v:1.05},{p:[-9.1,7,12],r:1.6,ry:Math.PI/2,v:.9},{p:[27.6,19,-56],r:2.2,ry:0,v:.7},{p:[5.4,19.5,-66],r:2.6,ry:0,v:-.5}];function Bk(n,t){return Ok.map(({p:e,r:i,ry:o,v:s})=>{const r=[L(new Ve(i,i*.09,6,26),x.b0),L(Ln(i*.16,i*.16,.5,9),x.r0,p(0,0,0,Math.PI/2))];for(let l=0;l<6;l++)r.push(L(xe(i*.1,i*1.95,i*.08),x.k3,p(0,0,0,0,0,l*Math.PI/6)));const a=wt(r);a.position.set(...e),a.rotation.set(0,o,0,"YXZ"),t.add(a);const c=o?[e[0]+Math.sign(e[0])*1.4,e[1],e[2]]:[e[0],e[1],e[2]-1.4];return gt(n,Pt(e,c,.16,7),x.k1),{m:a,v:s}})}const yh=[I(-60,24,-70),I(60,27,-58)],im=7;function Hk(n,t){D2(n,yh[0].toArray(),yh[1].toArray(),0);const e=new eo(Pn([[0,-1.9],[.5,-1.9],[.7,-1],[.62,-1],[.05,-.95],[.05,0],[0,0]],7).toNonIndexed(),Gl,im),i=e.geometry.attributes.position.count,o=new St(x.k1);return e.geometry.setAttribute("color",new Hn(new Float32Array(i*3).map((s,r)=>[o.r,o.g,o.b][r%3]),3)),e.frustumCulled=!1,t.add(e),e}function Vk(n,t){const e=wt([L(xe(1.2,.16,.26),Oi,p(0,.82,.08),0,0),L(xe(1.3,.14,.4),x.k3,p(0,-.8,.12),0,0),...[-.5,0,.5].map(c=>L(xe(c?.12:.06,1.6,.16),Oi,p(c,0,.06),0,0)),L(xe(1,.06,.12),Oi,p(0,.15,.06),0,0)]).geometry,i=n.win.filter(({m:{elements:c}})=>Math.abs(c[12])<d_[0]&&c[14]>d_[1]),o=new eo(e,Gl,i.length),s=new en({color:"#fff"}),r=new eo(new He(.95,1.55),s,n.win.length),a=new St;return i.forEach(({m:c},l)=>o.setMatrixAt(l,c)),n.win.forEach(({m:c,lit:l},u)=>{r.setMatrixAt(u,c.clone().multiply(p(0,0,.03))),r.setColorAt(u,a.setScalar(l||.045))}),o.frustumCulled=r.frustumCulled=!1,t.add(o,r),s}let Cc;function U2(){if(Cc)return Cc;const n=new Zt,t=lu();n.position.copy(on),zk(t);for(const s of[-1,1])for(let r=0;r<6;r++)for(let a=22;a>-118;){const c=$e(6.5,10),l=r?$e(7.5,11):11,u=s*(ar+5.6+r*12.6+(r?$e(0,1.5):0)),f=r?$e(7,13)+r*.9:$e(8,11)+(a<-56?5:0);if(Nk(u,a-c/2,l,c))kk(t,{x:u,z:a-c/2,w:l,d:c,h:f,near:!r&&a>-30});else{a-=1;continue}a-=c+$e(.4,1.8)}for(const s of T5)h_(t,...s);h_(t,Wn.x,Wn.z,3,Wn.y-.3,!0);for(const s of Object.values(ii))b5(t,{x:s.x,z:s.z,w:s.w*2,d:s.d*2,h:s.y,near:!0});const e=[[-23,12,8.4],[-23,13.2,-10],[-23,17,-27.6],[23,17,-27.8]];e.forEach(([s,r,a],c)=>{Dk(t,s,r,a),c&&c<3&&D2(t,[e[c-1][0],e[c-1][1]+3.2,e[c-1][2]],[s,r+3.2,a],.8)});const i=Bk(t,n),o=Hk(t,n);return n.add(wt(t.parts)),vt.add(n),Cc={g:n,glass:Vk(t,n),spin:i,cans:o}}const Gk=new pe;function Wk(n){for(const t of Cc.spin)t.m.rotation.z=n*t.v;for(let t=0;t<im;t++){const e=yh[0].clone().lerp(yh[1],(n*.025+t/im)%1);Cc.cans.setMatrixAt(t,Gk.copy(p(e.x,e.y,e.z,0,0,Math.sin(n*1.3+t)*.06)))}Cc.cans.instanceMatrix.needsUpdate=!0}const om=.75,$k=1.25,A5=[-4.6,-2.8,-1,1,2.8,4.6],p_=5,sm=16,Xk=16,qk=7.4,kl=12,Yk=()=>Dr([L(Pn([[.2,2],[.42,1.9],[.44,1.5],[.36,1.2],[.46,.8]],8),x.k3,null,0,0),L(A(.96,.14,.5,.04),x.r0,p(0,1.86,0),0,0),L(new q(.08,.1,.3,6),x.k0,p(0,2.1,0),0,0),...Fh(x.k2,x.k0,p(0,2.18,.08,.3,0,0,1.45))]),Kk=()=>Dr([L(new q(.075,.06,.84,6),x.k1,p(0,-.42,0),0,0),L(A(.2,.13,.4,.03),x.k0,p(0,-.83,.08),0,0)]),jk=()=>Dr([L(new q(.07,.08,1.1,6),x.k1,p(0,-.5,0),0,0),L(new q(.035,.035,.8,5),x.b0,p(0,-1.05,.3,Math.PI/2),0,0),L(A(.3,.52,.3,.04),x.k0,p(0,-1.05,.72),0,0)]),Mp=(n,t)=>{const e=new eo(n,Gl,t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e};let Ui;function Zk(n){if(Ui)return Ui;const t=A5.length*sm,e=kl*2;Ui={body:Mp(Yk(),t+e),legs:Mp(Kk(),(t+e)*2),arms:Mp(jk(),e),n:t,w:e};const i=[];for(let o=0;o<e;o++){const[s,r,a]=N2(o);i.push(L(A(.8,.95,1.1,.06),x.k1,p(s+a*1.25,.47,r))),i.push(L(A(.62,.16,.8,.03),"#a5522a",p(s+a*1.25,1.03,r)))}return n.g.add(Ui.body,Ui.legs,Ui.arms,wt(i)),Ui}const N2=n=>{const t=n<kl?-1:1;return[t*qk,5-n%kl*3.6,t]},Bf=new pe,R5=new pe,hf=I();function m_(n,t,e,i,o,s){Bf.copy(p(t,e,i,0,o)),Ui.body.setMatrixAt(n,Bf);for(const r of[0,1])Ui.legs.setMatrixAt(n*2+r,R5.copy(Bf).multiply(p(r?.2:-.2,.92,0,(r?1:-1)*s)))}function Jk(n){const t=Math.floor(n/om),e=n/om-t,i=t+st(0,.7,e),o=Math.cos(i*Math.PI)*.46,s=Math.sin(st(0,.7,e)*Math.PI)*.07,r=p_*sm;let a=0;A5.forEach((l,u)=>{const f=u<3?-1:1;for(let h=0;h<sm;h++){const d=((f*i*$k+h*p_)%r+r)%r;m_(a++,l,s,Xk-r+d,f<0?Math.PI:0,o)}});const c=e<.78?W(-.75,-2.5,st(.08,.6,e)):W(-2.5,-.75,((e-.78)/.22)**2);for(let l=0;l<Ui.w;l++){const[u,f,h]=N2(l);m_(a++,u,0,f,h*Math.PI/2,0),hf.set(.52,1.8,.1),Ui.arms.setMatrixAt(l,R5.copy(Bf).multiply(p(hf.x,hf.y,hf.z,c)))}for(const l of[Ui.body,Ui.legs,Ui.arms])l.instanceMatrix.needsUpdate=!0}function Qk(){for(const n of[1,2,3,4,kl+2,kl+4]){const[t,e,i]=N2(n);Gn(I(t+i*1.2,1.2,e).add(on),5,"#ffb65a",3.5)}}const $o={day:new St("#7d6a52"),night:new St("#3b3027"),sunD:new St("#ffdcb4"),sunN:new St("#e0a068"),star:new St("#7fa8ff"),rim:new St("#ffcf96"),slate:new St("#8f9696"),dusk:new St("#cdb9a2")},C5=1.9,ki={stage:null,beat:-1,far:0,t:0};let qr=null;const No=(n,t,e)=>I(n,t,e).add(on),da=(n,t)=>re.aspect<1?t:n;function P5(n){for(const[t,e,,i]of T5)Math.random()<n*3.4&&Ae.emit({p:No(t,i,e),v:I(.9,3.4,.2),l:9,s0:2.4,s1:11,a:.6,c:"#2b231b",dr:.08})}function F2(){if(ki.stage=U2(),Zk(ki.stage),ki.stage.g.visible=!0,ki.beat=-1,ki.far=re.far,re.far=450,yo.visible=!1,Ae.L.length=0,qr)Ae.L.push(...qr.smoke);else for(let t=0;t<90;t++)P5(.1),Ae.up(.1);const n=(qr==null?void 0:qr.flow)??0;return qr=null,n}function k2(n=!1){qr=n?{smoke:[...Ae.L],flow:We.flow.value}:null,ki.stage.g.visible=!1,re.far=ki.far,yo.visible=!0,Ae.L.length=ba.L.length=0,Zl(0,E.time),qc(1,1),vt.fog.color.copy(Ir),vt.fog.near=Dh,vt.fog.far=Uh,We.fog.value.copy(Ir),We.flow.value=We.slit.value=0,We.glow.value=.12,We.star.value=1,qe.color.set("#ffdcb4"),qe.intensity=3.5,Qn.color.set("#cfc0ab"),Qn.intensity=2.1,l0.value.set("#ffcf96"),u0.value=.75,Yn.k.value=1}function z2(n,t=0,e=0){vt.fog.color.copy($o.night).lerp($o.day,n),vt.fog.near=W(14,26,e),vt.fog.far=W(92,112,e),We.fog.value.copy(vt.fog.color).multiplyScalar(W(1.5,1,n)),qe.color.copy($o.sunN).lerp($o.dusk,e).lerp($o.sunD,n).lerp($o.star,t),qe.intensity=W(W(1.5,2.3,e),3,n)+t*.6,Qn.color.set("#cfc0ab").lerp($o.slate,e).lerp($o.star,t*.6),Qn.intensity=W(W(1.5,2.5,e),1.9,n),l0.value.copy($o.rim).lerp($o.star,t),u0.value=W(.5,.75,n)+t*.5,Yn.k.value=0,ki.stage.glass.color.set("#ffa94d").multiplyScalar(W(1.7,.35,n))}function O2(n){We.slit.value=C5,We.glow.value=.85,We.star.value=.6,We.flow.value=n}function B2(n,t=!1){const e=Math.floor(ki.t/om);e!==ki.beat&&(ki.beat=e,t&&Qk(),n&&(Nt(74,.22,.42*n,"sine",36),ue(.07,1.6*n,420,1.2),Nt(e%2?560:620,.16,.05*n,"triangle")))}function H2(n){ki.t+=n,P5(n),Wk(ki.t),Jk(ki.t)}const cr={line:4.6,rise:7,end:9.6},g_=2.7;function tz(n,t){if(n<cr.line){const e=n/cr.line;t.p.copy(No(0,W(7.6,8.4,e),15)),t.f.copy(No(0,W(7.6,8.6,e),-14)),t.fov=da(46,62)}else{const e=(n-cr.line)/(cr.end-cr.line),i=st(cr.rise,cr.end,n);t.p.copy(No(-5.7,2.9+i*1.2,W(8.4,6,e))),t.f.copy(No(-7.2-i*2,4.4+i*9.5,-12)),t.fov=da(42,58)}}const ez={dur:cr.end,begin(){F2(),Ho("whole")},update(n,t,e){z2(n>g_*2.5?0:st(.2,.8,.5+.5*Math.cos(n/g_*Math.PI*2))),O2(.01+n*.03),H2(t),B2(1,!0),tz(n,e),M.st="walkto",M.v.set(0,0,0),M.p.copy(No(0,-60,-30))},end:()=>k2()},V2=["#5d4630","#6b5238","#4f3c2a"],nz=1.35,v_=3,L5=[1,1,2,2,2,2],uu=(n,t)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],G2=(n,t,e)=>n.map((i,o)=>W(i,t[o],e)),W2=(n,t)=>{const e=uu(n,t),i=Math.hypot(e[0],e[2]);return[-e[2]/i,0,e[0]/i]},sa=(n,t,e,i=0)=>[n[0]+t[0]*e,n[1]+i,n[2]+t[2]*e],iz=[[-16.4,12,-3.1,-14.6,-1.6],[-14.3,13.2,-19.1,-12.6,-17.6],[-10.6,17,-34.3,-12,-32.5],[14.5,17,-39.1,12.8,-37.6],[23.8,21.5,-46.3,23,-44.8],[8.1,26,-46.2,9.6,-45.2]],oz=(n,t,e,i)=>n.push(Ue(Pt(t,e,i,6),qs));function gl(n,t,e,i,o=.95,s=null){const r=W2(t,e),a=Math.hypot(...uu(t,e)),c=Math.max(1,Math.round(a/1.8)),l=(u,f)=>sa(G2(t,e,u),r,i*(oi+.08),f);gt(n,Pt(l(0,o),l(1,o),.05,5),x.b0),s&&oz(s,l(.02,o),l(.98,o),.066),gt(n,Pt(l(0,o*.5),l(1,o*.5),.03,4),x.r0);for(let u=0;u<=c;u++)gt(n,Pt(l(u/c,-.2),l(u/c,o),.045,5),x.r1)}function sz(n,t,e,i){const o=W2(t,e),s=uu(t,e),r=Math.hypot(s[0],s[2]),a=Math.atan2(s[0],s[2]),c=Math.round(r/.42);for(const l of[-1,1])gt(n,Pt(sa(t,o,l*oi,-.22),sa(e,o,l*oi,-.22),.16,4),x.k3),gl(n,t,e,l,l*o[2]>.5||l*o[0]>.5?.6:1,i);for(let l=0;l<c;l++){const u=G2(t,e,(l+.5)/c);gt(n,xe(oi*2,.1,.36),Ai([x.g1,x.k3,"#665848"]),p(u[0],u[1]-.07,u[2],0,a)),gt(n,xe(oi*2,.09,.05),x.b0,p(u[0]-s[0]/r*.18,u[1]-.05,u[2]-s[2]/r*.18,0,a)),(l<v_||l>=c-v_)&&i.push(Ue(xe(oi*2-.1,.03,.2),qs,p(u[0]-s[0]/r*.1,u[1]-.01,u[2]-s[2]/r*.1,0,a)))}}function rz(n,t,e){const i=W2(t,e),o=Math.max(2,Math.round(Math.hypot(...uu(t,e))/.3));for(let s=0;s<=o;s++){const r=G2(t,e,s/o);gt(n,Pt(sa(r,i,-oi,-.05),sa(r,i,oi,-.05),.07,4),s%3?x.k3:x.g1)}for(const s of[-1,0,1])gt(n,Pt(sa(t,i,s*oi,-.14),sa(e,i,s*oi,-.14),.1,4),x.k1)}function df(n,t,e,i,o=1.3,s=1.3){const r=[[-o,-s],[o,-s],[o,s],[-o,s]];r.forEach(([a,c],l)=>{const[u,f]=r[(l+1)%4];gt(n,Pt([t+a,0,i+c],[t+a,e-.1,i+c],.13,4),x.k3);for(let h=e-.4,d=0;h>2;h-=3,d++)gt(n,Pt([t+a,h,i+c],[t+u,h,i+f],.07,4),x.r0),d<5&&gt(n,Pt([t+a,h,i+c],[t+u,h-3,i+f],.045,4),x.r1)})}function az(n,t,e,i){const o=t[1]-.95,s=t[2];gt(n,Pt([t[0]-1,o,s],[e[0]+1,o,s],.85,16),x.r1);for(let r=t[0];r<=e[0];r+=3.5){gt(n,Ln(1.02,1.02,.3,16),x.b0,p(r,o,s,0,0,Math.PI/2));for(let a=0;a<8;a++){const c=a/8*Math.PI*2;gt(n,xe(.42,.12,.12),x.k1,p(r,o+Math.cos(c)*.94,s+Math.sin(c)*.94))}}for(let r=t[0]-.9;r<e[0]+1;r+=.44)gt(n,xe(.38,.1,oi*2+$e(-.1,.12)),Ai(V2),p(r,t[1]-.06,s+$e(-.04,.04),0,$e(-.03,.03)));for(const r of[t[0]-.7,e[0]+.7])i.push(Ue(xe(.62,.03,oi*2-.1),qs,p(r,t[1]+.005,s)));for(const r of[-1,1]){gl(n,t,e,r,r>0?.55:1,i);for(const a of[-1,1])gt(n,Pt([(e[0]-.4)*a,t[1]+(r>0?.5:3.6),s+r*1.3],[a*3,t[1]+.3,s+r*1.25],.04,4),x.k0)}for(const r of[-1,1])gt(n,Pt([(e[0]-.4)*r,t[1]-1,s-1.3],[(e[0]-.4)*r,t[1]+3.8,s-1.3],.13,6),x.k3)}function cz(n){const{x:t,y:e,z:i,deck:o}=Wn;for(let s=0;s<40;s++){const r=s/40*Math.PI*2;gt(n,xe(.7,.12,3.1),Ai(V2),p(t+Math.sin(r)*(o-1.6),e-.07-s%2*.02,i+Math.cos(r)*(o-1.6),0,r));const a=[t+Math.sin(r)*o,i+Math.cos(r)*o],c=(s+1)/40*Math.PI*2,l=[t+Math.sin(c)*o,i+Math.cos(c)*o];gt(n,Pt([a[0],e-.14,a[1]],[l[0],e-.14,l[1]],.16,4),x.k3),s%5===0&&gt(n,Pt([a[0],e-.2,a[1]],[t+Math.sin(r)*2.4,e-3.6,i+Math.cos(r)*2.4],.13,5),x.r0);const u=h=>h[0]<t-3.4&&Math.abs(h[1]-i+1.4)<3.2;if(u(a)||u(l))continue;const f=Math.cos(r)>.3?.55:1;gt(n,Pt([a[0],e+f,a[1]],[l[0],e+f,l[1]],.05,5),x.b0),s%2&&gt(n,Pt([a[0],e-.1,a[1]],[a[0],e+f,a[1]],.05,5),x.r1)}}function lz(n,t,[,e,i]){const o=lu(),s=Math.hypot(...uu(e,i))+.5,r=new Zt;for(const l of[-.78,0,.78])gt(o,xe(.74,.12,s),Ai(V2),p(l,-.06,-s/2+.2+$e(-.1,.1)));for(let l=.6;l<s;l+=1.4)gt(o,xe(oi*2,.1,.24),x.r0,p(0,-.16,-l));for(const l of[-1,1])gt(o,Ln(.14,.14,.4,8),x.b0,p(l*(oi+.1),0,0,0,0,Math.PI/2));r.add(wt(o.parts));const a=[[-.25,.7],[-s+.75,1]].map(([l,u])=>Ue(xe(oi*2-.06,.03,u),qs,p(0,.012,l))),c=wt(a,t);return c.castShadow=!1,r.add(c),r.position.set(...e),n.add(r),{o:r,down:Math.atan2(i[1]-e[1],e[2]-i[2]),t:0}}function uz(n,[,t]){const e=lu();for(let o=-1;o<=1;o+=.33)gt(e,Pt([0,0,o],[0,1.5,o],.05,5),x.r1);for(const o of[.1,.8,1.5])gt(e,Pt([0,o,-1.15],[0,o,1.15],.07,4),x.b0);gt(e,Ln(.36,.36,.1,12),x.b1,p(0,.8,0,0,0,Math.PI/2));const i=wt(e.parts);return i.position.set(...t),n.add(i),{o:i,y:t[1],t:0}}function fz(n,t){const e=[1,2].map(()=>({...Ql({worn:.46}),parts:[]})),i=iz.map(([s,r,a,c,l])=>({x:s,y:r,z:a,ry:0,to:[c,l]})),o={marks:e.map(s=>s.lit),posts:S2(i,{to:t}),plank:null,gate:null};au.forEach((s,r)=>{const{m:a,parts:c}=e[L5[r]-1];if(s.kind==="plank")o.plank=lz(t,a,s.pts);else if(s.kind==="pipe")az(n,s.pts[1],s.pts[2],c),o.gate=uz(t,s.pts);else for(let l=1;l<s.pts.length;l++){const u=s.pts[l-1],f=s.pts[l],h=Math.abs(u[1]-f[1])>.1,d=Object.values(ii).some(g=>Math.abs(f[0]-g.x)<=g.w&&Math.abs(f[2]-g.z)<=g.d&&f[1]===g.y);h?sz(n,u,f,c):!d&&f[0]!==13.4&&f[1]!==ii.b.y&&rz(n,u,f)}});for(const{m:s,parts:r}of e){const a=wt(r,s);a.castShadow=!1,t.add(a)}return df(n,23.6,21.5,-43.2,1.2,2.6),df(n,12.7,16.8,-41.5,1.1,1.1),df(n,9.6,26,-45.4,1.1,1.1),df(n,9.6,30,-53.8,1.1,1),gl(n,[23.7,21.5,-40.4],[23.7,21.5,-46.1],1),gl(n,[9.5,26,-46.1],[9.5,26,-43.9],1),gl(n,[9.5,30,-55.4],[9.5,30,-52.4],1),gt(n,xe(2.4,.16,2.4),Oi,p(12.6,16.86,-41.4)),cz(n),o}function hz(n,t,e){const i=n.plank,o=i.t;i.t=t[0]?i.t+e:0;const s=Math.min(1,i.t/.6)**2,r=i.t>.6?Math.abs(Math.sin((i.t-.6)*13))*.13*Math.exp(-(i.t-.6)*5):0;return i.o.rotation.x=W(nz,i.down,s)+r,n.gate.t=t[1]?n.gate.t+e:0,n.gate.o.position.y=n.gate.y-1.75*Math.min(1,n.gate.t/.5)**2,o<.6&&i.t>=.6}const dz=3.4,pf=.6,$2=[[-23.4,12,1.6],[-23.4,17,-32.2]],pz=11,mz=$2.map(n=>`vec3(${n.map(t=>t.toFixed(1)).join()})`),gz=zo.map(n=>`vec4(${[n.x,n.y,n.z,n.r].map(t=>t.toFixed(2)).join()})`),vz=[...new Set([...Object.values(ii).map(n=>n.y),Wn.y])].map(n=>`step(abs(vRoof.y-${n.toFixed(1)}),.09)`).join("+"),xz=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoof;`).replace("#include <project_vertex>",`#include <project_vertex>
vRoof=(modelMatrix*vec4(transformed,1.)).xyz-vec3(${on.x.toFixed(1)},${on.y.toFixed(1)},${on.z.toFixed(1)});`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRoof;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float pond=0.;{
        float flat_=smoothstep(.75,.95,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz))*min(1.,${vz});
        vec2 p=vRoof.xz;
        float wide=paintNoise(vec3(p*.42,vRoof.y*.3)),fine=paintNoise(vec3(p*2.6,3.)),grit=paintNoise(vec3(p*10.,5.));
        vec3 c=diffuseColor.rgb;
        c*=mix(1.12,.74,smoothstep(.45,.8,wide*.65+fine*.35)*flat_);
        c*=.9+.2*grit;
        vec4 st[3]=vec4[3](${gz.join()});
        for(int i=0;i<3;i++){
          float d=length(p-st[i].xz)-st[i].w,near=1.-smoothstep(1.5,3.,abs(vRoof.y-st[i].y));
          c*=mix(1.,.30,near*flat_*smoothstep(${dz.toFixed(1)},.0,d+(fine-.5)*1.8)*step(0.,d));
        }
        float w=paintNoise(vec3(p.x*.55+7.,p.y*.8,11.))*.8+fine*.2;
        float damp=smoothstep(${(pf-.26).toFixed(2)},${pf.toFixed(2)},w)*flat_;
        pond=smoothstep(${pf.toFixed(2)},${(pf+.06).toFixed(3)},w)*flat_;
        c*=mix(1.,.72,damp);
        diffuseColor.rgb=mix(c,vec3(.05,.045,.043),pond*.6);
        roughnessFactor=mix(mix(roughnessFactor,.5,damp),.5,pond);
      }`).replace("#include <opaque_fragment>",`{vec3 lp[2]=vec3[2](${mz.join()});
        for(int i=0;i<2;i++){
          vec3 to=lp[i]+vec3(.8,2.7,0.)-vRoof;
          float d=length(to),face=saturate(dot(normal,normalize((viewMatrix*vec4(to,0.)).xyz)));
          float fall=pow(1.-smoothstep(0.,${pz.toFixed(1)},d),1.5)*step(abs(vRoof.y-lp[i].y-1.),2.);
          outgoingLight+=(diffuseColor.rgb*5.5+pond*.05)*vec3(1.,.52,.19)*fall*(.2+.8*face);
        }}
      outgoingLight+=pond*fogColor*(.25+1.5*pow(paintNoise(vec3(vRoof.x*.5,vRoof.z*.9,2.)),2.));
#include <opaque_fragment>`)},_z=In({each:{key:"roof",patch:xz}}),Mz=["#4c4a48","#494745","#504d4a","#464442"],yz=.02,x_=20,rm=(n,t)=>au.some(({pts:e})=>e.some((i,o)=>{if(!o)return!1;const s=e[o-1],r=i[0]-s[0],a=i[2]-s[2],c=Qt(((n-s[0])*r+(t-s[2])*a)/(r*r+a*a),0,1);return Math.hypot(n-s[0]-r*c,t-s[2]-a*c)<oi+.35}));function wz(n,t){const{x:e,z:i,w:o,d:s,y:r}=t,a=Math.round(o*2/1.6),c=Math.round(s*2/2.1);for(let u=0;u<a;u++)for(let f=0;f<c;f++)gt(n,xe(o*2/a-.05,.1,s*2/c+.1),$e()<.06?x.r1:Ai(Mz),p(e-o+(u+.5)*o*2/a,r-yz+$e(-.008,.008),i-s+(f+.5)*s*2/c,.012));const l=(u,f,h,d,g)=>{const _=Math.round(Math.hypot(h-u,d-f)),m=w=>[u+(h-u)*w/_,f+(d-f)*w/_],v=Math.atan2(h-u,d-f);for(let w=0;w<_;w++){const[S,y]=m(w+.5);if(rm(S,y)||(gt(n,xe(.5,.42,.97),Ai(cu),p(S,r+.2,y,0,v)),gt(n,xe(.66,.1,1),x.k3,p(S,r+.44,y,0,v)),!g))continue;const[H,P]=m(w),[U,F]=m(w+1);gt(n,Pt([H,r+1.15,P],[U,r+1.15,F],.055,5),x.b0),gt(n,Pt([H,r+.8,P],[U,r+.8,F],.035,4),x.r0),w%2===0&&gt(n,Pt([H,r+.3,P],[H,r+1.15,P],.055,5),x.r1)}};l(e-o,i-s,e+o,i-s,!0),l(e-o,i-s,e-o,i+s,!0),l(e+o,i-s,e+o,i+s,e>0),l(e-o,i+s,e+o,i+s,!1)}function Sz(n){const[t,e,i]=Ek;E5(n,t.x,ii.b.y,t.z,1.05),nm(n,e.x,ii.a.y,e.z,1.5),nm(n,i.x,ii.d.y,i.z,1.9),gt(n,Ln(1.15,1.2,.3,14),Oi,p(i.x,ii.d.y+.1,i.z));for(const o of Object.values(ii)){const s=o.z-o.d-.33,r=o.y+.62,a=o.x+o.w-.4,c=u=>gt(n,Ln(.25,.25,.22,8),x.b0,p(u,r,s,0,0,Math.PI/2));for(let u=o.x-o.w+1;u<o.x+o.w;u+=2.6)rm(u,s)||c(u);let l=null;for(let u=a-o.w*2+.8;u<=a+.01;u+=.1)if(!(rm(u,s)||u>a-.05))l??(l=u);else if(l!==null){gt(n,Pt([l,r,s],[u,r,s],.17,8),x.r1);for(const h of[l,u])c(h);l=null}}}function bz(n,[t,e,i]){gt(n,Ln(.07,.1,3.2,6),Oi,p(t,e+1.6,i)),gt(n,xe(.9,.08,.08),Oi,p(t+.4,e+3.15,i)),gt(n,Ln(.07,.36,.3,8),x.b0,p(t+.8,e+2.95,i))}const Ez=new en({color:new St("#ffb04e").multiplyScalar(1.5)});function Tz(n){for(const[t,e,i]of $2){const o=new Gt(new wn(.15,8,6),Ez);o.position.set(t+.8,e+2.78,i),n.add(o)}}function Az(n,{x:t,y:e,z:i,r:o,h:s}){for(let a=0;a*.26<s-.3;a++){const c=Math.round(o*Math.PI*2/.62);for(let l=0;l<c;l++){const u=(l+a%2/2)/c*Math.PI*2;gt(n,xe(.56,.26-.04,.3),Ai(["#a4583a","#93492f","#b0684a","#8a4a33"]),p(t+Math.sin(u)*(o-.12),e+(a+.5)*.26,i+Math.cos(u)*(o-.12),0,u))}}gt(n,Pn([[o+.16,0],[o+.1,.24],[o-.06,.26]],24),Oi,p(t,e,i)),s>1.5&&gt(n,Ln(o+.08,o+.08,.16,24),x.k3,p(t,e+s*.5,i)),gt(n,Pn([[o-.02,s-.32],[o+.15,s-.26],[o+.15,s],[o*.72,s],[o*.7,s-.9],[0,s-.9]],24),x.b1,p(t,e,i)),gt(n,Ln(o*.71,o*.71,.04,20),"#080604",p(t,e+s-.12,i))}function Rz(n,{x:t,y:e,z:i,r:o,h:s,n:r}){const a=[];for(let c=0;c<r;c++){const l=lu();for(let f=0;f<x_;f++){const h=(f+c/r+$e(-.2,.2))/x_*Math.PI*2,d=f%3===0,g=d?o*.92:o+.06,_=$e(.75,1.15);gt(l,new Ph(.34,0),Ai(["#0f0c0a","#16120e","#1b1612"]),p(Math.sin(h)*g,d?s:$e(.15,s-.1),Math.cos(h)*g,0,h,0,d?I(_*1.3,_*.45,_*1.2):I(_*1.3,_*1.1,_*.45)))}const u=wt(l.parts);u.position.set(t,e,i),n.add(u),a.push({o:u,t:-1})}return a}function Cz(n,{x:t,y:e,z:i,r:o,h:s}){const{m:r,lit:a}=Ql({worn:.42}),c=wt([Ue(Pn([[o+.17,s-.3],[o+.17,s+.015],[o*.86,s+.015]],28),qs)],r);return c.position.set(t,e,i),c.castShadow=!1,n.add(c),a}let ts;function I5(n){if(ts)return ts;const t=new Zt,e=lu();for(const a of Object.values(ii))wz(e,a);Sz(e),$2.forEach(a=>bz(e,a)),Tz(t),zo.forEach(a=>Az(e,a));const i=fz(e,t),o=zo.map(a=>Rz(t,a)),s=zo.map(a=>Cz(t,a)),r=wt(e.parts,_z);return n.g.add(r),I2.mesh(n.g),t.add(r),n.g.add(t),ts={g:t,ways:i,dirt:o,rings:s}}const Pz=()=>ts.dirt.flat().forEach(n=>(n.t=-1,n.o.visible=!0,n.o.scale.setScalar(1),n.o.position.y=n.y??(n.y=n.o.position.y))),Lz=(n,t)=>ts.dirt[n][t].t=0,Iz=.1,Dz=0,Uz=.28;function D5(n,t,e,i){const o=.92+.08*Math.sin(n*2.2),s=r=>r===e?o:e<0||r<e?Dz:Iz;qh.value=n,ts.rings.forEach((r,a)=>r.value=s(a)),ts.ways.marks.forEach((r,a)=>r.value=s(a+1)),L5.forEach((r,a)=>ts.ways.posts.set(a,r===e?o:0));for(const r of ts.dirt.flat()){if(r.t<0||!r.o.visible)continue;r.t+=t;const a=Qt(r.t/Uz,0,1);r.o.scale.set(1+a*.22,1-a*.55,1+a*.22),r.o.position.y=r.y-a*a*.5,a===1&&(r.o.visible=!1)}return hz(ts.ways,i,t)}const rc=.3,Pc=1.5,X2=90,Nz=.34,Fz=.13,__=.12,kz=.42,U5=1.24,zz=.2,Oz=.13,de={o:null,t:9,side:1,tilt:1.3,lean:0,bits:null,list:[],next:0};function Bz(){if(de.o)return;const n=[L(Pt([0,-.7,0],[0,Pc,0],.045,6),"#7a5a38",null,0,0),L(new q(.1,.1,.3,8),x.b1,p(0,Pc,0),0,0)];for(let t=0;t<5;t++)for(let e=0;e<12;e++){const i=(e+t/2)/12*Math.PI*2,o=.52-Math.abs(t-2)*.07,s=Pc+(t-2)*.11;n.push(L(Pt([0,s,0],[Math.sin(i)*o,s+(t-2)*.04,Math.cos(i)*o],.028,3),e%2?"#93836b":x.s,null,0,0))}de.o=wt(n),Ht.add(de.o),de.bits=new eo(new km(.13),new wa({color:"#17120e",roughness:.95}),X2),de.bits.frustumCulled=!1,Ht.parent.parent.add(de.bits)}function N5(n){Bz(),de.o.visible=de.bits.visible=!0,!n&&(de.list.length=0,de.t=9)}function F5(){Ht.rotation.x-=de.lean,de.lean=0,de.o.visible=de.bits.visible=!1}function M_(n=.1){de.t=0,de.side*=-1,de.tilt=Math.acos(Qt((n+kz)/Ht.scale.y-U5,-Pc,Pc)/Pc)}function Hz(n,t){for(let e=0;e<t;e++)de.list[de.next++%X2]={p:n.clone().add(dn(.7)),v:dn(3).add(I(0,3.6,0)),r:dn(3),t:0}}const k0=I(),mf=I(),Z0=new Vn,yp=new Vn,J0=new $n,y_=new pe,Vz=I();function Gz(n,t,e){const i=Qt(Math.hypot(M.v.x,M.v.z)/9.4,0,1),o=Math.max(t,1-st(rc+__,rc+__+.3,de.t)),s=-Math.cos(Math.min(de.t,rc)/rc*Math.PI*2)*(1-t),r=Math.sin(de.t*4.2)*t,a=s*Nz+r*.1;k0.set(W(.66,.2+de.side*Fz*(1-t),o),W(1.2,U5,o),W(.18,.42+a,o)),J0.set(W(-.5*i-.12,de.tilt,o),0,W(-.25,0,o),"YXZ"),k0.lerp(mf.set(.58,.98,.16),e),J0.x=W(J0.x,2.75,e),de.lean=o*(1-t)*(zz+Oz*s),Ht.rotation.x+=de.lean,Wh(),yp.copy(Ht.quaternion).invert(),mf.copy(k0).multiply(Ht.scale).sub(Ht.position).applyQuaternion(yp).divide(Ht.scale),k0.lerp(mf,o*(1-e)),Z0.setFromEuler(J0),Z0.slerp(yp.multiply(Z0),o*(1-e));const c=1-Math.exp(-(de.t<rc?45:14)*n);de.o.position.lerp(k0,c),de.o.quaternion.slerp(Z0,c),di.position.copy(de.o.position),di.quaternion.copy(de.o.quaternion),os.position.lerp(mf.set(0,.5,0).applyQuaternion(de.o.quaternion).add(de.o.position),o),os.quaternion.slerp(de.o.quaternion,o),nu()}function k5(n,t=0,e=0){de.t+=n,Ht.rotation.x-=de.lean,de.lean=0,no(0,()=>de.o.visible&&Gz(n,t,e));for(let i=0;i<X2;i++){const o=de.list[i];if(!o||o.t>1.6){de.bits.setMatrixAt(i,y_.makeScale(0,0,0));continue}o.t+=n,o.v.y-=17*n,o.p.addScaledVector(o.v,n);const s=Fl(o.p.x-on.x,o.p.z-on.z);s.d<0&&o.p.y<s.y+.06&&o.p.y>s.y-1&&(o.p.y=s.y+.06,o.v.multiplyScalar(.55).setY(Math.abs(o.v.y)*.25));const r=1-Qt((o.t-1.1)/.5,0,1);de.bits.setMatrixAt(i,y_.compose(o.p,Z0.setFromEuler(J0.set(o.r.x*o.t,o.r.y*o.t,o.r.z)),Vz.setScalar(r)))}de.bits.instanceMatrix.needsUpdate=!0}const ra=(n,t,e)=>No(Wn.x+n,Wn.y+t,Wn.z+e),z5=()=>ra(-2.62,0,.7),jh=()=>({cam:ra(.2,3.4,11.5),look:ra(-.6,3.1,0),fov:da(48,62)}),O5=.3,Wz=.72,q2=2.7,$z=1.25,wp=1.7,Hf=2.8,Vt={t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,from:null,cam:I(),hint:!1,on:!1},zl=I(),Xz=n=>No(zo[n].x,zo[n].y,zo[n].z);function wh(){const n=zo[Vt.goal];return n?Math.hypot(M.p.x-on.x-n.x,M.p.z-on.z-n.z)-n.r:99}function qz(){if(Vt.cool>0||Vt.out>=0)return;Vt.cool=rc;const n=zo[Vt.goal];if(wh()>q2)return M_(),ue(.12,.7,900,1);const t=Xz(Vt.goal);M.yaw=Math.atan2(t.x-M.p.x,t.z-M.p.z),Vt.step=Math.max(0,wh()-$z),M.v.set(0,0,0),M_(n.h),Lz(Vt.goal,Vt.n),Vt.n++;const e=t.clone().add(I(Math.sin(M.yaw+Math.PI)*n.r,n.h,Math.cos(M.yaw+Math.PI)*n.r));gn(e,9,2.8,{c:"#15110d",a:.95,s0:1,s1:2.6,l:.8}),gn(e,7,3.4,{c:"#8a7660",a:.75,s0:.7,s1:2.2,l:.7}),Hz(e,14),Gn(e,3,"#ffb65a",4),E.shake=Math.max(E.shake,.14);const i=Vt.n/n.n;ue(.16,3.4,700+i*900,.8),ue(.07,2.2,2600,1.2),Nt(150+i*130,.12,.2,"triangle",90+i*90),Vt.n>=n.n&&Yz(t,n)}function Yz(n,t){i0[Vt.goal]=!0,Vt.n=0,Vt.goal++,Vt.peek=0,Ea();const e=n.setY(n.y+t.h);for(let i=0;i<26;i++)Ae.emit({p:e.clone().add(I((Math.random()-.5)*t.r,0,(Math.random()-.5)*t.r)),v:I((Math.random()-.5)*2.4,7+Math.random()*8,(Math.random()-.5)*2.4),l:1.4+Math.random(),s0:.8,s1:4,a:.55,c:i%3?"#8d7d68":"#1a1511",dr:1.6});Gn(e,16,"#ffb65a",7),E.shake=.4,gi(.8),c2(.9,.5),[330,494,659].forEach((i,o)=>Nt(i,.9,.07,"triangle",i,o*.07)),Vt.goal===2&&ke(.7),Vt.goal===zo.length&&(Vt.out=0,Vt.from=M.p.clone())}function Kz(n){Vt.out+=n,M.st="walkto";const t=No(Wn.x,Wn.y,Wn.z),e=Vt.from.clone().sub(t),i=z5(),o=i.clone().sub(t),s=Math.atan2(e.x,e.z),r=ma(Math.atan2(o.x,o.z)-s),a=st(.45,.6+Math.min(1.5,.4+Math.abs(r)*.45),Vt.out),c=W(Math.hypot(e.x,e.z),Math.hypot(o.x,o.z),a);zl.copy(M.p),M.p.set(t.x+Math.sin(s+r*a)*c,t.y,t.z+Math.cos(s+r*a)*c),n&&M.v.copy(M.p).sub(zl).divideScalar(n).setY(0);const{cam:l}=jh();M.v.length()>.8&&Vt.out<2?M.yaw=Ti(M.yaw,Math.atan2(M.v.x,M.v.z),14,n):M.yaw=Ti(M.yaw,Math.PI/2+Math.atan2(l.x-i.x,l.z-i.z),9,n)}function jz(n,t){var c;const e=st(ii.c.y,Wn.y,M.p.y),i=st(.15,.6,Vt.peek)*(1-st(wp-.5,wp,Vt.peek)),o=Vt.goal&&((c=au[Vt.goal===1?0:2])==null?void 0:c.pts[2]);Vt.close=ne(Vt.close,Vt.t<.8||wh()<q2+.6&&Vt.peek>wp?1:0,2.6,n);const s=I(M.p.x+M.v.x*.22,M.p.y+1.4,M.p.z+M.v.z*.22-2.2);if(o&&i&&Vt.goal<3&&s.lerp(No(o[0]*(Vt.goal===2?.1:1),o[1],o[2]),i*.55),n?Vt.cam.set(ne(Vt.cam.x,s.x,4.5,n),ne(Vt.cam.y,s.y,4.5,n),ne(Vt.cam.z,s.z,4.5,n)):Vt.cam.copy(s),t.f.copy(Vt.cam),t.p.copy(Vt.cam).add(pc(W(da(23,34),da(15.5,24),Vt.close)+i*6,W(.68,.5,e),O5)),t.fov=da(36,46),Vt.out<0)return;const r=st(.7,Hf,Vt.out),a=jh();t.p.lerp(a.cam,r),t.f.lerp(a.look,r),t.fov=W(t.fov,a.fov,r)}function Zz(n){if(Vt.step<.02||Vt.out>=0)return;const t=Vt.step*(1-Math.exp(-14*n));Vt.step-=t,M.p.x+=Math.sin(M.yaw)*t,M.p.z+=Math.cos(M.yaw)*t}const Jz={yaw:O5,act:qz,bound:(n,t)=>Ck(n.lerpVectors(zl,n,Wz),t)};addEventListener("keydown",n=>{Vt.on&&!n.repeat&&["KeyJ","KeyZ","KeyX"].includes(n.code)&&tu()});const Qz={play:!0,dur:1/0,begin(){F2(),Ho("whole"),I5(U2()),Pz(),N5(),Pk(M.p),Object.assign(Vt,{t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,hint:!1,on:!0}),M.yaw=-2.4,M.v.set(0,0,0),M.st="idle",M.down=0,E.atk=E.dod=0,E.area=Jz,zl.copy(M.p)},update(n,t,e){Vt.t=n,Vt.cool-=t,Vt.peek+=t,z2(0,0,1),O2(.3+Math.min(.7,n*.008)),H2(t),B2(.4),D5(n,t,Vt.goal,i0)&&(gi(.7),E.shake=Math.max(E.shake,.25),gn(No(...au[0].pts[2]),10,2,{s1:2.2})),n>.6&&Tc("move",6),!Vt.hint&&wh()<q2+.6&&Vt.out<0&&(Vt.hint=!0,Tc("attack",6)),Zz(t),Vt.out>=0&&Kz(t),k5(t,Qt(st(1.9,Hf,Vt.out),0,1)),jz(t,e),zl.copy(M.p)},done:()=>Vt.out>Hf,end(){Vt.on=!1,E.area=null,E.atk=E.dod=0,Ea(),F5(),Bn.rotation.x=0,k2(Vt.out>Hf)}},jn={rift:1.4,shut:6.2,end:10.2},tO=.5,eO=1.3,nO=2.05,iO=.95,gf=.35,oO=[2.6,5.6],B5={flow:0};function sO(n){const t=ca+iO,[e,i]=oO;return n<e?W(B5.flow,t-gf,1-(1-n/e)**2.2):n<i?t+W(-gf,gf,(n-e)/(i-e)):W(t+gf,ca+C5+2.6,st(i,jn.shut+2,n))}function rO(n,t){Zl(.55*st(0,jn.rift,n)*(1-.7*st(jn.shut,jn.shut+2,n)),E.time);const e=i=>n>=i&&n-t<i;e(jn.rift-.2)&&qc(0,.9),e(jn.shut+.6)&&qc(1,3),[220,330,415,554,659].forEach((i,o)=>{e(jn.rift+.7+o*.62)&&Nt(i,4.2-o*.4,.075,o?"sine":"triangle")})}function aO(n,t){M.st="walkto",M.v.set(0,0,0),M.p.copy(z5());const e=jn.rift+tO,i=st(e+.3,e+eO,n),{cam:o}=jh();n<e+.4?M.yaw=Ti(M.yaw,Math.PI/2+Math.atan2(o.x-M.p.x,o.z-M.p.z),9,t):M.yaw=Ti(M.yaw,nO,3,t),Bn.rotation.x=W(.24,-.62,i);const s=st(e-.15,e+.5,n);k5(t,1-s,s)}function cO(n,t){const e=jh(),i=st(0,jn.rift+1.6,n),o=st(jn.shut,jn.end+1,n);t.p.copy(e.cam).lerp(ra(.2,1.7,10.4),i).lerp(ra(1.6,3.4,19),o),t.f.copy(e.look).lerp(ra(-.4,5.2,0),i).lerp(ra(0,5.6,0),o),t.fov=W(e.fov,da(56,70),i)}const lO={dur:jn.end,cut:!0,begin(){B5.flow=F2(),Ho("whole"),I5(U2()),i0.fill(!0),N5(!0)},update(n,t,e){z2(0,st(jn.rift,jn.rift+1.6,n)*(1-st(jn.shut-1,jn.shut+.6,n)),1),O2(sO(n)),H2(t),B2(n<jn.rift?.4:n<jn.shut+1.2?0:.28),rO(n,t),D5(n,t,-1,i0),aO(n,t),cO(n,e)},end(){F5(),Bn.rotation.x=0,k2()}},H5=.9,uO=1.6,V5=2.3,G5=4.3,vf=4.9,am=5.4,Zh=6.9,Mc=7.7,fO=9.9,Hs=10.5,Ol=11.1,hO=11.6,xo=12.3,w_=12.85,S_=13.6,z0=13.7,Y2=15,Sp=15.2,Vf=16.3,Q0=17.7,W5=20.4,K2=.09,Be={now:0,prev:-1},dO=n=>{Be.prev=n===0?-1:Be.now,Be.now=n},ho=n=>Be.prev<n&&Be.now>=n,An=(n,t)=>st(n,n+t,Be.now),xf=[{at:0,a:[1.4,3.4,13.5,0,5,-6,44],b:[1,2.8,9.5,0,3.9,-6,44]},{at:H5-.3,a:[.7,2,6.2,.1,2.6,0,40],b:[.6,1.7,5.6,.1,2.9,0,40]},{at:V5+.75,a:[1.9,.9,3.7,-.4,5.2,-1.6,56],b:[1.9,.9,3.7,-.4,6.4,-2.2,56]},{at:G5-.2,a:[-1.9,2.7,3.7,1.2,2.55,0,38],b:[-2,2.7,3.9,1.2,2.5,0,38]},{at:am-.15,a:[.6,7.4,11,0,1.6,-2.4,46],b:[.4,6.6,9.4,0,1.8,-2,46]},{at:Mc-.1,a:[1.7,1.1,4.8,.9,2.3,-4,46],b:[1.7,.9,4.3,.9,2.7,-4,46]},{at:Hs-.45,a:[-8.6,1.7,-.4,5,2.5,-.8,40],b:[-8,1.6,-.3,5,2.5,-.7,40]},{at:xo+K2,a:[1.1,.42,6.4,.3,1,-3,42],b:[1.1,.42,6.1,.3,.9,-3,42]},{at:Y2,a:[2.6,.7,4.8,0,15,-5,52],b:[2.6,.7,4.8,0,12,-4,52]},{at:Vf,a:[3.6,5,-1.6,-.2,.4,.5,40],b:[4,6.2,-1.9,-.2,.4,.5,40]},{at:Q0-.35,a:[1.5,2.5,.2,0,.6,1.35,34],b:[.95,2.05,.45,0,.62,1.4,32]}];function pO(n){var u;let t=xf.length-1;for(;xf[t].at>Be.now;)t--;const{at:e,a:i,b:o}=xf[t],s=((u=xf[t+1])==null?void 0:u.at)??W5,r=st(e,s,Be.now),a=i.map((f,h)=>W(f,o[h],r)),c=e>=Y2?I(0,0,4):ko;n.p.set(a[0],a[1],a[2]).add(c),n.f.set(a[3],a[4],a[5]).add(c);const l=Math.max(1,1.3/re.aspect);n.fov=Math.min(95,2*Yf.radToDeg(Math.atan(Math.tan(Yf.degToRad(a[6]/2))*l)))}const mO=34,gO=.4,j2=yo.intensity,Ma=I(0,0,4);function $5(n=0){M.st="sleep",M.down=1,M.v.set(0,0,0),M.yaw=Math.PI+Fe,M.p.copy(Ma).setY(mO*(1-(1-n)**2)+gO),Ei.rotation.x=1.42+2.4*n,Ei.rotation.z=1.9*n+.12}const X5=()=>{Wc.forEach((n,t)=>n.rotation.x=t?-.5:.1),ql.forEach((n,t)=>n.rotation.x=t?.9:.15),Bn.rotation.x=0};function vO(){$5(1-Qt((Be.now-Sp)/(Vf-Sp),0,1)),ho(Sp)&&ue(1.1,1.8,500,.6),ho(Vf)&&(gi(1.6),ke(.5),E.shake=.9,gn(Ma.clone().setY(.3),16,3.4),Gn(Ma.clone().setY(.6),16)),ho(Vf+.35)&&ke(1.1);const n=Be.now-Q0,t=Be.now<Q0?1:n<.12||n>.3&&n<.4?.35:W(.8,0,st(.4,2.1,n));ho(Q0)&&Nt(330,.12,.05,"triangle",180),ho(Q0+.4)&&Nt(262,1.9,.08,"sine",58),no(0,()=>{E.mode==="open"&&(X5(),ls.lit(t),ls.openTo(1),yo.intensity=j2*t)})}function q5(){Ei.rotation.set(0,0,0),M.p.copy(Ma),M.v.set(0,0,0),M.yaw=Math.PI+Fe,M.st="sleep",M.walk=0,yo.intensity=j2,yy(9)}const cm="#14110e",Ys="#5e3420",qo=5.4,Qr=3.5,yc=5,hn=(n,t=0)=>{const e=Math.sin(n*91.7+t*47.3)*43758.5453;return e-Math.floor(e)},b_=(n,t,e)=>{const i=new vi;return i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(n/2,t*.18),i.lineTo(-n/2,t),new Ri(i,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)},lm=(n,t)=>{const e=new vi;return e.moveTo(-n/2,-t/2),e.lineTo(n/2,-t/2),e.lineTo(n/2,t/2-n/2),e.absarc(0,t/2-n/2,n/2,0,Math.PI),e},E_=(n,t,e)=>{const i=lm(n+e*2,t+e*2);return i.holes.push(lm(n,t)),new Ri(i,{depth:.2,curveSegments:7,bevelEnabled:!1})};function xO(n){const{put:t,lit:e}=n,i=(a,c,l,u,f,h)=>{const d=h?new Lh(lm(l,u),7):new He(l,u);f?e(d,p(a,c,.03)):t(d,cm,p(a,c,.03))};return{win:(a,c,l,u,f,h)=>{const d=hn(f,7)<.2,g=hn(f,3)<.5?x.k3:x.k2;if(i(a,c,l,u,d,h),h)t(E_(l,u,.15),g,p(a,c,0));else{for(const _ of[-1,1])t(A(.15,u+.3,.2,.03),g,p(a+_*(l/2+.06),c,.1));t(A(l+.5,.2,.34,.04),g,p(a,c+u/2+.12,.13)),t(A(l+.25,.1,.46,.03),x.k0,p(a,c+u/2+.27,.16))}t(A(l+.55,.14,.44,.03),x.k3,p(a,c-u/2-.1,.18));for(const _ of[-1,1])t(A(.12,.26,.26,.03),x.k1,p(a+_*l*.4,c-u/2-.28,.1));t(new Pe(.05,u,.06),x.k0,p(a,c,.07));for(const _ of[-.18,.16])t(new Pe(l,.045,.06),x.k0,p(a,c+_*u,.07));if(!h&&hn(f,5)<.4)for(const _ of[-1,1]){const m=.25+hn(f,8+_)*.8,v=p(a+_*(l/2+.12),c,.2,0,-_*m,hn(f,11)<.3&&_>0?.09:0);for(let w=0;w<6;w++)t(A(l/2,u/6-.03,.05,.01),Ys,v.clone().multiply(p(_*l/4,(w-2.5)*(u/6),0)))}},shutter:(a,c)=>{t(new He(a,3.6),cm,p(0,1.8,.03)),c&&e(new He(a-.3,c),p(0,c/2+.05,.05));for(let l=c+.15;l<3.6;l+=.3)t(A(a,.27,.12,.05),l%.6<.3?x.k2:"#4b4036",p(0,l,.12));t(new q(.34,.34,a+.3,8),x.k3,p(0,3.85,.22,0,0,Math.PI/2));for(const l of[-1,1])t(A(.24,4.1,.34,.04),x.k1,p(l*(a/2+.1),2.05,.16))},door:a=>{i(a,1.75,1.2,2.5,!1,!0),t(E_(1.2,2.5,.2),x.k3,p(a,1.75,0));for(const c of[-.42,-.14,.14,.42])t(A(.25,2.2,.08,.02),Ys,p(a+c,1.6,.08));for(const c of[.95,2.1])t(A(1.15,.13,.06,.02),x.k0,p(a,c,.14));t(new wn(.07,6,5),x.b1,p(a+.38,1.55,.2));for(let c=0;c<3;c++)t(A(1.9-c*.2,.17,1-c*.3,.03),x.g1,p(a,.08+c*.15,.5-c*.15))}}}function _O(n){const{put:t,lit:e}=n;return{awning:(r,a,c,l)=>{const f=c/7;for(let h=0;h<7;h++){const d=r-c/2+f*(h+.5),g=h%2?"#6e5c45":Ys;t(A(f*.98,.06,1.5,.02),g,p(d,a,.72,.42)),t(A(f*.92,.3+hn(l,h)*.12,.04,.01),g,p(d,a-.46,1.4))}for(const h of[-1,1])t(new Pe(.05,.05,1.35),x.k0,p(r+h*c*.46,a-.38,.68)),t(new Pe(.05,.05,1.1),x.k0,p(r+h*c*.46,a-.78,.5,-.8))},sign:(r,a,c)=>{t(new Pe(.07,.07,1.5),x.k0,p(r,a+.75,.75)),t(new Pe(.05,.05,1.3),x.k0,p(r,a+1.1,.55,.6));for(const u of[.55,1.25])t(new Pe(.03,.3,.03),x.k0,p(r,a+.6,u));const l=p(r,a,.9,0,Math.PI/2);if(c){t(Ym(.44,.27,.12,12),x.b0,l);for(let u=0;u<8;u++){const f=u*Math.PI/4;t(A(.17,.17,.12,.02),x.b0,l.clone().multiply(p(Math.cos(f)*.5,Math.sin(f)*.5,0,0,0,f)))}}else{for(const u of[-1,1])t(A(1,.1,.12,.02),x.b0,l.clone().multiply(p(0,u*.45,0))),t(A(.1,1,.12,.02),x.b0,l.clone().multiply(p(u*.45,0,0)));t(A(.82,.82,.05,.01),Ys,l)}},lamp:(r,a)=>{t(new Pe(.06,.06,.7),x.k0,p(r,a,.35)),t(new q(.07,.3,.24,8),x.k3,p(r,a-.1,.7)),e(new wn(.1,7,5),p(r,a-.24,.7))}}}function MO(n){const{put:t}=n;return{down:(r,a,c,l)=>{t(new q(c,c,a,7),l,p(r,a/2,.36));for(let u=1.4;u<a;u+=2.3)t(new q(c*1.35,c*1.35,.18,7),x.k3,p(r,u,.36)),t(A(c*3.4,.09,.3,.02),x.k0,p(r,u+.5,.18))},across:(r,a,c,l,u=.4)=>{t(rn(c,a,7),l,p(0,r,u,0,0,Math.PI/2));for(const f of[-1,1])t(A(.1,c*3,.5,.02),x.k0,p(f*a*.32,r-c*.4,.2))},valve:(r,a)=>{t(new Ve(.26,.045,5,12),Ys,p(r,a,.78));for(const c of[0,1.05,2.1])t(new Pe(.5,.04,.04),Ys,p(r,a,.78,0,0,c));t(new q(.06,.06,.4,6),x.b0,p(r,a,.6,Math.PI/2))},stairs:(r,a)=>{for(let c=0;c<a;c++){const l=qo+.35+c*Qr,u=c%2?-1:1;t(A(r,.1,1.15,.02),x.k0,p(0,l,.72));for(let d=0;d<=6;d++)t(new Pe(.045,.95,.045),x.k0,p((d/6-.5)*r,l+.5,1.26));for(const d of[.55,.98])t(new Pe(r,.05,.05),x.k1,p(0,l+d,1.26));for(const d of[-1,1])t(new Pe(.07,.07,1.4),x.k0,p(d*r*.42,l-.5,.55,-.85));if(c===a-1)continue;const f=Math.hypot(r*.75,Qr),h=Math.atan2(Qr,r*.75)*u;for(const d of[.55,1.15])t(A(f,.14,.05,.01),x.k1,p(0,l+Qr/2,d,0,0,h));for(let d=1;d<9;d++)t(new Pe(.26,.04,.6),x.k2,p((d/9-.5)*r*.75*u,l+d/9*Qr,.85))}}}}function yO(n,t,e,i){n(A(t+.1,.35,.5,.05),x.k3,p(0,e-.5,.15));for(let r=-t/2+.35;r<t/2;r+=.62)n(A(.24,.42,.52,.04),x.k1,p(r,e-.12,.28));n(A(t+.3,.24,yc+1,.05),x.k2,p(0,e+.2,-2.1)),n(A(t+.5,.14,yc+1.3,.04),x.k0,p(0,e+.38,-2.05));const o=i%4;if(o===0)for(const r of[-1,0,1])n(b_(t/3,1.9,yc-.4),x.r0,p(r*t/3,e+.4,-2.5));else if(o===1){n(new q(1.35,1.35,2.3,11),Ys,p(.4,e+2.5,-1.9)),n(new Vo(1.55,.8,11),x.k1,p(.4,e+4.05,-1.9));for(const r of[1.7,2.5,3.3])n(new q(1.4,1.4,.09,11),x.k0,p(.4,e+r,-1.9));for(const[r,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n(new Pe(.13,1.1,.13),x.k0,p(.4+r*.85,e+.85,-1.9+a*.85))}else if(o===2)n(b_(yc,2.6,t),x.k1,p(0,e+.4,-2.5,0,-Math.PI/2)),n(A(1.1,1.3,.9,.05),x.k2,p(-.9,e+1.5,-.9)),n(new He(.7,.8),cm,p(-.9,e+1.5,-.43));else for(let r=-t/2+.5;r<t/2;r+=1.1)hn(i,r)>.2&&n(A(.7,.5+hn(i,r+1)*.4,.3,.05),x.k3,p(r,e+.75,.2));const s=(hn(i,21)-.5)*t*.6;n(A(.9,3.4,.8,.06),x.r0,p(s,e+1.9,-3.4)),n(A(1.1,.24,1,.04),x.k0,p(s,e+3.6,-3.4));for(const r of[-.22,.22])n(Pn([[.13,0],[.17,.7],[.12,.7]],7),Ys,p(s+r,e+3.7,-3.4))}function bp(n,t,{x:e,z:i,ry:o,w:s,floors:r,i:a}){const c=p(e,0,i,0,o),l=(O,B,G,j=0)=>n.push(L(O,B,c.clone().multiply(G),j)),u=(O,B)=>t.push(L(O,"#ffffff",c.clone().multiply(B),0,.3)),f={put:l,lit:u},{win:h,shutter:d,door:g}=xO(f),{awning:_,sign:m,lamp:v}=_O(f),{down:w,across:S,valve:y,stairs:H}=MO(f),P=qo+r*Qr+.8,U=[x.k2,"#4a3a2d","#3a332b","#523829"][a*7%4];l(A(s,P,yc,.08),U,p(0,P/2-.1,-yc/2),3.5);for(let O=0;O<26;O++)l(A(.55,.2,.1,.03),O%3?U:x.k3,p((hn(a,O)-.5)*(s-.6),.8+hn(O,a)*(P-2),.02));const F=(hn(a,40)-.5)*s*.5,R=qo+1+hn(a,41)*(P-qo-3);l(A(1.5,1.1,.08,.02),Ys,p(F,R,.03,0,0,.05)),l(A(s,.7,.4,.06),x.k1,p(0,.3,.05),.9);for(const O of[-1,1])l(A(.55,P-.6,.36,.06),x.k3,p(O*(s/2-.27),P/2-.3,.08),4),l(A(.75,.3,.5,.05),x.k1,p(O*(s/2-.27),qo-.75,.12));l(A(s+.15,.4,.55,.06),x.k3,p(0,qo-.35,.15)),l(A(s+.3,.12,.75,.03),x.k0,p(0,qo-.1,.2));const b=a%3;if(b===0)d(s*.62,hn(a,30)<.6?.7:0);else if(b===1)g(-s*.24),h(s*.17,2.3,1.7,2,a+60);else for(const O of[-1,1])h(O*s*.2,2.2,1.5,2.6,a+70+O,!0);b&&_(b===1?s*.17:0,4.05,b===1?2.6:s*.72,a),m(s*(a%2?.36:-.36),3.55+(b?2.6:1.9),a%2),v(b===1?-s*.24:s*.34,3.9);const k=s>5.5?3:2;for(let O=0;O<r;O++)for(let B=0;B<k;B++)hn(a,O*9+B)>.12&&h(((B+.5)/k-.5)*(s-1.1),qo+1.75+O*Qr,1,1.75,a*31+O*7+B,O===r-1);return a%3===1||a%5===0?H(s*.72,Math.min(3,r)):(S(qo+.35,s,.2,x.r1),y(s*.1,qo+.35)),w(-s/2+.75,P,.13,x.b0),a%2&&w(s/2-.7,P-2,.2,x.r1),yO(l,s,P,a),P}const T_=.62,Ep=.95,Lc=13,Ic=-34;function wO(n,t){const e=[];for(let s=Lc,r=0;s>Ic;s-=T_,r++)for(let a=-t-3;a<t;a+=Ep)e.push([a+r%2*Ep*.5,s]);const i=new eo(L(A(Ep-.06,.2,T_-.06,.05),"#ffffff",null,0,0),In({roughness:.42,metalness:.25}),e.length),o=new St;e.forEach(([s,r],a)=>{i.setMatrixAt(a,p(s,-.125+hn(a)*.03,r,(hn(a,1)-.5)*.03,0,(hn(a,2)-.5)*.03)),i.setColorAt(a,o.set([x.k1,x.k2,"#39322b",x.g0][Math.floor(hn(a,3)*4)]))}),i.receiveShadow=!0,i.frustumCulled=!1,n.add(i)}function SO(n){const t=[L(A(70,.3,90,.02),x.k0,p(0,-.4,-15))];for(const e of[-2.7,-1.5])t.push(L(A(.13,.1,Lc-Ic,.03),x.k3,p(e,.01,(Lc+Ic)/2)));for(let e=Lc;e>Ic;e-=1.9)t.push(L(A(1.7,.06,.26,.02),x.k0,p(-2.1,-.005,e)));for(const e of[7.5,-3.6,-12,-21]){t.push(L(A(1.3,.05,.9,.02),x.k3,p(2.9,0,e)));for(let i=-4;i<=4;i++)t.push(L(new Pe(.07,.05,.7),"#0d0b09",p(2.9+i*.13,.015,e)))}n.add(wt(t))}function bO(n,t,e){const i=new He(t*2,Lc-Ic).rotateX(-Math.PI/2).translate(0,.022,(Lc+Ic)/2),o=new Gt(i,new Le({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 w;varying vec3 e;const vec3 O=vec3(${ko.toArray().map(s=>s.toFixed(1))});
      void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz-O;e=cameraPosition-O;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 w,e;uniform float t,fire;uniform vec3 fog;const float H=${t.toFixed(1)};
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        float q=n(w.xz*vec2(.55,.38)+3.)*.65+n(w.xz*vec2(1.7,1.2))*.35;
        float k=smoothstep(.53,.57,q);if(k<.01)discard;
        vec3 v=normalize(w-e);
        vec2 rp=vec2(n(w.xz*3.+t*.5),n(w.xz*3.+9.-t*.4))-.5;
        vec3 r=normalize(vec3(v.x+rp.x*.07,-v.y,v.z+rp.y*.07));
        float d=(sign(r.x)*H-w.x)/r.x;vec3 p=w+r*d;
        vec3 wall=fog*.10,c=mix(wall,fog*.55,smoothstep(15.,17.,p.y));
        float near=smoothstep(.14,.36,abs(r.x));vec2 cell=vec2(p.z/1.9,(p.y-5.4)/3.5),id=floor(cell),f=fract(cell)-.5;
        float win=step(.8,h(id+sign(r.x)*7.))*step(abs(f.x),.26)*step(abs(f.y),.25)*step(5.4,p.y)*step(p.y,16.);
        c+=near*win*vec3(.42,.18,.05);
        if(r.x>0.&&abs(p.z)<3.5&&p.y<4.8)c=mix(c,vec3(1.,.36,.07)*fire*near,1.-step(abs(fract(p.z/2.4+.5)-.5),.06));
        c=mix(c,fog,smoothstep(20.,62.,length(w-e)));
        float fr=.45+.55*pow(1.+v.y,3.);
        gl_FragColor=vec4(c,k*fr*.95);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.renderOrder=1,n.add(o)}function EO(n,t,e){wO(n,t),SO(n),bO(n,t,e)}const um="#5e3420";function TO(n,t){const e=t+.9,i=(o,s,r,a)=>n.push(L(o,s,r,a));i(A(4,9.5,13,.1),x.k1,p(t+4.2,10,0)),i(A(4.6,1.1,13,.1),x.k2,p(t+2.7,5.6,0));for(const o of[-1,1]){i(A(4,5.4,2.6,.1),x.k2,p(t+2.6,2.6,o*5.1),2),i(new q(.62,.72,5.2,9),x.k3,p(t+.7,2.6,o*4.2),2);for(const s of[1.1,3,4.8])i(new q(.8,.8,.24,9),x.b0,p(t+.7,s,o*4.2));i(Ec(.8,2.9),um,p(t-.1,1.45,o*6)),i(new Ve(1,.17,6,10,Math.PI/2),x.b0,p(t-.1,3,o*5,0,o*-Math.PI/2))}for(let o=0;o<11;o++){const s=o/10*Math.PI;i(A(.8,.95,1.05,.06),o%2?x.k3:x.r0,p(e-.2,3.6+Math.sin(s)*1.75,Math.cos(s)*3.5,0,0,0))}for(let o=-3;o<=3;o+=1)i(new q(.1,.1,5.2,6),x.k0,p(t+.62,2.5,o));for(const o of[1.2,3])i(new Pe(.12,.16,7.2),x.k0,p(t+.6,o,0));for(const[o,s,r]of[[6.7,.34,x.r1],[7.7,.22,x.b0],[8.4,.22,x.b0]])i(rn(s,13,9),r,p(t+1.7,o,0,Math.PI/2));for(const o of[-3,0,3])i(new q(.5,.5,.2,14),x.b1,p(t+1.3,7.2,o,0,0,Math.PI/2)),i(new q(.4,.4,.22,14),x.s,p(t+1.27,7.2,o,0,0,Math.PI/2)),i(new Pe(.04,.34,.05),x.k0,p(t+1.14,7.28,o+.05,.5)),i(A(.6,3.4,.8,.06),x.k3,p(t+2.2,11,o))}function A_(n,t,e,i,o=.035){const r=a=>{const c=a/9;return[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-i*4*c*(1-c),t[2]+(e[2]-t[2])*c]};for(let a=0;a<9;a++)n.push(L(Pt(r(a),r(a+1),o,4),"#120f0c"));return r}function AO(n,t,e){const i=e+.1;for(const[o,s,r,a,c]of[[9.2,8.4,8,4.5,1.5],[8.7,9.8,9,6,1.1],[8.2,9,-7,-9,1.7],[10.4,9.6,-8,-11,1.2],[9.5,8.8,-16,-15,1.4],[8.6,9.4,-24,-22,1.4]])A_(n,[-i,o,r],[i,s,a],c);for(const[o,s]of[[8.6,6.5],[8.4,-8],[8.6,-17],[8.6,-26]]){const r=A_(n,[-i,o,s],[i,o,s],1.4),[a,c]=r(4.5);n.push(L(new Pe(.04,.5,.04),x.k0,p(a,c-.25,s)),L(new q(.1,.5,.34,9),x.k3,p(a,c-.6,s)),L(new q(.52,.52,.06,9),x.b0,p(a,c-.78,s))),t.push(L(new wn(.17,8,6),"#ffffff",p(a,c-.86,s)))}}function R_(n,t,e,i,o){const s=(c,l,u)=>n.push(L(c,l,u)),r=t*2+2,a=8;for(const[c,l,u,f]of[[.35,0,.42,x.r1],[.2,.75,.22,x.b0],[.95,.5,.16,x.k3]])s(rn(u,r,9),f,p(0,e+c,i+l,0,0,Math.PI/2));for(const c of[-.5,1.1]){for(const l of[-.2,1.4])s(A(r,.14,.14,.02),x.k0,p(0,e+l,i+c));for(let l=0;l<=a;l++){const u=-r/2+l/a*r;s(new Pe(.09,1.6,.09),x.k0,p(u,e+.6,i+c)),l<a&&s(Pt([u,e-.2+l%2*1.6,i+c],[u+r/a,e+1.4-l%2*1.6,i+c],.05),x.k0)}}for(const c of o){for(let l=0;l<7;l++)s(new Ve(.09,.028,4,7),x.k0,p(c,e-.35-l*.16,i,0,l%2*1.57));s(new Ve(.2,.05,5,9,4.3),x.k3,p(c,e-1.6,i,0,0,2.4))}}function RO(n,t){const e=(o,s,r,a=.7)=>n.push(L(o,s,r,a));for(const[o,s,r]of[[-t+.6,11.2,0],[t-.7,9.6,1],[-t+.7,-7.4,1],[t-.7,-11.8,0],[-t+.7,-16.6,0],[t-.6,-17.5,1],[-t+.7,-23,1]])if(r)e(Ec(.45,1.25),um,p(o,.62,s)),e(Ec(.45,1.25),x.k3,p(o-Math.sign(o)*.7,.62,s+.75)),e(Ec(.42,1.2),x.k2,p(o,.42,s+1.9,0,.3,Math.PI/2));else{e(A(1.1,.9,1.2,.06),x.k2,p(o,.45,s,0,.15)),e(A(.8,.7,.8,.05),um,p(o,1.25,s-.1,0,-.3));for(const a of[-.45,.45])e(A(1.16,.94,.1,.02),x.b0,p(o,.46,s+a,0,.15))}const i=p(-2.1,0,-19);for(const[o,s,r]of[[A(1.7,1,2.4,.08),x.k3,p(0,1,0)],[A(1.9,.14,2.6,.04),x.k0,p(0,1.52,0)],[new Ph(.75,0),x.k1,p(0,1.5,.3)],...[-.75,.75].flatMap(a=>[-.6,.6].map(c=>[new q(.3,.3,.14,10),x.k0,p(c,.32,a,0,0,Math.PI/2)]))])e(o,s,i.clone().multiply(r))}function CO(n,t,e){const o=(r,a,c,l)=>n.push(L(r,a,c,l));for(const r of[-1,0,1]){const a=new vi;a.moveTo(-2.4,0),a.lineTo(2.4,0),a.lineTo(2.4,11),a.lineTo(-2.4,11);const c=new Zf;c.moveTo(-1.6,0),c.lineTo(-1.6,6),c.absarc(0,6,1.6,Math.PI,0,!0),c.lineTo(1.6,0),a.holes.push(c),o(new Ri(a,{depth:2,curveSegments:8,bevelEnabled:!1}),x.k1,p(r*4.8,0,-31)),o(A(.7,11,.5,.06),x.k3,p(r*4.8+2.4,5.5,-31+2.1))}o(A(e*2+3,.5,3,.06),x.k3,p(0,11.2,-30));for(let r=-e;r<=e;r+=.9)o(new Pe(.1,1,.1),x.k0,p(r,12,-31+2.3));o(new Pe(e*2+2,.12,.12),x.k0,p(0,12.5,-31+2.3));const s=p(0,15,-31+1.4);o(new Ve(3.2,.3,6,22),x.k3,s),o(new Ve(1.1,.25,6,14),x.b0,s);for(let r=0;r<8;r++){const a=r*Math.PI/4;o(A(6.3,.2,.2,.03),x.k2,p(0,15,-31+1.4,0,0,a/2+.2)),o(A(.6,.6,.6,.05),x.k2,p(Math.cos(a)*3.55,15+Math.sin(a)*3.55,-31+1.4,0,0,a))}for(const r of[-1,1])o(Pt([r*3.6,11.4,-31+1.4],[0,15,-31+1.4],.22,6),x.k0);for(const r of[-2.4,2.4])t.push(L(new wn(.2,8,6),"#ffffff",p(r,7.6,-31+2.6)))}function PO(n){const t=[[-13,-26,1.6,30],[13,-34,1.9,33],[-3.5,-50,2.4,34],[17,-14,1.4,27],[6,-58,2,30],[-20,-46,2,36]].map(([e,i,o,s])=>{const r=[[o*1.35,0],[o*1.3,2],[o,2.4],[o*.72,s],[o*.95,s+.2],[o*1.02,s+1],[o*.62,s+1]];n.push(L(Pn(r,12),x.k2,p(e,0,i)));for(let a=1;a<6;a++){const c=o*(1-.047*a)*1.07;n.push(L(new q(c,c,.3,12),a%2?x.r0:x.k0,p(e,s*a/6,i)))}for(let a=2.5;a<s;a+=.55)n.push(L(new Pe(.42,.05,.05),x.k0,p(e,a,i+o*1.02)));return I(e,s+1.2,i)});for(let e=0;e<22;e++){const i=e%2?1:-1,o=8-e*3,s=17+hn(e,50)*9,r=i*(13.5+hn(e,51)*4),a=e>16;i<0&&o>-9||(n.push(L(A(5.5,s,6.4,.1),x.k1,p(a?i*(3+hn(e,52)*6):r,s/2-(a?5:0),a?-42-e:o))),n.push(L(new q(.1,3.6,2.6,4),x.k2,p(a?i*(3+hn(e,52)*6):r,s+1.3-(a?5:0),a?-42-e:o,0,Math.PI/4))))}return t}const Di=6.2,LO=-36,Tp=6.6,IO=I(Di+1.1,2.4,0),DO=I(0,6,-9),UO=I(-10,5,0),NO=[[Di-.6,5.9,-8.4,-1],[-Di+.6,5.9,9,1],[2.9,.1,-3.6,0],[2.9,.1,7.5,0],[-Di+.5,4.2,-14,1],[2.9,.1,-12,0]];function FO(n,t){let e=0;for(const i of[-1,1])for(let o=14;o>LO;){e++;const s=5+hn(e,2)*1.6,r=2+Math.floor(hn(e,4)*3),a=o-s/2;if(o-=s+.05,Math.abs(a)<Tp+s/2-.9){a<0&&(o=Math.min(o,-Tp));continue}bp(n,t,{x:i*(Di+hn(e,1)*.45),z:a,ry:-i*Math.PI/2,w:s,floors:r,i:e})}for(const i of[-5.6,0,5.6])bp(n,t,{x:-14,z:i,ry:Math.PI/2,w:5.6,floors:3,i:40+Math.round(i)});for(const[i,o]of[[-1,52],[1,55]])bp(n,t,{x:-9.7,z:i*Tp,ry:i<0?0:Math.PI,w:6.4,floors:3,i:o})}function kO(){const n=new Zt,t=[],e=[],i={t:{value:0},fire:{value:1},fog:{value:new St}};n.position.copy(ko),FO(t,e),TO(t,Di),AO(t,e,Di),R_(t,Di,9.6,10,[-3.4,3.8]),R_(t,Di,10.4,-13,[-2.2,1.6,4]),RO(t,Di),CO(t,e,Di);const o=PO(t);n.add(wt(t));const s=wt(e,new en({color:"#ff9b3d",vertexColors:!0}));s.castShadow=!1,s.material.color.multiplyScalar(.95),n.add(s),EO(n,Di,i);const r=r5(7.4,5.2);r.m.position.copy(IO),r.m.rotation.y=-Math.PI/2;const a=new Fs("#ff9a48",60,17,1.6),c=new Fs("#ffb469",70,20,1.7),l=new Fs("#e08a45",40,14,1.6);return a.position.set(Di-.4,2.8,0),c.position.copy(DO),l.position.copy(UO),n.add(r.m,a,c,l),vt.add(n),{g:n,fire:r,fireL:a,lampL:c,laneL:l,waterU:i,smokeUp:u=>zO(u,o)}}function zO(n,t){for(const e of t)Math.random()<n*2.4&&Ae.emit({p:e.clone().add(ko),v:I(1.4,2.6,.4),l:6,s0:2.4,s1:11,a:.55,c:"#3a3027",dr:.1});Math.random()<n*5&&Ae.emit({p:I(Math.random()*26-15,17+Math.random()*4,Math.random()*-30+3).add(ko),v:I(1.3,.1,.3),l:6,s0:5,s1:11,a:.4,c:"#4b3e31",dr:.02});for(const[e,i,o,s]of NO)Math.random()<n*7&&Ae.emit({p:I(e,i,o).add(ko),v:s?I(s*1.3,-1.7,.1):I(.25,1.1,.1),l:1.5,s0:.16,s1:1.5,a:.2,c:"#8c7860",dr:.9})}const fm=1.05,OO=(n,t,e)=>I(n,t,e).add(ko);function BO(n,t){const e=t/fm%1;n.work(e<.62?st(.1,.62,e):1-Qt((e-.62)/.12,0,1)**2)}function HO(n,t){const e=Ht.localToWorld(I(0,1.5,0)).sub(ko);if(n.workers.forEach((i,o)=>{const s=An(i.when,.28),r=An(z0-.35+o*.05,.3),a=s*(1-r),c=Be.now<vf?Be.now:Be.now>z0?Be.now-z0:vf;BO(i,c);const l=M.p.clone().sub(ko).sub(i.g.position),u=Math.atan2(l.x,l.z);i.g.rotation.y=i.home,i.head.rotation.y=ma(u-i.home)*a,i.look(a);const f=i.head.localToWorld(I(0,.32,.5)).sub(ko),h=o>5?1-An(Mc-.3,.2):1;i.ray.aim(f,e,a*h*(n.shade?.1:.42)),ho(i.when)&&(Nt(170-o*5,.09,.16,"square",120),ue(.1,1.6,1900)),ho(i.when+.2)&&Nt(1250,.04,.07,"square",900)}),Be.now<vf||Be.now>z0+.5){const i=(Be.now<vf?Be.now:Be.now-z0)/fm-.74;if(Math.floor(i)!==Math.floor(i-t/fm)&&i>0){ke(.55),Nt(75,.14,.22,"sine",40);for(const o of n.workers.slice(0,4))Gn(o.g.localToWorld(I(.4,1.1,1.2)),4)}}}function VO(n){const t=n.friend,e=An(V5,.5)*(1-An(G5,.5)),i=An(Zh-.2,.7);t.g.position.set(1.75+i*2.1,0,.1+i*1.6),t.g.rotation.y=-Math.PI/2-i*.35,t.head.rotation.x=-e*.8+i*.45,t.b.rotation.x=-e*.1+i*.08,t.look(.12)}function GO(n){const[t,e]=n.guards,i=Qt((Be.now-Mc)/(fO-Mc),0,1),o=An(xo+.5,2.2);for(const g of n.guards)g.g.visible=Be.now>=Mc-.1;const s=W(-19,-2.3,i)-o*9,r=g=>An(g-.32,.26)*(1-An(g,.12)),a=r(Hs),c=r(Ol),l=An(hO-.15,.2),u=An(xo-.3,.3)*(1-o),f=1-l,h=(g,_)=>[W(1.1,.5,Math.max(_,g*.4)),W(1.15,2.9,g)*f+_*2.05,W(.7,1.1,_)],d=3.2;t.pose(-.75-u*.2,s-u*.7,.1,h(a,l),.45*f,a*-.2+l*.16,d),e.pose(1.5,s-.5-u*.2,-.3,h(c,l*.6),.45*f,c*-.2+l*.1,d);for(let g=0;g<5;g++)ho(Mc+.15+g*.52)&&(gi(.5+g*.14),E.shake=Math.max(E.shake,.06+g*.03),gn(OO(0,.2,s),3,1.6))}const WO=I(-.54,1.08,.1),$O=I(-.24,2.3,.6),XO=I(-.62,3.02,.52),qO=I(.5,1.08,.06),YO=I(.36,1.72,.55),hm=(n,t,e)=>I(n,t,e).add(ko);function KO(n){for(const[e,i]of[[Hs,1],[Ol,1.3],[xo,.8]])ho(e)&&(gi(i),ke(.6),E.shake=.5,Gn(M.p.clone().setY(1.8),14));ho(xo)&&(Nt(520,.5,.16,"sawtooth",90),ue(.45,2.6,2600));const t=[Hs,Ol,xo].some(e=>Be.now>=e&&Be.now<e+K2);Oo.toneMappingExposure=t?0:n}function jO(){const n=An(Zh+.2,.8),t=An(Hs,.1),e=An(Ol,.12),i=An(xo+.5,2.2);M.st="walkto",M.v.set(0,0,0),M.p.copy(hm(-.9+n*.7,0,t*.35+e*.25-i*9)),M.yaw=W(Math.PI/2,Math.PI*.9,n),M.down=t*.25+e*.4}function ZO(){const n=An(uO,.4),t=An(Hs,.1)*(1-An(Hs+.12,.4)),e=An(Ol,.12);Bn.rotation.x=-.72*n*(1-An(Zh,.5))+t*.5+e*.35,Bn.rotation.z=t*.35-e*.3,Ht.rotation.x=-t*.4-e*.12,Wh(),ls.lit(1),di.position.copy(qO).lerp(YO,An(Hs,.12)*(1-An(xo+.3,.6))),os.position.copy(WO).lerp($O,An(H5,.4)).lerp(XO,n),os.position.y+=Math.sin(Be.now*2.2)*.03-t*.25,nu(),os.quaternion.copy(a2.quaternion),r2.updateMatrixWorld()}function JO(n){const{arm:t}=n;n.fallen||(n.fallen=!0,Ho("torn"),t.visible=!0);const e=Qt((Be.now-xo)/(w_-xo),0,1),i=Qt((Be.now-S_)/.45,0,1)**2;t.position.set(W(-.6,.35,e),W(2.6,.07,e*e),W(0,2.7,e)),t.rotation.set(W(5,.1,e),0,W(.4,.2,e)+i*1.3),ho(w_)&&(ke(1.25),Gn(hm(.35,.2,2.7),10),gn(hm(.35,.1,2.7),4,1.2)),ho(S_+.42)&&ke(.9)}const ac={fog:"#4d3f31",near:13,far:62,sun:1.5,hemi:1.15},QO=70,t9=40,e9={sun:.25,hemi:.35};let zn=null,lo=null;function n9(){const n=kO(),{g:t}=n,e=tm(C_[0],C_[1],2),i=[];for(let r=0;r<8;r++){const a=r%2?1:-1,c=[-5.4,-5.4,-9.6,-9.6,-14,-14,6.3,6.3][r],l=tm(["#40372e","#54402f","#4a4036"][r%3],"#7a5b2c",r);l.g.position.set(a*(Di-1.9),0,c),l.home=a*Math.PI/2,l.work=YF(l),l.when=am+(Zh-am)*Math.sqrt([0,2,1,4,5,6,3,7][r]/7)*.9,l.ray=jF(),t.add(l.g,l.ray.m),i.push(l)}const o=[i_(),i_()],s=KF();return t.add(e.g,s,...o.map(r=>r.g)),{stage:n,g:t,friend:e,workers:i,guards:o,arm:s,fallen:!1,shade:!1}}const C_=["#5b4e40","#a67c3a"];function i9(){zn??(zn=n9()),lo={fog:vt.fog.color.clone(),near:vt.fog.near,far:vt.fog.far,sky:We.fog.value.clone(),sun:qe.intensity,hemi:Qn.intensity,ash:Yn.k.value,exposure:Oo.toneMappingExposure},zn.g.visible=!0,zn.fallen=!1,zn.arm.visible=!1,Ho("whole"),Ae.L.length=0,Yn.k.value=0,vt.fog.color.set(ac.fog),vt.fog.near=ac.near,vt.fog.far=ac.far,We.fog.value.set(ac.fog),zn.stage.waterU.fog.value.set(ac.fog);for(let n=0;n<240;n++)zn.stage.smokeUp(1/30),Ae.up(1/30)}function Y5(){zn.g.visible=!1,vt.fog.color.copy(lo.fog),vt.fog.near=lo.near,vt.fog.far=lo.far,We.fog.value.copy(lo.sky),Yn.k.value=lo.ash,qe.intensity=lo.sun,Qn.intensity=lo.hemi,Oo.toneMappingExposure=lo.exposure}function o9(){lo&&(Y5(),lo=null,Ho("armed"),Ae.L.length=0,E.shake=0,q5())}function s9(n){const{stage:t}=zn;zn.shade=Be.now>Hs-.45&&Be.now<xo+K2;const e=zn.shade?e9:ac;qe.intensity=e.sun,Qn.intensity=e.hemi;const i=1+.06*Math.sin(Be.now*17)+.05*Math.sin(Be.now*29);t.fire.u.k.value=(zn.shade?.72:.6)*i,t.fire.u.t.value=Be.now,t.fireL.intensity=55*i,t.lampL.intensity=zn.shade?0:QO,t.laneL.intensity=zn.shade?5:t9,t.waterU.t.value=Be.now,t.waterU.fire.value=(zn.shade?1.25:.9)*i,t.smokeUp(n),jO(),no(0,()=>{E.mode!=="open"||!zn.g.visible||(ZO(),vt.updateMatrixWorld(),HO(zn,n))}),VO(zn),GO(zn),KO(lo.exposure),Be.now>=xo&&JO(zn)}function r9(n,t,e){dO(n),n<Y2?s9(t):(zn.g.visible&&(Y5(),Ae.L.length=0,Yn.k.value=0),vO()),pO(e)}const a9={dur:W5,begin:i9,update:r9,end:o9};function c9(){const n={t:{value:0},open:{value:0},part:{value:0},asp:{value:1},mid:{value:new ct},half:{value:new ct(.1,.02)},roll:{value:0}},t=new Gt(new He(2,2),new Le({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;uniform float t,open,part,asp,roll;uniform vec2 mid,half_;${Qm}
      // 굴뚝 하나의 검은 윤곽
      float stack(vec2 q,float x,float w,float h){
        float s=w*mix(1.25,.85,smoothstep(-1.,h,q.y))*(1.+.22*step(h-.07,q.y));
        return step(abs(q.x-x),s)*step(q.y,h);}
      void main(){
        vec2 q=vec2(p.x*asp,p.y);
        // 틈 모양 가림. 다가갈수록 커져 화면을 다 덮는다
        vec2 c=q-vec2(mid.x*asp,mid.y);float cr=cos(roll),sr=sin(roll);c=vec2(c.x*cr+c.y*sr,-c.x*sr+c.y*cr);
        vec2 hs=mix(half_,vec2(asp*2.6,2.6),open*open);float rad=min(hs.x,hs.y)*mix(.3,1.,open);
        vec2 b=abs(c)-hs+rad;float d=length(max(b,0.))+min(max(b.x,b.y),0.)-rad;
        float a=smoothstep(.004,-.004,d);a*=smoothstep(.0,.12,open);if(a<.003)discard;
        vec3 v=normalize(vec3(q.x*.62+.1,q.y*.55+.72,-1.));
        vec3 g=galaxy(v,t,0.)*1.35;
        // 가장 먼저 본 별
        float r=length(q-vec2(-.16,.24));
        g+=vec3(.72,.86,1.)*(smoothstep(.013,.004,r)*3.+exp(-r*26.)*.16)*(.9+.1*sin(t*2.1));
        // 갈라진 연기의 가장자리. 별빛을 받아 결이 드러난다
        float f=fbm(vec3(q*1.5+vec2(t*.05,0.),t*.04)),e=abs(q.y*.75-q.x*.42-.12)+(f-.5)*.85;
        float w=mix(.02,.92,part),k=smoothstep(w,w+.16,e),l=smoothstep(w-.05,w+.1,e)*smoothstep(w+.42,w+.08,e);
        float f2=fbm(vec3(q*3.6-vec2(t*.07,0.),3.));
        vec3 sm=mix(vec3(.020,.022,.032),vec3(.075,.095,.16),smoothstep(.3,.75,f2)*(.35+l));
        vec3 o=mix(g,sm,k);
        float s=max(max(stack(q,-1.05,.13,-.32),stack(q,1.2,.1,-.42)),max(stack(q,.62,.055,-.6),stack(q,-.5,.045,-.66)));
        // 발밑의 굴뚝 가장자리
        s=max(s,step(q.y,-.8-.16*q.x*q.x+.02*step(.5,fract(q.x*5.))));
        o=mix(o,vec3(.006,.007,.012),s);
        // 틈의 안쪽 벽이 그늘진 테두리로 남는다
        o*=mix(.35,1.,smoothstep(0.,-.16-.2*open,d));
        gl_FragColor=vec4(o,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replaceAll("half_","halfS")}));n.halfS=n.half,t.frustumCulled=!1,t.renderOrder=50,t.visible=!1,vt.add(t);const e=[0,1,2,3].map(()=>new z),i=[0,1,2,3].map(()=>new z);return t.onBeforeRender=()=>{const o=re.aspect;e.forEach((l,u)=>i[u].copy(l).project(re));const[s,r,a,c]=i;n.asp.value=o,n.mid.value.set((s.x+r.x)/4+a.x/2,(s.y+r.y)/4+a.y/2),n.roll.value=Math.atan2(r.y-s.y,(r.x-s.x)*o),n.half.value.set(Math.hypot((r.x-s.x)*o,r.y-s.y)/2,Math.hypot((c.x-a.x)*o,c.y-a.y))},{m:t,u:n,eye:e}}const K5=.7,Er=1.3,j5=3,Z2=5.7,Sh=7.7,Gf=8.7,Tr=10,wc=11.2,Wf=12.05,P_=12.3,Z5=14,J5=I(0,.28,.4),l9=[I(-.2,.28,.24),I(.2,.28,.24),J5,I(0,.35,.385)],u9=.55,f9=.22,h9=I(.12,.3,.16),d9=I(.08,1.45,.42),p9=I(.75,1.75,.75),m9=I(.62,2.12,.12),$f=ou.pins.map(n=>n.clone()),g9=new pe().makeRotationFromEuler(new $n(1.5,.7,.5)),L_=new pe,v9=new Vn,I_=new Vn,bh=I(),D_=I(),x9=I(1,1,1),_9=I(0,1,0),M9=I(-1.15,.16,.75);let Ar=null,as=0,J2=-1,Q5=1;const Ko=n=>J2<n&&as>=n,On=(n,t)=>st(n,n+t,as);function y9(){const n=Rn.clone();return vt.add(n),{sky:c9(),prop:n}}function w9(){Ar??(Ar=y9()),J2=-1,Q5=Yn.k.value,Yn.k.value=0,Ae.L.length=0,Ho("torn"),Ar.prop.visible=!0,Ar.sky.m.visible=!1}function S9(){Ar.sky.m.visible=Ar.prop.visible=!1,Yn.k.value=Q5,Ae.L.length=0,E.shake=0,ou.pins.forEach((n,t)=>n.copy($f[t])),Ho("armed"),q5()}const b9=()=>.12*On(K5,.5)+.88*On(Er+.4,1.2)+.25*On(Tr,.1);function E9(){const n=On(Sh,1.1);$5(),M.p.y*=1-n,Ei.rotation.x*=1-n,Ei.rotation.z*=1-n,no(0,()=>{if(E.mode!=="open")return;const t=[...Wc,...ql],e=t.map(r=>r.rotation.x),i=On(P_+.3,1.2)*f9,o=b9();X5(),t.forEach((r,a)=>r.rotation.x=W(r.rotation.x,e[a],n)*(1-i)),Ht.position.y+=i*1.05;const s=On(Sh+.6,.5)*(1-On(Tr+.1,.5));Bn.rotation.x=W(0,u9,n)-On(P_,.8)*.7,Bn.rotation.y+=s*-.6,ls.lit(o),ls.openTo(1),yo.intensity=j2*Math.min(o,1),T9(),vt.updateMatrixWorld(),R9()})}function T9(){const{prop:n}=Ar,t=On(Gf-.6,.55),e=On(Gf+.2,Tr-Gf-.2)**1.5;if(Ht.updateWorldMatrix(!0,!1),as<Tr){L_.compose(Ma,v9.setFromAxisAngle(_9,M.yaw),x9),g9.clone().setPosition(M9).premultiply(L_).decompose(n.position,n.quaternion,n.scale),Ht.matrixWorld.clone().multiply(Rn.matrix.compose(Rn.position,Rn.quaternion,Rn.scale)).decompose(bh,I_,D_),n.position.lerp(bh,e),n.position.y+=Math.sin(e*Math.PI)*.35,n.quaternion.slerp(I_,e),n.scale.copy(D_),n.updateMatrixWorld();const i=Ht.worldToLocal(n.localToWorld(h9.clone()));di.position.lerp(i,t)}else di.position.lerp(Rn.position.clone().add(I(.16,.1,.25)),1-On(Tr+.35,.4));A9(),nu()}function A9(){const n=On(wc-.4,.3)*(1-On(Wf+.1,.4));if(n>0){const e=On(wc,.4),i=On(wc+.35,Wf-wc-.35);bh.copy(d9).lerp(p9,e).lerp(m9,i),di.position.lerp(bh,n)}const t=On(Wf-.25,.3);ou.pins.forEach((e,i)=>{e.copy($f[i]).sub($f[3]).multiplyScalar(.35).add(di.position).lerp($f[i],t)})}function R9(){const{m:n,u:t,eye:e}=Ar.sky,i=Qt((as-Er-.5)/(j5-Er-.5),0,1)-On(Z2,1.15);n.visible=i>.001||as<.05,n.visible&&(l9.forEach((o,s)=>Bn.localToWorld(e[s].copy(o))),t.t.value=as,t.open.value=Qt(i,0,1),t.part.value=On(Er+.5,3))}function C9(){if(Ko(K5)&&Nt(1318,1.6,.05,"sine"),Ko(Er)&&ue(2.2,.5,700,.5),[220,330,415,554,659,880].forEach((t,e)=>{Ko(Er+.9+e*.42)&&Nt(t,3.6-e*.3,.07,e?"sine":"triangle")}),Ko(Sh)&&ue(.5,1,500,1),Ko(Gf)&&ke(.6),Ko(wc)&&(ue(.28,2.4,1500,1.5),ue(.12,2,3200),gi(.35)),Ko(Wf)&&ue(.35,1.3,420,1),!Ko(Tr))return;const n=Ht.localToWorld(Rn.position.clone());ke(1.3),gi(1),Nt(110,.9,.3,"sawtooth",220),ue(.8,2.6,2200),Gn(n,18),gn(n,8,2.4),E.shake=.35}const _f=[{at:Z2+1.1,a:[-3.3,1,-.6,.7,1.7,1.5,50],b:[-3.7,.9,-1,.7,2.1,1.5,50]},{at:Sh+.45,a:[-1.6,1.6,-3.7,.45,.9,-.1,38],b:[-1.35,1.5,-3.4,.35,1.1,0,38]},{at:Tr+.25,a:[-1.7,.95,-3.3,.1,1.15,0,44],b:[-1.2,.6,-2.7,.1,1.5,0,44]}],P9=I(.04,-.12,2.1),L9=I(0,.2,.95),U_=I(),N_=I();function I9(n){var c;let t=_f.length-1;for(;t>=0&&_f[t].at>as;)t--;if(t<0){Bn.updateWorldMatrix(!0,!1);const l=Bn.localToWorld(J5.clone()),u=On(Er,j5-Er)**1.6*(1-On(Z2,1.1));N_.copy(P9).applyMatrix4(Bn.matrixWorld),U_.copy(L9).applyMatrix4(Bn.matrixWorld),n.p.copy(N_).lerp(U_,u),n.f.copy(l),n.fov=32;return}const{at:e,a:i,b:o}=_f[t],s=st(e,((c=_f[t+1])==null?void 0:c.at)??Z5,as),r=i.map((l,u)=>W(l,o[u],s));n.p.set(r[0],r[1],r[2]).add(Ma),n.f.set(r[3],r[4],r[5]).add(Ma);const a=Math.max(1,1.3/re.aspect);n.fov=Math.min(95,2*Yf.radToDeg(Math.atan(Math.tan(Yf.degToRad(r[6]/2))*a)))}function D9(n,t,e){J2=n===0?-1:as,as=n,Ko(Tr)&&(Ho("fitted"),Ar.prop.visible=!1),Ko(wc)&&Ho("armed"),E9(),C9(),I9(e)}const U9={dur:Z5,begin:w9,update:D9,end:S9},Qo=[ez,Qz,lO,a9,U9],F_=.45,an={i:-1,t:0,asked:!1,out:-1},Q2=n=>fe("black").classList.toggle("off",!n);function dm(){var n;(n=Qo[an.i])==null||n.end(),E.area=null;do an.i++;while(an.i<Qo.length&&!Qo[an.i].dur);if(an.t=0,an.out=-1,an.asked=!1,fe("skip").classList.add("off"),an.i>=Qo.length)return tw();Qo[an.i].begin(),Qo[an.i].update(0,0,Xi),Q2(!1)}function tw(){an.i=-1,E.area=null,Ho("armed"),fe("skip").classList.add("off"),M.p.copy(I(0,0,4)),M.v.set(0,0,0),M.yaw=Math.PI+Fe,M.st="sleep",M.down=1,E.mode="wake",E.wakeT=0,Q2(!1)}function N9(){E.mode="open",an.asked=!1,dm()}function F9(n){var e,i,o;if(E.mode!=="open")return;const t=Qo[an.i];if(an.t+=n,t.update(Math.min(an.t,t.dur),n,Xi),(e=t.done)!=null&&e.call(t)&&((i=Qo[an.i+1])!=null&&i.cut))return dm();(an.out>=0||(o=t.done)!=null&&o.call(t))&&(an.out=Math.max(0,an.out)+n),(an.t>t.dur-F_||an.out>=0)&&Q2(!0),(an.t>=t.dur||an.out>F_)&&dm()}function ew(n){if(!(E.mode!=="open"||Qo[an.i].play&&!n)){if(!an.asked)return an.asked=!0,fe("skip").classList.remove("off");Qo[an.i].end(),tw()}}addEventListener("keydown",n=>!n.repeat&&ew(n.code==="Escape"));fe("c").addEventListener("pointerdown",()=>ew(!1));const k9="modulepreload",z9=function(n,t){return new URL(n,t).href},k_={},nw=function(t,e,i){let o=Promise.resolve();if(e&&e.length>0){let r=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=r(e.map(u=>{if(u=z9(u,i),u in k_)return;k_[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(i)for(let g=a.length-1;g>=0;g--){const _=a[g];if(_.href===u&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":k9,f||(d.as="script"),d.crossOrigin="",d.href=u,l&&d.setAttribute("nonce",l),document.head.appendChild(d),f)return new Promise((g,_)=>{d.addEventListener("load",g),d.addEventListener("error",()=>_(Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},iw=new URLSearchParams(location.search).get("story");let vl=null;iw==="a"&&nw(()=>import("./a-zWRA40ps.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>vl=n.start());iw==="b"&&nw(()=>import("./b-BVHOyABf.js"),__vite__mapDeps([2,1]),import.meta.url).then(n=>vl=n.start());const O9=n=>E.zone===1&&(vl==null?void 0:vl(n)),B9=.28;function ow(n){let t=n;E.slow>0&&(E.slow-=n,t=n*.06),E.focus>0&&E.slow<=0&&(E.focus-=n,t=n*B9),E.time+=t,We.t.value=E.time,Yn.t.value=E.time,Yn.c.value.copy(jo),Wl.uniforms.t.value=E.time,go.uniforms.t.value=E.time%10,go.uniforms.hurt.value=ne(go.uniforms.hurt.value,M.st==="hurt"||M.hp===1&&E.mode==="play"?.5:0,6,n),E.mode==="wake"&&(E.wakeT+=n,E.wakeT>.9&&M.st==="sleep"&&(M.st="idle"),E.wakeT>2.6&&(E.mode="play",fe("hud").classList.remove("off"))),F9(n),E.mode==="sky"&&(E.star?EL:cL)(n),YD(t),yy(t),vU(),lI(t),_I(t),cP(t),UI(t),IU(t);for(const e of mn)nD(e,t);m6(t),E.mode==="scene"&&E.scene(t),us.now.up(t),DC(t),Ae.up(t),ba.up(t),qM(n),O9(t),xR(M.p,n),NC(t),$C(n),us.now.late(n),_C(n)}let pm=0,O0=0,z_=0;function sw(n){if(requestAnimationFrame(sw),window.GAME.hold)return;const t=(n-pm)/1e3;pm=n;const e=Qt(t,.001,.04);ow(e),Xs.render(e),t<.2&&++z_>60&&(O0=t>.026?O0+1:Math.max(0,O0-1),O0>50&&KP()&&(O0=0,z_=0))}Vh(1);kr();qM(.016);window.GAME={P:M,EN:mn,step:ow,get time(){return E.time},render:()=>Xs.render(.016),get mode(){return E.mode},set:n=>{n.got!=null&&(E.got=n.got,kr()),n.cine&&YM(),n.area&&Vh(n.area)},hold:!1,K:Wi,hit:()=>{tu(),Os.on=!1},roll:x2,info:Oo.info,get s(){var n,t;return{got:E.got,wave:E.wave,cin:E.cin,gateY:E.gateY,vh:ji.hp,fin:fi.st,...(t=(n=us.now).info)==null?void 0:t.call(n)}}};const Jh=new URLSearchParams(location.search),H9=Jh.has("skip"),rw=+Jh.get("area");function V9(){E.got=3,M.st="idle",M.down=0,Jh.has("ending")?(M.p.set(3,0,-76),YM()):Vh(rw),kr()}fe("start").onclick=()=>{jl(),be==null||be.resume(),fe("title").classList.add("off"),Jh.has("ending")||rw>1?V9():H9?E.mode="wake":N9(),fe("start").blur(),fe("start").disabled=!0,fe("c").focus()};fe("again").onclick=()=>location.reload();var O_;(O_=document.fonts)==null||O_.ready.catch(()=>{});fe("start").disabled=!1;fe("start").textContent="눈뜨기";requestAnimationFrame(n=>{pm=n,sw(n)});export{Y2 as A,Be as B,tm as C,M as D,ko as E,S_ as F,i_ as G,Ye as H,ne as I,_D as J,mn as K,KF as L,en as M,A as N,Vo as O,He as P,ma as Q,jF as R,E as S,Ti as T,qe as U,I as V,Qn as W,re as X,Fe as Y,x as a,Pt as b,p as c,wt as d,cs as e,wi as f,Le as g,Qm as h,St as i,ct as j,Gt as k,zi as l,W as m,st as n,gn as o,L as p,gi as q,Xl as r,vt as s,Nt as t,ue as u,ke as v,pn as w,ia as x,Qt as y,w_ as z};
