const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./a-DEHxh6om.js","./view-DFeDJIEe.js","./b-B6TB9ijX.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const am="170",$5=0,Q2=1,X5=2,cm=1,q5=2,_s=3,Rr=0,bi=1,Te=2,Us=0,oa=1,oi=2,tg=3,eg=4,Y5=5,qr=100,K5=101,j5=102,Z5=103,J5=104,Q5=200,tw=201,ew=202,nw=203,Mp=204,yp=205,iw=206,ow=207,sw=208,rw=209,aw=210,cw=211,lw=212,uw=213,fw=214,wp=0,Sp=1,bp=2,Lc=3,Ep=4,Tp=5,Ap=6,Rp=7,E_=0,hw=1,dw=2,yr=0,T_=1,A_=2,R_=3,lm=4,pw=5,C_=6,P_=7,L_=300,Ic=301,Dc=302,Cp=303,Pp=304,wh=306,$f=1e3,Jr=1001,Lp=1002,Ei=1003,mw=1004,fu=1005,ho=1006,Zh=1007,xr=1008,Vs=1009,I_=1010,D_=1011,vl=1012,um=1013,Cr=1014,ts=1015,Fo=1016,fm=1017,hm=1018,Uc=1020,U_=35902,N_=1021,F_=1022,Io=1023,k_=1024,z_=1025,yc=1026,Nc=1027,Bl=1028,dm=1029,pm=1030,mm=1031,gm=1033,xf=33776,_f=33777,Mf=33778,yf=33779,Ip=35840,Dp=35841,Up=35842,Np=35843,Fp=36196,kp=37492,zp=37496,Op=37808,Bp=37809,Hp=37810,Vp=37811,Gp=37812,Wp=37813,$p=37814,Xp=37815,qp=37816,Yp=37817,Kp=37818,jp=37819,Zp=37820,Jp=37821,wf=36492,Qp=36494,t1=36495,O_=36283,e1=36284,n1=36285,i1=36286,gw=3200,vw=3201,B_=0,xw=1,fr="",Wi="srgb",n0="srgb-linear",Sh="linear",Je="srgb",Ta=7680,ng=519,_w=512,Mw=513,yw=514,H_=515,ww=516,Sw=517,bw=518,Ew=519,ig=35044,og="300 es",As=2e3,Xf=2001;class i0{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sg=1234567;const Q0=Math.PI/180,xl=180/Math.PI;function xa(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Zn(n,t,e){return Math.max(t,Math.min(e,n))}function vm(n,t){return(n%t+t)%t}function Tw(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function Aw(n,t,e){return n!==t?(e-n)/(t-n):0}function tl(n,t,e){return(1-e)*n+e*t}function Rw(n,t,e,i){return tl(n,t,1-Math.exp(-e*i))}function Cw(n,t=1){return t-Math.abs(vm(n,t*2)-t)}function Pw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Lw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Iw(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Dw(n,t){return n+Math.random()*(t-n)}function Uw(n){return n*(.5-Math.random())}function Nw(n){n!==void 0&&(sg=n);let t=sg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fw(n){return n*Q0}function kw(n){return n*xl}function zw(n){return(n&n-1)===0&&n!==0}function Ow(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hw(n,t,e,i,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+i)/2),u=r((t+i)/2),f=s((t-i)/2),h=r((t-i)/2),d=s((i-t)/2),m=r((i-t)/2);switch(o){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ja(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qf={DEG2RAD:Q0,RAD2DEG:xl,generateUUID:xa,clamp:Zn,euclideanModulo:vm,mapLinear:Tw,inverseLerp:Aw,lerp:tl,damp:Rw,pingpong:Cw,smoothstep:Pw,smootherstep:Lw,randInt:Iw,randFloat:Dw,randFloatSpread:Uw,seededRandom:Nw,degToRad:Fw,radToDeg:kw,isPowerOfTwo:zw,ceilPowerOfTwo:Ow,floorPowerOfTwo:Bw,setQuaternionFromProperEuler:Hw,normalize:_i,denormalize:Ja};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*o+t.x,this.y=s*o+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,i,o,s,r,a,c,l){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l)}set(t,e,i,o,s,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],_=o[0],v=o[3],g=o[6],w=o[1],S=o[4],y=o[7],H=o[2],P=o[5],U=o[8];return s[0]=r*_+a*w+c*H,s[3]=r*v+a*S+c*P,s[6]=r*g+a*y+c*U,s[1]=l*_+u*w+f*H,s[4]=l*v+u*S+f*P,s[7]=l*g+u*y+f*U,s[2]=h*_+d*w+m*H,s[5]=h*v+d*S+m*P,s[8]=h*g+d*y+m*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-i*s*u+i*a*c+o*s*l-o*r*c}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,h=a*c-u*s,d=l*s-r*c,m=e*f+i*h+o*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(o*l-u*i)*_,t[2]=(a*i-o*r)*_,t[3]=h*_,t[4]=(u*e-o*c)*_,t[5]=(o*s-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(r*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jh.makeScale(t,e)),this}rotate(t){return this.premultiply(Jh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jh=new ve;function V_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Yf(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vw(){const n=Yf("canvas");return n.style.display="block",n}const rg={};function O0(n){n in rg||(rg[n]=!0,console.warn(n))}function Gw(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Ww(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $w(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ze={enabled:!0,workingColorSpace:n0,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Je&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Je&&(n.r=wc(n.r),n.g=wc(n.g),n.b=wc(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fr?Sh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ag=[.64,.33,.3,.6,.15,.06],cg=[.2126,.7152,.0722],lg=[.3127,.329],ug=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fg=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ze.define({[n0]:{primaries:ag,whitePoint:lg,transfer:Sh,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:cg,workingColorSpaceConfig:{unpackColorSpace:Wi},outputColorSpaceConfig:{drawingBufferColorSpace:Wi}},[Wi]:{primaries:ag,whitePoint:lg,transfer:Je,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:cg,outputColorSpaceConfig:{drawingBufferColorSpace:Wi}}});let Aa;class Xw{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Aa===void 0&&(Aa=Yf("canvas")),Aa.width=t.width,Aa.height=t.height;const i=Aa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Aa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yf("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ns(s[r]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ns(e[i]/255)*255):e[i]=Ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qw=0;class G_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qw++}),this.uuid=xa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Qh(o[r].image)):s.push(Qh(o[r]))}else s=Qh(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yw=0;class pi extends i0{constructor(t=pi.DEFAULT_IMAGE,e=pi.DEFAULT_MAPPING,i=Jr,o=Jr,s=ho,r=xr,a=Io,c=Vs,l=pi.DEFAULT_ANISOTROPY,u=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=xa(),this.name="",this.source=new G_(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==L_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $f:t.x=t.x-Math.floor(t.x);break;case Jr:t.x=t.x<0?0:1;break;case Lp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $f:t.y=t.y-Math.floor(t.y);break;case Jr:t.y=t.y<0?0:1;break;case Lp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=L_;pi.DEFAULT_ANISOTROPY=1;class Qe{constructor(t=0,e=0,i=0,o=1){Qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],m=c[9],_=c[2],v=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,y=(d+1)/2,H=(g+1)/2,P=(u+h)/4,U=(f+_)/4,F=(m+v)/4;return S>y&&S>H?S<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(S),o=P/i,s=U/i):y>H?y<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),i=P/o,s=F/o):H<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(H),i=U/s,o=F/s),this.set(i,o,s,e),this}let w=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(v-m)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kw extends i0{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);const o={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ho,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pi(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new G_(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends Kw{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class W_ extends pi{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jw extends pi{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,r,a){let c=i[o+0],l=i[o+1],u=i[o+2],f=i[o+3];const h=s[r+0],d=s[r+1],m=s[r+2],_=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==h||l!==d||u!==m){let v=1-a;const g=c*h+l*d+u*m+f*_,w=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const H=Math.sqrt(S),P=Math.atan2(H,g*w);v=Math.sin(v*P)/H,a=Math.sin(a*P)/H}const y=a*w;if(c=c*v+h*y,l=l*v+d*y,u=u*v+m*y,f=f*v+_*y,v===1-a){const H=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=H,l*=H,u*=H,f*=H}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,o,s,r){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],f=s[r],h=s[r+1],d=s[r+2],m=s[r+3];return t[e]=a*m+u*f+c*d-l*h,t[e+1]=c*m+u*h+l*f-a*d,t[e+2]=l*m+u*d+a*h-c*f,t[e+3]=u*m-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),f=a(s/2),h=c(i/2),d=c(o/2),m=c(s/2);switch(r){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(r-o)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-l)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(r-o)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-i*l,this._z=s*u+r*l+i*c-o*a,this._w=r*u-i*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=r*f+this._w*h,this._x=i*f+this._x*h,this._y=o*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hg.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*i),u=2*(a*e-s*o),f=2*(s*i-r*e);return this.x=e+c*l+r*f-a*u,this.y=i+c*u+a*l-s*f,this.z=o+c*f+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-i*c,this.z=i*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return td.copy(this).projectOnVector(t),this.sub(td)}reflect(t){return this.sub(td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new z,hg=new Hn;class Ur{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bo.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bo.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bo.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bo):bo.fromBufferAttribute(s,r),bo.applyMatrix4(t.matrixWorld),this.expandByPoint(bo);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hu.copy(i.boundingBox)),hu.applyMatrix4(t.matrixWorld),this.union(hu)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bo),bo.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(v0),du.subVectors(this.max,v0),Ra.subVectors(t.a,v0),Ca.subVectors(t.b,v0),Pa.subVectors(t.c,v0),Zs.subVectors(Ca,Ra),Js.subVectors(Pa,Ca),zr.subVectors(Ra,Pa);let e=[0,-Zs.z,Zs.y,0,-Js.z,Js.y,0,-zr.z,zr.y,Zs.z,0,-Zs.x,Js.z,0,-Js.x,zr.z,0,-zr.x,-Zs.y,Zs.x,0,-Js.y,Js.x,0,-zr.y,zr.x,0];return!ed(e,Ra,Ca,Pa,du)||(e=[1,0,0,0,1,0,0,0,1],!ed(e,Ra,Ca,Pa,du))?!1:(pu.crossVectors(Zs,Js),e=[pu.x,pu.y,pu.z],ed(e,Ra,Ca,Pa,du))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bo).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bo).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ps=[new z,new z,new z,new z,new z,new z,new z,new z],bo=new z,hu=new Ur,Ra=new z,Ca=new z,Pa=new z,Zs=new z,Js=new z,zr=new z,v0=new z,du=new z,pu=new z,Or=new z;function ed(n,t,e,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){Or.fromArray(n,s);const a=o.x*Math.abs(Or.x)+o.y*Math.abs(Or.y)+o.z*Math.abs(Or.z),c=t.dot(Or),l=e.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Zw=new Ur,x0=new z,nd=new z;class Ys{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zw.setFromPoints(t).getCenter(i);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;x0.subVectors(t,this.center);const e=x0.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(x0,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(x0.copy(t.center).add(nd)),this.expandByPoint(x0.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ms=new z,id=new z,mu=new z,Qs=new z,od=new z,gu=new z,sd=new z;let xm=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){id.copy(t).add(e).multiplyScalar(.5),mu.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(id);const s=t.distanceTo(e)*.5,r=-this.direction.dot(mu),a=Qs.dot(this.direction),c=-Qs.dot(mu),l=Qs.lengthSq(),u=Math.abs(1-r*r);let f,h,d,m;if(u>0)if(f=r*c-a,h=r*a-c,m=s*u,f>=0)if(h>=-m)if(h<=m){const _=1/u;f*=_,h*=_,d=f*(f+r*h+2*a)+h*(r*f+h+2*c)+l}else h=s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-r*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(r*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=r>0?-s:s,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(id).addScaledVector(mu,h),d}intersectSphere(t,e){ms.subVectors(t.center,this.origin);const i=ms.dot(this.direction),o=ms.dot(ms)-i*i,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,o=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,o=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,i,o,s){od.subVectors(e,t),gu.subVectors(i,t),sd.crossVectors(od,gu);let r=this.direction.dot(sd),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qs.subVectors(this.origin,t);const c=a*this.direction.dot(gu.crossVectors(Qs,gu));if(c<0)return null;const l=a*this.direction.dot(od.cross(Qs));if(l<0||c+l>r)return null;const u=-a*Qs.dot(sd);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class he{constructor(t,e,i,o,s,r,a,c,l,u,f,h,d,m,_,v){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,c,l,u,f,h,d,m,_,v)}set(t,e,i,o,s,r,a,c,l,u,f,h,d,m,_,v){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=o,g[1]=s,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/La.setFromMatrixColumn(t,0).length(),s=1/La.setFromMatrixColumn(t,1).length(),r=1/La.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=r*u,d=r*f,m=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=m+d*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,m=l*u,_=l*f;e[0]=h+_*a,e[4]=m*a-d,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=d*a-m,e[6]=_+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,m=l*u,_=l*f;e[0]=h-_*a,e[4]=-r*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=r*u,e[9]=_-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,d=r*f,m=a*u,_=a*f;e[0]=c*u,e[4]=m*l-d,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,d=r*l,m=a*c,_=a*l;e[0]=c*u,e[4]=_-h*f,e[8]=m*f+d,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+m,e[10]=h-_*f}else if(t.order==="XZY"){const h=r*c,d=r*l,m=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=r*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jw,t,Qw)}lookAt(t,e,i){const o=this.elements;return Bi.subVectors(t,e),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),tr.crossVectors(i,Bi),tr.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),tr.crossVectors(i,Bi)),tr.normalize(),vu.crossVectors(Bi,tr),o[0]=tr.x,o[4]=vu.x,o[8]=Bi.x,o[1]=tr.y,o[5]=vu.y,o[9]=Bi.y,o[2]=tr.z,o[6]=vu.z,o[10]=Bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],_=i[6],v=i[10],g=i[14],w=i[3],S=i[7],y=i[11],H=i[15],P=o[0],U=o[4],F=o[8],R=o[12],b=o[1],k=o[5],O=o[9],B=o[13],G=o[2],j=o[6],X=o[10],at=o[14],J=o[3],ut=o[7],ht=o[11],wt=o[15];return s[0]=r*P+a*b+c*G+l*J,s[4]=r*U+a*k+c*j+l*ut,s[8]=r*F+a*O+c*X+l*ht,s[12]=r*R+a*B+c*at+l*wt,s[1]=u*P+f*b+h*G+d*J,s[5]=u*U+f*k+h*j+d*ut,s[9]=u*F+f*O+h*X+d*ht,s[13]=u*R+f*B+h*at+d*wt,s[2]=m*P+_*b+v*G+g*J,s[6]=m*U+_*k+v*j+g*ut,s[10]=m*F+_*O+v*X+g*ht,s[14]=m*R+_*B+v*at+g*wt,s[3]=w*P+S*b+y*G+H*J,s[7]=w*U+S*k+y*j+H*ut,s[11]=w*F+S*O+y*X+H*ht,s[15]=w*R+S*B+y*at+H*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],_=t[7],v=t[11],g=t[15];return m*(+s*c*f-o*l*f-s*a*h+i*l*h+o*a*d-i*c*d)+_*(+e*c*d-e*l*h+s*r*h-o*r*d+o*l*u-s*c*u)+v*(+e*l*f-e*a*d-s*r*f+i*r*d+s*a*u-i*l*u)+g*(-o*a*u-e*c*f+e*a*h+o*r*f-i*r*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],_=t[13],v=t[14],g=t[15],w=f*v*l-_*h*l+_*c*d-a*v*d-f*c*g+a*h*g,S=m*h*l-u*v*l-m*c*d+r*v*d+u*c*g-r*h*g,y=u*_*l-m*f*l+m*a*d-r*_*d-u*a*g+r*f*g,H=m*f*c-u*_*c-m*a*h+r*_*h+u*a*v-r*f*v,P=e*w+i*S+o*y+s*H;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return t[0]=w*U,t[1]=(_*h*s-f*v*s-_*o*d+i*v*d+f*o*g-i*h*g)*U,t[2]=(a*v*s-_*c*s+_*o*l-i*v*l-a*o*g+i*c*g)*U,t[3]=(f*c*s-a*h*s-f*o*l+i*h*l+a*o*d-i*c*d)*U,t[4]=S*U,t[5]=(u*v*s-m*h*s+m*o*d-e*v*d-u*o*g+e*h*g)*U,t[6]=(m*c*s-r*v*s-m*o*l+e*v*l+r*o*g-e*c*g)*U,t[7]=(r*h*s-u*c*s+u*o*l-e*h*l-r*o*d+e*c*d)*U,t[8]=y*U,t[9]=(m*f*s-u*_*s-m*i*d+e*_*d+u*i*g-e*f*g)*U,t[10]=(r*_*s-m*a*s+m*i*l-e*_*l-r*i*g+e*a*g)*U,t[11]=(u*a*s-r*f*s-u*i*l+e*f*l+r*i*d-e*a*d)*U,t[12]=H*U,t[13]=(u*_*o-m*f*o+m*i*h-e*_*h-u*i*v+e*f*v)*U,t[14]=(m*a*o-r*_*o-m*i*c+e*_*c+r*i*v-e*a*v)*U,t[15]=(r*f*o-u*a*o+u*i*c-e*f*c-r*i*h+e*a*h)*U,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,r){return this.set(1,i,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,u=r+r,f=a+a,h=s*l,d=s*u,m=s*f,_=r*u,v=r*f,g=a*f,w=c*l,S=c*u,y=c*f,H=i.x,P=i.y,U=i.z;return o[0]=(1-(_+g))*H,o[1]=(d+y)*H,o[2]=(m-S)*H,o[3]=0,o[4]=(d-y)*P,o[5]=(1-(h+g))*P,o[6]=(v+w)*P,o[7]=0,o[8]=(m+S)*U,o[9]=(v-w)*U,o[10]=(1-(h+_))*U,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=La.set(o[0],o[1],o[2]).length();const r=La.set(o[4],o[5],o[6]).length(),a=La.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Eo.copy(this);const l=1/s,u=1/r,f=1/a;return Eo.elements[0]*=l,Eo.elements[1]*=l,Eo.elements[2]*=l,Eo.elements[4]*=u,Eo.elements[5]*=u,Eo.elements[6]*=u,Eo.elements[8]*=f,Eo.elements[9]*=f,Eo.elements[10]*=f,e.setFromRotationMatrix(Eo),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,o,s,r,a=As){const c=this.elements,l=2*s/(e-t),u=2*s/(i-o),f=(e+t)/(e-t),h=(i+o)/(i-o);let d,m;if(a===As)d=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Xf)d=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,o,s,r,a=As){const c=this.elements,l=1/(e-t),u=1/(i-o),f=1/(r-s),h=(e+t)*l,d=(i+o)*u;let m,_;if(a===As)m=(r+s)*f,_=-2*f;else if(a===Xf)m=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const La=new z,Eo=new he,Jw=new z(0,0,0),Qw=new z(1,1,1),tr=new z,vu=new z,Bi=new z,dg=new he,pg=new Hn;class $n{constructor(t=0,e=0,i=0,o=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],f=o[2],h=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pg.setFromEuler(this),this.setFromQuaternion(pg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class _m{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tS=0;const mg=new z,Ia=new Hn,gs=new he,xu=new z,_0=new z,eS=new z,nS=new Hn,gg=new z(1,0,0),vg=new z(0,1,0),xg=new z(0,0,1),_g={type:"added"},iS={type:"removed"},Da={type:"childadded",child:null},rd={type:"childremoved",child:null};class In extends i0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const t=new z,e=new $n,i=new Hn,o=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new he},normalMatrix:{value:new ve}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _m,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.premultiply(Ia),this}rotateX(t){return this.rotateOnAxis(gg,t)}rotateY(t){return this.rotateOnAxis(vg,t)}rotateZ(t){return this.rotateOnAxis(xg,t)}translateOnAxis(t,e){return mg.copy(t).applyQuaternion(this.quaternion),this.position.add(mg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gg,t)}translateY(t){return this.translateOnAxis(vg,t)}translateZ(t){return this.translateOnAxis(xg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xu.copy(t):xu.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),_0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(_0,xu,this.up):gs.lookAt(xu,_0,this.up),this.quaternion.setFromRotationMatrix(gs),o&&(gs.extractRotation(o.matrixWorld),Ia.setFromRotationMatrix(gs),this.quaternion.premultiply(Ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_g),Da.child=t,this.dispatchEvent(Da),Da.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(iS),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_g),Da.child=t,this.dispatchEvent(Da),Da.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_0,t,eS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_0,nS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=o,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}In.DEFAULT_UP=new z(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const To=new z,vs=new z,ad=new z,xs=new z,Ua=new z,Na=new z,Mg=new z,cd=new z,ld=new z,ud=new z,fd=new Qe,hd=new Qe,dd=new Qe;class Lo{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),To.subVectors(t,e),o.cross(To);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){To.subVectors(o,e),vs.subVectors(i,e),ad.subVectors(t,e);const r=To.dot(To),a=To.dot(vs),c=To.dot(ad),l=vs.dot(vs),u=vs.dot(ad),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,m=(r*u-a*c)*h;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,o,s,r,a,c){return this.getBarycoord(t,e,i,o,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xs.x),c.addScaledVector(r,xs.y),c.addScaledVector(a,xs.z),c)}static getInterpolatedAttribute(t,e,i,o,s,r){return fd.setScalar(0),hd.setScalar(0),dd.setScalar(0),fd.fromBufferAttribute(t,e),hd.fromBufferAttribute(t,i),dd.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(fd,s.x),r.addScaledVector(hd,s.y),r.addScaledVector(dd,s.z),r}static isFrontFacing(t,e,i,o){return To.subVectors(i,e),vs.subVectors(t,e),To.cross(vs).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return To.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),To.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Lo.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Lo.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Lo.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Lo.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Lo.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let r,a;Ua.subVectors(o,i),Na.subVectors(s,i),cd.subVectors(t,i);const c=Ua.dot(cd),l=Na.dot(cd);if(c<=0&&l<=0)return e.copy(i);ld.subVectors(t,o);const u=Ua.dot(ld),f=Na.dot(ld);if(u>=0&&f<=u)return e.copy(o);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(Ua,r);ud.subVectors(t,s);const d=Ua.dot(ud),m=Na.dot(ud);if(m>=0&&d<=m)return e.copy(s);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Na,a);const v=u*m-d*f;if(v<=0&&f-u>=0&&d-m>=0)return Mg.subVectors(s,o),a=(f-u)/(f-u+(d-m)),e.copy(o).addScaledVector(Mg,a);const g=1/(v+_+h);return r=_*g,a=h*g,e.copy(i).addScaledVector(Ua,r).addScaledVector(Na,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},_u={h:0,s:0,l:0};function pd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,i,o=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.toWorkingColorSpace(this,o),this}setHSL(t,e,i,o=ze.workingColorSpace){if(t=vm(t,1),e=Zn(e,0,1),i=Zn(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=pd(r,s,t+1/3),this.g=pd(r,s,t),this.b=pd(r,s,t-1/3)}return ze.toWorkingColorSpace(this,o),this}setStyle(t,e=Wi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wi){const i=$_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=wc(t.r),this.g=wc(t.g),this.b=wc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wi){return ze.fromWorkingColorSpace(ai.copy(this),t),Math.round(Zn(ai.r*255,0,255))*65536+Math.round(Zn(ai.g*255,0,255))*256+Math.round(Zn(ai.b*255,0,255))}getHexString(t=Wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(ai.copy(this),e);const i=ai.r,o=ai.g,s=ai.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(o-s)/f+(o<s?6:0);break;case o:c=(s-i)/f+2;break;case s:c=(i-o)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Wi){ze.fromWorkingColorSpace(ai.copy(this),t);const e=ai.r,i=ai.g,o=ai.b;return t!==Wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(_u);const i=tl(er.h,_u.h,e),o=tl(er.s,_u.s,e),s=tl(er.l,_u.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ai=new St;St.NAMES=$_;let oS=0;class o0 extends i0{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=xa(),this.name="",this.blending=oa,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mp,this.blendDst=yp,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Lc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mp&&(i.blendSrc=this.blendSrc),this.blendDst!==yp&&(i.blendDst=this.blendDst),this.blendEquation!==qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ng&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ta&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ta&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ta&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends o0{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=E_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Nn=new z,Mu=new ct;class Bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ig,this.updateRanges=[],this.gpuType=ts,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mu.fromBufferAttribute(this,e),Mu.applyMatrix3(t),this.setXY(e,Mu.x,Mu.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ja(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_i(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ja(e,this.array)),e}setX(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ja(e,this.array)),e}setY(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ja(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ja(e,this.array)),e}setW(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array),o=_i(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),i=_i(i,this.array),o=_i(o,this.array),s=_i(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ig&&(t.usage=this.usage),t}}class X_ extends Bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class q_ extends Bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends Bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let sS=0;const oo=new he,md=new In,Fa=new z,Hi=new Ur,M0=new Ur,Kn=new z;class tn extends i0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V_(t)?q_:X_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ve().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oo.makeRotationFromQuaternion(t),this.applyMatrix4(oo),this}rotateX(t){return oo.makeRotationX(t),this.applyMatrix4(oo),this}rotateY(t){return oo.makeRotationY(t),this.applyMatrix4(oo),this}rotateZ(t){return oo.makeRotationZ(t),this.applyMatrix4(oo),this}translate(t,e,i){return oo.makeTranslation(t,e,i),this.applyMatrix4(oo),this}scale(t,e,i){return oo.makeScale(t,e,i),this.applyMatrix4(oo),this}lookAt(t){return md.lookAt(t),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(i,3))}else{for(let i=0,o=e.count;i<o;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];Hi.setFromBufferAttribute(s),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];M0.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Hi.min,M0.min),Hi.expandByPoint(Kn),Kn.addVectors(Hi.max,M0.max),Hi.expandByPoint(Kn)):(Hi.expandByPoint(M0.min),Hi.expandByPoint(M0.max))}Hi.getCenter(i);let o=0;for(let s=0,r=t.count;s<r;s++)Kn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(Kn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kn.fromBufferAttribute(a,l),c&&(Fa.fromBufferAttribute(t,l),Kn.add(Fa)),o=Math.max(o,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new z,c[F]=new z;const l=new z,u=new z,f=new z,h=new ct,d=new ct,m=new ct,_=new z,v=new z;function g(F,R,b){l.fromBufferAttribute(i,F),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,b),h.fromBufferAttribute(s,F),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),u.sub(l),f.sub(l),d.sub(h),m.sub(h);const k=1/(d.x*m.y-m.x*d.y);isFinite(k)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(k),v.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(k),a[F].add(_),a[R].add(_),a[b].add(_),c[F].add(v),c[R].add(v),c[b].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,R=w.length;F<R;++F){const b=w[F],k=b.start,O=b.count;for(let B=k,G=k+O;B<G;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new z,y=new z,H=new z,P=new z;function U(F){H.fromBufferAttribute(o,F),P.copy(H);const R=a[F];S.copy(R),S.sub(H.multiplyScalar(H.dot(R))).normalize(),y.crossVectors(P,R);const k=y.dot(c[F])<0?-1:1;r.setXYZW(F,S.x,S.y,S.z,k)}for(let F=0,R=w.length;F<R;++F){const b=w[F],k=b.start,O=b.count;for(let B=k,G=k+O;B<G;B+=3)U(t.getX(B+0)),U(t.getX(B+1)),U(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const o=new z,s=new z,r=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(t)for(let h=0,d=t.count;h<d;h+=3){const m=t.getX(h+0),_=t.getX(h+1),v=t.getX(h+2);o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)o.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,m=0;for(let _=0,v=c.length;_<v;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)h[m++]=l[d++]}return new Bn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(o[c]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yg=new he,Br=new xm,yu=new Ys,wg=new z,wu=new z,Su=new z,bu=new z,gd=new z,Eu=new z,Sg=new z,Tu=new z;class Bt extends In{constructor(t=new tn,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Eu.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(gd.fromBufferAttribute(f,t),r?Eu.addScaledVector(gd,u):Eu.addScaledVector(gd.sub(e),u))}e.add(Eu)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yu.copy(i.boundingSphere),yu.applyMatrix4(s),Br.copy(t.ray).recast(t.near),!(yu.containsPoint(Br.origin)===!1&&(Br.intersectSphere(yu,wg)===null||Br.origin.distanceToSquared(wg)>(t.far-t.near)**2))&&(yg.copy(s).invert(),Br.copy(t.ray).applyMatrix4(yg),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,i){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const v=h[m],g=r[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=w,H=S;y<H;y+=3){const P=a.getX(y),U=a.getX(y+1),F=a.getX(y+2);o=Au(this,g,t,i,l,u,f,P,U,F),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=v.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=m,g=_;v<g;v+=3){const w=a.getX(v),S=a.getX(v+1),y=a.getX(v+2);o=Au(this,r,t,i,l,u,f,w,S,y),o&&(o.faceIndex=Math.floor(v/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const v=h[m],g=r[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let y=w,H=S;y<H;y+=3){const P=y,U=y+1,F=y+2;o=Au(this,g,t,i,l,u,f,P,U,F),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=v.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let v=m,g=_;v<g;v+=3){const w=v,S=v+1,y=v+2;o=Au(this,r,t,i,l,u,f,w,S,y),o&&(o.faceIndex=Math.floor(v/3),e.push(o))}}}}function rS(n,t,e,i,o,s,r,a){let c;if(t.side===bi?c=i.intersectTriangle(r,s,o,!0,a):c=i.intersectTriangle(o,s,r,t.side===Rr,a),c===null)return null;Tu.copy(a),Tu.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Tu);return l<e.near||l>e.far?null:{distance:l,point:Tu.clone(),object:n}}function Au(n,t,e,i,o,s,r,a,c,l){n.getVertexPosition(a,wu),n.getVertexPosition(c,Su),n.getVertexPosition(l,bu);const u=rS(n,t,e,i,wu,Su,bu,Sg);if(u){const f=new z;Lo.getBarycoord(Sg,wu,Su,bu,f),o&&(u.uv=Lo.getInterpolatedAttribute(o,a,c,l,f,new ct)),s&&(u.uv1=Lo.getInterpolatedAttribute(s,a,c,l,f,new ct)),r&&(u.normal=Lo.getInterpolatedAttribute(r,a,c,l,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new z,materialIndex:0};Lo.getNormal(wu,Su,bu,h.normal),u.face=h,u.barycoord=f}return u}class be extends tn{constructor(t=1,e=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,i,e,t,r,s,0),m("z","y","x",1,-1,i,e,-t,r,s,1),m("x","z","y",1,1,t,i,e,o,r,2),m("x","z","y",1,-1,t,i,-e,o,r,3),m("x","y","z",1,-1,t,e,i,o,s,4),m("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function m(_,v,g,w,S,y,H,P,U,F,R){const b=y/U,k=H/F,O=y/2,B=H/2,G=P/2,j=U+1,X=F+1;let at=0,J=0;const ut=new z;for(let ht=0;ht<X;ht++){const wt=ht*k-B;for(let Jt=0;Jt<j;Jt++){const _e=Jt*b-O;ut[_]=_e*w,ut[v]=wt*S,ut[g]=G,l.push(ut.x,ut.y,ut.z),ut[_]=0,ut[v]=0,ut[g]=P>0?1:-1,u.push(ut.x,ut.y,ut.z),f.push(Jt/U),f.push(1-ht/F),at+=1}}for(let ht=0;ht<F;ht++)for(let wt=0;wt<U;wt++){const Jt=h+wt+j*ht,_e=h+wt+j*(ht+1),nt=h+(wt+1)+j*(ht+1),mt=h+(wt+1)+j*ht;c.push(Jt,_e,mt),c.push(_e,nt,mt),J+=6}a.addGroup(d,J,R),d+=J,h+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fc(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function Mi(n){const t={};for(let e=0;e<n.length;e++){const i=Fc(n[e]);for(const o in i)t[o]=i[o]}return t}function aS(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Y_(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const _l={clone:Fc,merge:Mi};var cS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends o0{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cS,this.fragmentShader=lS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fc(t.uniforms),this.uniformsGroups=aS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class K_ extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=As}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new z,bg=new ct,Eg=new ct;class Xi extends K_{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Q0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Q0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,bg,Eg),e.subVectors(Eg,bg)}setViewOffset(t,e,i,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Q0*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*i/l,o*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ka=-90,za=1;class uS extends In{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Xi(ka,za,t,e);o.layers=this.layers,this.add(o);const s=new Xi(ka,za,t,e);s.layers=this.layers,this.add(s);const r=new Xi(ka,za,t,e);r.layers=this.layers,this.add(r);const a=new Xi(ka,za,t,e);a.layers=this.layers,this.add(a);const c=new Xi(ka,za,t,e);c.layers=this.layers,this.add(c);const l=new Xi(ka,za,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===As)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xf)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,r),t.setRenderTarget(i,2,o),t.render(e,a),t.setRenderTarget(i,3,o),t.render(e,c),t.setRenderTarget(i,4,o),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,o),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class j_ extends pi{constructor(t,e,i,o,s,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ic,super(t,e,i,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fS extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new j_(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ho}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new be(5,5,5),s=new Ie({name:"CubemapFromEquirect",uniforms:Fc(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:Us});s.uniforms.tEquirect.value=e;const r=new Bt(o,s),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=ho),new uS(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,o);t.setRenderTarget(s)}}const vd=new z,hS=new z,dS=new ve;class lr{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=vd.subVectors(i,e).cross(hS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(vd),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||dS.getNormalMatrix(t),o=this.coplanarPoint(vd).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Ys,Ru=new z;class Mm{constructor(t=new lr,e=new lr,i=new lr,o=new lr,s=new lr,r=new lr){this.planes=[t,e,i,o,s,r]}set(t,e,i,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=As){const i=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],f=o[6],h=o[7],d=o[8],m=o[9],_=o[10],v=o[11],g=o[12],w=o[13],S=o[14],y=o[15];if(i[0].setComponents(c-s,h-l,v-d,y-g).normalize(),i[1].setComponents(c+s,h+l,v+d,y+g).normalize(),i[2].setComponents(c+r,h+u,v+m,y+w).normalize(),i[3].setComponents(c-r,h-u,v-m,y-w).normalize(),i[4].setComponents(c-a,h-f,v-_,y-S).normalize(),e===As)i[5].setComponents(c+a,h+f,v+_,y+S).normalize();else if(e===Xf)i[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Ru.x=o.normal.x>0?t.max.x:t.min.x,Ru.y=o.normal.y>0?t.max.y:t.min.y,Ru.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ru)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Z_(){let n=null,t=!1,e=null,i=null;function o(s,r){e(s,r),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function pS(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const _=f[d];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class Xe extends tn{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,f=t/a,h=e/c,d=[],m=[],_=[],v=[];for(let g=0;g<u;g++){const w=g*h-r;for(let S=0;S<l;S++){const y=S*f-s;m.push(y,-w,0),_.push(0,0,1),v.push(S/a),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<a;w++){const S=w+l*g,y=w+l*(g+1),H=w+1+l*(g+1),P=w+1+l*g;d.push(S,y,P),d.push(y,H,P)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.widthSegments,t.heightSegments)}}var mS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gS=`#ifdef USE_ALPHAHASH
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
#endif`,vS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_S=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yS=`#ifdef USE_AOMAP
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
#endif`,wS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SS=`#ifdef USE_BATCHING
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
#endif`,bS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ES=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RS=`#ifdef USE_IRIDESCENCE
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
#endif`,CS=`#ifdef USE_BUMPMAP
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
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,US=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,FS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zS=`#define PI 3.141592653589793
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
} // validated`,OS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,BS=`vec3 transformedNormal = objectNormal;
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
#endif`,HS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$S="gl_FragColor = linearToOutputTexel( gl_FragColor );",XS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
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
#endif`,JS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rb=`uniform bool receiveShadow;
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
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,db=`struct PhysicalMaterial {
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
}`,pb=`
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Db=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kb=`#ifdef USE_NORMALMAP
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
#endif`,zb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,t4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e4=`#ifdef USE_SKINNING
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
#endif`,n4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i4=`#ifdef USE_SKINNING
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
#endif`,o4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c4=`#ifdef USE_TRANSMISSION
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
#endif`,l4=`#ifdef USE_TRANSMISSION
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
#endif`,u4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m4=`uniform sampler2D t2D;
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
}`,g4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M4=`#include <common>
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
}`,y4=`#if DEPTH_PACKING == 3200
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
}`,w4=`#define DISTANCE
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
}`,S4=`#define DISTANCE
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
}`,b4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T4=`uniform float scale;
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
}`,A4=`uniform vec3 diffuse;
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
}`,R4=`#include <common>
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
}`,C4=`uniform vec3 diffuse;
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
}`,P4=`#define LAMBERT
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
}`,L4=`#define LAMBERT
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
}`,I4=`#define MATCAP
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
}`,D4=`#define MATCAP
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
}`,U4=`#define NORMAL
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
}`,N4=`#define NORMAL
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
}`,F4=`#define PHONG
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
}`,k4=`#define PHONG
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
}`,z4=`#define STANDARD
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
}`,O4=`#define STANDARD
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
}`,B4=`#define TOON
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
}`,H4=`#define TOON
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
}`,V4=`uniform float size;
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
}`,G4=`uniform vec3 diffuse;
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
}`,W4=`#include <common>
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
}`,$4=`uniform vec3 color;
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
}`,X4=`uniform float rotation;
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
}`,q4=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:mS,alphahash_pars_fragment:gS,alphamap_fragment:vS,alphamap_pars_fragment:xS,alphatest_fragment:_S,alphatest_pars_fragment:MS,aomap_fragment:yS,aomap_pars_fragment:wS,batching_pars_vertex:SS,batching_vertex:bS,begin_vertex:ES,beginnormal_vertex:TS,bsdfs:AS,iridescence_fragment:RS,bumpmap_pars_fragment:CS,clipping_planes_fragment:PS,clipping_planes_pars_fragment:LS,clipping_planes_pars_vertex:IS,clipping_planes_vertex:DS,color_fragment:US,color_pars_fragment:NS,color_pars_vertex:FS,color_vertex:kS,common:zS,cube_uv_reflection_fragment:OS,defaultnormal_vertex:BS,displacementmap_pars_vertex:HS,displacementmap_vertex:VS,emissivemap_fragment:GS,emissivemap_pars_fragment:WS,colorspace_fragment:$S,colorspace_pars_fragment:XS,envmap_fragment:qS,envmap_common_pars_fragment:YS,envmap_pars_fragment:KS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:ab,envmap_vertex:ZS,fog_vertex:JS,fog_pars_vertex:QS,fog_fragment:tb,fog_pars_fragment:eb,gradientmap_pars_fragment:nb,lightmap_pars_fragment:ib,lights_lambert_fragment:ob,lights_lambert_pars_fragment:sb,lights_pars_begin:rb,lights_toon_fragment:cb,lights_toon_pars_fragment:lb,lights_phong_fragment:ub,lights_phong_pars_fragment:fb,lights_physical_fragment:hb,lights_physical_pars_fragment:db,lights_fragment_begin:pb,lights_fragment_maps:mb,lights_fragment_end:gb,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:xb,logdepthbuf_pars_vertex:_b,logdepthbuf_vertex:Mb,map_fragment:yb,map_pars_fragment:wb,map_particle_fragment:Sb,map_particle_pars_fragment:bb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Tb,morphinstance_vertex:Ab,morphcolor_vertex:Rb,morphnormal_vertex:Cb,morphtarget_pars_vertex:Pb,morphtarget_vertex:Lb,normal_fragment_begin:Ib,normal_fragment_maps:Db,normal_pars_fragment:Ub,normal_pars_vertex:Nb,normal_vertex:Fb,normalmap_pars_fragment:kb,clearcoat_normal_fragment_begin:zb,clearcoat_normal_fragment_maps:Ob,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:Hb,opaque_fragment:Vb,packing:Gb,premultiplied_alpha_fragment:Wb,project_vertex:$b,dithering_fragment:Xb,dithering_pars_fragment:qb,roughnessmap_fragment:Yb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:Zb,shadowmap_vertex:Jb,shadowmask_pars_fragment:Qb,skinbase_vertex:t4,skinning_pars_vertex:e4,skinning_vertex:n4,skinnormal_vertex:i4,specularmap_fragment:o4,specularmap_pars_fragment:s4,tonemapping_fragment:r4,tonemapping_pars_fragment:a4,transmission_fragment:c4,transmission_pars_fragment:l4,uv_pars_fragment:u4,uv_pars_vertex:f4,uv_vertex:h4,worldpos_vertex:d4,background_vert:p4,background_frag:m4,backgroundCube_vert:g4,backgroundCube_frag:v4,cube_vert:x4,cube_frag:_4,depth_vert:M4,depth_frag:y4,distanceRGBA_vert:w4,distanceRGBA_frag:S4,equirect_vert:b4,equirect_frag:E4,linedashed_vert:T4,linedashed_frag:A4,meshbasic_vert:R4,meshbasic_frag:C4,meshlambert_vert:P4,meshlambert_frag:L4,meshmatcap_vert:I4,meshmatcap_frag:D4,meshnormal_vert:U4,meshnormal_frag:N4,meshphong_vert:F4,meshphong_frag:k4,meshphysical_vert:z4,meshphysical_frag:O4,meshtoon_vert:B4,meshtoon_frag:H4,points_vert:V4,points_frag:G4,shadow_vert:W4,shadow_frag:$4,sprite_vert:X4,sprite_frag:q4},At={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},jo={basic:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Mi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Mi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Mi([At.points,At.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Mi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Mi([At.common,At.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Mi([At.sprite,At.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Mi([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Mi([At.lights,At.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};jo.physical={uniforms:Mi([jo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Cu={r:0,b:0,g:0},Vr=new $n,Y4=new he;function K4(n,t,e,i,o,s,r){const a=new St(0);let c=s===!0?0:1,l,u,f=null,h=0,d=null;function m(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const y=m(w);y===null?g(a,c):y&&y.isColor&&(g(y,1),S=!0);const H=n.xr.getEnvironmentBlendMode();H==="additive"?i.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,S){const y=m(S);y&&(y.isCubeTexture||y.mapping===wh)?(u===void 0&&(u=new Bt(new be(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Fc(jo.backgroundCube.uniforms),vertexShader:jo.backgroundCube.vertexShader,fragmentShader:jo.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Vr.copy(S.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Y4.makeRotationFromEuler(Vr)),u.material.toneMapped=ze.getTransfer(y.colorSpace)!==Je,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Bt(new Xe(2,2),new Ie({name:"BackgroundMaterial",uniforms:Fc(jo.background.uniforms),vertexShader:jo.background.vertexShader,fragmentShader:jo.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ze.getTransfer(y.colorSpace)!==Je,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,S){w.getRGB(Cu,Y_(n)),i.buffers.color.setClear(Cu.r,Cu.g,Cu.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,g(a,c)},render:_,addToRenderList:v}}function j4(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=h(null);let s=o,r=!1;function a(b,k,O,B,G){let j=!1;const X=f(B,O,k);s!==X&&(s=X,l(s.object)),j=d(b,B,O,G),j&&m(b,B,O,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(b,k,O,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,k,O){const B=O.wireframe===!0;let G=i[b.id];G===void 0&&(G={},i[b.id]=G);let j=G[k.id];j===void 0&&(j={},G[k.id]=j);let X=j[B];return X===void 0&&(X=h(c()),j[B]=X),X}function h(b){const k=[],O=[],B=[];for(let G=0;G<e;G++)k[G]=0,O[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,k,O,B){const G=s.attributes,j=k.attributes;let X=0;const at=O.getAttributes();for(const J in at)if(at[J].location>=0){const ht=G[J];let wt=j[J];if(wt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),ht===void 0||ht.attribute!==wt||wt&&ht.data!==wt.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function m(b,k,O,B){const G={},j=k.attributes;let X=0;const at=O.getAttributes();for(const J in at)if(at[J].location>=0){let ht=j[J];ht===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));const wt={};wt.attribute=ht,ht&&ht.data&&(wt.data=ht.data),G[J]=wt,X++}s.attributes=G,s.attributesNum=X,s.index=B}function _(){const b=s.newAttributes;for(let k=0,O=b.length;k<O;k++)b[k]=0}function v(b){g(b,0)}function g(b,k){const O=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;O[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),G[b]!==k&&(n.vertexAttribDivisor(b,k),G[b]=k)}function w(){const b=s.newAttributes,k=s.enabledAttributes;for(let O=0,B=k.length;O<B;O++)k[O]!==b[O]&&(n.disableVertexAttribArray(O),k[O]=0)}function S(b,k,O,B,G,j,X){X===!0?n.vertexAttribIPointer(b,k,O,G,j):n.vertexAttribPointer(b,k,O,B,G,j)}function y(b,k,O,B){_();const G=B.attributes,j=O.getAttributes(),X=k.defaultAttributeValues;for(const at in j){const J=j[at];if(J.location>=0){let ut=G[at];if(ut===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){const ht=ut.normalized,wt=ut.itemSize,Jt=t.get(ut);if(Jt===void 0)continue;const _e=Jt.buffer,nt=Jt.type,mt=Jt.bytesPerElement,Ut=nt===n.INT||nt===n.UNSIGNED_INT||ut.gpuType===um;if(ut.isInterleavedBufferAttribute){const _t=ut.data,te=_t.stride,Tt=ut.offset;if(_t.isInstancedInterleavedBuffer){for(let Yt=0;Yt<J.locationSize;Yt++)g(J.location+Yt,_t.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Yt=0;Yt<J.locationSize;Yt++)v(J.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Yt=0;Yt<J.locationSize;Yt++)S(J.location+Yt,wt/J.locationSize,nt,ht,te*mt,(Tt+wt/J.locationSize*Yt)*mt,Ut)}else{if(ut.isInstancedBufferAttribute){for(let _t=0;_t<J.locationSize;_t++)g(J.location+_t,ut.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let _t=0;_t<J.locationSize;_t++)v(J.location+_t);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let _t=0;_t<J.locationSize;_t++)S(J.location+_t,wt/J.locationSize,nt,ht,wt*mt,wt/J.locationSize*_t*mt,Ut)}}else if(X!==void 0){const ht=X[at];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(J.location,ht);break;case 3:n.vertexAttrib3fv(J.location,ht);break;case 4:n.vertexAttrib4fv(J.location,ht);break;default:n.vertexAttrib1fv(J.location,ht)}}}}w()}function H(){F();for(const b in i){const k=i[b];for(const O in k){const B=k[O];for(const G in B)u(B[G].object),delete B[G];delete k[O]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;const k=i[b.id];for(const O in k){const B=k[O];for(const G in B)u(B[G].object),delete B[G];delete k[O]}delete i[b.id]}function U(b){for(const k in i){const O=i[k];if(O[b.id]===void 0)continue;const B=O[b.id];for(const G in B)u(B[G].object),delete B[G];delete O[b.id]}}function F(){R(),r=!0,s!==o&&(s=o,l(s.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:F,resetDefaultState:R,dispose:H,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function Z4(n,t,e){let i;function o(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,i,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)r(l[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_]*h[_];e.update(m,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J4(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(U){return!(U!==Io&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){const F=U===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Vs&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ts&&!F)}function c(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),H=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:H,maxSamples:P}}function Q4(n){const t=this;let e=null,i=0,o=!1,s=!1;const r=new lr,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||o;return o=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,g=n.get(f);if(!o||m===null||m.length===0||s&&!v)s?u(null):l();else{const w=s?0:i,S=w*4;let y=g.clippingState||null;c.value=y,y=u(m,h,S,d);for(let H=0;H!==S;++H)y[H]=e[H];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=c.value,m!==!0||v===null){const g=d+_*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,y=d;S!==_;++S,y+=4)r.copy(f[S]).applyMatrix4(w,a),r.normal.toArray(v,y),v[y+3]=r.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}function tE(n){let t=new WeakMap;function e(r,a){return a===Cp?r.mapping=Ic:a===Pp&&(r.mapping=Dc),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Cp||a===Pp)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new fS(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",o),e(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class ym extends K_{constructor(t=-1,e=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const rc=4,Tg=[.125,.215,.35,.446,.526,.582],Yr=20,xd=new ym,Ag=new St;let _d=null,Md=0,yd=0,wd=!1;const $r=(1+Math.sqrt(5))/2,Oa=1/$r,Rg=[new z(-$r,Oa,0),new z($r,Oa,0),new z(-Oa,0,$r),new z(Oa,0,$r),new z(0,$r,-Oa),new z(0,$r,Oa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Cg{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100){_d=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_d,Md,yd),this._renderer.xr.enabled=wd,t.scissorTest=!1,Pu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ic||t.mapping===Dc?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_d=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ho,minFilter:ho,generateMipmaps:!1,type:Fo,format:Io,colorSpace:n0,depthBuffer:!1},o=Pg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pg(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eE(s)),this._blurMaterial=nE(s,t,e)}return o}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,xd)}_sceneToCubeUV(t,e,i,o){const a=new Xi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ag),u.toneMapping=yr,u.autoClear=!1;const d=new on({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),m=new Bt(new be,d);let _=!1;const v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,_=!0):(d.color.copy(Ag),_=!0);for(let g=0;g<6;g++){const w=g%3;w===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):w===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const S=this._cubeSize;Pu(o,w*S,g>2?S:0,S,S),u.setRenderTarget(o),_&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===Ic||t.mapping===Dc;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lg());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Pu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,xd)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rg[(o-s-1)%Rg.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,o,"latitudinal",s),this._halfBlur(r,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Bt(this._lodPlanes[o],l),h=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yr-1),_=s/m,v=isFinite(s)?1+Math.floor(u*_):Yr;v>Yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Yr}`);const g=[];let w=0;for(let U=0;U<Yr;++U){const F=U/_,R=Math.exp(-F*F/2);g.push(R),U===0?w+=R:U<v&&(w+=2*R)}for(let U=0;U<g.length;U++)g[U]=g[U]/w;h.envMap.value=t.texture,h.samples.value=v,h.weights.value=g,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=m,h.mipInt.value=S-i;const y=this._sizeLods[o],H=3*y*(o>S-rc?o-S+rc:0),P=4*(this._cubeSize-y);Pu(e,H,P,3*y,2*y),c.setRenderTarget(e),c.render(f,xd)}}function eE(n){const t=[],e=[],i=[];let o=n;const s=n-rc+1+Tg.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>n-rc?c=Tg[r-n+rc-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,_=3,v=2,g=1,w=new Float32Array(_*m*d),S=new Float32Array(v*m*d),y=new Float32Array(g*m*d);for(let P=0;P<d;P++){const U=P%3*2/3-1,F=P>2?0:-1,R=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];w.set(R,_*m*P),S.set(h,v*m*P);const b=[P,P,P,P,P,P];y.set(b,g*m*P)}const H=new tn;H.setAttribute("position",new Bn(w,_)),H.setAttribute("uv",new Bn(S,v)),H.setAttribute("faceIndex",new Bn(y,g)),t.push(H),o>rc&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pg(n,t,e){const i=new Ji(n,t,e);return i.texture.mapping=wh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pu(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function nE(n,t,e){const i=new Float32Array(Yr),o=new z(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:wm(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Lg(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wm(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Ig(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Us,depthTest:!1,depthWrite:!1})}function wm(){return`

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
	`}function iE(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Cp||c===Pp,u=c===Ic||c===Dc;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Cg(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&o(d)?(e===null&&(e=new Cg(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function oE(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&O0("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function sE(n,t,e,i){const o={},s=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);for(const m in h.morphAttributes){const _=h.morphAttributes[m];for(let v=0,g=_.length;v<g;v++)t.remove(_[v])}h.removeEventListener("dispose",r),delete o[h.id];const d=s.get(h);d&&(t.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return o[h.id]===!0||(h.addEventListener("dispose",r),o[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)t.update(h[m],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const m in d){const _=d[m];for(let v=0,g=_.length;v<g;v++)t.update(_[v],n.ARRAY_BUFFER)}}function l(f){const h=[],d=f.index,m=f.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let S=0,y=w.length;S<y;S+=3){const H=w[S+0],P=w[S+1],U=w[S+2];h.push(H,P,P,U,U,H)}}else if(m!==void 0){const w=m.array;_=m.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const H=S+0,P=S+1,U=S+2;h.push(H,P,P,U,U,H)}}else return;const v=new(V_(h)?q_:X_)(h,1);v.version=_;const g=s.get(f);g&&t.remove(g),s.set(f,v)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function rE(n,t,e){let i;function o(h){i=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*r),e.update(d,i,1)}function l(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,h*r,m),e.update(d,i,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let v=0;for(let g=0;g<m;g++)v+=d[g];e.update(v,i,1)}function f(h,d,m,_){if(m===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<h.length;g++)l(h[g]/r,d[g],_[g]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,_,0,m);let g=0;for(let w=0;w<m;w++)g+=d[w]*_[w];e.update(g,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function aE(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function cE(n,t,e){const i=new WeakMap,o=new Qe;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let R=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,H=1;y>t.maxTextureSize&&(H=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const P=new Float32Array(y*H*4*f),U=new W_(P,y,H,f);U.type=ts,U.needsUpdate=!0;const F=S*4;for(let b=0;b<f;b++){const k=v[b],O=g[b],B=w[b],G=y*H*4*b;for(let j=0;j<k.count;j++){const X=j*F;d===!0&&(o.fromBufferAttribute(k,j),P[G+X+0]=o.x,P[G+X+1]=o.y,P[G+X+2]=o.z,P[G+X+3]=0),m===!0&&(o.fromBufferAttribute(O,j),P[G+X+4]=o.x,P[G+X+5]=o.y,P[G+X+6]=o.z,P[G+X+7]=0),_===!0&&(o.fromBufferAttribute(B,j),P[G+X+8]=o.x,P[G+X+9]=o.y,P[G+X+10]=o.z,P[G+X+11]=B.itemSize===4?o.w:1)}}h={count:f,texture:U,size:new ct(y,H)},i.set(a,h),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function lE(n,t,e,i){let o=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(o.get(f)!==l&&(t.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==l&&(h.update(),o.set(h,l))}return f}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}class Sm extends pi{constructor(t,e,i,o,s,r,a,c,l,u=yc){if(u!==yc&&u!==Nc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===yc&&(i=Cr),i===void 0&&u===Nc&&(i=Uc),super(null,o,s,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ei,this.minFilter=c!==void 0?c:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const J_=new pi,Dg=new Sm(1,1),Q_=new W_,tM=new jw,eM=new j_,Ug=[],Ng=[],Fg=new Float32Array(16),kg=new Float32Array(9),zg=new Float32Array(4);function s0(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=Ug[o];if(s===void 0&&(s=new Float32Array(o),Ug[o]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(s,a)}return s}function Xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bh(n,t){let e=Ng[t];e===void 0&&(e=new Int32Array(t),Ng[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2fv(this.addr,t),qn(e,t)}}function hE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xn(e,t))return;n.uniform3fv(this.addr,t),qn(e,t)}}function dE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4fv(this.addr,t),qn(e,t)}}function pE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;zg.set(i),n.uniformMatrix2fv(this.addr,!1,zg),qn(e,i)}}function mE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;kg.set(i),n.uniformMatrix3fv(this.addr,!1,kg),qn(e,i)}}function gE(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,i))return;Fg.set(i),n.uniformMatrix4fv(this.addr,!1,Fg),qn(e,i)}}function vE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2iv(this.addr,t),qn(e,t)}}function _E(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;n.uniform3iv(this.addr,t),qn(e,t)}}function ME(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4iv(this.addr,t),qn(e,t)}}function yE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;n.uniform2uiv(this.addr,t),qn(e,t)}}function SE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;n.uniform3uiv(this.addr,t),qn(e,t)}}function bE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;n.uniform4uiv(this.addr,t),qn(e,t)}}function EE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Dg.compareFunction=H_,s=Dg):s=J_,e.setTexture2D(t||s,o)}function TE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||tM,o)}function AE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||eM,o)}function RE(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Q_,o)}function CE(n){switch(n){case 5126:return uE;case 35664:return fE;case 35665:return hE;case 35666:return dE;case 35674:return pE;case 35675:return mE;case 35676:return gE;case 5124:case 35670:return vE;case 35667:case 35671:return xE;case 35668:case 35672:return _E;case 35669:case 35673:return ME;case 5125:return yE;case 36294:return wE;case 36295:return SE;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return EE;case 35679:case 36299:case 36307:return TE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return RE}}function PE(n,t){n.uniform1fv(this.addr,t)}function LE(n,t){const e=s0(t,this.size,2);n.uniform2fv(this.addr,e)}function IE(n,t){const e=s0(t,this.size,3);n.uniform3fv(this.addr,e)}function DE(n,t){const e=s0(t,this.size,4);n.uniform4fv(this.addr,e)}function UE(n,t){const e=s0(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function NE(n,t){const e=s0(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function FE(n,t){const e=s0(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kE(n,t){n.uniform1iv(this.addr,t)}function zE(n,t){n.uniform2iv(this.addr,t)}function OE(n,t){n.uniform3iv(this.addr,t)}function BE(n,t){n.uniform4iv(this.addr,t)}function HE(n,t){n.uniform1uiv(this.addr,t)}function VE(n,t){n.uniform2uiv(this.addr,t)}function GE(n,t){n.uniform3uiv(this.addr,t)}function WE(n,t){n.uniform4uiv(this.addr,t)}function $E(n,t,e){const i=this.cache,o=t.length,s=bh(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||J_,s[r])}function XE(n,t,e){const i=this.cache,o=t.length,s=bh(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||tM,s[r])}function qE(n,t,e){const i=this.cache,o=t.length,s=bh(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||eM,s[r])}function YE(n,t,e){const i=this.cache,o=t.length,s=bh(e,o);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Q_,s[r])}function KE(n){switch(n){case 5126:return PE;case 35664:return LE;case 35665:return IE;case 35666:return DE;case 35674:return UE;case 35675:return NE;case 35676:return FE;case 5124:case 35670:return kE;case 35667:case 35671:return zE;case 35668:case 35672:return OE;case 35669:case 35673:return BE;case 5125:return HE;case 36294:return VE;case 36295:return GE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return $E;case 35679:case 36299:case 36307:return XE;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return YE}}class jE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=CE(e.type)}}class ZE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=KE(e.type)}}class JE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],i)}}}const Sd=/(\w+)(\])?(\[|\.)?/g;function Og(n,t){n.seq.push(t),n.map[t.id]=t}function QE(n,t,e){const i=n.name,o=i.length;for(Sd.lastIndex=0;;){const s=Sd.exec(i),r=Sd.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){Og(e,l===void 0?new jE(a,n,t):new ZE(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new JE(a),Og(e,f)),e=f}}}class Sf{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);QE(s,r,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&i.push(r)}return i}}function Bg(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const tT=37297;let eT=0;function nT(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Hg=new ve;function iT(n){ze._getMatrix(Hg,ze.workingColorSpace,n);const t=`mat3( ${Hg.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case Sh:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vg(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=n.getShaderInfoLog(t).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+nT(n.getShaderSource(t),r)}else return o}function oT(n,t){const e=iT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sT(n,t){let e;switch(t){case T_:e="Linear";break;case A_:e="Reinhard";break;case R_:e="Cineon";break;case lm:e="ACESFilmic";break;case C_:e="AgX";break;case P_:e="Neutral";break;case pw:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lu=new z;function rT(){ze.getLuminanceCoefficients(Lu);const n=Lu.x.toFixed(4),t=Lu.y.toFixed(4),e=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(B0).join(`
`)}function cT(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lT(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function B0(n){return n!==""}function Gg(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uT=/^[ \t]*#include +<([\w\d./]+)>/gm;function o1(n){return n.replace(uT,hT)}const fT=new Map;function hT(n,t){let e=de[t];if(e===void 0){const i=fT.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return o1(e)}const dT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $g(n){return n.replace(dT,pT)}function pT(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Xg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function mT(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===q5?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_s&&(t="SHADOWMAP_TYPE_VSM"),t}function gT(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ic:case Dc:t="ENVMAP_TYPE_CUBE";break;case wh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vT(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Dc:t="ENVMAP_MODE_REFRACTION";break}return t}function xT(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case E_:t="ENVMAP_BLENDING_MULTIPLY";break;case hw:t="ENVMAP_BLENDING_MIX";break;case dw:t="ENVMAP_BLENDING_ADD";break}return t}function _T(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function MT(n,t,e,i){const o=n.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=mT(e),l=gT(e),u=vT(e),f=xT(e),h=_T(e),d=aT(e),m=cT(s),_=o.createProgram();let v,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(B0).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(B0).join(`
`),g.length>0&&(g+=`
`)):(v=[Xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(B0).join(`
`),g=[Xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yr?"#define TONE_MAPPING":"",e.toneMapping!==yr?de.tonemapping_pars_fragment:"",e.toneMapping!==yr?sT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,oT("linearToOutputTexel",e.outputColorSpace),rT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(B0).join(`
`)),r=o1(r),r=Gg(r,e),r=Wg(r,e),a=o1(a),a=Gg(a,e),a=Wg(a,e),r=$g(r),a=$g(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===og?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===og?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=w+v+r,y=w+g+a,H=Bg(o,o.VERTEX_SHADER,S),P=Bg(o,o.FRAGMENT_SHADER,y);o.attachShader(_,H),o.attachShader(_,P),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function U(k){if(n.debug.checkShaderErrors){const O=o.getProgramInfoLog(_).trim(),B=o.getShaderInfoLog(H).trim(),G=o.getShaderInfoLog(P).trim();let j=!0,X=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,H,P);else{const at=Vg(o,H,"vertex"),J=Vg(o,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+at+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||G==="")&&(X=!1);X&&(k.diagnostics={runnable:j,programLog:O,vertexShader:{log:B,prefix:v},fragmentShader:{log:G,prefix:g}})}o.deleteShader(H),o.deleteShader(P),F=new Sf(o,_),R=lT(o,_)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(_,tT)),b},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=H,this.fragmentShader=P,this}let yT=0;class wT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ST(t),e.set(t,i)),i}}class ST{constructor(t){this.id=yT++,this.code=t,this.usedTimes=0}}function bT(n,t,e,i,o,s,r){const a=new _m,c=new wT,l=new Set,u=[],f=o.logarithmicDepthBuffer,h=o.vertexTextures;let d=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(R){return l.add(R),R===0?"uv":`uv${R}`}function v(R,b,k,O,B){const G=O.fog,j=B.geometry,X=R.isMeshStandardMaterial?O.environment:null,at=(R.isMeshStandardMaterial?e:t).get(R.envMap||X),J=at&&at.mapping===wh?at.image.height:null,ut=m[R.type];R.precision!==null&&(d=o.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));const ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,wt=ht!==void 0?ht.length:0;let Jt=0;j.morphAttributes.position!==void 0&&(Jt=1),j.morphAttributes.normal!==void 0&&(Jt=2),j.morphAttributes.color!==void 0&&(Jt=3);let _e,nt,mt,Ut;if(ut){const Ze=jo[ut];_e=Ze.vertexShader,nt=Ze.fragmentShader}else _e=R.vertexShader,nt=R.fragmentShader,c.update(R),mt=c.getVertexShaderID(R),Ut=c.getFragmentShaderID(R);const _t=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Yt=B.isBatchedMesh===!0,Re=!!R.map,rt=!!R.matcap,dt=!!at,N=!!R.aoMap,Kt=!!R.lightMap,pt=!!R.bumpMap,kt=!!R.normalMap,bt=!!R.displacementMap,ie=!!R.emissiveMap,Nt=!!R.metalnessMap,D=!!R.roughnessMap,T=R.anisotropy>0,Z=R.clearcoat>0,it=R.dispersion>0,ft=R.iridescence>0,ot=R.sheen>0,Wt=R.transmission>0,Rt=T&&!!R.anisotropyMap,Ft=Z&&!!R.clearcoatMap,De=Z&&!!R.clearcoatNormalMap,vt=Z&&!!R.clearcoatRoughnessMap,Ht=ft&&!!R.iridescenceMap,oe=ft&&!!R.iridescenceThicknessMap,ce=ot&&!!R.sheenColorMap,Vt=ot&&!!R.sheenRoughnessMap,ke=!!R.specularMap,Me=!!R.specularColorMap,an=!!R.specularIntensityMap,$=Wt&&!!R.transmissionMap,Ct=Wt&&!!R.thicknessMap,et=!!R.gradientMap,lt=!!R.alphaMap,Dt=R.alphaTest>0,Lt=!!R.alphaHash,me=!!R.extensions;let Cn=yr;R.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Cn=n.toneMapping);const si={shaderID:ut,shaderType:R.type,shaderName:R.name,vertexShader:_e,fragmentShader:nt,defines:R.defines,customVertexShaderID:mt,customFragmentShaderID:Ut,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:n0,alphaToCoverage:!!R.alphaToCoverage,map:Re,matcap:rt,envMap:dt,envMapMode:dt&&at.mapping,envMapCubeUVHeight:J,aoMap:N,lightMap:Kt,bumpMap:pt,normalMap:kt,displacementMap:h&&bt,emissiveMap:ie,normalMapObjectSpace:kt&&R.normalMapType===xw,normalMapTangentSpace:kt&&R.normalMapType===B_,metalnessMap:Nt,roughnessMap:D,anisotropy:T,anisotropyMap:Rt,clearcoat:Z,clearcoatMap:Ft,clearcoatNormalMap:De,clearcoatRoughnessMap:vt,dispersion:it,iridescence:ft,iridescenceMap:Ht,iridescenceThicknessMap:oe,sheen:ot,sheenColorMap:ce,sheenRoughnessMap:Vt,specularMap:ke,specularColorMap:Me,specularIntensityMap:an,transmission:Wt,transmissionMap:$,thicknessMap:Ct,gradientMap:et,opaque:R.transparent===!1&&R.blending===oa&&R.alphaToCoverage===!1,alphaMap:lt,alphaTest:Dt,alphaHash:Lt,combine:R.combine,mapUv:Re&&_(R.map.channel),aoMapUv:N&&_(R.aoMap.channel),lightMapUv:Kt&&_(R.lightMap.channel),bumpMapUv:pt&&_(R.bumpMap.channel),normalMapUv:kt&&_(R.normalMap.channel),displacementMapUv:bt&&_(R.displacementMap.channel),emissiveMapUv:ie&&_(R.emissiveMap.channel),metalnessMapUv:Nt&&_(R.metalnessMap.channel),roughnessMapUv:D&&_(R.roughnessMap.channel),anisotropyMapUv:Rt&&_(R.anisotropyMap.channel),clearcoatMapUv:Ft&&_(R.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&_(R.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(R.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(R.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(R.sheenRoughnessMap.channel),specularMapUv:ke&&_(R.specularMap.channel),specularColorMapUv:Me&&_(R.specularColorMap.channel),specularIntensityMapUv:an&&_(R.specularIntensityMap.channel),transmissionMapUv:$&&_(R.transmissionMap.channel),thicknessMapUv:Ct&&_(R.thicknessMap.channel),alphaMapUv:lt&&_(R.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(kt||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Re||lt),fog:!!G,useFog:R.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:te,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Jt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Cn,decodeVideoTexture:Re&&R.map.isVideoTexture===!0&&ze.getTransfer(R.map.colorSpace)===Je,decodeVideoTextureEmissive:ie&&R.emissiveMap.isVideoTexture===!0&&ze.getTransfer(R.emissiveMap.colorSpace)===Je,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Te,flipSided:R.side===bi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:me&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&R.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return si.vertexUv1s=l.has(1),si.vertexUv2s=l.has(2),si.vertexUv3s=l.has(3),l.clear(),si}function g(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const k in R.defines)b.push(k),b.push(R.defines[k]);return R.isRawShaderMaterial===!1&&(w(b,R),S(b,R),b.push(n.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function w(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function S(R,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),R.push(a.mask)}function y(R){const b=m[R.type];let k;if(b){const O=jo[b];k=_l.clone(O.uniforms)}else k=R.uniforms;return k}function H(R,b){let k;for(let O=0,B=u.length;O<B;O++){const G=u[O];if(G.cacheKey===b){k=G,++k.usedTimes;break}}return k===void 0&&(k=new MT(n,b,R,s),u.push(k)),k}function P(R){if(--R.usedTimes===0){const b=u.indexOf(R);u[b]=u[u.length-1],u.pop(),R.destroy()}}function U(R){c.remove(R)}function F(){c.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:y,acquireProgram:H,releaseProgram:P,releaseShaderCache:U,programs:u,dispose:F}}function ET(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,c){n.get(r)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function TT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yg(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function r(f,h,d,m,_,v){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:v},n[t]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=d,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=_,g.group=v),t++,g}function a(f,h,d,m,_,v){const g=r(f,h,d,m,_,v);d.transmission>0?i.push(g):d.transparent===!0?o.push(g):e.push(g)}function c(f,h,d,m,_,v){const g=r(f,h,d,m,_,v);d.transmission>0?i.unshift(g):d.transparent===!0?o.unshift(g):e.unshift(g)}function l(f,h){e.length>1&&e.sort(f||TT),i.length>1&&i.sort(h||qg),o.length>1&&o.sort(h||qg)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function AT(){let n=new WeakMap;function t(i,o){const s=n.get(i);let r;return s===void 0?(r=new Yg,n.set(i,[r])):o>=s.length?(r=new Yg,s.push(r)):r=s[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function RT(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new St};break;case"SpotLight":e={position:new z,direction:new z,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function CT(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let PT=0;function LT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function IT(n){const t=new RT,e=CT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const o=new z,s=new he,r=new he;function a(l){let u=0,f=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,m=0,_=0,v=0,g=0,w=0,S=0,y=0,H=0,P=0,U=0;l.sort(LT);for(let R=0,b=l.length;R<b;R++){const k=l[R],O=k.color,B=k.intensity,G=k.distance,j=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=O.r*B,f+=O.g*B,h+=O.b*B;else if(k.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(k.sh.coefficients[X],B);U++}else if(k.isDirectionalLight){const X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const at=k.shadow,J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=k.shadow.matrix,w++}i.directional[d]=X,d++}else if(k.isSpotLight){const X=t.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=G,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,i.spot[_]=X;const at=k.shadow;if(k.map&&(i.spotLightMap[H]=k.map,H++,at.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[_]=at.matrix,k.castShadow){const J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=j,y++}_++}else if(k.isRectAreaLight){const X=t.get(k);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),i.rectArea[v]=X,v++}else if(k.isPointLight){const X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){const at=k.shadow,J=e.get(k);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,J.shadowCameraNear=at.camera.near,J.shadowCameraFar=at.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=k.shadow.matrix,S++}i.point[m]=X,m++}else if(k.isHemisphereLight){const X=t.get(k);X.skyColor.copy(k.color).multiplyScalar(B),X.groundColor.copy(k.groundColor).multiplyScalar(B),i.hemi[g]=X,g++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const F=i.hash;(F.directionalLength!==d||F.pointLength!==m||F.spotLength!==_||F.rectAreaLength!==v||F.hemiLength!==g||F.numDirectionalShadows!==w||F.numPointShadows!==S||F.numSpotShadows!==y||F.numSpotMaps!==H||F.numLightProbes!==U)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=v,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+H-P,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=U,F.directionalLength=d,F.pointLength=m,F.spotLength=_,F.rectAreaLength=v,F.hemiLength=g,F.numDirectionalShadows=w,F.numPointShadows=S,F.numSpotShadows=y,F.numSpotMaps=H,F.numLightProbes=U,i.version=PT++)}function c(l,u){let f=0,h=0,d=0,m=0,_=0;const v=u.matrixWorldInverse;for(let g=0,w=l.length;g<w;g++){const S=l[g];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(v),f++}else if(S.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(v),d++}else if(S.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),r.identity(),s.copy(S.matrixWorld),s.premultiply(v),r.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(S.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(v),h++}else if(S.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:c,state:i}}function Kg(n){const t=new IT(n),e=[],i=[];function o(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function DT(n){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Kg(n),t.set(o,[a])):s>=r.length?(a=new Kg(n),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class UT extends o0{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class NT extends o0{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const FT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kT=`uniform sampler2D shadow_pass;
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
}`;function zT(n,t,e){let i=new Mm;const o=new ct,s=new ct,r=new Qe,a=new UT({depthPacking:vw}),c=new NT,l={},u=e.maxTextureSize,f={[Rr]:bi,[bi]:Rr,[Te]:Te},h=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:FT,fragmentShader:kT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bt(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cm;let g=this.type;this.render=function(P,U,F){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||P.length===0)return;const R=n.getRenderTarget(),b=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Us),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=g!==_s&&this.type===_s,G=g===_s&&this.type!==_s;for(let j=0,X=P.length;j<X;j++){const at=P[j],J=at.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;o.copy(J.mapSize);const ut=J.getFrameExtents();if(o.multiply(ut),s.copy(J.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/ut.x),o.x=s.x*ut.x,J.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/ut.y),o.y=s.y*ut.y,J.mapSize.y=s.y)),J.map===null||B===!0||G===!0){const wt=this.type!==_s?{minFilter:Ei,magFilter:Ei}:{};J.map!==null&&J.map.dispose(),J.map=new Ji(o.x,o.y,wt),J.map.texture.name=at.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const ht=J.getViewportCount();for(let wt=0;wt<ht;wt++){const Jt=J.getViewport(wt);r.set(s.x*Jt.x,s.y*Jt.y,s.x*Jt.z,s.y*Jt.w),O.viewport(r),J.updateMatrices(at,wt),i=J.getFrustum(),y(U,F,J.camera,at,this.type)}J.isPointLightShadow!==!0&&this.type===_s&&w(J,F),J.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(R,b,k)};function w(P,U){const F=t.update(_);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ji(o.x,o.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(U,null,F,h,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(U,null,F,d,_,null)}function S(P,U,F,R){let b=null;const k=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)b=k;else if(b=F.isPointLight===!0?c:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const O=b.uuid,B=U.uuid;let G=l[O];G===void 0&&(G={},l[O]=G);let j=G[B];j===void 0&&(j=b.clone(),G[B]=j,U.addEventListener("dispose",H)),b=j}if(b.visible=U.visible,b.wireframe=U.wireframe,R===_s?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:f[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=F}return b}function y(P,U,F,R,b){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===_s)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const B=t.update(P),G=P.material;if(Array.isArray(G)){const j=B.groups;for(let X=0,at=j.length;X<at;X++){const J=j[X],ut=G[J.materialIndex];if(ut&&ut.visible){const ht=S(P,ut,R,b);P.onBeforeShadow(n,P,U,F,B,ht,J),n.renderBufferDirect(F,null,B,ht,P,J),P.onAfterShadow(n,P,U,F,B,ht,J)}}}else if(G.visible){const j=S(P,G,R,b);P.onBeforeShadow(n,P,U,F,B,j,null),n.renderBufferDirect(F,null,B,j,P,null),P.onAfterShadow(n,P,U,F,B,j,null)}}const O=P.children;for(let B=0,G=O.length;B<G;B++)y(O[B],U,F,R,b)}function H(P){P.target.removeEventListener("dispose",H);for(const F in l){const R=l[F],b=P.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const OT={[wp]:Sp,[bp]:Ap,[Ep]:Rp,[Lc]:Tp,[Sp]:wp,[Ap]:bp,[Rp]:Ep,[Tp]:Lc};function BT(n,t){function e(){let $=!1;const Ct=new Qe;let et=null;const lt=new Qe(0,0,0,0);return{setMask:function(Dt){et!==Dt&&!$&&(n.colorMask(Dt,Dt,Dt,Dt),et=Dt)},setLocked:function(Dt){$=Dt},setClear:function(Dt,Lt,me,Cn,si){si===!0&&(Dt*=Cn,Lt*=Cn,me*=Cn),Ct.set(Dt,Lt,me,Cn),lt.equals(Ct)===!1&&(n.clearColor(Dt,Lt,me,Cn),lt.copy(Ct))},reset:function(){$=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let $=!1,Ct=!1,et=null,lt=null,Dt=null;return{setReversed:function(Lt){if(Ct!==Lt){const me=t.get("EXT_clip_control");Ct?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);const Cn=Dt;Dt=null,this.setClear(Cn)}Ct=Lt},getReversed:function(){return Ct},setTest:function(Lt){Lt?_t(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!$&&(n.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(Ct&&(Lt=OT[Lt]),lt!==Lt){switch(Lt){case wp:n.depthFunc(n.NEVER);break;case Sp:n.depthFunc(n.ALWAYS);break;case bp:n.depthFunc(n.LESS);break;case Lc:n.depthFunc(n.LEQUAL);break;case Ep:n.depthFunc(n.EQUAL);break;case Tp:n.depthFunc(n.GEQUAL);break;case Ap:n.depthFunc(n.GREATER);break;case Rp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=Lt}},setLocked:function(Lt){$=Lt},setClear:function(Lt){Dt!==Lt&&(Ct&&(Lt=1-Lt),n.clearDepth(Lt),Dt=Lt)},reset:function(){$=!1,et=null,lt=null,Dt=null,Ct=!1}}}function o(){let $=!1,Ct=null,et=null,lt=null,Dt=null,Lt=null,me=null,Cn=null,si=null;return{setTest:function(Ze){$||(Ze?_t(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(Ze){Ct!==Ze&&!$&&(n.stencilMask(Ze),Ct=Ze)},setFunc:function(Ze,wo,hs){(et!==Ze||lt!==wo||Dt!==hs)&&(n.stencilFunc(Ze,wo,hs),et=Ze,lt=wo,Dt=hs)},setOp:function(Ze,wo,hs){(Lt!==Ze||me!==wo||Cn!==hs)&&(n.stencilOp(Ze,wo,hs),Lt=Ze,me=wo,Cn=hs)},setLocked:function(Ze){$=Ze},setClear:function(Ze){si!==Ze&&(n.clearStencil(Ze),si=Ze)},reset:function(){$=!1,Ct=null,et=null,lt=null,Dt=null,Lt=null,me=null,Cn=null,si=null}}}const s=new e,r=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],m=null,_=!1,v=null,g=null,w=null,S=null,y=null,H=null,P=null,U=new St(0,0,0),F=0,R=!1,b=null,k=null,O=null,B=null,G=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,at=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=at>=2);let ut=null,ht={};const wt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),_e=new Qe().fromArray(wt),nt=new Qe().fromArray(Jt);function mt($,Ct,et,lt){const Dt=new Uint8Array(4),Lt=n.createTexture();n.bindTexture($,Lt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<et;me++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Ct+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Lt}const Ut={};Ut[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),r.setFunc(Lc),pt(!1),kt(Q2),_t(n.CULL_FACE),N(Us);function _t($){u[$]!==!0&&(n.enable($),u[$]=!0)}function te($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Tt($,Ct){return f[$]!==Ct?(n.bindFramebuffer($,Ct),f[$]=Ct,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ct),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Yt($,Ct){let et=d,lt=!1;if($){et=h.get(Ct),et===void 0&&(et=[],h.set(Ct,et));const Dt=$.textures;if(et.length!==Dt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,me=Dt.length;Lt<me;Lt++)et[Lt]=n.COLOR_ATTACHMENT0+Lt;et.length=Dt.length,lt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,lt=!0);lt&&n.drawBuffers(et)}function Re($){return m!==$?(n.useProgram($),m=$,!0):!1}const rt={[qr]:n.FUNC_ADD,[K5]:n.FUNC_SUBTRACT,[j5]:n.FUNC_REVERSE_SUBTRACT};rt[Z5]=n.MIN,rt[J5]=n.MAX;const dt={[Q5]:n.ZERO,[tw]:n.ONE,[ew]:n.SRC_COLOR,[Mp]:n.SRC_ALPHA,[aw]:n.SRC_ALPHA_SATURATE,[sw]:n.DST_COLOR,[iw]:n.DST_ALPHA,[nw]:n.ONE_MINUS_SRC_COLOR,[yp]:n.ONE_MINUS_SRC_ALPHA,[rw]:n.ONE_MINUS_DST_COLOR,[ow]:n.ONE_MINUS_DST_ALPHA,[cw]:n.CONSTANT_COLOR,[lw]:n.ONE_MINUS_CONSTANT_COLOR,[uw]:n.CONSTANT_ALPHA,[fw]:n.ONE_MINUS_CONSTANT_ALPHA};function N($,Ct,et,lt,Dt,Lt,me,Cn,si,Ze){if($===Us){_===!0&&(te(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),$!==Y5){if($!==v||Ze!==R){if((g!==qr||y!==qr)&&(n.blendEquation(n.FUNC_ADD),g=qr,y=qr),Ze)switch($){case oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eg:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eg:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}w=null,S=null,H=null,P=null,U.set(0,0,0),F=0,v=$,R=Ze}return}Dt=Dt||Ct,Lt=Lt||et,me=me||lt,(Ct!==g||Dt!==y)&&(n.blendEquationSeparate(rt[Ct],rt[Dt]),g=Ct,y=Dt),(et!==w||lt!==S||Lt!==H||me!==P)&&(n.blendFuncSeparate(dt[et],dt[lt],dt[Lt],dt[me]),w=et,S=lt,H=Lt,P=me),(Cn.equals(U)===!1||si!==F)&&(n.blendColor(Cn.r,Cn.g,Cn.b,si),U.copy(Cn),F=si),v=$,R=!1}function Kt($,Ct){$.side===Te?te(n.CULL_FACE):_t(n.CULL_FACE);let et=$.side===bi;Ct&&(et=!et),pt(et),$.blending===oa&&$.transparent===!1?N(Us):N($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),s.setMask($.colorWrite);const lt=$.stencilWrite;a.setTest(lt),lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ie($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function kt($){$!==$5?(_t(n.CULL_FACE),$!==k&&($===Q2?n.cullFace(n.BACK):$===X5?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),k=$}function bt($){$!==O&&(X&&n.lineWidth($),O=$)}function ie($,Ct,et){$?(_t(n.POLYGON_OFFSET_FILL),(B!==Ct||G!==et)&&(n.polygonOffset(Ct,et),B=Ct,G=et)):te(n.POLYGON_OFFSET_FILL)}function Nt($){$?_t(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function D($){$===void 0&&($=n.TEXTURE0+j-1),ut!==$&&(n.activeTexture($),ut=$)}function T($,Ct,et){et===void 0&&(ut===null?et=n.TEXTURE0+j-1:et=ut);let lt=ht[et];lt===void 0&&(lt={type:void 0,texture:void 0},ht[et]=lt),(lt.type!==$||lt.texture!==Ct)&&(ut!==et&&(n.activeTexture(et),ut=et),n.bindTexture($,Ct||Ut[$]),lt.type=$,lt.texture=Ct)}function Z(){const $=ht[ut];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ft(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function De(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function oe(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ce($){_e.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),_e.copy($))}function Vt($){nt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),nt.copy($))}function ke($,Ct){let et=l.get(Ct);et===void 0&&(et=new WeakMap,l.set(Ct,et));let lt=et.get($);lt===void 0&&(lt=n.getUniformBlockIndex(Ct,$.name),et.set($,lt))}function Me($,Ct){const lt=l.get(Ct).get($);c.get(Ct)!==lt&&(n.uniformBlockBinding(Ct,lt,$.__bindingPointIndex),c.set(Ct,lt))}function an(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ut=null,ht={},f={},h=new WeakMap,d=[],m=null,_=!1,v=null,g=null,w=null,S=null,y=null,H=null,P=null,U=new St(0,0,0),F=0,R=!1,b=null,k=null,O=null,B=null,G=null,_e.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:_t,disable:te,bindFramebuffer:Tt,drawBuffers:Yt,useProgram:Re,setBlending:N,setMaterial:Kt,setFlipSided:pt,setCullFace:kt,setLineWidth:bt,setPolygonOffset:ie,setScissorTest:Nt,activeTexture:D,bindTexture:T,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:ft,texImage2D:Ht,texImage3D:oe,updateUBOMapping:ke,uniformBlockBinding:Me,texStorage2D:De,texStorage3D:vt,texSubImage2D:ot,texSubImage3D:Wt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:ce,viewport:Vt,reset:an}}function jg(n,t,e,i){const o=HT(i);switch(e){case N_:return n*t;case k_:return n*t;case z_:return n*t*2;case Bl:return n*t/o.components*o.byteLength;case dm:return n*t/o.components*o.byteLength;case pm:return n*t*2/o.components*o.byteLength;case mm:return n*t*2/o.components*o.byteLength;case F_:return n*t*3/o.components*o.byteLength;case Io:return n*t*4/o.components*o.byteLength;case gm:return n*t*4/o.components*o.byteLength;case xf:case _f:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mf:case yf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dp:case Np:return Math.max(n,16)*Math.max(t,8)/4;case Ip:case Up:return Math.max(n,8)*Math.max(t,8)/2;case Fp:case kp:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zp:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Op:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bp:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hp:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vp:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gp:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wp:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $p:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xp:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qp:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yp:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kp:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jp:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zp:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jp:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wf:case Qp:case t1:return Math.ceil(n/4)*Math.ceil(t/4)*16;case O_:case e1:return Math.ceil(n/4)*Math.ceil(t/4)*8;case n1:case i1:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function HT(n){switch(n){case Vs:case I_:return{byteLength:1,components:1};case vl:case D_:case Fo:return{byteLength:2,components:1};case fm:case hm:return{byteLength:2,components:4};case Cr:case um:case ts:return{byteLength:4,components:1};case U_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function VT(n,t,e,i,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return d?new OffscreenCanvas(D,T):Yf("canvas")}function _(D,T,Z){let it=1;const ft=Nt(D);if((ft.width>Z||ft.height>Z)&&(it=Z/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(it*ft.width),Wt=Math.floor(it*ft.height);f===void 0&&(f=m(ot,Wt));const Rt=T?m(ot,Wt):f;return Rt.width=ot,Rt.height=Wt,Rt.getContext("2d").drawImage(D,0,0,ot,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Wt+")."),Rt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function v(D){return D.generateMipmaps}function g(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,T,Z,it,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=T;if(T===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),T===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),T===n.RGBA){const Wt=ft?Sh:ze.getTransfer(it);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=Wt===Je?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(D,T){let Z;return D?T===null||T===Cr||T===Uc?Z=n.DEPTH24_STENCIL8:T===ts?Z=n.DEPTH32F_STENCIL8:T===vl&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cr||T===Uc?Z=n.DEPTH_COMPONENT24:T===ts?Z=n.DEPTH_COMPONENT32F:T===vl&&(Z=n.DEPTH_COMPONENT16),Z}function H(D,T){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ei&&D.minFilter!==ho?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){const T=D.target;T.removeEventListener("dispose",P),F(T),T.isVideoTexture&&u.delete(T)}function U(D){const T=D.target;T.removeEventListener("dispose",U),b(T)}function F(D){const T=i.get(D);if(T.__webglInit===void 0)return;const Z=D.source,it=h.get(Z);if(it){const ft=it[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&R(D),Object.keys(it).length===0&&h.delete(Z)}i.remove(D)}function R(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const Z=D.source,it=h.get(Z);delete it[T.__cacheKey],r.memory.textures--}function b(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=D.textures;for(let it=0,ft=Z.length;it<ft;it++){const ot=i.get(Z[it]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),r.memory.textures--),i.remove(Z[it])}i.remove(D)}let k=0;function O(){k=0}function B(){const D=k;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),k+=1,D}function G(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function j(D,T){const Z=i.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Z,D,T);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function X(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){nt(Z,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function at(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){nt(Z,D,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function J(D,T){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){mt(Z,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const ut={[$f]:n.REPEAT,[Jr]:n.CLAMP_TO_EDGE,[Lp]:n.MIRRORED_REPEAT},ht={[Ei]:n.NEAREST,[mw]:n.NEAREST_MIPMAP_NEAREST,[fu]:n.NEAREST_MIPMAP_LINEAR,[ho]:n.LINEAR,[Zh]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},wt={[_w]:n.NEVER,[Ew]:n.ALWAYS,[Mw]:n.LESS,[H_]:n.LEQUAL,[yw]:n.EQUAL,[bw]:n.GEQUAL,[ww]:n.GREATER,[Sw]:n.NOTEQUAL};function Jt(D,T){if(T.type===ts&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ho||T.magFilter===Zh||T.magFilter===fu||T.magFilter===xr||T.minFilter===ho||T.minFilter===Zh||T.minFilter===fu||T.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ut[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ut[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ut[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ht[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ei||T.minFilter!==fu&&T.minFilter!==xr||T.type===ts&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function _e(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P));const it=T.source;let ft=h.get(it);ft===void 0&&(ft={},h.set(it,ft));const ot=G(T);if(ot!==D.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ft[ot].usedTimes++;const Wt=ft[D.__cacheKey];Wt!==void 0&&(ft[D.__cacheKey].usedTimes--,Wt.usedTimes===0&&R(T)),D.__cacheKey=ot,D.__webglTexture=ft[ot].texture}return Z}function nt(D,T,Z){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);const ft=_e(D,T),ot=T.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+Z);const Wt=i.get(ot);if(ot.version!==Wt.__version||ft===!0){e.activeTexture(n.TEXTURE0+Z);const Rt=ze.getPrimaries(ze.workingColorSpace),Ft=T.colorSpace===fr?null:ze.getPrimaries(T.colorSpace),De=T.colorSpace===fr||Rt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let vt=_(T.image,!1,o.maxTextureSize);vt=ie(T,vt);const Ht=s.convert(T.format,T.colorSpace),oe=s.convert(T.type);let ce=S(T.internalFormat,Ht,oe,T.colorSpace,T.isVideoTexture);Jt(it,T);let Vt;const ke=T.mipmaps,Me=T.isVideoTexture!==!0,an=Wt.__version===void 0||ft===!0,$=ot.dataReady,Ct=H(T,vt);if(T.isDepthTexture)ce=y(T.format===Nc,T.type),an&&(Me?e.texStorage2D(n.TEXTURE_2D,1,ce,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,ce,vt.width,vt.height,0,Ht,oe,null));else if(T.isDataTexture)if(ke.length>0){Me&&an&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,ke[0].width,ke[0].height);for(let et=0,lt=ke.length;et<lt;et++)Vt=ke[et],Me?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Vt.width,Vt.height,Ht,oe,Vt.data):e.texImage2D(n.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,Ht,oe,Vt.data);T.generateMipmaps=!1}else Me?(an&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,vt.width,vt.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt.width,vt.height,Ht,oe,vt.data)):e.texImage2D(n.TEXTURE_2D,0,ce,vt.width,vt.height,0,Ht,oe,vt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&an&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,ce,ke[0].width,ke[0].height,vt.depth);for(let et=0,lt=ke.length;et<lt;et++)if(Vt=ke[et],T.format!==Io)if(Ht!==null)if(Me){if($)if(T.layerUpdates.size>0){const Dt=jg(Vt.width,Vt.height,T.format,T.type);for(const Lt of T.layerUpdates){const me=Vt.data.subarray(Lt*Dt/Vt.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Lt,Vt.width,Vt.height,1,Ht,me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Vt.width,Vt.height,vt.depth,Ht,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,ce,Vt.width,Vt.height,vt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Vt.width,Vt.height,vt.depth,Ht,oe,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,ce,Vt.width,Vt.height,vt.depth,0,Ht,oe,Vt.data)}else{Me&&an&&e.texStorage2D(n.TEXTURE_2D,Ct,ce,ke[0].width,ke[0].height);for(let et=0,lt=ke.length;et<lt;et++)Vt=ke[et],T.format!==Io?Ht!==null?Me?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Vt.width,Vt.height,Ht,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Vt.width,Vt.height,Ht,oe,Vt.data):e.texImage2D(n.TEXTURE_2D,et,ce,Vt.width,Vt.height,0,Ht,oe,Vt.data)}else if(T.isDataArrayTexture)if(Me){if(an&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,ce,vt.width,vt.height,vt.depth),$)if(T.layerUpdates.size>0){const et=jg(vt.width,vt.height,T.format,T.type);for(const lt of T.layerUpdates){const Dt=vt.data.subarray(lt*et/vt.data.BYTES_PER_ELEMENT,(lt+1)*et/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,vt.width,vt.height,1,Ht,oe,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ht,oe,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,vt.width,vt.height,vt.depth,0,Ht,oe,vt.data);else if(T.isData3DTexture)Me?(an&&e.texStorage3D(n.TEXTURE_3D,Ct,ce,vt.width,vt.height,vt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ht,oe,vt.data)):e.texImage3D(n.TEXTURE_3D,0,ce,vt.width,vt.height,vt.depth,0,Ht,oe,vt.data);else if(T.isFramebufferTexture){if(an)if(Me)e.texStorage2D(n.TEXTURE_2D,Ct,ce,vt.width,vt.height);else{let et=vt.width,lt=vt.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,ce,et,lt,0,Ht,oe,null),et>>=1,lt>>=1}}else if(ke.length>0){if(Me&&an){const et=Nt(ke[0]);e.texStorage2D(n.TEXTURE_2D,Ct,ce,et.width,et.height)}for(let et=0,lt=ke.length;et<lt;et++)Vt=ke[et],Me?$&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ht,oe,Vt):e.texImage2D(n.TEXTURE_2D,et,ce,Ht,oe,Vt);T.generateMipmaps=!1}else if(Me){if(an){const et=Nt(vt);e.texStorage2D(n.TEXTURE_2D,Ct,ce,et.width,et.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,oe,vt)}else e.texImage2D(n.TEXTURE_2D,0,ce,Ht,oe,vt);v(T)&&g(it),Wt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function mt(D,T,Z){if(T.image.length!==6)return;const it=_e(D,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);const ot=i.get(ft);if(ft.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+Z);const Wt=ze.getPrimaries(ze.workingColorSpace),Rt=T.colorSpace===fr?null:ze.getPrimaries(T.colorSpace),Ft=T.colorSpace===fr||Wt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const De=T.isCompressedTexture||T.image[0].isCompressedTexture,vt=T.image[0]&&T.image[0].isDataTexture,Ht=[];for(let lt=0;lt<6;lt++)!De&&!vt?Ht[lt]=_(T.image[lt],!0,o.maxCubemapSize):Ht[lt]=vt?T.image[lt].image:T.image[lt],Ht[lt]=ie(T,Ht[lt]);const oe=Ht[0],ce=s.convert(T.format,T.colorSpace),Vt=s.convert(T.type),ke=S(T.internalFormat,ce,Vt,T.colorSpace),Me=T.isVideoTexture!==!0,an=ot.__version===void 0||it===!0,$=ft.dataReady;let Ct=H(T,oe);Jt(n.TEXTURE_CUBE_MAP,T);let et;if(De){Me&&an&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ke,oe.width,oe.height);for(let lt=0;lt<6;lt++){et=Ht[lt].mipmaps;for(let Dt=0;Dt<et.length;Dt++){const Lt=et[Dt];T.format!==Io?ce!==null?Me?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Lt.width,Lt.height,ce,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ke,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Lt.width,Lt.height,ce,Vt,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ke,Lt.width,Lt.height,0,ce,Vt,Lt.data)}}}else{if(et=T.mipmaps,Me&&an){et.length>0&&Ct++;const lt=Nt(Ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ke,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(vt){Me?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ht[lt].width,Ht[lt].height,ce,Vt,Ht[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ke,Ht[lt].width,Ht[lt].height,0,ce,Vt,Ht[lt].data);for(let Dt=0;Dt<et.length;Dt++){const me=et[Dt].image[lt].image;Me?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,me.width,me.height,ce,Vt,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ke,me.width,me.height,0,ce,Vt,me.data)}}else{Me?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ce,Vt,Ht[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ke,ce,Vt,Ht[lt]);for(let Dt=0;Dt<et.length;Dt++){const Lt=et[Dt];Me?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,ce,Vt,Lt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ke,ce,Vt,Lt.image[lt])}}}v(T)&&g(n.TEXTURE_CUBE_MAP),ot.__version=ft.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ut(D,T,Z,it,ft,ot){const Wt=s.convert(Z.format,Z.colorSpace),Rt=s.convert(Z.type),Ft=S(Z.internalFormat,Wt,Rt,Z.colorSpace),De=i.get(T),vt=i.get(Z);if(vt.__renderTarget=T,!De.__hasExternalTextures){const Ht=Math.max(1,T.width>>ot),oe=Math.max(1,T.height>>ot);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Ft,Ht,oe,T.depth,0,Wt,Rt,null):e.texImage2D(ft,ot,Ft,Ht,oe,0,Wt,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),kt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ft,vt.__webglTexture,0,pt(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ft,vt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(D,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const it=T.depthTexture,ft=it&&it.isDepthTexture?it.type:null,ot=y(T.stencilBuffer,ft),Wt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=pt(T);kt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,ot,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ot,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,D)}else{const it=T.textures;for(let ft=0;ft<it.length;ft++){const ot=it[ft],Wt=s.convert(ot.format,ot.colorSpace),Rt=s.convert(ot.type),Ft=S(ot.internalFormat,Wt,Rt,ot.colorSpace),De=pt(T);Z&&kt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ft,T.width,T.height):kt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(T.depthTexture);it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);const ft=it.__webglTexture,ot=pt(T);if(T.depthTexture.format===yc)kt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(T.depthTexture.format===Nc)kt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Tt(D){const T=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=it}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");te(T.__webglFramebuffer,D)}else if(Z){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),_t(T.__webglDepthbuffer[it],D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_t(T.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(D,T,Z){const it=i.get(D);T!==void 0&&Ut(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Tt(D)}function Re(D){const T=D.texture,Z=i.get(D),it=i.get(T);D.addEventListener("dispose",U);const ft=D.textures,ot=D.isWebGLCubeRenderTarget===!0,Wt=ft.length>1;if(Wt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,r.memory.textures++),ot){Z.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Rt]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)Z.__webglFramebuffer[Rt][Ft]=n.createFramebuffer()}else Z.__webglFramebuffer[Rt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)Z.__webglFramebuffer[Rt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let Rt=0,Ft=ft.length;Rt<Ft;Rt++){const De=i.get(ft[Rt]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&kt(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ft.length;Rt++){const Ft=ft[Rt];Z.__webglColorRenderbuffer[Rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt]);const De=s.convert(Ft.format,Ft.colorSpace),vt=s.convert(Ft.type),Ht=S(Ft.internalFormat,De,vt,Ft.colorSpace,D.isXRRenderTarget===!0),oe=pt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Ht,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)Ut(Z.__webglFramebuffer[Rt][Ft],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft);else Ut(Z.__webglFramebuffer[Rt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);v(T)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Rt=0,Ft=ft.length;Rt<Ft;Rt++){const De=ft[Rt],vt=i.get(De);e.bindTexture(n.TEXTURE_2D,vt.__webglTexture),Jt(n.TEXTURE_2D,De),Ut(Z.__webglFramebuffer,D,De,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,0),v(De)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let Rt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Rt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,it.__webglTexture),Jt(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)Ut(Z.__webglFramebuffer[Ft],D,T,n.COLOR_ATTACHMENT0,Rt,Ft);else Ut(Z.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,Rt,0);v(T)&&g(Rt),e.unbindTexture()}D.depthBuffer&&Tt(D)}function rt(D){const T=D.textures;for(let Z=0,it=T.length;Z<it;Z++){const ft=T[Z];if(v(ft)){const ot=w(D),Wt=i.get(ft).__webglTexture;e.bindTexture(ot,Wt),g(ot),e.unbindTexture()}}}const dt=[],N=[];function Kt(D){if(D.samples>0){if(kt(D)===!1){const T=D.textures,Z=D.width,it=D.height;let ft=n.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(D),Rt=T.length>1;if(Rt)for(let Ft=0;Ft<T.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ft]);const De=i.get(T[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,Z,it,0,0,Z,it,ft,n.NEAREST),c===!0&&(dt.length=0,N.length=0,dt.push(n.COLOR_ATTACHMENT0+Ft),D.depthBuffer&&D.resolveDepthBuffer===!1&&(dt.push(ot),N.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Rt)for(let Ft=0;Ft<T.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ft]);const De=i.get(T[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,De,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function pt(D){return Math.min(o.maxSamples,D.samples)}function kt(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function bt(D){const T=r.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function ie(D,T){const Z=D.colorSpace,it=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==n0&&Z!==fr&&(ze.getTransfer(Z)===Je?(it!==Io||ft!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=J,this.rebindTextures=Yt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=kt}function GT(n,t){function e(i,o=fr){let s;const r=ze.getTransfer(o);if(i===Vs)return n.UNSIGNED_BYTE;if(i===fm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===U_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===I_)return n.BYTE;if(i===D_)return n.SHORT;if(i===vl)return n.UNSIGNED_SHORT;if(i===um)return n.INT;if(i===Cr)return n.UNSIGNED_INT;if(i===ts)return n.FLOAT;if(i===Fo)return n.HALF_FLOAT;if(i===N_)return n.ALPHA;if(i===F_)return n.RGB;if(i===Io)return n.RGBA;if(i===k_)return n.LUMINANCE;if(i===z_)return n.LUMINANCE_ALPHA;if(i===yc)return n.DEPTH_COMPONENT;if(i===Nc)return n.DEPTH_STENCIL;if(i===Bl)return n.RED;if(i===dm)return n.RED_INTEGER;if(i===pm)return n.RG;if(i===mm)return n.RG_INTEGER;if(i===gm)return n.RGBA_INTEGER;if(i===xf||i===_f||i===Mf||i===yf)if(r===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xf)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_f)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xf)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_f)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ip||i===Dp||i===Up||i===Np)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ip)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Up)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Np)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fp||i===kp||i===zp)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fp||i===kp)return r===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Op||i===Bp||i===Hp||i===Vp||i===Gp||i===Wp||i===$p||i===Xp||i===qp||i===Yp||i===Kp||i===jp||i===Zp||i===Jp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Op)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$p)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jp)return r===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wf||i===Qp||i===t1)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===wf)return r===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===t1)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===O_||i===e1||i===n1||i===i1)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===wf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===e1)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===n1)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===i1)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class WT extends Xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $T={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const _ of t.hand.values()){const v=e.getJointPose(_,i),g=this._getHandJoint(l,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($T)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const XT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qT=`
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

}`;class YT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const o=new pi,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ie({vertexShader:XT,fragmentShader:qT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Xe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KT extends i0{constructor(t,e){super();const i=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,m=null;const _=new YT,v=e.getContextAttributes();let g=null,w=null;const S=[],y=[],H=new ct;let P=null;const U=new Xi;U.viewport=new Qe;const F=new Xi;F.viewport=new Qe;const R=[U,F],b=new WT;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let mt=S[nt];return mt===void 0&&(mt=new bd,S[nt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let mt=S[nt];return mt===void 0&&(mt=new bd,S[nt]=mt),mt.getGripSpace()},this.getHand=function(nt){let mt=S[nt];return mt===void 0&&(mt=new bd,S[nt]=mt),mt.getHandSpace()};function B(nt){const mt=y.indexOf(nt.inputSource);if(mt===-1)return;const Ut=S[mt];Ut!==void 0&&(Ut.update(nt.inputSource,nt.frame,l||r),Ut.dispatchEvent({type:nt.type,data:nt.inputSource}))}function G(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",j);for(let nt=0;nt<S.length;nt++){const mt=y[nt];mt!==null&&(y[nt]=null,S[nt].disconnect(mt))}k=null,O=null,_.reset(),t.setRenderTarget(g),d=null,h=null,f=null,o=null,w=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(nt){if(o=nt,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",G),o.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(H),o.renderState.layers===void 0){const mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,mt),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ji(d.framebufferWidth,d.framebufferHeight,{format:Io,type:Vs,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let mt=null,Ut=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Nc:yc,Ut=v.stencil?Uc:Cr);const te={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};f=new XRWebGLBinding(o,e),h=f.createProjectionLayer(te),o.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Ji(h.textureWidth,h.textureHeight,{format:Io,type:Vs,depthTexture:new Sm(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),_e.setContext(o),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(nt){for(let mt=0;mt<nt.removed.length;mt++){const Ut=nt.removed[mt],_t=y.indexOf(Ut);_t>=0&&(y[_t]=null,S[_t].disconnect(Ut))}for(let mt=0;mt<nt.added.length;mt++){const Ut=nt.added[mt];let _t=y.indexOf(Ut);if(_t===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=y.length){y.push(Ut),_t=Tt;break}else if(y[Tt]===null){y[Tt]=Ut,_t=Tt;break}if(_t===-1)break}const te=S[_t];te&&te.connect(Ut)}}const X=new z,at=new z;function J(nt,mt,Ut){X.setFromMatrixPosition(mt.matrixWorld),at.setFromMatrixPosition(Ut.matrixWorld);const _t=X.distanceTo(at),te=mt.projectionMatrix.elements,Tt=Ut.projectionMatrix.elements,Yt=te[14]/(te[10]-1),Re=te[14]/(te[10]+1),rt=(te[9]+1)/te[5],dt=(te[9]-1)/te[5],N=(te[8]-1)/te[0],Kt=(Tt[8]+1)/Tt[0],pt=Yt*N,kt=Yt*Kt,bt=_t/(-N+Kt),ie=bt*-N;if(mt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ie),nt.translateZ(bt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),te[10]===-1)nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const Nt=Yt+bt,D=Re+bt,T=pt-ie,Z=kt+(_t-ie),it=rt*Re/D*Nt,ft=dt*Re/D*Nt;nt.projectionMatrix.makePerspective(T,Z,it,ft,Nt,D),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ut(nt,mt){mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(o===null)return;let mt=nt.near,Ut=nt.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),b.near=F.near=U.near=mt,b.far=F.far=U.far=Ut,(k!==b.near||O!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,O=b.far),U.layers.mask=nt.layers.mask|2,F.layers.mask=nt.layers.mask|4,b.layers.mask=U.layers.mask|F.layers.mask;const _t=nt.parent,te=b.cameras;ut(b,_t);for(let Tt=0;Tt<te.length;Tt++)ut(te[Tt],_t);te.length===2?J(b,U,F):b.projectionMatrix.copy(U.projectionMatrix),ht(nt,b,_t)};function ht(nt,mt,Ut){Ut===null?nt.matrix.copy(mt.matrixWorld):(nt.matrix.copy(Ut.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=xl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(nt){c=nt,h!==null&&(h.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let wt=null;function Jt(nt,mt){if(u=mt.getViewerPose(l||r),m=mt,u!==null){const Ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let _t=!1;Ut.length!==b.cameras.length&&(b.cameras.length=0,_t=!0);for(let Tt=0;Tt<Ut.length;Tt++){const Yt=Ut[Tt];let Re=null;if(d!==null)Re=d.getViewport(Yt);else{const dt=f.getViewSubImage(h,Yt);Re=dt.viewport,Tt===0&&(t.setRenderTargetTextures(w,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let rt=R[Tt];rt===void 0&&(rt=new Xi,rt.layers.enable(Tt),rt.viewport=new Qe,R[Tt]=rt),rt.matrix.fromArray(Yt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Yt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Re.x,Re.y,Re.width,Re.height),Tt===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_t===!0&&b.cameras.push(rt)}const te=o.enabledFeatures;if(te&&te.includes("depth-sensing")){const Tt=f.getDepthInformation(Ut[0]);Tt&&Tt.isValid&&Tt.texture&&_.init(t,Tt,o.renderState)}}for(let Ut=0;Ut<S.length;Ut++){const _t=y[Ut],te=S[Ut];_t!==null&&te!==void 0&&te.update(_t,mt,l||r)}wt&&wt(nt,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}const _e=new Z_;_e.setAnimationLoop(Jt),this.setAnimationLoop=function(nt){wt=nt},this.dispose=function(){}}}const Gr=new $n,jT=new he;function ZT(n,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Y_(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function o(v,g,w,S,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(v,g):g.isMeshToonMaterial?(s(v,g),f(v,g)):g.isMeshPhongMaterial?(s(v,g),u(v,g)):g.isMeshStandardMaterial?(s(v,g),h(v,g),g.isMeshPhysicalMaterial&&d(v,g,y)):g.isMeshMatcapMaterial?(s(v,g),m(v,g)):g.isMeshDepthMaterial?s(v,g):g.isMeshDistanceMaterial?(s(v,g),_(v,g)):g.isMeshNormalMaterial?s(v,g):g.isLineBasicMaterial?(r(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?c(v,g,w,S):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===bi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===bi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const w=t.get(g),S=w.envMap,y=w.envMapRotation;S&&(v.envMap.value=S,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.envMapRotation.value.setFromMatrix4(jT.makeRotationFromEuler(Gr)),v.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function r(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,w,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*w,v.scale.value=S*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function h(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,w){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){const w=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function JT(n,t,e,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const y=S.program;i.uniformBlockBinding(w,y)}function l(w,S){let y=o[w.id];y===void 0&&(m(w),y=u(w),o[w.id]=y,w.addEventListener("dispose",v));const H=S.program;i.updateUBOMapping(w,H);const P=t.render.frame;s[w.id]!==P&&(h(w),s[w.id]=P)}function u(w){const S=f();w.__bindingPointIndex=S;const y=n.createBuffer(),H=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,H,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const S=o[w.id],y=w.uniforms,H=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,U=y.length;P<U;P++){const F=Array.isArray(y[P])?y[P]:[y[P]];for(let R=0,b=F.length;R<b;R++){const k=F[R];if(d(k,P,R,H)===!0){const O=k.__offset,B=Array.isArray(k.value)?k.value:[k.value];let G=0;for(let j=0;j<B.length;j++){const X=B[j],at=_(X);typeof X=="number"||typeof X=="boolean"?(k.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+G,k.__data)):X.isMatrix3?(k.__data[0]=X.elements[0],k.__data[1]=X.elements[1],k.__data[2]=X.elements[2],k.__data[3]=0,k.__data[4]=X.elements[3],k.__data[5]=X.elements[4],k.__data[6]=X.elements[5],k.__data[7]=0,k.__data[8]=X.elements[6],k.__data[9]=X.elements[7],k.__data[10]=X.elements[8],k.__data[11]=0):(X.toArray(k.__data,G),G+=at.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,y,H){const P=w.value,U=S+"_"+y;if(H[U]===void 0)return typeof P=="number"||typeof P=="boolean"?H[U]=P:H[U]=P.clone(),!0;{const F=H[U];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return H[U]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function m(w){const S=w.uniforms;let y=0;const H=16;for(let U=0,F=S.length;U<F;U++){const R=Array.isArray(S[U])?S[U]:[S[U]];for(let b=0,k=R.length;b<k;b++){const O=R[b],B=Array.isArray(O.value)?O.value:[O.value];for(let G=0,j=B.length;G<j;G++){const X=B[G],at=_(X),J=y%H,ut=J%at.boundary,ht=J+ut;y+=ut,ht!==0&&H-ht<at.storage&&(y+=H-ht),O.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=at.storage}}}const P=y%H;return P>0&&(y+=H-P),w.__size=y,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function v(w){const S=w.target;S.removeEventListener("dispose",v);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function g(){for(const w in o)n.deleteBuffer(o[w]);r=[],o={},s={}}return{bind:c,update:l,dispose:g}}class QT{constructor(t={}){const{canvas:e=Vw(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const m=new Uint32Array(4),_=new Int32Array(4);let v=null,g=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wi,this.toneMapping=yr,this.toneMappingExposure=1;const y=this;let H=!1,P=0,U=0,F=null,R=-1,b=null;const k=new Qe,O=new Qe;let B=null;const G=new St(0);let j=0,X=e.width,at=e.height,J=1,ut=null,ht=null;const wt=new Qe(0,0,X,at),Jt=new Qe(0,0,X,at);let _e=!1;const nt=new Mm;let mt=!1,Ut=!1;const _t=new he,te=new he,Tt=new z,Yt=new Qe,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function dt(){return F===null?J:1}let N=i;function Kt(C,q){return e.getContext(C,q)}try{const C={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${am}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),N===null){const q="webgl2";if(N=Kt(q,C),N===null)throw Kt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pt,kt,bt,ie,Nt,D,T,Z,it,ft,ot,Wt,Rt,Ft,De,vt,Ht,oe,ce,Vt,ke,Me,an,$;function Ct(){pt=new oE(N),pt.init(),Me=new GT(N,pt),kt=new J4(N,pt,t,Me),bt=new BT(N,pt),kt.reverseDepthBuffer&&h&&bt.buffers.depth.setReversed(!0),ie=new aE(N),Nt=new ET,D=new VT(N,pt,bt,Nt,kt,Me,ie),T=new tE(y),Z=new iE(y),it=new pS(N),an=new j4(N,it),ft=new sE(N,it,ie,an),ot=new lE(N,ft,it,ie),ce=new cE(N,kt,D),vt=new Q4(Nt),Wt=new bT(y,T,Z,pt,kt,an,vt),Rt=new ZT(y,Nt),Ft=new AT,De=new DT(pt),oe=new K4(y,T,Z,bt,ot,d,c),Ht=new zT(y,ot,kt),$=new JT(N,ie,kt,bt),Vt=new Z4(N,pt,ie),ke=new rE(N,pt,ie),ie.programs=Wt.programs,y.capabilities=kt,y.extensions=pt,y.properties=Nt,y.renderLists=Ft,y.shadowMap=Ht,y.state=bt,y.info=ie}Ct();const et=new KT(y,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(X,at,!1))},this.getSize=function(C){return C.set(X,at)},this.setSize=function(C,q,Q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,at=q,e.width=Math.floor(C*J),e.height=Math.floor(q*J),Q===!0&&(e.style.width=C+"px",e.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(X*J,at*J).floor()},this.setDrawingBufferSize=function(C,q,Q){X=C,at=q,J=Q,e.width=Math.floor(C*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(wt)},this.setViewport=function(C,q,Q,tt){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,q,Q,tt),bt.viewport(k.copy(wt).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(Jt)},this.setScissor=function(C,q,Q,tt){C.isVector4?Jt.set(C.x,C.y,C.z,C.w):Jt.set(C,q,Q,tt),bt.scissor(O.copy(Jt).multiplyScalar(J).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){bt.setScissorTest(_e=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(C=!0,q=!0,Q=!0){let tt=0;if(C){let Y=!1;if(F!==null){const yt=F.texture.format;Y=yt===gm||yt===mm||yt===dm}if(Y){const yt=F.texture.type,It=yt===Vs||yt===Cr||yt===vl||yt===Uc||yt===fm||yt===hm,$t=oe.getClearColor(),Xt=oe.getClearAlpha(),le=$t.r,ge=$t.g,qt=$t.b;It?(m[0]=le,m[1]=ge,m[2]=qt,m[3]=Xt,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=le,_[1]=ge,_[2]=qt,_[3]=Xt,N.clearBufferiv(N.COLOR,0,_))}else tt|=N.COLOR_BUFFER_BIT}q&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Ft.dispose(),De.dispose(),Nt.dispose(),T.dispose(),Z.dispose(),ot.dispose(),an.dispose(),$.dispose(),Wt.dispose(),et.dispose(),et.removeEventListener("sessionstart",$2),et.removeEventListener("sessionend",X2),kr.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const C=ie.autoReset,q=Ht.enabled,Q=Ht.autoUpdate,tt=Ht.needsUpdate,Y=Ht.type;Ct(),ie.autoReset=C,Ht.enabled=q,Ht.autoUpdate=Q,Ht.needsUpdate=tt,Ht.type=Y}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){const q=C.target;q.removeEventListener("dispose",me),Cn(q)}function Cn(C){si(C),Nt.remove(C)}function si(C){const q=Nt.get(C).programs;q!==void 0&&(q.forEach(function(Q){Wt.releaseProgram(Q)}),C.isShaderMaterial&&Wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,Q,tt,Y,yt){q===null&&(q=Re);const It=Y.isMesh&&Y.matrixWorld.determinant()<0,$t=V5(C,q,Q,tt,Y);bt.setMaterial(tt,It);let Xt=Q.index,le=1;if(tt.wireframe===!0){if(Xt=ft.getWireframeAttribute(Q),Xt===void 0)return;le=2}const ge=Q.drawRange,qt=Q.attributes.position;let Ve=ge.start*le,cn=(ge.start+ge.count)*le;yt!==null&&(Ve=Math.max(Ve,yt.start*le),cn=Math.min(cn,(yt.start+yt.count)*le)),Xt!==null?(Ve=Math.max(Ve,0),cn=Math.min(cn,Xt.count)):qt!=null&&(Ve=Math.max(Ve,0),cn=Math.min(cn,qt.count));const gn=cn-Ve;if(gn<0||gn===1/0)return;an.setup(Y,tt,$t,Q,Xt);let Pi,Ye=Vt;if(Xt!==null&&(Pi=it.get(Xt),Ye=ke,Ye.setIndex(Pi)),Y.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*dt()),Ye.setMode(N.LINES)):Ye.setMode(N.TRIANGLES);else if(Y.isLine){let jt=tt.linewidth;jt===void 0&&(jt=1),bt.setLineWidth(jt*dt()),Y.isLineSegments?Ye.setMode(N.LINES):Y.isLineLoop?Ye.setMode(N.LINE_LOOP):Ye.setMode(N.LINE_STRIP)}else Y.isPoints?Ye.setMode(N.POINTS):Y.isSprite&&Ye.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ye.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const jt=Y._multiDrawStarts,ds=Y._multiDrawCounts,Ke=Y._multiDrawCount,So=Xt?it.get(Xt).bytesPerElement:1,Ea=Nt.get(tt).currentProgram.getUniforms();for(let Oi=0;Oi<Ke;Oi++)Ea.setValue(N,"_gl_DrawID",Oi),Ye.render(jt[Oi]/So,ds[Oi])}else if(Y.isInstancedMesh)Ye.renderInstances(Ve,gn,Y.count);else if(Q.isInstancedBufferGeometry){const jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ds=Math.min(Q.instanceCount,jt);Ye.renderInstances(Ve,gn,ds)}else Ye.render(Ve,gn)};function Ze(C,q,Q){C.transparent===!0&&C.side===Te&&C.forceSinglePass===!1?(C.side=bi,C.needsUpdate=!0,uu(C,q,Q),C.side=Rr,C.needsUpdate=!0,uu(C,q,Q),C.side=Te):uu(C,q,Q)}this.compile=function(C,q,Q=null){Q===null&&(Q=C),g=De.get(Q),g.init(q),S.push(g),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),C!==Q&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();const tt=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const yt=Y.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const $t=yt[It];Ze($t,Q,Y),tt.add($t)}else Ze(yt,Q,Y),tt.add(yt)}),S.pop(),g=null,tt},this.compileAsync=function(C,q,Q=null){const tt=this.compile(C,q,Q);return new Promise(Y=>{function yt(){if(tt.forEach(function(It){Nt.get(It).currentProgram.isReady()&&tt.delete(It)}),tt.size===0){Y(C);return}setTimeout(yt,10)}pt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let wo=null;function hs(C){wo&&wo(C)}function $2(){kr.stop()}function X2(){kr.start()}const kr=new Z_;kr.setAnimationLoop(hs),typeof self<"u"&&kr.setContext(self),this.setAnimationLoop=function(C){wo=C,et.setAnimationLoop(C),C===null?kr.stop():kr.start()},et.addEventListener("sessionstart",$2),et.addEventListener("sessionend",X2),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(q),q=et.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,q,F),g=De.get(C,S.length),g.init(q),S.push(g),te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),nt.setFromProjectionMatrix(te),Ut=this.localClippingEnabled,mt=vt.init(this.clippingPlanes,Ut),v=Ft.get(C,w.length),v.init(),w.push(v),et.enabled===!0&&et.isPresenting===!0){const yt=y.xr.getDepthSensingMesh();yt!==null&&jh(yt,q,-1/0,y.sortObjects)}jh(C,q,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(ut,ht),rt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,rt&&oe.addToRenderList(v,C),this.info.render.frame++,mt===!0&&vt.beginShadows();const Q=g.state.shadowsArray;Ht.render(Q,C,q),mt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=v.opaque,Y=v.transmissive;if(g.setupLights(),q.isArrayCamera){const yt=q.cameras;if(Y.length>0)for(let It=0,$t=yt.length;It<$t;It++){const Xt=yt[It];Y2(tt,Y,C,Xt)}rt&&oe.render(C);for(let It=0,$t=yt.length;It<$t;It++){const Xt=yt[It];q2(v,C,Xt,Xt.viewport)}}else Y.length>0&&Y2(tt,Y,C,q),rt&&oe.render(C),q2(v,C,q);F!==null&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(y,C,q),an.resetDefaultState(),R=-1,b=null,S.pop(),S.length>0?(g=S[S.length-1],mt===!0&&vt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?v=w[w.length-1]:v=null};function jh(C,q,Q,tt){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||nt.intersectsSprite(C)){tt&&Yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);const It=ot.update(C),$t=C.material;$t.visible&&v.push(C,It,$t,Q,Yt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||nt.intersectsObject(C))){const It=ot.update(C),$t=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Yt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Yt.copy(It.boundingSphere.center)),Yt.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray($t)){const Xt=It.groups;for(let le=0,ge=Xt.length;le<ge;le++){const qt=Xt[le],Ve=$t[qt.materialIndex];Ve&&Ve.visible&&v.push(C,It,Ve,Q,Yt.z,qt)}}else $t.visible&&v.push(C,It,$t,Q,Yt.z,null)}}const yt=C.children;for(let It=0,$t=yt.length;It<$t;It++)jh(yt[It],q,Q,tt)}function q2(C,q,Q,tt){const Y=C.opaque,yt=C.transmissive,It=C.transparent;g.setupLightsView(Q),mt===!0&&vt.setGlobalState(y.clippingPlanes,Q),tt&&bt.viewport(k.copy(tt)),Y.length>0&&lu(Y,q,Q),yt.length>0&&lu(yt,q,Q),It.length>0&&lu(It,q,Q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Y2(C,q,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new Ji(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Fo:Vs,minFilter:xr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const yt=g.state.transmissionRenderTarget[tt.id],It=tt.viewport||k;yt.setSize(It.z,It.w);const $t=y.getRenderTarget();y.setRenderTarget(yt),y.getClearColor(G),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),rt&&oe.render(Q);const Xt=y.toneMapping;y.toneMapping=yr;const le=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),mt===!0&&vt.setGlobalState(y.clippingPlanes,tt),lu(C,Q,tt),D.updateMultisampleRenderTarget(yt),D.updateRenderTargetMipmap(yt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let qt=0,Ve=q.length;qt<Ve;qt++){const cn=q[qt],gn=cn.object,Pi=cn.geometry,Ye=cn.material,jt=cn.group;if(Ye.side===Te&&gn.layers.test(tt.layers)){const ds=Ye.side;Ye.side=bi,Ye.needsUpdate=!0,K2(gn,Q,tt,Pi,Ye,jt),Ye.side=ds,Ye.needsUpdate=!0,ge=!0}}ge===!0&&(D.updateMultisampleRenderTarget(yt),D.updateRenderTargetMipmap(yt))}y.setRenderTarget($t),y.setClearColor(G,j),le!==void 0&&(tt.viewport=le),y.toneMapping=Xt}function lu(C,q,Q){const tt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,yt=C.length;Y<yt;Y++){const It=C[Y],$t=It.object,Xt=It.geometry,le=tt===null?It.material:tt,ge=It.group;$t.layers.test(Q.layers)&&K2($t,q,Q,Xt,le,ge)}}function K2(C,q,Q,tt,Y,yt){C.onBeforeRender(y,q,Q,tt,Y,yt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(y,q,Q,tt,C,yt),Y.transparent===!0&&Y.side===Te&&Y.forceSinglePass===!1?(Y.side=bi,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,tt,Y,C,yt),Y.side=Rr,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,tt,Y,C,yt),Y.side=Te):y.renderBufferDirect(Q,q,tt,Y,C,yt),C.onAfterRender(y,q,Q,tt,Y,yt)}function uu(C,q,Q){q.isScene!==!0&&(q=Re);const tt=Nt.get(C),Y=g.state.lights,yt=g.state.shadowsArray,It=Y.state.version,$t=Wt.getParameters(C,Y.state,yt,q,Q),Xt=Wt.getProgramCacheKey($t);let le=tt.programs;tt.environment=C.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(C.isMeshStandardMaterial?Z:T).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",me),le=new Map,tt.programs=le);let ge=le.get(Xt);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===It)return Z2(C,$t),ge}else $t.uniforms=Wt.getUniforms(C),C.onBeforeCompile($t,y),ge=Wt.acquireProgram($t,Xt),le.set(Xt,ge),tt.uniforms=$t.uniforms;const qt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=vt.uniform),Z2(C,$t),tt.needsLights=W5(C),tt.lightsStateVersion=It,tt.needsLights&&(qt.ambientLightColor.value=Y.state.ambient,qt.lightProbe.value=Y.state.probe,qt.directionalLights.value=Y.state.directional,qt.directionalLightShadows.value=Y.state.directionalShadow,qt.spotLights.value=Y.state.spot,qt.spotLightShadows.value=Y.state.spotShadow,qt.rectAreaLights.value=Y.state.rectArea,qt.ltc_1.value=Y.state.rectAreaLTC1,qt.ltc_2.value=Y.state.rectAreaLTC2,qt.pointLights.value=Y.state.point,qt.pointLightShadows.value=Y.state.pointShadow,qt.hemisphereLights.value=Y.state.hemi,qt.directionalShadowMap.value=Y.state.directionalShadowMap,qt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qt.spotShadowMap.value=Y.state.spotShadowMap,qt.spotLightMatrix.value=Y.state.spotLightMatrix,qt.spotLightMap.value=Y.state.spotLightMap,qt.pointShadowMap.value=Y.state.pointShadowMap,qt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=ge,tt.uniformsList=null,ge}function j2(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Sf.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Z2(C,q){const Q=Nt.get(C);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function V5(C,q,Q,tt,Y){q.isScene!==!0&&(q=Re),D.resetTextureUnits();const yt=q.fog,It=tt.isMeshStandardMaterial?q.environment:null,$t=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:n0,Xt=(tt.isMeshStandardMaterial?Z:T).get(tt.envMap||It),le=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ge=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!Q.morphAttributes.position,Ve=!!Q.morphAttributes.normal,cn=!!Q.morphAttributes.color;let gn=yr;tt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gn=y.toneMapping);const Pi=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ye=Pi!==void 0?Pi.length:0,jt=Nt.get(tt),ds=g.state.lights;if(mt===!0&&(Ut===!0||C!==b)){const io=C===b&&tt.id===R;vt.setState(tt,C,io)}let Ke=!1;tt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ds.state.version||jt.outputColorSpace!==$t||Y.isBatchedMesh&&jt.batching===!1||!Y.isBatchedMesh&&jt.batching===!0||Y.isBatchedMesh&&jt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&jt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&jt.instancing===!1||!Y.isInstancedMesh&&jt.instancing===!0||Y.isSkinnedMesh&&jt.skinning===!1||!Y.isSkinnedMesh&&jt.skinning===!0||Y.isInstancedMesh&&jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&jt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&jt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&jt.instancingMorph===!1&&Y.morphTexture!==null||jt.envMap!==Xt||tt.fog===!0&&jt.fog!==yt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==vt.numPlanes||jt.numIntersection!==vt.numIntersection)||jt.vertexAlphas!==le||jt.vertexTangents!==ge||jt.morphTargets!==qt||jt.morphNormals!==Ve||jt.morphColors!==cn||jt.toneMapping!==gn||jt.morphTargetsCount!==Ye)&&(Ke=!0):(Ke=!0,jt.__version=tt.version);let So=jt.currentProgram;Ke===!0&&(So=uu(tt,q,Y));let Ea=!1,Oi=!1,m0=!1;const vn=So.getUniforms(),Vo=jt.uniforms;if(bt.useProgram(So.program)&&(Ea=!0,Oi=!0,m0=!0),tt.id!==R&&(R=tt.id,Oi=!0),Ea||b!==C){bt.buffers.depth.getReversed()?(_t.copy(C.projectionMatrix),Ww(_t),$w(_t),vn.setValue(N,"projectionMatrix",_t)):vn.setValue(N,"projectionMatrix",C.projectionMatrix),vn.setValue(N,"viewMatrix",C.matrixWorldInverse);const Ks=vn.map.cameraPosition;Ks!==void 0&&Ks.setValue(N,Tt.setFromMatrixPosition(C.matrixWorld)),kt.logarithmicDepthBuffer&&vn.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&vn.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Oi=!0,m0=!0)}if(Y.isSkinnedMesh){vn.setOptional(N,Y,"bindMatrix"),vn.setOptional(N,Y,"bindMatrixInverse");const io=Y.skeleton;io&&(io.boneTexture===null&&io.computeBoneTexture(),vn.setValue(N,"boneTexture",io.boneTexture,D))}Y.isBatchedMesh&&(vn.setOptional(N,Y,"batchingTexture"),vn.setValue(N,"batchingTexture",Y._matricesTexture,D),vn.setOptional(N,Y,"batchingIdTexture"),vn.setValue(N,"batchingIdTexture",Y._indirectTexture,D),vn.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vn.setValue(N,"batchingColorTexture",Y._colorsTexture,D));const g0=Q.morphAttributes;if((g0.position!==void 0||g0.normal!==void 0||g0.color!==void 0)&&ce.update(Y,Q,So),(Oi||jt.receiveShadow!==Y.receiveShadow)&&(jt.receiveShadow=Y.receiveShadow,vn.setValue(N,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Vo.envMap.value=Xt,Vo.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(Vo.envMapIntensity.value=q.environmentIntensity),Oi&&(vn.setValue(N,"toneMappingExposure",y.toneMappingExposure),jt.needsLights&&G5(Vo,m0),yt&&tt.fog===!0&&Rt.refreshFogUniforms(Vo,yt),Rt.refreshMaterialUniforms(Vo,tt,J,at,g.state.transmissionRenderTarget[C.id]),Sf.upload(N,j2(jt),Vo,D)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Sf.upload(N,j2(jt),Vo,D),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&vn.setValue(N,"center",Y.center),vn.setValue(N,"modelViewMatrix",Y.modelViewMatrix),vn.setValue(N,"normalMatrix",Y.normalMatrix),vn.setValue(N,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const io=tt.uniformsGroups;for(let Ks=0,js=io.length;Ks<js;Ks++){const J2=io[Ks];$.update(J2,So),$.bind(J2,So)}}return So}function G5(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function W5(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,q,Q){Nt.get(C.texture).__webglTexture=q,Nt.get(C.depthTexture).__webglTexture=Q;const tt=Nt.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){const Q=Nt.get(C);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,Q=0){F=C,P=q,U=Q;let tt=!0,Y=null,yt=!1,It=!1;if(C){const Xt=Nt.get(C);if(Xt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Xt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Xt.__hasExternalTextures)D.rebindTextures(C,Nt.get(C.texture).__webglTexture,Nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const qt=C.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&Nt.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const le=C.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(It=!0);const ge=Nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ge[q])?Y=ge[q][Q]:Y=ge[q],yt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?Y=Nt.get(C).__webglMultisampledFramebuffer:Array.isArray(ge)?Y=ge[Q]:Y=ge,k.copy(C.viewport),O.copy(C.scissor),B=C.scissorTest}else k.copy(wt).multiplyScalar(J).floor(),O.copy(Jt).multiplyScalar(J).floor(),B=_e;if(bt.bindFramebuffer(N.FRAMEBUFFER,Y)&&tt&&bt.drawBuffers(C,Y),bt.viewport(k),bt.scissor(O),bt.setScissorTest(B),yt){const Xt=Nt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Xt.__webglTexture,Q)}else if(It){const Xt=Nt.get(C.texture),le=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,Q||0,le)}R=-1},this.readRenderTargetPixels=function(C,q,Q,tt,Y,yt,It){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&($t=$t[It]),$t){bt.bindFramebuffer(N.FRAMEBUFFER,$t);try{const Xt=C.texture,le=Xt.format,ge=Xt.type;if(!kt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-tt&&Q>=0&&Q<=C.height-Y&&N.readPixels(q,Q,tt,Y,Me.convert(le),Me.convert(ge),yt)}finally{const Xt=F!==null?Nt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,q,Q,tt,Y,yt,It){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&($t=$t[It]),$t){const Xt=C.texture,le=Xt.format,ge=Xt.type;if(!kt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-tt&&Q>=0&&Q<=C.height-Y){bt.bindFramebuffer(N.FRAMEBUFFER,$t);const qt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(q,Q,tt,Y,Me.convert(le),Me.convert(ge),0);const Ve=F!==null?Nt.get(F).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,Ve);const cn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gw(N,cn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.deleteBuffer(qt),N.deleteSync(cn),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,Q=0){C.isTexture!==!0&&(O0("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);const tt=Math.pow(2,-Q),Y=Math.floor(C.image.width*tt),yt=Math.floor(C.image.height*tt),It=q!==null?q.x:0,$t=q!==null?q.y:0;D.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,It,$t,Y,yt),bt.unbindTexture()},this.copyTextureToTexture=function(C,q,Q=null,tt=null,Y=0){C.isTexture!==!0&&(O0("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],q=arguments[2],Y=arguments[3]||0,Q=null);let yt,It,$t,Xt,le,ge,qt,Ve,cn;const gn=C.isCompressedTexture?C.mipmaps[Y]:C.image;Q!==null?(yt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,$t=Q.isBox3?Q.max.z-Q.min.z:1,Xt=Q.min.x,le=Q.min.y,ge=Q.isBox3?Q.min.z:0):(yt=gn.width,It=gn.height,$t=gn.depth||1,Xt=0,le=0,ge=0),tt!==null?(qt=tt.x,Ve=tt.y,cn=tt.z):(qt=0,Ve=0,cn=0);const Pi=Me.convert(q.format),Ye=Me.convert(q.type);let jt;q.isData3DTexture?(D.setTexture3D(q,0),jt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),jt=N.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const ds=N.getParameter(N.UNPACK_ROW_LENGTH),Ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),So=N.getParameter(N.UNPACK_SKIP_PIXELS),Ea=N.getParameter(N.UNPACK_SKIP_ROWS),Oi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,gn.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gn.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);const m0=C.isDataArrayTexture||C.isData3DTexture,vn=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Vo=Nt.get(C),g0=Nt.get(q),io=Nt.get(Vo.__renderTarget),Ks=Nt.get(g0.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,io.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let js=0;js<$t;js++)m0&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(C).__webglTexture,Y,ge+js),C.isDepthTexture?(vn&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(q).__webglTexture,Y,cn+js),N.blitFramebuffer(Xt,le,yt,It,qt,Ve,yt,It,N.DEPTH_BUFFER_BIT,N.NEAREST)):vn?N.copyTexSubImage3D(jt,Y,qt,Ve,cn+js,Xt,le,yt,It):N.copyTexSubImage2D(jt,Y,qt,Ve,cn+js,Xt,le,yt,It);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(jt,Y,qt,Ve,cn,yt,It,$t,Pi,Ye,gn.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(jt,Y,qt,Ve,cn,yt,It,$t,Pi,gn.data):N.texSubImage3D(jt,Y,qt,Ve,cn,yt,It,$t,Pi,Ye,gn):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Y,qt,Ve,yt,It,Pi,Ye,gn.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Y,qt,Ve,gn.width,gn.height,Pi,gn.data):N.texSubImage2D(N.TEXTURE_2D,Y,qt,Ve,yt,It,Pi,Ye,gn);N.pixelStorei(N.UNPACK_ROW_LENGTH,ds),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,So),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ea),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oi),Y===0&&q.generateMipmaps&&N.generateMipmap(jt),bt.unbindTexture()},this.copyTextureToTexture3D=function(C,q,Q=null,tt=null,Y=0){return C.isTexture!==!0&&(O0("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],q=arguments[3],Y=arguments[4]||0),O0('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,Q,tt,Y)},this.initRenderTarget=function(C){Nt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){P=0,U=0,F=null,bt.reset(),an.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}class bm{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new bm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tA extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Eh extends pi{constructor(t=null,e=1,i=1,o,s,r,a,c,l=Ei,u=Ei,f,h){super(null,r,a,c,l,u,o,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml extends Bn{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ba=new he,Zg=new he,Iu=[],Jg=new Ur,eA=new he,y0=new Bt,w0=new Ys;class xo extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ml(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,eA)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ur),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),Jg.copy(t.boundingBox).applyMatrix4(Ba),this.boundingBox.union(Jg)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ba),w0.copy(t.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(w0)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let a=0;a<i.length;a++)i[a]=o[r+a]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(y0.geometry=this.geometry,y0.material=this.material,y0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),w0.copy(this.boundingSphere),w0.applyMatrix4(i),t.ray.intersectsSphere(w0)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Ba),Zg.multiplyMatrices(i,Ba),y0.matrixWorld=Zg,y0.raycast(t,Iu);for(let r=0,a=Iu.length;r<a;r++){const c=Iu[r];c.instanceId=s,c.object=this,e.push(c)}Iu.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eh(new Float32Array(o*this.count),o,this.count,Bl,ts));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class nA extends o0{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qg=new he,s1=new xm,Du=new Ys,Uu=new z;class nM extends In{constructor(t=new tn,e=new nA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Du.copy(i.boundingSphere),Du.applyMatrix4(o),Du.radius+=s,t.ray.intersectsSphere(Du)===!1)return;Qg.copy(o).invert(),s1.copy(t.ray).applyMatrix4(Qg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=h,_=d;m<_;m++){const v=l.getX(m);Uu.fromBufferAttribute(f,v),tv(Uu,v,c,o,t,e,this)}}else{const h=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let m=h,_=d;m<_;m++)Uu.fromBufferAttribute(f,m),tv(Uu,m,c,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function tv(n,t,e,i,o,s,r){const a=s1.distanceSqToPoint(n);if(a<e){const c=new z;s1.closestPointToPoint(n,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class iM extends pi{constructor(t,e,i,o,s,r,a,c,l){super(t,e,i,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let o=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===r)return o/(s-1);const u=i[o],h=i[o+1]-u,d=(r-u)/h;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new ct:new z);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new z,o=[],s=[],r=[],a=new z,c=new he;for(let d=0;d<=t;d++){const m=d/t;o[d]=this.getTangentAt(m,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),f=Math.abs(o[0].y),h=Math.abs(o[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Zn(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(Zn(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(o[m],d*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Em extends ls{constructor(t=0,e=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iA extends Em{constructor(t,e,i,o,s,r){super(t,e,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Tm(){let n=0,t=0,e=0,i=0;function o(s,r,a,c){n=s,t=a,e=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,f){let h=(r-s)/l-(a-s)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+f)+(c-a)/f;h*=u,d*=u,o(r,a,h,d)},calc:function(s){const r=s*s,a=r*s;return n+t*s+e*r+i*a}}}const Nu=new z,Ed=new Tm,Td=new Tm,Ad=new Tm;class Am extends ls{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new z){const i=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(Nu.subVectors(o[0],o[1]).add(o[0]),l=Nu);const f=o[a%s],h=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(Nu.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),Ed.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,m,_,v),Td.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,m,_,v),Ad.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,m,_,v)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Td.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Ad.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(Ed.calc(c),Td.calc(c),Ad.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new z().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ev(n,t,e,i,o){const s=(i-t)*.5,r=(o-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+r)*c+(-3*e+3*i-2*s-r)*a+s*n+e}function oA(n,t){const e=1-n;return e*e*t}function sA(n,t){return 2*(1-n)*n*t}function rA(n,t){return n*n*t}function el(n,t,e,i){return oA(n,t)+sA(n,e)+rA(n,i)}function aA(n,t){const e=1-n;return e*e*e*t}function cA(n,t){const e=1-n;return 3*e*e*n*t}function lA(n,t){return 3*(1-n)*n*n*t}function uA(n,t){return n*n*n*t}function nl(n,t,e,i,o){return aA(n,t)+cA(n,e)+lA(n,i)+uA(n,o)}class oM extends ls{constructor(t=new ct,e=new ct,i=new ct,o=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new ct){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(nl(t,o.x,s.x,r.x,a.x),nl(t,o.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fA extends ls{constructor(t=new z,e=new z,i=new z,o=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new z){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(nl(t,o.x,s.x,r.x,a.x),nl(t,o.y,s.y,r.y,a.y),nl(t,o.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sM extends ls{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hA extends ls{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rM extends ls{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(el(t,o.x,s.x,r.x),el(t,o.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class aM extends ls{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(el(t,o.x,s.x,r.x),el(t,o.y,s.y,r.y),el(t,o.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cM extends ls{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return i.set(ev(a,c.x,l.x,u.x,f.x),ev(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new ct().fromArray(o))}return this}}var Kf=Object.freeze({__proto__:null,ArcCurve:iA,CatmullRomCurve3:Am,CubicBezierCurve:oM,CubicBezierCurve3:fA,EllipseCurve:Em,LineCurve:sM,LineCurve3:hA,QuadraticBezierCurve:rM,QuadraticBezierCurve3:aM,SplineCurve:cM});class dA extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new Kf[o.type]().fromJSON(o))}return this}}class jf extends dA{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new sM(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new rM(this.currentPoint.clone(),new ct(t,e),new ct(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,r){const a=new oM(this.currentPoint.clone(),new ct(t,e),new ct(i,o),new ct(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cM(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,o,s,r),this}absarc(t,e,i,o,s,r){return this.absellipse(t,e,i,i,o,s,r),this}ellipse(t,e,i,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,o,s,r,a,c),this}absellipse(t,e,i,o,s,r,a,c){const l=new Em(t,e,i,o,s,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rm extends tn{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=Zn(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/e,f=new z,h=new ct,d=new z,m=new z,_=new z;let v=0,g=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:v=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,d.x=g*1,d.y=-v,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:v=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,d.x=g*1,d.y=-v,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let w=0;w<=e;w++){const S=i+w*u*o,y=Math.sin(S),H=Math.cos(S);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*y,f.y=t[P].y,f.z=t[P].x*H,r.push(f.x,f.y,f.z),h.x=w/e,h.y=P/(t.length-1),a.push(h.x,h.y);const U=c[3*P+0]*y,F=c[3*P+1],R=c[3*P+0]*H;l.push(U,F,R)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){const y=S+w*t.length,H=y,P=y+t.length,U=y+t.length+1,F=y+1;s.push(H,P,F),s.push(U,F,P)}this.setIndex(s),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.points,t.segments,t.phiStart,t.phiLength)}}class Pr extends tn{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new z,u=new ct;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*o;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class K extends tn{constructor(t=1,e=1,i=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],f=[],h=[],d=[];let m=0;const _=[],v=i/2;let g=0;w(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function w(){const y=new z,H=new z;let P=0;const U=(e-t)/i;for(let F=0;F<=s;F++){const R=[],b=F/s,k=b*(e-t)+t;for(let O=0;O<=o;O++){const B=O/o,G=B*c+a,j=Math.sin(G),X=Math.cos(G);H.x=k*j,H.y=-b*i+v,H.z=k*X,f.push(H.x,H.y,H.z),y.set(j,U,X).normalize(),h.push(y.x,y.y,y.z),d.push(B,1-b),R.push(m++)}_.push(R)}for(let F=0;F<o;F++)for(let R=0;R<s;R++){const b=_[R][F],k=_[R+1][F],O=_[R+1][F+1],B=_[R][F+1];(t>0||R!==0)&&(u.push(b,k,B),P+=3),(e>0||R!==s-1)&&(u.push(k,O,B),P+=3)}l.addGroup(g,P,0),g+=P}function S(y){const H=m,P=new ct,U=new z;let F=0;const R=y===!0?t:e,b=y===!0?1:-1;for(let O=1;O<=o;O++)f.push(0,v*b,0),h.push(0,b,0),d.push(.5,.5),m++;const k=m;for(let O=0;O<=o;O++){const G=O/o*c+a,j=Math.cos(G),X=Math.sin(G);U.x=R*X,U.y=v*b,U.z=R*j,f.push(U.x,U.y,U.z),h.push(0,b,0),P.x=j*.5+.5,P.y=X*.5*b+.5,d.push(P.x,P.y),m++}for(let O=0;O<o;O++){const B=H+O,G=k+O;y===!0?u.push(G,G+1,B):u.push(G+1,G,B),F+=3}l.addGroup(g,F,y===!0?1:2),g+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new K(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class us extends K{constructor(t=1,e=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new us(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hl extends tn{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],r=[];a(o),l(i),u(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new z,y=new z,H=new z;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],y),d(e[P+2],H),c(S,y,H,w)}function c(w,S,y,H){const P=H+1,U=[];for(let F=0;F<=P;F++){U[F]=[];const R=w.clone().lerp(y,F/P),b=S.clone().lerp(y,F/P),k=P-F;for(let O=0;O<=k;O++)O===0&&F===P?U[F][O]=R:U[F][O]=R.clone().lerp(b,O/k)}for(let F=0;F<P;F++)for(let R=0;R<2*(P-F)-1;R++){const b=Math.floor(R/2);R%2===0?(h(U[F][b+1]),h(U[F+1][b]),h(U[F][b])):(h(U[F][b+1]),h(U[F+1][b+1]),h(U[F+1][b]))}}function l(w){const S=new z;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(w),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function u(){const w=new z;for(let S=0;S<s.length;S+=3){w.x=s[S+0],w.y=s[S+1],w.z=s[S+2];const y=v(w)/2/Math.PI+.5,H=g(w)/Math.PI+.5;r.push(y,1-H)}m(),f()}function f(){for(let w=0;w<r.length;w+=6){const S=r[w+0],y=r[w+2],H=r[w+4],P=Math.max(S,y,H),U=Math.min(S,y,H);P>.9&&U<.1&&(S<.2&&(r[w+0]+=1),y<.2&&(r[w+2]+=1),H<.2&&(r[w+4]+=1))}}function h(w){s.push(w.x,w.y,w.z)}function d(w,S){const y=w*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){const w=new z,S=new z,y=new z,H=new z,P=new ct,U=new ct,F=new ct;for(let R=0,b=0;R<s.length;R+=9,b+=6){w.set(s[R+0],s[R+1],s[R+2]),S.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),P.set(r[b+0],r[b+1]),U.set(r[b+2],r[b+3]),F.set(r[b+4],r[b+5]),H.copy(w).add(S).add(y).divideScalar(3);const k=v(H);_(P,b+0,w,k),_(U,b+2,S,k),_(F,b+4,y,k)}}function _(w,S,y,H){H<0&&w.x===1&&(r[S]=w.x-1),y.x===0&&y.z===0&&(r[S]=H/2/Math.PI+.5)}function v(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.vertices,t.indices,t.radius,t.details)}}class vi extends jf{constructor(t){super(t),this.uuid=xa(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new jf().fromJSON(o))}return this}}const pA={triangulate:function(n,t,e=2){const i=t&&t.length,o=i?t[0]*e:n.length;let s=lM(n,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,f,h,d;if(i&&(s=_A(n,t,s,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let m=e;m<o;m+=e)f=n[m],h=n[m+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return yl(s,r,e,a,c,d,0),r}};function lM(n,t,e,i,o){let s,r;if(o===PA(n,t,e,i)>0)for(s=t;s<e;s+=i)r=nv(s,n[s],n[s+1],r);else for(s=e-i;s>=t;s-=i)r=nv(s,n[s],n[s+1],r);return r&&Th(r,r.next)&&(Sl(r),r=r.next),r}function ha(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Th(e,e.next)||An(e.prev,e,e.next)===0)){if(Sl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yl(n,t,e,i,o,s,r){if(!n)return;!r&&s&&bA(n,i,o,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?gA(n,i,o,s):mA(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Sl(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=vA(ha(n),t,e),yl(n,t,e,i,o,s,2)):r===2&&xA(n,t,e,i,o,s):yl(ha(n),t,e,i,o,s,1);break}}}function mA(n){const t=n.prev,e=n,i=n.next;if(An(t,e,i)>=0)return!1;const o=t.x,s=e.x,r=i.x,a=t.y,c=e.y,l=i.y,u=o<s?o<r?o:r:s<r?s:r,f=a<c?a<l?a:l:c<l?c:l,h=o>s?o>r?o:r:s>r?s:r,d=a>c?a>l?a:l:c>l?c:l;let m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&ac(o,a,s,c,r,l,m.x,m.y)&&An(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gA(n,t,e,i){const o=n.prev,s=n,r=n.next;if(An(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,f=s.y,h=r.y,d=a<c?a<l?a:l:c<l?c:l,m=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,v=u>f?u>h?u:h:f>h?f:h,g=r1(d,m,t,e,i),w=r1(_,v,t,e,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=g&&y&&y.z<=w;){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=v&&S!==o&&S!==r&&ac(a,u,c,f,l,h,S.x,S.y)&&An(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=v&&y!==o&&y!==r&&ac(a,u,c,f,l,h,y.x,y.y)&&An(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=v&&S!==o&&S!==r&&ac(a,u,c,f,l,h,S.x,S.y)&&An(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=v&&y!==o&&y!==r&&ac(a,u,c,f,l,h,y.x,y.y)&&An(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vA(n,t,e){let i=n;do{const o=i.prev,s=i.next.next;!Th(o,s)&&uM(o,i,i.next,s)&&wl(o,s)&&wl(s,o)&&(t.push(o.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Sl(i),Sl(i.next),i=n=s),i=i.next}while(i!==n);return ha(i)}function xA(n,t,e,i,o,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&AA(r,a)){let c=fM(r,a);r=ha(r,r.next),c=ha(c,c.next),yl(r,t,e,i,o,s,0),yl(c,t,e,i,o,s,0);return}a=a.next}r=r.next}while(r!==n)}function _A(n,t,e,i){const o=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*i,c=s<r-1?t[s+1]*i:n.length,l=lM(n,a,c,i,!1),l===l.next&&(l.steiner=!0),o.push(TA(l));for(o.sort(MA),s=0;s<o.length;s++)e=yA(o[s],e);return e}function MA(n,t){return n.x-t.x}function yA(n,t){const e=wA(n,t);if(!e)return t;const i=fM(e,n);return ha(i,i.next),ha(e,e.next)}function wA(n,t){let e=t,i=-1/0,o;const s=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>i&&(i=h,o=e.x<e.next.x?e:e.next,h===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,f;e=o;do s>=e.x&&e.x>=c&&s!==e.x&&ac(r<l?s:i,r,c,l,r<l?i:s,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(s-e.x),wl(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&SA(o,e)))&&(o=e,u=f)),e=e.next;while(e!==a);return o}function SA(n,t){return An(n.prev,n,t.prev)<0&&An(t.next,n,n.next)<0}function bA(n,t,e,i){let o=n;do o.z===0&&(o.z=r1(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,EA(o)}function EA(n){let t,e,i,o,s,r,a,c,l=1;do{for(e=n,n=null,s=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(o=e,e=e.nextZ,a--):(o=i,i=i.nextZ,c--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;e=i}s.nextZ=null,l*=2}while(r>1);return n}function r1(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function TA(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ac(n,t,e,i,o,s,r,a){return(o-r)*(t-a)>=(n-r)*(s-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(i-a)}function AA(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!RA(n,t)&&(wl(n,t)&&wl(t,n)&&CA(n,t)&&(An(n.prev,n,t.prev)||An(n,t.prev,t))||Th(n,t)&&An(n.prev,n,n.next)>0&&An(t.prev,t,t.next)>0)}function An(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Th(n,t){return n.x===t.x&&n.y===t.y}function uM(n,t,e,i){const o=ku(An(n,t,e)),s=ku(An(n,t,i)),r=ku(An(e,i,n)),a=ku(An(e,i,t));return!!(o!==s&&r!==a||o===0&&Fu(n,e,t)||s===0&&Fu(n,i,t)||r===0&&Fu(e,n,i)||a===0&&Fu(e,t,i))}function Fu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ku(n){return n>0?1:n<0?-1:0}function RA(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&uM(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wl(n,t){return An(n.prev,n,n.next)<0?An(n,t,n.next)>=0&&An(n,n.prev,t)>=0:An(n,t,n.prev)<0||An(n,n.next,t)<0}function CA(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fM(n,t){const e=new a1(n.i,n.x,n.y),i=new a1(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function nv(n,t,e,i){const o=new a1(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function a1(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function PA(n,t,e,i){let o=0;for(let s=t,r=e-i;s<e;s+=i)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}class wr{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return wr.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];iv(t),ov(i,t);let r=t.length;e.forEach(iv);for(let c=0;c<e.length;c++)o.push(r),r+=e[c].length,ov(i,e[c]);const a=pA.triangulate(i,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function iv(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ov(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ci extends tn{constructor(t=new vi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(s,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:LA;let S,y=!1,H,P,U,F;g&&(S=g.getSpacedPoints(u),y=!0,h=!1,H=g.computeFrenetFrames(u,!1),P=new z,U=new z,F=new z),h||(v=0,d=0,m=0,_=0);const R=a.extractPoints(l);let b=R.shape;const k=R.holes;if(!wr.isClockWise(b)){b=b.reverse();for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];wr.isClockWise(N)&&(k[rt]=N.reverse())}}const B=wr.triangulateShape(b,k),G=b;for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];b=b.concat(N)}function j(rt,dt,N){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(dt,N)}const X=b.length,at=B.length;function J(rt,dt,N){let Kt,pt,kt;const bt=rt.x-dt.x,ie=rt.y-dt.y,Nt=N.x-rt.x,D=N.y-rt.y,T=bt*bt+ie*ie,Z=bt*D-ie*Nt;if(Math.abs(Z)>Number.EPSILON){const it=Math.sqrt(T),ft=Math.sqrt(Nt*Nt+D*D),ot=dt.x-ie/it,Wt=dt.y+bt/it,Rt=N.x-D/ft,Ft=N.y+Nt/ft,De=((Rt-ot)*D-(Ft-Wt)*Nt)/(bt*D-ie*Nt);Kt=ot+bt*De-rt.x,pt=Wt+ie*De-rt.y;const vt=Kt*Kt+pt*pt;if(vt<=2)return new ct(Kt,pt);kt=Math.sqrt(vt/2)}else{let it=!1;bt>Number.EPSILON?Nt>Number.EPSILON&&(it=!0):bt<-Number.EPSILON?Nt<-Number.EPSILON&&(it=!0):Math.sign(ie)===Math.sign(D)&&(it=!0),it?(Kt=-ie,pt=bt,kt=Math.sqrt(T)):(Kt=bt,pt=ie,kt=Math.sqrt(T/2))}return new ct(Kt/kt,pt/kt)}const ut=[];for(let rt=0,dt=G.length,N=dt-1,Kt=rt+1;rt<dt;rt++,N++,Kt++)N===dt&&(N=0),Kt===dt&&(Kt=0),ut[rt]=J(G[rt],G[N],G[Kt]);const ht=[];let wt,Jt=ut.concat();for(let rt=0,dt=k.length;rt<dt;rt++){const N=k[rt];wt=[];for(let Kt=0,pt=N.length,kt=pt-1,bt=Kt+1;Kt<pt;Kt++,kt++,bt++)kt===pt&&(kt=0),bt===pt&&(bt=0),wt[Kt]=J(N[Kt],N[kt],N[bt]);ht.push(wt),Jt=Jt.concat(wt)}for(let rt=0;rt<v;rt++){const dt=rt/v,N=d*Math.cos(dt*Math.PI/2),Kt=m*Math.sin(dt*Math.PI/2)+_;for(let pt=0,kt=G.length;pt<kt;pt++){const bt=j(G[pt],ut[pt],Kt);_t(bt.x,bt.y,-N)}for(let pt=0,kt=k.length;pt<kt;pt++){const bt=k[pt];wt=ht[pt];for(let ie=0,Nt=bt.length;ie<Nt;ie++){const D=j(bt[ie],wt[ie],Kt);_t(D.x,D.y,-N)}}}const _e=m+_;for(let rt=0;rt<X;rt++){const dt=h?j(b[rt],Jt[rt],_e):b[rt];y?(U.copy(H.normals[0]).multiplyScalar(dt.x),P.copy(H.binormals[0]).multiplyScalar(dt.y),F.copy(S[0]).add(U).add(P),_t(F.x,F.y,F.z)):_t(dt.x,dt.y,0)}for(let rt=1;rt<=u;rt++)for(let dt=0;dt<X;dt++){const N=h?j(b[dt],Jt[dt],_e):b[dt];y?(U.copy(H.normals[rt]).multiplyScalar(N.x),P.copy(H.binormals[rt]).multiplyScalar(N.y),F.copy(S[rt]).add(U).add(P),_t(F.x,F.y,F.z)):_t(N.x,N.y,f/u*rt)}for(let rt=v-1;rt>=0;rt--){const dt=rt/v,N=d*Math.cos(dt*Math.PI/2),Kt=m*Math.sin(dt*Math.PI/2)+_;for(let pt=0,kt=G.length;pt<kt;pt++){const bt=j(G[pt],ut[pt],Kt);_t(bt.x,bt.y,f+N)}for(let pt=0,kt=k.length;pt<kt;pt++){const bt=k[pt];wt=ht[pt];for(let ie=0,Nt=bt.length;ie<Nt;ie++){const D=j(bt[ie],wt[ie],Kt);y?_t(D.x,D.y+S[u-1].y,S[u-1].x+N):_t(D.x,D.y,f+N)}}}nt(),mt();function nt(){const rt=o.length/3;if(h){let dt=0,N=X*dt;for(let Kt=0;Kt<at;Kt++){const pt=B[Kt];te(pt[2]+N,pt[1]+N,pt[0]+N)}dt=u+v*2,N=X*dt;for(let Kt=0;Kt<at;Kt++){const pt=B[Kt];te(pt[0]+N,pt[1]+N,pt[2]+N)}}else{for(let dt=0;dt<at;dt++){const N=B[dt];te(N[2],N[1],N[0])}for(let dt=0;dt<at;dt++){const N=B[dt];te(N[0]+X*u,N[1]+X*u,N[2]+X*u)}}i.addGroup(rt,o.length/3-rt,0)}function mt(){const rt=o.length/3;let dt=0;Ut(G,dt),dt+=G.length;for(let N=0,Kt=k.length;N<Kt;N++){const pt=k[N];Ut(pt,dt),dt+=pt.length}i.addGroup(rt,o.length/3-rt,1)}function Ut(rt,dt){let N=rt.length;for(;--N>=0;){const Kt=N;let pt=N-1;pt<0&&(pt=rt.length-1);for(let kt=0,bt=u+v*2;kt<bt;kt++){const ie=X*kt,Nt=X*(kt+1),D=dt+Kt+ie,T=dt+pt+ie,Z=dt+pt+Nt,it=dt+Kt+Nt;Tt(D,T,Z,it)}}}function _t(rt,dt,N){c.push(rt),c.push(dt),c.push(N)}function te(rt,dt,N){Yt(rt),Yt(dt),Yt(N);const Kt=o.length/3,pt=w.generateTopUV(i,o,Kt-3,Kt-2,Kt-1);Re(pt[0]),Re(pt[1]),Re(pt[2])}function Tt(rt,dt,N,Kt){Yt(rt),Yt(dt),Yt(Kt),Yt(dt),Yt(N),Yt(Kt);const pt=o.length/3,kt=w.generateSideWallUV(i,o,pt-6,pt-3,pt-2,pt-1);Re(kt[0]),Re(kt[1]),Re(kt[3]),Re(kt[1]),Re(kt[2]),Re(kt[3])}function Yt(rt){o.push(c[rt*3+0]),o.push(c[rt*3+1]),o.push(c[rt*3+2])}function Re(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return IA(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Kf[o.type]().fromJSON(o)),new Ci(i,t.options)}}const LA={generateTopUV:function(n,t,e,i,o){const s=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[o*3],u=t[o*3+1];return[new ct(s,r),new ct(a,c),new ct(l,u)]},generateSideWallUV:function(n,t,e,i,o,s){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[o*3],d=t[o*3+1],m=t[o*3+2],_=t[s*3],v=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new ct(r,1-c),new ct(l,1-f),new ct(h,1-m),new ct(_,1-g)]:[new ct(a,1-c),new ct(u,1-f),new ct(d,1-m),new ct(v,1-g)]}};function IA(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ah extends Hl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ah(t.radius,t.detail)}}class fs extends Hl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fs(t.radius,t.detail)}}class r0 extends tn{constructor(t=.5,e=1,i=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:r},i=Math.max(3,i),o=Math.max(1,o);const a=[],c=[],l=[],u=[];let f=t;const h=(e-t)/o,d=new z,m=new ct;for(let _=0;_<=o;_++){for(let v=0;v<=i;v++){const g=s+v/i*r;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let _=0;_<o;_++){const v=_*(i+1);for(let g=0;g<i;g++){const w=g+v,S=w,y=w+i+1,H=w+i+2,P=w+1;a.push(S,y,P),a.push(y,H,P)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rh extends tn{constructor(t=new vi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(s,3)),this.setAttribute("uv",new re(r,2));function l(u){const f=o.length/3,h=u.extractPoints(e);let d=h.shape;const m=h.holes;wr.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,g=m.length;v<g;v++){const w=m[v];wr.isClockWise(w)===!0&&(m[v]=w.reverse())}const _=wr.triangulateShape(d,m);for(let v=0,g=m.length;v<g;v++){const w=m[v];d=d.concat(w)}for(let v=0,g=d.length;v<g;v++){const w=d[v];o.push(w.x,w.y,0),s.push(0,0,1),r.push(w.x,w.y)}for(let v=0,g=_.length;v<g;v++){const w=_[v],S=w[0]+f,y=w[1]+f,H=w[2]+f;i.push(S,y,H),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return DA(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];i.push(r)}return new Rh(i,t.curveSegments)}}function DA(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class Mn extends tn{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new z,h=new z,d=[],m=[],_=[],v=[];for(let g=0;g<=i;g++){const w=[],S=g/i;let y=0;g===0&&r===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let H=0;H<=e;H++){const P=H/e;f.x=-t*Math.cos(o+P*s)*Math.sin(r+S*a),f.y=t*Math.cos(r+S*a),f.z=t*Math.sin(o+P*s)*Math.sin(r+S*a),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),v.push(P+y,1-S),w.push(l++)}u.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){const S=u[g][w+1],y=u[g][w],H=u[g+1][w],P=u[g+1][w+1];(g!==0||r>0)&&d.push(S,y,P),(g!==i-1||c<Math.PI)&&d.push(y,H,P)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cm extends Hl{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,o,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cm(t.radius,t.detail)}}class He extends tn{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new z,f=new z,h=new z;for(let d=0;d<=i;d++)for(let m=0;m<=o;m++){const _=m/o*s,v=d/i*Math.PI*2;f.x=(t+e*Math.cos(v))*Math.cos(_),f.y=(t+e*Math.cos(v))*Math.sin(_),f.z=e*Math.sin(v),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/o),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=o;m++){const _=(o+1)*d+m-1,v=(o+1)*(d-1)+m-1,g=(o+1)*(d-1)+m,w=(o+1)*d+m;r.push(_,v,w),r.push(v,g,w)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ch extends tn{constructor(t=new aM(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new z,c=new z,l=new ct;let u=new z;const f=[],h=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function _(){for(let S=0;S<e;S++)v(S);v(s===!1?e:0),w(),g()}function v(S){u=t.getPointAt(S/e,u);const y=r.normals[S],H=r.binormals[S];for(let P=0;P<=o;P++){const U=P/o*Math.PI*2,F=Math.sin(U),R=-Math.cos(U);c.x=R*y.x+F*H.x,c.y=R*y.y+F*H.y,c.z=R*y.z+F*H.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=o;y++){const H=(o+1)*(S-1)+(y-1),P=(o+1)*S+(y-1),U=(o+1)*S+y,F=(o+1)*(S-1)+y;m.push(H,P,F),m.push(P,U,F)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=o;y++)l.x=S/e,l.y=y/o,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ch(new Kf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class UA extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class _a extends o0{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B_,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pm extends In{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class NA extends Pm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Rd=new he,sv=new z,rv=new z;class hM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mm,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;sv.setFromMatrixPosition(t.matrixWorld),e.position.copy(sv),rv.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rv),e.updateMatrixWorld(),Rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const av=new he,S0=new z,Cd=new z;class FA extends hM{constructor(){super(new Xi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),S0.setFromMatrixPosition(t.matrixWorld),i.position.copy(S0),Cd.copy(i.position),Cd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Cd),i.updateMatrixWorld(),o.makeTranslation(-S0.x,-S0.y,-S0.z),av.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(av)}}class Fs extends Pm{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new FA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kA extends hM{constructor(){super(new ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zA extends Pm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new kA}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class OA extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class BA{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=cv();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function cv(){return performance.now()}const lv=new he;class dM{constructor(t,e,i=0,o=1/0){this.ray=new xm(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new _m,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lv),this}intersectObject(t,e=!0,i=[]){return c1(t,this,i,e),i.sort(uv),i}intersectObjects(t,e=!0,i=[]){for(let o=0,s=t.length;o<s;o++)c1(t[o],this,i,e);return i.sort(uv),i}}function uv(n,t){return n.distance-t.distance}function c1(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)c1(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:am}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=am);const fe=n=>document.getElementById(n),I=(n=0,t=0,e=0)=>new z(n,t,e),Qt=(n,t,e)=>Math.min(e,Math.max(t,n)),W=(n,t,e)=>n+(t-n)*e,st=(n,t,e)=>(e=Qt((e-n)/(t-n),0,1),e*e*(3-2*e)),ne=(n,t,e,i)=>W(n,t,1-Math.exp(-e*i)),da=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ai=(n,t,e,i)=>n+da(t-n)*(1-Math.exp(-e*i));let Qa=11;const pM=n=>Qa=n,We=()=>{Qa=Qa+1831565813|0;let n=Math.imul(Qa^Qa>>>15,1|Qa);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},V=(n,t)=>n+(t-n)*We(),ee=n=>n[We()*n.length|0],Lr=matchMedia("(prefers-reduced-motion:reduce)").matches,hn=n=>I((Math.random()-.5)*2*n,(Math.random()-.5)*2*n,(Math.random()-.5)*2*n),mM="vec3 normal = normalize( cross( fdx, fdy ) );",HA=`vec3 flatN = cross( fdx, fdy );
	float flatL = dot( flatN, flatN );
	vec3 normal = flatL > 1e-20 ? flatN * inversesqrt( flatL ) : normalize( vViewPosition );`,gM=de.normal_fragment_begin;gM.includes(mM)||console.error("flatNormal: three.js의 식이 바뀌어 고치지 못했다");de.normal_fragment_begin=gM.replace(mM,HA);const Ir=new St("#86735b"),VA=new St("#0d2150"),Ph=47,Lh=105,Oo=new QT({canvas:fe("c"),antialias:!1,powerPreference:"high-performance"});Oo.shadowMap.enabled=!0;Oo.shadowMap.type=cm;Oo.toneMapping=lm;Oo.toneMappingExposure=1.12;const xt=new tA;xt.fog=new bm(Ir.clone(),Ph,Lh);xt.background=null;const se=new Xi(26,1,.5,600),GA=`
float paintHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float paintNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(paintHash(i),paintHash(i+vec3(1,0,0)),f.x),mix(paintHash(i+vec3(0,1,0)),paintHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(paintHash(i+vec3(0,0,1)),paintHash(i+vec3(1,0,1)),f.x),mix(paintHash(i+vec3(0,1,1)),paintHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`,fv="varying vec3 vPaint;varying float vHigh;",WA=`vPaint=position;
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vHigh=(modelMatrix*w).y;}`,$A="vec3(.30,.235,.165)",XA="vec3(1.13,.93,.76)",qA="vec3(.50,.45,.46)",YA=`{
  float up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  float side=1.-smoothstep(.5,.8,abs(up));
  // 붓 자국: 옆면은 위아래로, 윗면은 비스듬히 길게 끈다
  vec3 st=mix(vec3(vPaint.x*.7+vPaint.z*.5,vPaint.y,vPaint.z*4.2-vPaint.x*2.6),vec3(vPaint.x*4.6,vPaint.y*.8,vPaint.z*4.6),side);
  float big=smoothstep(.2,.8,paintNoise(vPaint*.33+3.7)),brush=paintNoise(st+big*1.5);
  float patchy=big*.62+smoothstep(.25,.75,brush)*.38;
  vec3 c=diffuseColor.rgb;
  c*=mix(.84,1.13,patchy);
  c=mix(c,c*${XA},smoothstep(.55,.95,brush)*mix(.25,.9,big));
  c=mix(c,${$A},smoothstep(.55,.95,up)*mix(.12,.34,big)*uDust);
  float low=(1.-smoothstep(.2,.8,up))*smoothstep(1.5,-.1,vHigh+brush*.5);
  c=mix(c,c*${qA},low);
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
}`;function KA(n,t=1,e=1){n.uniforms.uDust={value:t},n.uniforms.uFine={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${fv}`).replace("#include <project_vertex>",`#include <project_vertex>
${WA}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${fv}uniform float uDust,uFine;${GA}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${YA}`)}const Lm={value:1},E={mode:"title",time:0,slow:0,focus:0,shake:0,kick:I(),got:0,cp:I(0,0,4),wave:0,cin:0,wind:0,halt:!1,gateY:0,guideT:0,atk:0,dod:0,wakeT:0,zone:1,star:!1,scene:null,close:!1,area:null},bf=[],eo=(n,t)=>bf.push({t:n,f:t});function jA(n){for(let t=bf.length-1;t>=0;t--)(bf[t].t-=n)<=0&&bf.splice(t,1)[0].f()}const so=.1,hv=.35,dv=2.5,ZA=.5,JA=.8,QA=.04,t6=.2,e6=3,n6=8,vM=.02;function i6(n,t,e){const i=Math.max(t,e),o=new Float64Array(t*e),s=new Float64Array(i),r=new Int32Array(i),a=new Float64Array(i+1),c=(l,u,f)=>{for(let d=0;d<f;d++)s[d]=o[l+d*u];let h=0;r[0]=0,a[0]=-1/0,a[1]=1/0;for(let d=1;d<f;d++){const m=s[d]+d*d;let _=0;for(;;h--){const v=r[h];if(_=(m-s[v]-v*v)/(2*(d-v)),_>a[h])break}r[++h]=d,a[h]=_,a[h+1]=1/0}h=0;for(let d=0;d<f;d++){for(;a[h+1]<d;)h++;const m=r[h];o[l+d*u]=(d-m)*(d-m)+s[m]}};for(let l=0;l<o.length;l++)o[l]=n[l]?0:1e9;for(let l=0;l<e;l++)c(l*t,1,t);for(let l=0;l<t;l++)c(l,t,e);for(let l=0;l<o.length;l++)o[l]=Math.sqrt(o[l]);return o}function xM({box:[n,t,e,i],out:o=()=>-1,floor:s=null}){const r=Math.ceil((t-n)/so),a=Math.ceil((i-e)/so),c=new Uint8Array(r*a),l=[];let u=null,f=null;const h=O=>n+(O%r+.5)*so,d=O=>e+(Math.floor(O/r)+.5)*so,m=(O,B)=>{const G=Math.floor((O-n)/so),j=Math.floor((B-e)/so);return G<0||j<0||G>=r||j>=a?-1:j*r+G},_=()=>f??(f=Float32Array.from(c,(O,B)=>s?s(h(B),d(B)):0)),v=(O,B,G)=>{const j=m(O,G);j>=0&&!c[j]&&B>f[j]+hv&&B<f[j]+dv&&(c[j]=1)};function g(O,B,G){const j=O.distanceToSquared(B),X=B.distanceToSquared(G),at=G.distanceToSquared(O);X>=j&&X>=at?[O,B,G]=[B,G,O]:at>=j&&at>=X&&([O,B,G]=[G,O,B]);const J=O.distanceTo(B),ut=so*.7;if(J<1e-6)return;const ht=Qt(((G.x-O.x)*(B.x-O.x)+(G.y-O.y)*(B.y-O.y)+(G.z-O.z)*(B.z-O.z))/J**2,0,1),wt=Math.hypot(G.x-W(O.x,B.x,ht),G.y-W(O.y,B.y,ht),G.z-W(O.z,B.z,ht)),Jt=Math.ceil(wt/ut);for(let _e=0;_e<=Jt;_e++){const nt=Jt?_e/Jt:0,mt=Math.ceil(J*(1-nt)/ut);for(let Ut=0;Ut<=mt;Ut++){const _t=mt?Ut/mt:0;v(W(W(O.x,B.x,_t),G.x,nt),W(W(O.y,B.y,_t),G.y,nt),W(W(O.z,B.z,_t),G.z,nt))}}}function w(O,B){_(),u=null;const G=O.attributes.position,j=O.index,X=j?j.count:G.count,at=[I(),I(),I()];for(let J=0;J+2<X;J+=3){at.forEach((Jt,_e)=>{Jt.fromBufferAttribute(G,j?j.getX(J+_e):J+_e),B&&Jt.applyMatrix4(B)});const[ut,ht,wt]=at;Math.min(ut.x,ht.x,wt.x)>t||Math.max(ut.x,ht.x,wt.x)<n||Math.min(ut.z,ht.z,wt.z)>i||Math.max(ut.z,ht.z,wt.z)<e||!s&&(Math.max(ut.y,ht.y,wt.y)<hv||Math.min(ut.y,ht.y,wt.y)>dv)||g(ut,ht,wt)}}function S(O){O.updateWorldMatrix(!0,!0),O.traverse(B=>B.isMesh&&!B.isInstancedMesh&&w(B.geometry,B.matrixWorld))}const y=O=>{u=null;for(let B=0;B<c.length;B++)O(h(B),d(B))&&(c[B]=1)},H=(O,B,G)=>y((j,X)=>Math.hypot(j-O,X-B)<G),P=(O,B,G,j,X=0)=>{const at=Math.cos(X),J=Math.sin(X);y((ut,ht)=>{const wt=ut-O,Jt=ht-B;return Math.abs(wt*at-Jt*J)<G/2&&Math.abs(wt*J+Jt*at)<j/2})},U=O=>l.push(O);function F(){const O=JA/so,B=ZA/so,G=r*a,j=new Uint8Array(G),X=Tt=>{for(let Yt=0;Yt<G;Yt++)j[Yt]=Tt(Yt)?1:0;return i6(j,r,a)},at=X(Tt=>c[Tt]||o(h(Tt),d(Tt))>0),J=X(Tt=>at[Tt]>=O),ut=X(Tt=>at[Tt]===0||J[Tt]>O),ht=new Int32Array(G),wt=new Int32Array(G);let Jt=0,_e=0,nt=0;for(let Tt=0;Tt<G;Tt++){if(ht[Tt]||ut[Tt]<B)continue;let Yt=1;wt[0]=Tt,ht[Tt]=++nt;const Re=rt=>{ht[rt]||!(ut[rt]>=B)||(ht[rt]=nt,wt[Yt++]=rt)};for(let rt=0;rt<Yt;rt++){const dt=wt[rt],N=dt%r;N>0&&Re(dt-1),N<r-1&&Re(dt+1),dt>=r&&Re(dt-r),dt<G-r&&Re(dt+r)}Yt>_e&&([_e,Jt]=[Yt,nt])}const mt=X(Tt=>ht[Tt]===Jt),Ut=Tt=>mt[Tt]<B,_t=X(Tt=>!Ut(Tt)),te=X(Ut);u=new Float32Array(G);for(let Tt=0;Tt<G;Tt++)u[Tt]=(Ut(Tt)?_t[Tt]-.5:.5-te[Tt])*so;R(1),R(r)}function R(O){const B=u.slice();for(let G=O;G<B.length-O;G++)u[G]=(B[G-O]+2*B[G]+B[G+O])/4}function b(O,B){u||F();const G=Qt((O-n)/so-.5,0,r-1.001),j=Qt((B-e)/so-.5,0,a-1.001),X=Math.floor(G),at=Math.floor(j),J=at*r+X,ut=Math.hypot(O-Qt(O,n,t),B-Qt(B,e,i));return W(W(u[J],u[J+1],G-X),W(u[J+r],u[J+r+1],G-X),j-at)-ut}function k(O,B){let G=1e9;for(const j of l)for(const X of j())G=Math.min(G,Math.hypot(O-X.x,B-X.z)-X.r);return G}return{shape:w,mesh:S,circle:H,box:P,mover:U,dist:b,moving:k}}function pv(n,t,e){for(let o=0;o<n6;o++){const s=e-n(t.x,t.z);if(s<.001)return!0;const r=n(t.x+.06,t.z)-n(t.x-.06,t.z),a=n(t.x,t.z+.06)-n(t.x,t.z-.06),c=Math.hypot(r,a)||1;t.x+=r/c*s,t.z+=a/c*s}return e-n(t.x,t.z)<vM}const mv=new WeakMap;function Im(n,t,e){e+=QA;let i=mv.get(t);i||mv.set(t,i={x:t.x,z:t.z});const o=t.x-i.x,s=t.z-i.z,r=Math.hypot(o,s);if(r>e6)pv(n,t,e);else{const a=Math.max(1,Math.ceil(r/t6)),c=n(i.x,i.z)>e-vM;t.x=i.x,t.z=i.z;for(let l=0;l<a;l++){const{x:u,z:f}=t;if(t.x+=o/a,t.z+=s/a,!pv(n,t,e)&&c){t.x=u,t.z=f;break}}}i.x=t.x,i.z=t.z}const Dm=[[0,5,6,0,-2,6.5],[0,-2,4.2,3,-16,4.2],[3,-17,8,3,-17,8],[3,-17,4,-3,-28,3.6],[-3,-28,3.5,-3,-41,3.5],[-3,-41,4,0,-53,4],[0,-53,10.5,0,-53,10.5],[0,-53,3.6,3,-74,3.6],[3,-74,7.2,3,-74,7.2]],dn=(n,t)=>{let e=1e9;for(const[i,o,s,r,a,c]of Dm){const l=r-i,u=a-o,f=l*l+u*u,h=f?Qt(((n-i)*l+(t-o)*u)/f,0,1):0;e=Math.min(e,Math.hypot(n-i-l*h,t-o-u*h)-W(s,c,h))}return e},qi=(n,t)=>{const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},kc=(n,t)=>{const e=Math.floor(n),i=Math.floor(t),o=st(0,1,n-e),s=st(0,1,t-i);return W(W(qi(e,i),qi(e+1,i),o),W(qi(e,i+1),qi(e+1,i+1),o),s)},Be=.42,Ef=.84,ki=[-Math.sin(Be),-Math.cos(Be)],Vl=(n,t)=>{let e=9;for(let i=1;i<11;i+=1.4)e=Math.min(e,dn(n+ki[0]*i,t+ki[1]*i));return st(-1,6,e)},qe=(n,t)=>{const e=dn(n,t);if(e<0)return-.08;const i=W(.16,1,Vl(n,t));return-.08+st(0,7,e)*(3+3.4*kc(n*.16,t*.16))*i+st(.3,2,e)*.35*kc(n*.9,t*.9)},zu=2,Ou=(n,t,e)=>Dm.flatMap(i=>[i[n]+e*i[2],i[t]+e*i[5]]),Mo=xM({box:[Math.min(...Ou(0,3,-1))-zu,Math.max(...Ou(0,3,1))+zu,Math.min(...Ou(1,4,-1))-zu,Math.max(...Ou(1,4,1))+zu],out:dn}),b0={x:1.55,z:-64.6,yaw:-.14,thick:.42},o6=(n,t)=>E.gateY>-3?Math.abs((n-b0.x)*Math.sin(b0.yaw)+(t-b0.z)*Math.cos(b0.yaw))-b0.thick:1e9,_M=(n,t)=>Math.min(Mo.dist(n,t),o6(n,t)),s6=(n,t)=>Math.min(_M(n,t),Mo.moving(n,t)),MM=(n,t,e=!1)=>Im(e?_M:s6,n,t),_r={x:-40,z:-116,w:80,d:140},Zf=.5,Jf=12,r6="vec3(.42,.44,.52)",a6=.4,c6=7.5,l6="vec3(1.,.50,.17)",u6="vec3(1.,.20,.035)",gv=.28,f6=[[-4.7,-.5,4.6,1],[-2.7,-13,4.4,1],[8.9,-21,4.6,.9],[-6.1,-34,4,.8],[-8.3,-49,4.8,1],[8.7,-56,4.8,1],[-3.1,-69.4,4.2,1],[8.7,-73,4.4,.9]],h6=[[-5.5,-61.5,7.5,1]],d6=[[-1.2,-13.8,3,.7],[-9.5,-19.5,5.5,1],[-3,-31.5,5.5,.8],[-13.2,-61,6.5,1],[1.55,-64.6,5.5,.8]],p6="vec3(1.,.82,.60)",m6="vec3(.62,.35,.70)",Qf=_r.w/Zf,Um=_r.d/Zf,H0=new Uint8Array(Qf*Um*4),Pd=(n,t,e)=>n.reduce((i,[o,s,r,a])=>{const c=Math.hypot(t-o,e-s)/r+(kc(t*.9,e*.9)-.5)*.22;return i+a*(1-st(.05,1,c))**1.4},0);for(let n=0;n<Um;n++)for(let t=0;t<Qf;t++){const e=_r.x+(t+.5)*Zf,i=_r.z+(n+.5)*Zf,o=(n*Qf+t)*4;H0[o]=Qt((dn(e,i)+Jf)/(Jf*2)*255,0,255),H0[o+1]=Qt(Pd(f6,e,i)*255,0,255),H0[o+2]=Qt(Pd(h6,e,i)*255,0,255),H0[o+3]=Qt(Pd(d6,e,i)*255,0,255)}const th=new Eh(H0,Qf,Um);th.magFilter=th.minFilter=ho;th.needsUpdate=!0;const Ss=32,hr=4,yM=new Uint8Array((Ss*hr)**2);for(let n=0;n<Ss*hr;n++)for(let t=0;t<Ss*hr;t++){const e=t/hr,i=n/hr,o=Math.floor(e),s=Math.floor(i),r=st(0,1,e-o),a=st(0,1,i-s),c=(u,f)=>qi(u%Ss+.5,f%Ss+.5),l=(c(o,s)*(1-r)+c(o+1,s)*r)*(1-a)+(c(o,s+1)*(1-r)+c(o+1,s+1)*r)*a;yM[n*Ss*hr+t]=l*255}const pa=new Eh(yM,Ss*hr,Ss*hr,Bl);pa.wrapS=pa.wrapT=$f;pa.magFilter=ho;pa.minFilter=xr;pa.generateMipmaps=!0;pa.needsUpdate=!0;const Nm={uPlace:{value:th},uGrain:{value:pa},uPlaceT:{value:0},uLamp:{value:1},uSink:{value:1},uFineOn:Lm,uHero:{value:new z}},g6=`uniform sampler2D uPlace,uGrain;uniform float uPlaceT,uLamp,uSink,uFineOn;uniform vec3 uHero;varying vec3 vPlace;
vec4 placeAt(vec2 p){return texture2D(uPlace,(p-vec2(${_r.x.toFixed(1)},${_r.z.toFixed(1)}))/vec2(${_r.w.toFixed(1)},${_r.d.toFixed(1)}));}
float grainAt(vec2 p){return texture2D(uGrain,p/${Ss}.).r;} // 0~1의 부드러운 얼룩. 한 칸이 1미터다
float placeIn(vec2 p){return step(-300.,p.y)*step(p.y,40.);}`,v6=`if(placeIn(vPlace.xz)>.5){
  vec4 q=placeAt(vPlace.xz);
  float s=q.r*${(Jf*2).toFixed(1)}-${Jf.toFixed(1)};
  if(uFineOn>.5){
  vec2 w=vPlace.xz*.085+vec2(uPlaceT*.045,uPlaceT*.02);
  float veil=smoothstep(.42,.72,grainAt(w)*.68+grainAt(w*2.7+4.-uPlaceT*.03)*.32);
  outgoingLight*=1.-veil*${gv.toFixed(2)};
  }else outgoingLight*=${(1-gv*.4).toFixed(2)}; // 최저 품질에서는 흐르지 않는다
  outgoingLight*=mix(vec3(1.),${r6},smoothstep(${a6.toFixed(1)},${c6.toFixed(1)},s)*uSink*(1.-.8*q.a));
  float face=.35+.65*saturate(dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float low=1.-smoothstep(1.2,4.6,vPlace.y);
  outgoingLight+=diffuseColor.rgb*(${l6}*q.g*1.5+${u6}*q.b*1.3)*face*low*uLamp;
  outgoingLight+=diffuseColor.rgb*${p6}*(q.a*uLamp*smoothstep(.4,2.2,vPlace.y)*(.25+1.5*saturate(dot(normal,(viewMatrix*vec4(${m6},0.)).xyz))));
}`;function x6(n){Object.assign(n.uniforms,Nm),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;`).replace("#include <project_vertex>",`#include <project_vertex>
      {vec4 w=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      vPlace=(modelMatrix*w).xyz;}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${g6}`).replace("#include <opaque_fragment>",`${v6}
#include <opaque_fragment>`)}const a0={value:new St("#ffcf96")},c0={value:.75},Fm={value:new St(1,1,1)},Ma={value:0},km={value:0},zm={value:1.5},l1="vec3(.93,.91,.87)";function Vn({each:n=null,dust:t=1,fine:e=1,edge:i=null,edgeS:o={value:1.5},place:s=!1,lift:r=null,...a}={}){const c=new _a({flatShading:!0,vertexColors:!0,roughness:.62,metalness:.22,...a});return c.onBeforeCompile=l=>{n==null||n.patch(l),KA(l,t,e),l.uniforms.uRim=i?{value:new St(i)}:a0,l.uniforms.uShade=Fm,r&&(l.uniforms.uLift=r),l.uniforms.uRimS=i?o:c0,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimS;uniform vec3 uShade;uniform float uLift;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=uShade;`).replace("#include <opaque_fragment>",`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      float up=smoothstep(-.1,.9,dot(normal,(viewMatrix*vec4(-.45,.75,-.48,0.)).xyz));
      outgoingLight+=uRim*fr*uRimS*(.25+up);
      ${r?_6:""}
      #include <opaque_fragment>`),s&&x6(l)},c.customProgramCacheKey=()=>`iron${(n==null?void 0:n.key)??""}${s?" place":""}${r?" lift":""}`,c}const _6=`float crown=smoothstep(.05,.8,dot(normal,(viewMatrix*vec4(-.2,.95,-.1,0.)).xyz));
      float line=smoothstep(.45,.85,1.-saturate(dot(normal,normalize(vViewPosition))));
      outgoingLight+=uLift*(diffuseColor.rgb*${l1}*(.16+1.05*crown)+${l1}*line*(.05+.2*crown));`,Gl=Vn({place:!0}),zc=Vn({side:Te,place:!0}),uo={x:-15,z:-85,w:32,d:101},eh=28,E0=2.3,wM=Math.PI*2,M6=12,y6=34,w6=40,S6=[[4.6,.4],[1.2,-11.4],[-5.2,-39.2],[-5.4,-58.6],[5.6,-70]],b6=-8,E6="vec3(4.6,1.5,.30)",Oc=document.createElement("canvas");Oc.width=uo.w*eh;Oc.height=uo.d*eh;const un=Oc.getContext("2d");un.fillStyle="#000";un.fillRect(0,0,Oc.width,Oc.height);un.scale(eh,eh);un.translate(15,85);un.globalCompositeOperation="lighter";un.lineCap="round";let vv=0;const bn=(n=0,t=1)=>n+(t-n)*qi(++vv*.37,vv*1.13),il=(n,t,e,i)=>`rgba(${n*255},${t*255},${e*255},${i})`;function bl(n,t,e,i,o=1,s=1,r=0){un.save(),un.translate(n,t),un.rotate(r),un.scale(1,s);const a=un.createRadialGradient(0,0,0,0,0,e);a.addColorStop(0,il(...i,o)),a.addColorStop(.55,il(...i,o*.6)),a.addColorStop(1,il(...i,0)),un.fillStyle=a,un.fillRect(-e,-e,e*2,e*2),un.restore()}function Ld(n,t){for(let e=0;e<60;e++){const i=bn(uo.x,uo.x+uo.w),o=bn(uo.z+2,uo.z+uo.d-3),s=dn(i,o);if(s<t&&s>n)return[i,o]}return null}function T6(n,t,e){const i=bn(0,wM);for(let o=0,s=4+bn(0,4);o<s;o++){const r=bn(-1,1)*e*1.2;bl(n+Math.cos(i)*r+bn(-.3,.3)*e,t+Math.sin(i)*r+bn(-.3,.3)*e,e*bn(.5,1),[0,1,0],.62,bn(.6,1),i)}bl(n,t,e*2.1,[1,0,0],.3)}function A6(n,t){for(const e of[-.42,.42]){let i=0;for(const[o,s,,r,a]of Dm){const c=Math.hypot(r-o,a-s);if(c<.1)continue;const l=(r-o)/c,u=(a-s)/c,f=Math.atan2(u,l);for(let h=0;h<c;h+=.2,i+=.2){const d=Math.sin(i*.21+n*3)*.7+n+e;Math.sin(i*.37+n*7)<-.45||(un.save(),un.translate(o+l*h-u*d,s+u*h+l*d),un.rotate(f+Math.cos(i*.21+n*3)*.15),un.fillStyle=il(1,0,0,t*bn(.5,1)),un.fillRect(-.045,-.15,.1,.3),un.restore())}}}}function R6(n,t){const e=bn(0,wM),i=bn(1.2,4),o=bn(-.5,.5);for(let s=0,r=2+bn(0,4);s<r;s++){const a=bn(-.35,.35),c=bn(0,.5);un.strokeStyle=il(0,0,1,bn(.35,.9)),un.lineWidth=bn(.02,.055),un.beginPath();const l=u=>[n+Math.cos(e+o*u)*i*u-Math.sin(e)*a,t+Math.sin(e+o*u)*i*u+Math.cos(e)*a];un.moveTo(...l(c*.5)),un.quadraticCurveTo(...l(.5),...l(1-c*.6)),un.stroke()}}{for(const[n,t]of[[-1.1,.5],[.9,.42],[.1,.3]])A6(n,t);for(let n=0;n<w6;n++){const t=Ld(-9,.4);t&&bl(...t,bn(.7,2.4),[1,0,0],bn(.2,.55),bn(.5,1),bn(0,3))}for(let n=0;n<y6;n++){const t=Ld(-10,-.6);t&&R6(...t)}for(let n=0;n<M6;n++){const t=Ld(n%4?-2.6:-7,-.3);t&&t[1]<b6&&T6(...t,bn(.45,1.15))}}const Ih=new iM(Oc);Ih.flipY=!1;Ih.anisotropy=4;function C6(n,t,e){const[i,o]=S6.reduce((a,c)=>Math.hypot(c[0]-n,c[1]-t)<Math.hypot(a[0]-n,a[1]-t)?c:a),s=Math.hypot(i-n,o-t)||1,r=Math.min(s,.5+e)/s;bl(i+(n-i)*r,o+(t-o)*r,e*2.2,[1,0,0],.38,.45,0),bl(i+(n-i)*r,o+(t-o)*r,e*1.1,[1,0,0],.25,.6,0),Ih.needsUpdate=!0}const P6="uniform sampler2D uDecal;",L6=`if(vPlace.z<20.&&vPlace.y<.3){
  vec2 p=vPlace.xz;
  vec4 d=texture2D(uDecal,(p-vec2(${uo.x.toFixed(1)},${uo.z.toFixed(1)}))/vec2(${uo.w.toFixed(1)},${uo.d.toFixed(1)}));
  float up=smoothstep(.6,.9,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float fine=grainAt(p*3.1),grit=.5,wide=.5;
  if(uFineOn>.5){grit=grainAt(p*11.+5.);wide=grainAt(p*.45+9.);}
  float s=placeAt(p).r*24.-12.;
  // 판마다 조금씩 다른 밝기, 이음매에 낀 때
  float row=floor((p.y+84.)/${E0}+.5);
  vec2 cell=vec2(fract((p.x+16.-mod(row,2.)*${E0/2})/${E0}+.5),fract((p.y+84.)/${E0}+.5));
  vec2 e2=min(cell,1.-cell)*${E0};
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
  vec3 halo=${E6};
  c*=.88+(.12+halo.z)*uHero.z*smoothstep(halo.x,halo.y,distance(p,uHero.xy));
  diffuseColor.rgb=c;
  rimWet=smoothstep(.36,.41,wet)*(1.-smoothstep(.42,.47,wet))*up;
  roughnessFactor=mix(mix(.86,.55,damp),.27,water);
}`,I6=`if(water>.01){
  vec2 r=vPlace.xz+normalize(vViewPosition).xy*2.;
  float cloud=smoothstep(.3,.72,grainAt(vec2(r.x*.55+uPlaceT*.05,r.y*1.1-uPlaceT*.02)));
  // 해가 그대로 비치면 흰 종이처럼 뜨므로 구름결만큼만 남긴다
  outgoingLight=mix(outgoingLight,min(outgoingLight,vec3(.46,.29,.15)*(.06+cloud*cloud)),water);
  outgoingLight+=rimWet*fogColor*.10;
  outgoingLight+=water*fogColor*vec3(1.2,.95,.72)*(.03+.36*cloud*cloud);
}`,D6=n=>{n.uniforms.uDecal={value:Ih},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${P6}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float water=0.,rimWet=0.;
${L6}`).replace("#include <opaque_fragment>",`${I6}
#include <opaque_fragment>`)},SM=Vn({dust:.35,metalness:.05,place:!0,each:{key:"floor",patch:D6}});function ya(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},r={},a=n[0].morphTargetsRelative,c=new tn;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}c.setIndex(f)}for(const u in s){const f=xv(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<r[u].length;++_)d.push(r[u][_][h]);const m=xv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function xv(n){let t,e,i,o=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),a=new Bn(r,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<e;m++){const _=u.getComponent(h,m);a.setComponent(h+f,m,_)}}else r.set(u.array,c);c+=u.count*e}return o!==void 0&&(a.gpuType=o),a}const A=(n,t,e,i=.05)=>{i=Math.min(i,n/3,t/3,e/3);const o=new vi,s=n/2-i,r=t/2-i;o.moveTo(-s,-r),o.lineTo(s,-r),o.lineTo(s,r),o.lineTo(-s,r);const a=new Ci(o,{depth:e-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1});return a.translate(0,0,-e/2+i),a},Dn=(n,t=10)=>new Rm(n.map(e=>new ct(e[0],e[1])),t),sn=(n,t,e=9)=>Dn([[n*.78,-t/2],[n*1.18,-t/2],[n*1.18,-t/2+.12],[n,-t/2+.14],[n,t/2-.14],[n*1.18,t/2-.12],[n*1.18,t/2],[n*.78,t/2],[n*.78,-t/2]],e),Sc=(n,t)=>Dn([[0,-t/2],[n,-t/2],[n,-t*.2],[n*1.06,-t*.17],[n,-t*.14],[n,t*.14],[n*1.06,t*.17],[n,t*.2],[n,t/2],[n*.9,t/2],[n*.9,t/2-.06],[0,t/2-.06]],11),bM=n=>{const t=new vi;[[-.3,-.35],[.3,-.35],[.3,-.24],[.07,-.24],[.07,.24],[.3,.24],[.3,.35],[-.3,.35],[-.3,.24],[-.07,.24],[-.07,-.24],[-.3,-.24]].forEach((i,o)=>o?t.lineTo(...i):t.moveTo(...i));const e=new Ci(t,{depth:n,bevelEnabled:!1});return e.translate(0,0,-n/2),e},Om=(n,t,e,i=28)=>{const o=new vi;o.absarc(0,0,n,0,Math.PI*2);const s=new jf;s.absarc(0,0,t,0,Math.PI*2,!0),o.holes.push(s);const r=.035,a=new Ci(o,{depth:e-2*r,curveSegments:i,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:1});return a.translate(0,0,-e/2+r),a},p=(n,t,e,i=0,o=0,s=0,r=1)=>new he().compose(I(n,t,e),new Hn().setFromEuler(new $n(i,o,s)),typeof r=="number"?I(r,r,r):r),Bu=new St;function L(n,t,e,i=0,o=.09){n=n.index?n.toNonIndexed():n.clone(),e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);Bu.set(t);const a=1+V(-o,o);for(let c=0;c<s.count;c+=3){const l=a*(1+V(-.05,.05));for(let u=0;u<3;u++){const f=s.getY(c+u),h=l*(i?W(.34,1,st(-.2,i,f)):1);r.set([Bu.r*h,Bu.g*h,Bu.b*h],(c+u)*3)}}return n.setAttribute("color",new Bn(r,3)),n}const Et=(n,t=Gl)=>{const e=new Bt(n.length>1?ya(n):n[0],t);return e.castShadow=e.receiveShadow=!0,e},x={k0:"#1d1915",k1:"#2c2620",k2:"#40372e",k3:"#5b4e40",r0:"#542d1c",r1:"#74432b",r2:"#8a5536",b0:"#7a5b2c",b1:"#a67c3a",s:"#c9bda6",g0:"#4c443b",g1:"#5a5045"},no=(n,t,e)=>{const i=e.clone().sub(t),o=i.length()||.01;n.position.copy(t).addScaledVector(i,.5),n.quaternion.setFromUnitVectors(n.up0,i.divideScalar(o)),n.scale.set(1,o,1)},U6=[{z:-8,big:["#5a3526","#4d3a2e","#44332a"],rust:"#7d4327",dirt:"#38302b",tile:["#6b5d50","#66594c"]},{z:-25,big:["#4b4a40","#403f37","#56503f"],rust:"#70422a",dirt:"#37322a",tile:["#6b6353","#645b4b"]},{z:-43,big:["#50302a","#3b2b28","#472d27"],rust:"#7a3524",dirt:"#332622",tile:["#665044","#5e4a3f"]},{z:-65,big:["#35302e","#2c2726","#423630"],rust:"#6e3d26",dirt:"#2d2624",tile:["#696056","#61584e"]},{z:-999,big:["#62584a","#554c40","#6c6150"],rust:"#74482f",dirt:"#433a30",tile:["#7a6c59","#726451"]}],N6=7,El=(n,t)=>U6.find(e=>t+(kc(n*.12+40,t*.12)-.5)*N6>e.z),EM=n=>1.06-.34*st(-2.6,.4,n);function Bm(n,t){return[1,3,5].map(e=>Math.min(255,Math.round(parseInt(n.slice(e,e+2),16)*t)).toString(16).padStart(2,"0")).join("")}const V0=2.3,F6=.02,k6=.2,z6=.9,O6=.05;function B6(n){const t=n.attributes.position,e=n.attributes.color,i=new St;for(let o=0;o<t.count;o+=3){const s=t.getX(o),r=t.getZ(o);i.set(El(s,r).dirt).multiplyScalar(.9+.2*qi(s,r));for(let a=0;a<3;a++)e.setXYZ(o+a,i.r,i.g,i.b)}}const TM=[];{const n=[],r=[],a=(d,m)=>{const _=-36+d*1.06+(qi(d,m)-.5)*.5,v=-114+m*1.06+(qi(m,d)-.5)*.5;return[_,qe(_,v),v]};for(let d=0;d<74;d++)for(let m=0;m<142;m++){const _=a(d,m),v=a(d+1,m),g=a(d,m+1),w=a(d+1,m+1);r.push(..._,...g,...v,...v,...g,...w)}const c=new tn;c.setAttribute("position",new re(r,3)),c.setAttribute("uv",new re(new Float32Array(r.length/3*2),2));const l=L(c,"#fff",null,0,0);B6(l);const u=Et([l]);u.castShadow=!1,xt.add(u);let f=0;for(let d=-84;d<13;d+=V0,f++)for(let m=-16+f%2*V0*.5;m<18;m+=V0){const _=dn(m,d);if(_>.6)continue;const v=V0-.07,g=st(-2.5,.5,_),w=El(m,d),S=qi(Math.round(m*9)+.5,Math.round(d*9)+.5),y=W(F6,k6,st(-4,-.5,_)),H="#"+Bm(w.tile[0],EM(_)*(qi(d,m)<.06?z6:1-O6*(S*97%1)));if(S<y){TM.push({x:m,z:d,c:H,k:S/y});continue}const P=p(m,-.05-g*.02,d,V(-.01,.01)*(1+g*3),V(-.012,.012)*(1+g*4),V(-.01,.01)*(1+g*3));if(qi(m,d)<.3)for(const U of[-1,1])n.push(L(A(v/2-.03,.12,v,.035),H,P.clone().multiply(p(U*v/4,0,0)),0,.05));else n.push(L(A(v,.12,v,.035),H,P,0,.05));if(qi(d+3,m)<.22)for(const U of[-1,1])for(const F of[-1,1])n.push(L(new K(.05,.07,.05,6,1),x.k2,p(m+U*v*.42,.03,d+F*v*.42)))}const h=Et(n,SM);h.castShadow=!1,xt.add(h)}const H6=.26,V6=13,G6=6,W6=.18,AM=[[0,.8],[0,1.6],[0,2.5],[-.5,1.5],[.5,1.5]],$6=3.2,cc=64,ol=new Eh(new Uint8Array(cc*cc),cc,cc,Bl);ol.needsUpdate=!0;const X6={value:ol};function q6(n){n.uniforms.uGone=X6,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float oid;uniform sampler2D uGone;`).replace("#include <project_vertex>",`#include <project_vertex>
      int id=int(oid+.5);if(texelFetch(uGone,ivec2(id%${cc},id/${cc}),0).r>.5)gl_Position=vec4(2.,2.,2.,1.);`)}const Y6=new on({colorWrite:!1,transparent:!0,side:Te,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function K6(n){const t=n.clone();return t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,t.transparent=!0,t.forceSinglePass=!0,t}const nh=[],Hm=()=>{const n={id:nh.length,parts:[],extra:[],a:1,hold:0,ball:new Ys};return nh.push(n),n};function RM(n,t,e=!0){const i={o:t,solid:t.material,order:t.renderOrder,ghost:null,depth:null};(e?n.parts:n.extra).push(i)}function Si(n,t){const e=t??Hm();return n.traverse(i=>i.isMesh&&RM(e,i,!t)),e}function j6(n,t,e,i,o){const s=new tn;for(const l in t.attributes)s.setAttribute(l,t.attributes[l]);s.setDrawRange(e,i);const r=new Ur,a=I();for(let l=e;l<e+i;l++)r.expandByPoint(a.fromBufferAttribute(t.attributes.position,l));s.boundingBox=r,s.boundingSphere=r.getBoundingSphere(new Ys);const c=new Bt(s,o);c.receiveShadow=!0,c.userData.lone=!0,RM(n,c)}function u1(n,t){const e=t<.995,{o:i}=n;i.userData.lone&&(e&&!i.parent&&xt.add(i),!e&&i.parent&&xt.remove(i)),e&&!n.ghost&&(n.ghost=K6(n.solid),i.isInstancedMesh||(n.depth=new Bt(i.geometry,Y6),n.depth.renderOrder=20,i.add(n.depth))),n.depth&&(n.depth.visible=e),i.material=e?n.ghost:n.solid,i.renderOrder=e?21:n.order,e&&(n.ghost.opacity=t,n.ghost.color.copy(n.solid.color),n.solid.emissive&&n.ghost.emissive.copy(n.solid.emissive))}const Id=new dM,sl=I(),f1=I(),h1=I(),_v=I(),Mv=I(),Hu=new Ys,Dd=[],d1=AM.map(()=>({d:I(),far:0}));function Z6(n){const{o:t}=n;t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),Hu.copy(t.geometry.boundingSphere),t.userData.lone||Hu.applyMatrix4(t.matrixWorld);const e=Math.max(0,Math.min(f1.length(),Mv.copy(Hu.center).sub(sl).dot(h1)));if(Mv.addScaledVector(h1,-e).length()>Hu.radius+$6)return!1;for(const i of d1)if(Id.set(sl,i.d),Id.far=i.far,Dd.length=0,t.raycast(Id,Dd),Dd.length)return!0;return!1}let Tf=0;function J6(){const n=e=>e.o.userData.lone,t=nh.flatMap(e=>e.parts);for(const e of[t.find(n),t.find(i=>!n(i))])if(e){u1(e,Tf?1:.98);for(const i of[e.o,e.depth])i&&(i.frustumCulled=!!Tf)}Tf++}function Q6(n,t){Tf<2&&J6();const e=E.mode==="play"||E.mode==="wake";e&&(sl.copy(se.position),_v.setFromMatrixColumn(se.matrixWorld,0),f1.copy(n).setY(n.y+1.5).sub(sl),h1.copy(f1).normalize(),AM.forEach(([o,s],r)=>{const{d:a}=d1[r];a.copy(n).addScaledVector(_v,o),a.y+=s,a.sub(sl),d1[r].far=a.length()-.5,a.normalize()}));let i=!1;for(const o of nh){e&&o.parts.some(Z6)?o.hold=W6:o.hold-=t;const s=e&&o.hold>0?H6:1;if(o.a===s)continue;o.a=ne(o.a,s,s<1?V6:G6,t),Math.abs(o.a-s)<.006&&(o.a=s);for(const a of o.parts)u1(a,o.a);for(const a of o.extra)u1(a,o.a);const r=o.a<.995?255:0;ol.image.data[o.id]!==r&&(ol.image.data[o.id]=r,i=!0)}i&&(ol.needsUpdate=!0)}const tR=26,eR=Vn({roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-4}),nR=Vn({side:Te,place:!0,each:{key:"tall",patch:q6}}),iR={tall:nR,floor:SM,oil:eR},Qr={};let p1=null;function Vm(n,t,e,i){var s;e&&(t=e.z??(e.z=t));const o=Qr[s=`${n} ${Math.floor(t/tR)}`]??(Qr[s]=new Map);o.has(e)||o.set(e,[]),o.get(e).push(...i)}const CM=n=>n==="tall"?p1??Hm():null,nn=(n,t,...e)=>Vm(n,t,CM(n),e),oR=(n,t,...e)=>Vm("tall",t,n,e);function Rs(n){const t=p1=Hm();return n(),p1=null,t}function sR(){for(const n in Qr){const t=n.split(" ")[0],e=Et([...Qr[n].values()].flat(),iR[t]);if(e.castShadow=t==="tall",t==="tall"){const i=new Float32Array(e.geometry.attributes.position.count);e.geometry.setAttribute("oid",new Bn(i,1));let o=0;for(const[s,r]of Qr[n]){const a=r.reduce((c,l)=>c+l.attributes.position.count,0);i.fill(s.id,o,o+a),j6(s,e.geometry,o,a,zc),o+=a}}t!=="oil"&&Mo.shape(e.geometry),xt.add(e),delete Qr[n]}}const _o=(n,t,e,i=0,o=0,s=0,r=1)=>new he().compose(I(n,t,e),new Hn().setFromEuler(new $n(-o,i,s,"YXZ")),I(r,r,r)),rR=I(0,1,0),Pt=(n,t,e,i=4,o=e)=>{const s=I(t[0]-n[0],t[1]-n[1],t[2]-n[2]),r=s.length(),a=new K(o,e,r,i);return a.applyQuaternion(new Hn().setFromUnitVectors(rR,s.divideScalar(r))),a.translate((n[0]+t[0])/2,(n[1]+t[1])/2,(n[2]+t[2])/2),a},ei=(n,t,e,i=CM(n))=>(o,s,r,a=0)=>Vm(n,t,i,[L(o,s,r?e.clone().multiply(r):e,a)]);function rs(n,t,e){for(let o=0;o<30;o++){const s=dn(n,t)-e,r=(dn(n+.05,t)-dn(n-.05,t))/(2*.05),a=(dn(n,t+.05)-dn(n,t-.05))/(2*.05);if(Math.abs(s)<.02)break;n-=r*s*.8,t-=a*s*.8}return[n,t]}const lc="#15110f",Ii=Math.PI/2,Vu=()=>new K(.045,.06,.06,5,1),Af=(n,t,e=12)=>new K(n,n,t,e,1,!0),Vi=(n,t,e=12)=>new K(n,n,t,e),yv={box(n,t,e){const i=V(2.6,3.4),o=V(1.3,1.8),s=V(1.5,1.9);n(A(i-.12,o-.1,s-.12,.03),t,p(0,o/2,0));for(const a of[.07,o-.07])for(const c of[-1,1])n(A(i,.16,.16,.03),e,p(0,a,c*(s-.14)/2));for(const a of[-1,1]){for(const c of[-1,1])n(A(.17,o,.17,.03),e,p(a*(i-.15)/2,o/2,c*(s-.15)/2));n(A(.14,.15,s,.03),e,p(a*(i-.12)/2,o-.07,0))}const r=Math.round(i/.42);for(let a=1;a<r;a++)for(const c of[-1,1])n(A(.15,o-.3,.1,.03),t,p(-i/2+a*i/r,o/2,c*(s/2-.05)));for(const a of[-1,1])n(A(.07,o-.3,.06,.015),e,p(i/2-.02,o/2,a*.14))},tank(n,t,e){const i=V(.8,1.15),o=V(2.6,3.4),s=p(0,i*.82,0,0,0,Ii),r=(a,c,l)=>n(a,c,l?s.clone().multiply(l):s);r(Dn([[i*.9,-o/2+.1],[i*.92,-o/2],[i,-o/2],[i,o/2],[i*.72,o/2+i*.26],[i*.3,o/2+i*.36],[0,o/2+i*.36]],14),t),r(new Pr(i*.95,14),lc,p(0,-o/2+.06,0,Ii));for(const a of[-o/2+.12,0,o/2-.05])r(Vi(i*1.05,.16,14),e,p(0,a,0));r(Vi(i*.34,.16,8),e,p(0,o/2+i*.34,0)),r(Af(i*.22,.6,8),t,p(0,o*.2,-i-.2,Ii)),r(Vi(i*.32,.1,8),e,p(0,o*.2,-i-.45,Ii));for(let a=0;a<7;a++)for(const c of[-o/2+.12,0])r(Vu(),x.b0,p(Math.cos(a*.9)*i*1.06,c,Math.sin(a*.9)*i*1.06,Ii,0,Ii-a*.9))},duct(n,t,e){const i=V(.42,.62),o=V(3,4.2),s=p(0,i,0,0,0,Ii),r=(a,c,l)=>n(a,c,l?s.clone().multiply(l):s);r(Af(i,o),t);for(const a of[-1,1]){r(Dn([[i*.86,-.08],[i*1.28,-.08],[i*1.28,.08],[i*.86,.08]],12),e,p(0,a*o/2,0)),r(new Pr(i*.95,12),lc,p(0,a*(o/2-.05),0,-a*Ii));for(let c=0;c<6;c++)r(Vu(),x.b0,p(Math.cos(c*1.047)*i*1.12,a*(o/2+.1),Math.sin(c*1.047)*i*1.12))}r(Vi(i*1.07,.1),e,p(0,o*.12,0))},slab(n,t,e){const i=V(2.6,3.6),o=V(1.7,2.3);n(A(i,.1,o,.03),t,p(0,.1,0));for(const s of[-1,1]){n(A(i,.14,.14,.03),e,p(0,.2,s*(o/2-.1))),n(A(.14,.14,o-.2,.03),e,p(s*(i/2-.1),.2,0));for(const r of[-.3,.3])n(Vu(),x.b0,p(r*i,.29,s*(o/2-.1)))}for(const s of[-.17,.17])n(A(.12,.12,o-.3,.03),t,p(s*i,.19,0))},truss(n,t,e){const i=V(4,5.6),o=.85,s=Math.round(i/.9);for(const r of[.1,o])n(A(i,.18,.26,.03),t,p(0,r,0));for(let r=0;r<s;r++){const a=-i/2+.15+r*(i-.3)/s,c=a+(i-.3)/s;n(Pt([a,r%2?.1:o,0],[c,r%2?o:.1,0],.075),t),n(A(.3,.24,.32,.03),e,p(a,r%2?.12:o-.02,0))}},engine(n,t,e){n(A(2.3,.2,1.5,.04),e,p(0,.1,0)),n(A(1.9,1.05,1.15,.08),t,p(0,.7,0)),n(A(1.2,.62,.08,.02),lc,p(-.2,.7,.58));for(let i=0;i<4;i++)n(A(1.24,.08,.14,.02),e,p(-.2,.48+i*.15,.6,.5));for(const i of[-.5,.25])n(Vi(.34,.5,10),t,p(i,1.4,0)),n(Vi(.42,.12,10),e,p(i,1.3,0)),n(Vi(.24,.2,8),x.b0,p(i,1.72,0));n(Af(.2,1.1,8),e,p(.82,1.5,-.2)),n(Vi(.28,.1,8),e,p(.82,2.05,-.2));for(const i of[-1,1])for(const o of[-.6,.6])n(Vu(),x.b0,p(i,.24,o))},spool(n,t,e){const i=V(.85,1.1),o=1,s=p(0,i,0,Ii,0,0),r=(a,c,l)=>n(a,c,s.clone().multiply(l));for(const a of[-1,1])r(Vi(i,.12,14),t,p(0,a*o/2,0)),r(Vi(i*.78,.06,14),e,p(0,a*(o/2+.07),0)),r(Vi(i*.24,.12,8),x.b0,p(0,a*(o/2+.12),0));for(let a=0;a<4;a++)r(Vi(i*(a%2?.66:.71),o/4,12),lc,p(0,-o/2+(a+.5)*(o/4),0))}},wv={plate(n,t){const e=V(1.1,1.8),i=V(.2,.8);n(A(e,.08,.8,.02),t,p(0,.06,-.35)),n(A(e,.08,.7,.02),t,p(0,.06+Math.sin(i)*.33,.05+Math.cos(i)*.33,-i))},crate(n,t,e){const i=V(.7,1.1),o=V(.6,.9);n(A(i,o,.8,.05),t,p(0,o/2,0)),n(A(i+.1,.1,.9,.03),e,p(0,o-.1,0)),n(A(i*.6,o*.4,.05,.01),lc,p(0,o*.42,.41))},pipe(n,t,e){const i=V(.16,.26),o=V(1.6,2.6);n(Af(i,o,8),t,p(0,i,0,0,0,Ii));for(const s of[-1,1])n(Vi(i*1.4,.1,8),e,p(s*(o/2-.05),i,0,0,0,Ii)),n(new Pr(i*.8,8),lc,p(s*(o/2+.01),i,0,0,s*Ii))},beam:(n,t)=>n(bM(V(1.8,3)),t,p(0,.35,0,0,Ii)),drum:(n,t)=>n(Sc(.48,1.15),t,We()<.5?p(0,.57,0):p(0,.48,0,Ii))},Sv=1.45,aR=3.4,cR=1.9,bv=11.5,lR=.32,Ud=[-22,24],Nd=[-98,20],Gm=[[-14,-24,1.5,19],[-17,-36,1.8,24],[-9,-70,1.6,21],[13.5,-88,1.9,13],[-9.5,-101,1.7,16],[22,-101,1.7,17],[4,-113,1.7,9],[-19,-90,2,30],[-15,3,1.5,18]],Ev=[[-10,-8,1.9,5,1.1,"#74402a"],[-13,-50,2.3,6,.3,"#4f443a"],[10,-30,1.6,4.5,.8,"#6b4c2a"],[13,-66,2,5,2.2,"#5a3123"],[-8,-84,2.2,6,1.3,"#5d5344"]],Gu=(n,t,e,i,o,s)=>{const a=(qe(n+.8,t)-qe(n-.8,t))/1.6,c=(qe(n,t+.8)-qe(n,t-.8))/(2*.8);return p(n,qe(n,t)-e,t,-Math.atan(c)+V(-1,1)*o,0,Math.atan(a)+V(-1,1)*o,s).multiply(p(0,0,0,0,i))},Fd=()=>Be+ee([0,0,Math.PI/2])+V(-.4,.4);{const n=(i,o,s,r,a,c,l,u)=>{const f=ei("tall",r,a);i[o]((h,d,m)=>f(h,d,m,u),c,l)},t=(i,o,s)=>{const r=We(),a=r<.5?A(V(.3,.7),V(.2,.45),V(.3,.6),.04):A(V(.5,1),.07,V(.4,.8),.02);ei("tall",o,Gu(i,o,-.08,V(0,6),.35,1))(a,s,null,qe(i,o)+.7)};for(let i=Ud[0];i<Ud[1];i+=Sv)for(let o=Nd[0];o<Nd[1];o+=Sv){const s=i+V(-.5,.5),r=o+V(-.5,.5),a=dn(s,r);if(a<1.2||a>bv+1||We()<.12)continue;const c=El(s,r),l=A(V(1.1,2.3),V(.1,.24),V(.9,1.7),.04);ei("tall",r,Gu(s,r,-.03,Fd(),.13,1))(l,"#"+Bm(ee(c.big),V(.42,.62)))}const e=[];for(let i=0;i<5e3;i++){const o=V(...Ud),s=V(...Nd),r=dn(o,s);if(r<cR||r>bv||e.some(_=>Math.hypot(_[0]-o,_[1]-s)<aR)||Ev.some(_=>Math.hypot(_[0]-o,_[1]-s)<_[3]*.62)||kc(o*.17,s*.17+9)<lR&&r>3)continue;e.push([o,s]);const a=Vl(o,s),c=El(o,s),l=ee(c.big),u=a<.4,f=qe(o,s),h=ee(u?["slab","duct","truss","slab"]:Object.keys(yv)),d=W(.72,1.3,a)*V(.85,1.15)*(r<3?.8:1);n(yv,h,o,s,Gu(o,s,.3*d,Fd(),.16,d),l,ee([x.k1,x.k2,c.rust]),f+1.5);const m=2+(We()*3|0);for(let _=0;_<m+3;_++){const v=V(0,6.3),g=V(1.5,2.3),w=o+Math.cos(v)*g,S=s+Math.sin(v)*g;dn(w,S)<1.1||(_<m?n(wv,ee(Object.keys(wv)),w,S,Gu(w,S,.12,Fd(),.3,W(.75,1.15,a)),We()<.22?c.rust:ee(c.big),x.k1,qe(w,S)+1):t(w,S,ee(c.big)))}}for(const[i,o,s,r,a,c]of Ev){const l=ei("tall",o,p(i,qe(i,o)+s*.6,o,0,a-Math.PI/2+0).multiply(p(0,0,0,0,0,Math.PI/2))),u=qe(i,o)+s;l(Dn([[0,-r/2-s*.45],[s*.6,-r/2-s*.32],[s,-r/2],[s,r/2],[s*.6,r/2+s*.32],[0,r/2+s*.45]],18),c,null,u);const f=(h,d,m,_)=>l(Dn([[s*.98,-m],[s*d,-m],[s*d,m],[s*.98,m]],18),_,p(0,h,0),u);for(const h of[-.46,0,.46])f(h*r,1.06,.13,x.k2);for(const h of[-.23,.23])f(h*r,1.02,.05,x.k1);for(let h=0;h<18;h++)for(const d of[-.46,.46])l(new K(.05,.08,.08,5,1),x.b0,p(0,d*r,0,0,(h+.5)*.349).multiply(p(0,0,s*1.07,Math.PI/2)));for(const h of[-1,1])l(new K(s*.42,s*.46,.16,12),x.k2,p(0,h*(r/2+s*.38),0)),l(A(s*.7,.08,.12,.02),x.b0,p(0,h*(r/2+s*.38+.1),0));l(new K(s*.26,s*.32,1,10),x.k2,p(s*1.15,r*.22,0,0,0,-Math.PI/2)),l(new K(s*.38,s*.38,.14,10),x.k1,p(s*1.15+.5,r*.22,0,0,0,-Math.PI/2))}for(const[i,o,s,r]of Gm){const a=qe(i,o)-1,c=ei("tall",o,p(i,a,o));c(Dn([[s*1.25,0],[s*1.25,1.6],[s,1.9],[s*.74,r],[s*.95,r+.1],[s*.95,r+1],[s*.6,r+1],[s*.55,r-2]],14),x.k2,null,a+7);for(let u=1;u<6;u++){const f=W(s,s*.74,u/6)*1.06;c(new K(f,f,.3,14),u%2?"#5a3123":x.k1,p(0,r*u/6,0))}const l=p(0,0,0,0,Be+.5);for(const u of[-.24,.24])c(A(.07,r*.8,.07,.01),x.k3,l.clone().multiply(p(u,r*.5,s+.12)));for(let u=r*.12;u<r*.88;u+=.55)c(A(.46,.05,.05,.01),x.k3,l.clone().multiply(p(0,u,s+.12)))}}const Qn=new NA("#cfc0ab","#3d3128",2.1);xt.add(Qn);const $e=new zA("#ffdcb4",3.5);$e.castShadow=!0;$e.shadow.mapSize.set(2048,2048);Object.assign($e.shadow.camera,{left:-38,right:27,top:27,bottom:-27,near:1,far:80});$e.shadow.bias=-6e-4;$e.shadow.normalBias=.035;$e.shadow.radius=3;xt.add($e,$e.target);const uR=new _a({color:0,emissive:"#ffb04e",emissiveIntensity:2.4,roughness:1}),fR=[[-5.6,-.5],[-3.6,-13],[9.8,-21],[-7,-34],[-9.2,-49],[9.6,-56],[-4,-69.4],[9.6,-73]].map(([n,t])=>{const e=qe(n,t)-.2,i=Et([L(A(.5,.3,.5),x.k1,p(0,.1,0)),L(new K(.06,.1,4,6),x.k1,p(0,2,0)),L(A(1,.09,.09,.02),x.k1,p(.45,3.95,0)),L(new K(.06,.36,.32,8),x.b0,p(.9,3.75,0))]),o=new Bt(new Mn(.15,10,8),uR);return o.position.set(.9,3.55,0),i.add(o),i.position.set(n,e,t),i.rotation.y=Math.atan2(t-(t-0),-n)*0+(n>0?Math.PI:0),xt.add(i),Si(i),Mo.mesh(i),I(n+(n>0?-.9:.9),e+3.4,t)}),Rf=[0,1].map(()=>{const n=new Fs("#ffab5e",30,13,1.8);return xt.add(n),n}),Wl=new Ie({transparent:!0,depthWrite:!1,blending:oi,side:Te,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 w;uniform float t,k;void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);float s=.7+.3*sin(u.x*17.+w.z+t*.3)*sin(u.x*7.-t*.2);gl_FragColor=vec4(vec3(1.,.74,.44)*e*s*smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y)*.13*k,1.);}"});for(const[n,t,e]of[[-3,-5,3],[1,-14,4],[6,-19,2.4],[-4,-33,2.6],[-5,-50,4],[3,-55,5],[5,-72,3.4]]){const i=new Bt(new Xe(e,17),Wl);i.position.set(n-3,6.6,t-2.5),i.rotation.set(-.42,Be,.5,"YXZ"),i.renderOrder=5,xt.add(i)}function hR(n){const t=[...fR].sort((e,i)=>e.distanceToSquared(n)-i.distanceToSquared(n));Rf.forEach((e,i)=>{e.position.copy(t[i]);const o=t[i].distanceTo(n);e.intensity=22*st(20,10,o)*(.93+.07*Math.sin(E.time*13+i*4))*(E.mode==="sky"?1-st(4,9,E.cin)*.45:1)}),$e.target.position.copy(n).add(I(ki[0]*3,0,ki[1]*3)),$e.position.copy($e.target.position).add(I(-17,25,-15))}const Wm=`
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
  return c;}`,sa=4.4,dR=new z(-.12,.62,-1).normalize(),Ge={t:{value:0},flow:{value:0},slit:{value:0},dusk:{value:0},glow:{value:.12},star:{value:1},fog:{value:Ir.clone()}},pR=n=>`vec3(${n.toArray().map(t=>t.toFixed(5))})`,$l=new Bt(new Mn(380,48,32),new Ie({side:bi,depthWrite:!1,uniforms:Ge,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,flow,slit,dusk,glow,star;uniform vec3 fog;${Wm}
 const vec3 SD=${pR(dR)};const float GAP=${sa.toFixed(2)};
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
 }`}));$l.renderOrder=-10;$l.frustumCulled=!1;xt.add($l);const mR=I(9,.5,1.2);function PM(n,t){const e=new tn,i=new Float32Array(n*3),o=new Float32Array(n*4),s=new Float32Array(n*3);e.setAttribute("position",new Bn(i,3)),e.setAttribute("dat",new Bn(o,4)),e.setAttribute("col",new Bn(s,3));const r=new Ie({transparent:!0,depthWrite:!1,blending:t?oi:oa,uniforms:{H:{value:900}},vertexShader:"attribute vec4 dat;attribute vec3 col;uniform float H;varying vec4 v;varying vec3 c;void main(){v=dat;c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=dat.x*H*projectionMatrix[1][1]*.5/-p.z;}",fragmentShader:t?"varying vec4 v;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*v.y,1.);}":`varying vec4 v;varying vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float q=n(p*5.+v.z*30.)*.6+n(p*11.+v.z*50.)*.4;float a=smoothstep(1.,.15,r+(q-.5)*.9);if(a*v.y<.003)discard;vec3 k=c*mix(.72,1.18,clamp(.5-p.x*.5-p.y*.9+(q-.5)*.5,0.,1.));gl_FragColor=vec4(k,a*v.y);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}),a=new nM(e,r);a.frustumCulled=!1,a.renderOrder=t?8:6,xt.add(a);const c=[];return{m:r,emit(l){c.length>=n&&c.shift(),c.push({p:I(),v:I(),l:1,s0:.3,s1:1,a:.5,c:x.s,g:0,dr:1,sd:Math.random(),...l,t:0,cc:new St(l.c??x.s)})},up(l){for(let u=c.length-1;u>=0;u--){const f=c[u];if(f.t+=l,f.t>f.l){c.splice(u,1);continue}f.v.y-=f.g*l,f.v.multiplyScalar(Math.exp(-f.dr*l)),f.p.addScaledVector(f.v,l),!t&&E.wind&&f.p.addScaledVector(mR,E.wind*l*(.8+f.sd*.4)),t&&f.p.y<.04&&f.g&&(f.p.y=.04,f.v.y*=-.4)}for(let u=0;u<n;u++){const f=c[u];if(!f){o[u*4+1]=0,o[u*4]=0;continue}const h=f.t/f.l;i.set([f.p.x,f.p.y,f.p.z],u*3),o.set([W(f.s0,f.s1,Math.sqrt(h)),f.a*Math.min(1,h*8)*(1-h)*(t?1:1-h*.3),f.sd,0],u*4),s.set([f.cc.r,f.cc.g,f.cc.b],u*3)}for(const u in e.attributes)e.attributes[u].needsUpdate=!0},L:c}}const Ae=PM(340,!1),wa=PM(260,!0),mn=(n,t,e=1.5,i={})=>{for(let o=0;o<t;o++)Ae.emit({p:n.clone().add(hn(.2)),v:hn(e).add(I(0,e*.5,0)),l:.6+Math.random()*.7,s0:.3,s1:1.7,a:.42,c:"#bba98d",dr:2.4,...i})},Gn=(n,t,e="#ffb65a",i=7)=>{for(let o=0;o<t;o++)wa.emit({p:n.clone(),v:hn(i).add(I(0,3,0)),l:.35+Math.random()*.5,s0:.2,s1:.05,a:3,c:e,g:16,dr:1.2})},Yn={t:{value:0},c:{value:I()},H:{value:900},k:{value:1},w:{value:0}};{const t=new tn,e=new Float32Array(420*3);for(let o=0;o<420*3;o++)e[o]=Math.random()*30;t.setAttribute("position",new Bn(e,3));const i=new nM(t,new Ie({transparent:!0,depthWrite:!1,blending:oi,uniforms:Yn,vertexShader:"uniform float t,H,w;uniform vec3 c;varying float a;void main(){vec3 q=position+vec3(sin(t*.4+position.y)*.8+t*.5+w*(.7+.6*fract(position.y*3.)),-t*.32,cos(t*.3+position.x)*.8);q=mod(q-c,30.)-15.+c;vec4 p=viewMatrix*vec4(q,1.);a=.35+.65*fract(position.x*7.);gl_Position=projectionMatrix*p;gl_PointSize=(.05+.06*fract(position.z*5.))*H*projectionMatrix[1][1]*.5/max(-p.z,9.);}",fragmentShader:"varying float a;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.8,.55)*a*k*.5*smoothstep(1.,.2,length(gl_PointCoord-.5)*2.),1.);}"}));i.frustumCulled=!1,i.renderOrder=7,xt.add(i)}function LM(n,t,e,i){const o=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{o.call(n,s,r),s.uniforms.uGlow=t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;uniform float uGlow;`).replace("#include <opaque_fragment>",`{float g=uGlow*(${e});outgoingLight+=${i};}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>o.toString()+e+i,n}const gR=[[0,1],[.66,.52],[1,.02],[.74,-.74],[0,-1],[-.74,-.74],[-1,.02],[-.66,.52]],Ha=([n,t,e,i,o=0],s)=>{const[r,a]=gR[(s+8)%8];return[o+r*t,n,a*(a>0?e:i)]};function Jn(n,{from:t=0,to:e=8,cap:i=!0}={}){const o=[],s=(a,c,l)=>o.push(...a,...c,...l);for(let a=0;a+1<n.length;a++)for(let c=t;c<e;c++){const l=Ha(n[a],c),u=Ha(n[a],c+1),f=Ha(n[a+1],c+1),h=Ha(n[a+1],c);s(l,u,f),s(l,f,h)}if(i&&e-t===8)for(const[a,c]of[[n[0],!1],[n.at(-1),!0]]){const l=[a[4]??0,a[0],(a[2]+a[3])*.4];for(let u=0;u<8;u++){const f=Ha(a,u),h=Ha(a,u+1);c?s(l,f,h):s(l,h,f)}}const r=new tn;return r.setAttribute("position",new re(o,3)),r.setAttribute("uv",new re(new Float32Array(o.length/3*2),2)),r}function Nr(n,t,e=1.9){const i=n.attributes.position,o=n.attributes.color;for(let s=0;s<i.count;s++){const r=1+(e-1)*t(i.getX(s),i.getY(s),i.getZ(s));o.setXYZ(s,o.getX(s)*r,o.getY(s)*r*.97,o.getZ(s)*r*.92)}return n}const ii=(n,t,e=null)=>{n=n.index?n.toNonIndexed():n,e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const{r:i,g:o,b:s}=new St(t),r=n.attributes.position.count;return n.setAttribute("color",new re(Array.from({length:r},()=>[i,o,s]).flat(),3)),n},Tl=(n,t,e,i,o=.014)=>ii(new fs(o),i,p(n,t,e)),ih=(n,t,e,i,o=12)=>ii(new K(n,n,t,o),i,p(0,e,0)),IM=[0,.35,-.02],Tv=(n,t,e)=>Math.abs(n)<.02&&e>0?1:0,DM=(n,t,e,i)=>{const o=(r,a,c)=>L(r,a,c?i.clone().multiply(c):i,0,.03),s=(r,a,c)=>Nr(L(r,a,null,0,.03),c).applyMatrix4(i);return[s(Jn([[0,.12,.14,.12],[.09,.19,.31,.18],[.2,.225,.415,.225]]),t,(r,a,c)=>Tv(r,a,c)*.7),o(Jn([[.2,.228,.3,.228],[.36,.232,.3,.24]],{from:2,to:6}),n),o(Jn([[.2,.19,.3,.2],[.36,.19,.3,.2]]),"#0d0b09"),s(Jn([[.345,.25,.385,.25],[.385,.252,.375,.262],[.47,.215,.27,.25],[.565,.13,.1,.2],[.61,.035,-.02,.12]]),n,(r,a,c)=>Math.max(Tv(r,a,c)*.8,a<.39&&c>.1?.55:0)),o(A(.045,.07,.34,.015),e,p(0,.575,-.05,.33)),...[-1,1].flatMap(r=>[o(new K(.062,.062,.05,8),e,p(r*.245,.35,-.02,0,0,Math.PI/2)),o(new K(.026,.026,.04,6),x.k0,p(r*.275,.35,-.02,0,0,Math.PI/2)),o(new K(.03,.036,.3,6),x.k0,p(r*.09,.2,-.24,.12))]),o(new K(.075,.1,.16,7),x.k0,p(0,-.04,-.02))]},oh=n=>.435-(n-.18)*.22,UM=(n,t,e)=>{const i=e.clone().multiply(p(-0,-.35,.02)),o=(s,r,a,c)=>L(Jn([[s,.243,oh(s)+a,.2],[r,.256,oh(r)+a,.2]],{from:-2,to:2}),c,i,0,.03);return[o(.18,.375,.012,n),o(.18,.205,.026,t),o(.36,.385,.026,t)]},vR=()=>[.25,.305].map(n=>Jn([[n,.249,oh(n)+.018,.2],[n+.022,.25,oh(n+.022)+.018,.2]],{from:-1,to:1}).translate(-0,-.35,.02));function Dh(n,t,e=new he){return[...DM(n,t,x.b0,e),...UM(x.k3,x.b0,e.clone().multiply(p(...IM)))]}const xR=n=>{const t=(i,o,s)=>ii(new fs(.013),n,p(i,o,s)),e=[];for(const i of[-1,1]){for(const[o,s]of[[.055,.352],[.13,.266],[.2,.17],[.252,.07]])e.push(t(i*o,.405,s));for(let o=0;o<3;o++)e.push(ii(A(.012,.014,.075,.004),"#0d0b09",p(i*(.152-o*.008),.15-o*.034,.235-o*.014,.1,i*-.72)));e.push(ii(A(.014,.1,.02,.004),x.k0,p(i*.236,.44,-.09,-.2,0,i*.3)))}return e},_R=()=>{const n={t:Ge.t,lit:{value:1},off:{value:new ct}},t=new Ie({side:Te,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,lit;uniform vec2 off;${Wm}
     void main(){vec2 u=vec2(p.x*3.4,(p.y-.275)*3.4);vec3 d=normalize(vec3(u*.62+off,-1.));
      vec3 c=galaxy(d,t,1.)*1.1+vec3(.015,.09,.42);float e=1.-smoothstep(.14,.215,abs(p.x));
      gl_FragColor=vec4(c*(.45+.75*e)*lit+vec3(.012,.01,.008),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`});return{o:new Bt(Jn([[.195,.222,.4,.2],[.35,.236,.365,.2]],{from:-2,to:2}),t),u:n}};function Xl({open:n=!1,broken:t=!1,color:e="#3f372f",dark:i="#28221c",trim:o=x.b0,m:s=Vn({side:Te}),eye:r}={}){const a=new Zt,c=new Zt,{o:l,u}=_R();r??(r=new on({color:new St("#ff9430").multiplyScalar(1.6),side:Te})),a.add(Et([...DM(e,i,o,new he),...xR(o)],s),l,c),c.position.set(...IM),c.add(Et(UM(x.k3,o,new he),s));for(const d of vR())c.add(new Bt(d,r));const f=d=>{c.rotation.x=-1.32*d,l.visible=d>.01};f(n?1:0);const h=new In;return h.position.set(0,.275,.39),a.add(h),a.userData.eye=h,t&&(c.rotation.set(-.5,.12,-.62),c.position.x-=.03,c.position.y+=.02,l.visible=!0,u.lit.value=.35,r.color.set("#0d0b09")),{g:a,lid:c,eye:r,m:s,u,spot:h,openTo:f,lit:d=>u.lit.value=d}}const m1="#1d1a19",Al="#5a5856",Av=.13,MR=()=>[ih(.106,.045,-.4,Al),ih(.08,.05,.29,Al),ii(A(.012,.56,.012,.003),m1,p(0,-.08,.094,.03)),ii(A(.012,.56,.012,.003),m1,p(0,-.08,-.094,-.03)),...[-.3,-.12,.06].flatMap(n=>[Tl(.034,n,.092,x.b1,.012),Tl(.034,n,-.092,x.b1,.012)]),ii(new K(.014,.014,.66,6),x.b1,p(-.112,-.06,0)),ii(new K(.025,.025,.28,7),x.k2,p(-.112,-.22,0))],yR=()=>[ih(.086,.035,-.28,Al),ih(.079,.035,.27,Al),...[-.12,.08].map(n=>Tl(0,n,-.074,x.b1,.012))],wR=n=>[...[[1.3,.296,.254,.232],[1.63,.328,.274,.246]].flatMap(([t,e,i,o])=>[ii(Jn([[t-.024,e,i,o],[t+.024,e,i,o]]),Al),...[-.16,-.055,.055,.16].map(s=>Tl(s,t,-o*(1.02-Math.abs(s)*.6),x.b1,.015))]),ii(A(.014,.66,.014,.003),m1,p(0,1.47,-.238)),...[-1,1].map(t=>ii(A(.055,.86,.02,.006),n,p(0,1.52,-.262-t*.008,0,0,t*.4)))];function Rv(n,t,e,i,o=0){const s=new He(n,t,7,18).toNonIndexed(),r=s.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),u=r.getZ(a),f=Math.atan2(l,c),h=Math.cos(f)*n,d=Math.sin(f)*n,m=Math.atan2(u,Math.hypot(c,l)-n),_=1+Av*Math.sin(f*3+m*2+o)+Av*.6*Math.sin(f*7-m*3);r.setXYZ(a,h+(c-h)*_,d+(l-d)*_,u*_)}return ii(s,e,i)}const Bc="#787874",po="#29221c",Gs="#434248",Cv={from:-2,to:2},NM=n=>(t,e,i)=>Math.abs(t)<.02&&i>0?n:0,SR=(n,t,e=.7)=>(i,o,s)=>Math.max(o<n+.01||o>t-.01?e:0,NM(.6)(i,o,s)),Hc=(n,t,e,i)=>Nr(L(Jn(n,e),t,null,0,.03),SR(n[0][0],n.at(-1)[0],i)),rl=(n,t)=>n.applyMatrix4(t),al=(n,t,e,i=.02)=>L(new fs(i),x.b1,p(n,t,e)),FM=(n,t,e)=>L(new Ch(new Am(n.map(i=>I(...i))),8,t,5),e),bR=()=>[L(Jn([[1,.15,.13,.13],[1.16,.21,.17,.17]]),po),L(Jn([[1.12,.16,.13,.13],[1.4,.18,.15,.15]]),po),...[1.2,1.28,1.36].map((n,t)=>Hc([[n-.045,.185+t*.012,.19+t*.015,.1],[n+.035,.2+t*.012,.2+t*.015,.1]],Gs,Cv,.5)),L(Jn([[1.36,.19,.17,.16],[1.52,.3,.27,.21],[1.74,.37,.31,.25],[1.92,.3,.18,.22],[2,.15,.11,.13]]),Gs),Hc([[1.44,.27,.27,.1],[1.6,.345,.36,.1],[1.76,.36,.35,.1],[1.88,.29,.23,.1]],Bc,Cv),...[-1,1].flatMap(n=>[al(n*.27,1.8,.17),al(n*.27,1.6,.19),FM([[n*.12,1.42,.2],[n*.27,1.32,.12],[n*.25,1.4,-.14]],.024,x.b0)]),L(Dn([[.13,1.96],[.23,2],[.25,2.1],[.2,2.1],[.13,2.02]],8),po),L(new He(.205,.034,5,10),x.r1,p(0,1.13,0,Math.PI/2,0,0,I(1,.86,1))),L(A(.15,.13,.05,.02),x.b1,p(0,1.13,.19)),...[[.17,.13,.55],[-.17,.13,-.55],[.2,-.08,1.9],[-.2,-.08,-1.9]].flatMap(([n,t,e])=>{const i=p(n,1.1,t,0,e).multiply(p(0,0,.02,-.3));return[rl(L(A(.2,.24,.03,.012),Bc,p(0,-.12,0),0,.03),i),rl(L(A(.15,.1,.03,.012),x.r1,p(0,-.28,0),0,.03),i),rl(al(0,-.05,.02),i)]})],kM=n=>{const t=p(n*.4,1.9,0,0,0,n*-.32),e=(i,o,s,r)=>rl(Nr(L(Dn([[i,-r],[i*.96,0],[i*.68,i*.55],[.02,i*.78]],7),s,p(n*.05,o,0),0,.03),(a,c)=>c<o-r+.01?.8:0),t);return[e(.2,-.11,Gs,.06),e(.215,0,Bc,.05),rl(al(n*.05,.17,0,.035),t)]},cl=.54,ER=n=>[L(new K(.075,.05,cl,6),po,p(0,-cl/2,0)),Hc([[-.45,.075,.085,.06],[-.28,.1,.115,.08],[-.08,.105,.12,.09]],Gs,{},.5),L(new K(.068,.068,.17,7),x.b0,p(0,-cl,0,0,0,Math.PI/2)),L(new K(.02,.02,.34,5),x.b1,p(n*.1,-.3,-.05,.1))],$m=.46,TR=.12,AR=()=>[L(new K(.05,.04,.5,6),po,p(0,-.25,0)),Hc([[-.46,.075,.085,.075],[-.28,.105,.115,.11],[-.1,.1,.14,.08],[.07,.06,.15,.02]],Bc,{},.6),L(new He(.1,.018,4,8),x.b1,p(0,-.36,0,Math.PI/2)),L(new Mn(.068,7,5),x.b0,p(0,-$m,0))],RR=()=>[Nr(L(Jn([[-.12,.1,.25,.13],[-.06,.105,.26,.13],[.02,.08,.1,.09]]),po),NM(.8)),L(new K(.045,.065,.12,7),x.b0,p(0,.03,-.14,.7))],Uh=()=>[L(new K(.05,.055,1,6),po),Hc([[-.3,.078,.078,.078],[.3,.07,.07,.07]],Gs,{},.5),L(new K(.066,.066,.16,7),x.b0,p(0,.48,0)),...yR()],Xm=()=>[L(new K(.042,.05,1,6),po),Hc([[-.42,.1,.1,.1],[.1,.092,.092,.092],[.42,.066,.066,.066]],Bc,{},.6),L(new K(.076,.076,.07,7),x.b1,p(0,.38,0)),...MR()],qm=()=>[L(A(.13,.13,.15,.03),po),Nr(L(A(.14,.06,.13,.02),Bc,p(0,.06,.01),0,.03),()=>.25),L(A(.05,.1,.06,.015),po,p(.07,-.02,.05))],CR=()=>[L(new K(.17,.2,.2,9),x.k2,p(-.42,1.86,0,0,0,Math.PI/2)),L(new He(.19,.035,5,10),x.b1,p(-.5,1.86,0,0,Math.PI/2)),...[0,1,2,3,4].map(n=>{const t=n*1.257;return al(-.54,1.86+Math.cos(t)*.19,Math.sin(t)*.19,.032)}),L(A(.34,.06,.3,.02),x.r1,p(-.36,2.03,-.02,0,.1,.3),0,.03),L(A(.1,.34,.03,.01),x.r0,p(-.2,1.72,.32,-.2,-.45,.5),0,.03)],PR=()=>[L(Dn([[.09,.1],[.17,.02],[.15,-.12],[.1,-.1]],6),Gs,p(-.42,1.86,0,0,.3,-1.1)),...[[-.62,1.52,.05,x.b1],[-.54,1.42,-.06,x.r1],[-.68,1.62,-.03,po]].map(([n,t,e,i])=>FM([[-.44,1.86,0],[(n-.5)/2,1.8,e],[n,t,e*2]],.016,i))],LR=1.2,Pv=1.45,Lv="#8d8272",IR="#a3957d",DR=I(0,1.5,0),UR=I(0,.68,0),zM=[-.06,.13,.32],OM={value:0},Ym=n=>LM(Vn({side:Te,roughness:.55,metalness:.25,lift:Ma}),OM,`(${n})*(1.5+.18*uGlow)/max(uGlow,.01)`,"mix(vec3(.01,.2,.7),vec3(.05,.32,.98),smoothstep(1.5,2.1,g))*g*.42"),Km=Ym(zM.map((n,t)=>`step(${(n-.055).toFixed(3)},vLocal.y)*step(vLocal.y,${(n+.055).toFixed(3)})*step(.206,length(vLocal.xz))*step(length(vLocal.xz),.275)*smoothstep(${t}.,${t+1}.,uGlow)`).join("+")),NR=Ym("smoothstep(1.2,1.5,vLocal.y)*.9*smoothstep(1.,2.,uGlow)"),FR=Ym("1.25*smoothstep(2.,3.,uGlow)+.18*smoothstep(1.,2.,uGlow)*step(uGlow,2.6)"),Tn=new Zt;Tn.scale.setScalar(LR);const Cs=(n,t,e,i,o,s=9)=>L(new K(t,n,i-e,s),o,p(0,(e+i)/2,0)),BM=(n,t)=>Nr(n,t,1.8);Tn.add(Et([Cs(.17,.19,-.34,-.2,x.k1),Cs(.2,.2,-.2,.5,x.k0),...zM.map(n=>L(new He(.222,.05,6,14),"#575047",p(0,n,0,Math.PI/2))),...[-.17,.035,.225,.42].map(n=>Cs(.225,.225,n-.03,n+.03,x.b0)),L(Dn([[.19,.44],[.25,.52],[.25,.6],[.18,.7],[.13,.7],[.13,.5]],9),x.b1),BM(L(Jn([[-.4,.07,.03,.05],[-.24,.11,.05,.1],[.3,.12,.05,.11],[.5,.07,.04,.06]]),x.r1,p(0,0,-.2),0,.03),(n,t,e)=>e<-.28?.5:0),L(A(.14,.07,.03,.01),x.b1,p(0,.2,-.32)),L(A(.14,.07,.03,.01),x.b1,p(0,-.1,-.315)),...[-1,1].map(n=>L(new K(.035,.035,.66,6),x.b0,p(n*.17,.12,.17))),L(sn(.05,.3,7),x.k3,p(.12,-.32,-.2,-.9)),L(sn(.05,.24,7),x.k3,p(-.12,-.3,-.2,-.9)),...[-1,1].map(n=>L(new K(.1,.1,.2,8),x.k3,p(n*.27,.46,0,Math.PI/2))),...[-1,1].map(n=>L(new K(.05,.05,.25,6),x.b1,p(n*.27,.46,0,Math.PI/2)))],Km));const HM=Et([Cs(.115,.115,-.3,.74,x.k3),Cs(.135,.135,.68,.76,x.b1)],Km),sh=Et([Cs(.07,.07,-.78,.86,Lv,7),Cs(.11,.11,-.84,-.74,x.b1),Cs(.12,.17,.78,.88,x.b0),Cs(.17,.17,.88,.94,x.b1),BM(L(Dn([[.1,.9],[.19,.98],[.15,1.2],[0,1.56]],4),Lv,p(0,0,0,0,0,0,I(1,1,.72)),0,.03),(n,t,e)=>Math.abs(n*e)<.002?.6:0),...[-1,1].map(n=>L(A(.07,.2,.05,.015),x.r1,p(n*.17,.95,0,0,0,n*.5)))],NR);Tn.add(HM,sh);const Iv=(n,t,e,i)=>{const o=new Ci(new vi(n.map(s=>new ct(...s))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2);return L(o,e,i,0,.02)};function VM(n,t){const e=new Zt,i=.13+n*.05,o=(a,c)=>[a*i*t,c*n],s=[o(-.5,0),o(-1,.2),o(-1.15,.5),o(-.9,.8),o(.3,1),o(.35,.72),o(.6,.3),o(.55,0)],r=[o(-.4,-.04),o(-.62,.2),o(-.7,.5),o(-.4,.76),o(.1,.72),o(.45,.3),o(.45,-.04)];return e.add(Et([Iv(s,.022,IR)],FR)),e.add(Et([Iv(r,.07,x.k3),...[.22,.42,.6].map(a=>L(new K(.03,.03,.09,6),x.b1,p(-.12*i*t,a*n,0,Math.PI/2))),L(A(.05,n*.42,.09,.012),x.r1,p(i*.2*t,n*.3,0,0,0,t*.05))],Km)),e.position.set(t*.27,.46,0),Tn.add(e),e}const kR=VM(1.75,-1),zR=VM(.95,1);function GM(n,t){sh.position.y=n*Pv,HM.position.y=n*Pv*.45,kR.rotation.z=3.02*(1-t)-.05*t,zR.rotation.z=-3.02*(1-t)-.42*t}GM(0,0);const OR=1.14,WM=1.12,g1=I(.42,1.84,0),Ti=new Zt;xt.add(Ti);const Ot=new Zt;Ot.scale.setScalar(OR);Ti.add(Ot);const Cf={value:0},Qi=LM(Vn({side:Te,roughness:.5,metalness:.3,lift:Ma}),Cf,"vLocal.y>.54?.12+exp(-pow(abs(vLocal.y-1.6)/.42,2.)):.4","mix(vec3(.5,.035,.0),vec3(1.7,.62,.12),g)*pow(g,1.25)"),jm=Et([...bR(),...kM(1)],Qi);Ot.add(jm);const ql=[],v1=[],Vc=[-1,1].map(n=>{const t=new Zt,e=new Zt,i=new Zt;return t.position.set(n*.17,WM,0),e.position.y=-cl,i.position.y=-$m,i.add(Et(RR(),Qi)),e.add(Et(AR(),Qi),i),t.add(Et(ER(n),Qi),e),Ot.add(t),ql.push(e),v1.push(i),t}),as=Xl({open:!0,color:"#7d7d78",dark:"#35343a",trim:x.b1,m:Vn({side:Te,lift:Ma}),eye:new on({color:"#0d0b09"})}),On=as.g;as.lid;const BR=as.u;On.position.set(0,2.07,.02);Ot.add(On);const $M=3,yo=new Fs("#5c97ff",$M,5,1.7);xt.add(yo);function HR(n){as.lit(n),yo.intensity=$M*n}const Yl=n=>{const t=Et(n,Qi);return t.up0=I(0,1,0),t},fi=new Zt,is=new Zt;fi.add(Et(qm(),Qi));is.add(Et(qm(),Qi));const XM=Yl(Uh()),qM=Yl(Xm());Ot.add(XM,qM,fi);const os={whole:new Zt,torn:new Zt,armed:new Zt},Zm=Yl(Uh()),Jm=Yl(Xm()),YM=Yl(Uh()),KM=Et(kM(-1),Qi);os.whole.add(KM,Zm,Jm,is);os.torn.add(Et(PR(),Qi));os.armed.add(Et(CR(),Qi),YM,Tn);Ot.add(os.whole,os.torn,os.armed);os.whole.visible=os.torn.visible=!1;const M={p:I(0,0,4),v:I(),yaw:Math.PI+Be,hp:4,st:"sleep",t:0,combo:0,rush:!1,inv:0,cool:0,walk:0,heat:0,power:1,burst:0,hits:new Set,head:0,lean:0,down:1},Dv=.8,ks={from:-2,to:2},wi=(n,t,e)=>{const i=n[0][0],o=n.at(-1)[0];return Nr(L(Jn(n,e),t,null,0,.04),(s,r,a)=>r<i+.01||r>o-.01?Dv:Math.abs(s)<.02&&a>0?Dv*.7:0)},Gc=(n,t,e,i,o,s)=>{const r=(c,l,u,f)=>L(new Mn(i*c,8,3,0,Math.PI*2,0,Math.PI/2),f,p(t,e-l,0,0,.2,-n*u,I(1,.85,1.12)));return[r(1,0,.38,o),r(1.12,i*.42,.38*.7,s),L(new He(i*1.02,i*.07,4,12),x.b0,p(t,e,0,Math.PI/2,n*.38,0,I(1,1.12,1))),...[-.7,0,.7].map(c=>L(new fs(i*.09),x.b1,p(t+n*Math.cos(c)*i*.86,e+i*.22,Math.sin(c)*i*1.02)))]},Ws=(n,t,e,i=9)=>L(new Ch(new Am(n.map(o=>I(...o))),i,t,5),e),Kl=(n,t=.035)=>n.map(e=>L(new fs(t),x.b1,p(...e))),rh=(n,t,e,i,o=.055)=>[...Array(i)].map((s,r)=>L(new He(o,o*.32,4,6),x.k0,p(n,t-r*o*1.75,e,0,r%2*1.57))),jM=(n,t,e,i,o)=>{const s=[L(new K(e*.9,e*.9,t,14),x.k0,p(n,0,0,0,0,Math.PI/2))];for(let r=0;r<i;r++){const a=r/i*Math.PI*2;s.push(L(A(t*1.04,e*.22,e*.3,.02),o,p(n,Math.cos(a)*e*.95,Math.sin(a)*e*.95,a)))}for(const r of[-1,1]){s.push(L(new K(e*.68,e*.68,.05,12),x.k2,p(n+r*t*.5,0,0,0,0,Math.PI/2)),L(new He(e*.66,.03,4,14),x.b0,p(n+r*(t*.5+.03),0,0,0,Math.PI/2)));for(let a=0;a<5;a++){const c=a/5*Math.PI*2;s.push(L(A(.05,e*.5,.09,.015),x.k3,p(n+r*(t*.5+.03),Math.cos(c)*e*.36,Math.sin(c)*e*.36,c)))}}return s},Wc=(n,t,e,i)=>{const o=(r,a,c,l,u,f,h)=>L(new K(a,r,c,7),h,p(l,u,f)),s=Et([o(n*.82,n*.82,1,0,0,0,x.k0),o(n*1.25,n*1.1,.42,0,-.14,0,t),o(n*1.38,n*1.38,.06,0,-.34,0,x.b0),o(n*1.24,n*1.24,.06,0,.1,0,x.b0),o(n*.3,n*.3,.86,0,0,n*1.35,x.b1),o(n*.5,n*.5,.36,0,.18,n*1.35,x.k2),L(new Mn(n*e,7,5),x.k3,p(0,-.5,0))],i);return s.up0=I(0,1,0),s};function VR(n,t,e){const i=new Zt,o=(r,a,c)=>L(r,a,c);i.add(Et([o(new K(.15*t,.12*t,.24*t,8),x.b0,p(0,0,-.03,Math.PI/2)),o(A(.36*t,.16*t,.18*t,.03),x.k2,p(0,0,.1*t)),o(new K(.17*t,.17*t,.05*t,8),x.k0,p(0,0,-.13*t,Math.PI/2)),o(A(.07*t,.09*t,.26*t,.02),x.k3,p(0,-.12*t,.22*t,.3))],n));const s=[-1,1].map(r=>{const a=new Zt;return a.position.set(r*.13*t,0,.1*t),a.add(Et([o(new K(.075*t,.075*t,.2*t,7),x.b0,p(0,0,0)),o(A(.09*t,.16*t,.32*t,.025),e,p(r*.07*t,0,.14*t,0,r*.42)),o(A(.075*t,.13*t,.32*t,.025),x.k3,p(r*.07*t,0,.38*t,0,-r*.4)),o(new us(.055*t,.15*t,4),"#8d8272",p(r*-.02*t,0,.57*t,Math.PI/2,0,r*.5))],n)),i.add(a),a});return{cl:i,jaws:s}}const ta=Math.PI/2,x1="#7d432a",kd="#675543",ZM="#241f1a",GR={wheel:()=>jM(0,1,.46,13,x.k3),body:()=>[...[-1,1].flatMap(n=>[L(A(.1,.78,.3,.03),x.k2,p(n*.62,.74,-.02,.05)),L(new K(.13,.13,.12,8),x.b0,p(n*.66,.46,0,0,0,ta))]),...[-.95,-.45,.05,.55].map(n=>L(A(1.16,.06,.32,.02),x1,p(0,.46+Math.cos(n)*.62,Math.sin(n)*.62,n))),wi([[.98,.42,.36,.42],[1.5,.62,.48,.52],[1.98,.76,.42,.56]],ZM),wi([[1.02,.47,.44,.4],[1.3,.58,.56,.46]],x.k2,ks),wi([[1.62,.72,.68,.5],[2.04,.84,.5,.56]],kd,ks),wi([[1.95,.8,.46,.62],[2.08,.62,.36,.5]],x.k3),L(A(1.02,.12,.88,.04),x.b0,p(0,.98,0)),L(A(.62,.05,.1,.02),x.b0,p(0,1.33,.55)),L(A(.7,.05,.1,.02),x.b0,p(0,1.62,.6)),...[-.24,.24].map(n=>L(A(.05,.3,.1,.015),x.k3,p(n,1.47,.55,0,n>0?.5:-.5))),...Gc(-1,-.84,1.86,.36,kd,x.k2),...Gc(1,.84,1.86,.36,kd,x.k2),L(new K(.29,.29,1.12,10),x1,p(0,1.72,-.66,0,0,ta)),...[-.4,0,.4].map(n=>L(new K(.315,.315,.07,10),x.k0,p(n,1.72,-.66,0,0,ta))),...[-.58,.58].map(n=>L(new K(.2,.2,.08,8),x.b0,p(n,1.72,-.66,0,0,ta))),L(sn(.12,.95,8),x.k1,p(.4,2.36,-.66,-.12)),L(sn(.085,.6,7),x.k1,p(.12,2.2,-.68,-.12)),L(new us(.2,.14,8),x.k3,p(.4,2.92,-.73,-.12)),Ws([[-.5,1.6,-.7],[-.86,1.4,-.5],[-.72,1.2,0],[-.45,1.1,.25]],.05,x.k0),Ws([[.5,1.6,-.7],[.84,1.45,-.45],[.66,1.15,-.05],[.42,1.05,.2]],.04,x.b0),...Kl([[-.5,1.75,.42],[.5,1.75,.42],[-.34,1.1,.37],[.34,1.1,.37],[-.2,1.9,.52],[.2,1.9,.52]]),...rh(-.48,.92,.36,4),L(new He(.09,.028,4,7,4.2),x.k3,p(-.48,.52,.36,0,0,2.6))]},WR={wheel:()=>[-1,1].flatMap(n=>jM(n*.52,.42,.52,11,x.k2)),body:()=>[...[-1,1].flatMap(n=>[...[-.85,-.3,.25,.8].map(t=>L(A(.56,.08,.38,.02),x1,p(n*.54,.46+Math.cos(t)*.68,Math.sin(t)*.68,t))),L(A(.1,.6,.5,.03),x.k1,p(n*.24,.78,0)),L(new K(.17,.17,.1,8),x.b0,p(n*.78,.46,0,0,0,ta)),L(sn(.17,1.9,9),x.k1,p(n*.72,2.95,-.86,-.1,0,-n*.13)),L(new K(.27,.19,.24,9),x.k3,p(n*.84,3.9,-.96,-.1,0,-n*.13)),L(new K(.21,.21,.1,9),x.b0,p(n*.7,2.75,-.84,-.1,0,-n*.13)),...Gc(n,n*.98,1.98,.54,x.r1,x.r0),L(A(.14,.62,.62,.05),x.r0,p(n*.46,2.32,.36,.1,n*.25,n*.12)),L(A(.17,.08,.66,.03),x.b0,p(n*.43,2.63,.38,.1,n*.25,n*.12)),Ws([[n*.5,1.4,-.7],[n*.98,1.2,-.4],[n*.86,1.1,.2],[n*.5,1.2,.5]],.075,x.k0)]),wi([[.92,.52,.5,.6],[1.35,.78,.72,.82],[1.95,.88,.7,.98],[2.4,.66,.3,.9]],ZM),wi([[.98,.58,.6,.5],[1.25,.76,.8,.6]],x.r0,ks),wi([[1.72,.9,.9,.7],[2.14,.84,.66,.7]],x.r1,ks),L(A(1.3,.16,1.16,.05),x.b0,p(0,.96,-.02)),L(A(.92,.07,.14,.02),x.b0,p(0,1.3,.75)),L(A(1.02,.07,.14,.02),x.b0,p(0,1.7,.8)),...[-.36,.36].map(n=>L(A(.07,.42,.14,.02),x.k3,p(n,1.5,.7,0,n>0?.5:-.5))),...Kl([[-.62,1.85,.52],[.62,1.85,.52],[-.3,1.95,.72],[.3,1.95,.72],[-.44,1.1,.5],[.44,1.1,.5]],.05),...$R(),...rh(-.62,.92,.5,5,.07),...rh(.56,.92,.52,3,.07)]};function $R(){const n=[L(A(1.24,.12,.84,.03),x.k3,p(0,1.62,-1.08))];for(const e of[2.2,2.78]){for(const i of[-.68,-1.5])n.push(L(A(1.3,.08,.06,.02),e>2.5?x.b0:x.k3,p(0,e,i)));for(const i of[-.63,.63])n.push(L(A(.06,.08,.86,.02),e>2.5?x.b0:x.k3,p(i,e,-1.09)))}for(let e=0;e<5;e++)if(n.push(L(new be(.05,1.2,.05),x.k2,p(-.6+e*.3,2.2,-1.5))),e<3)for(const i of[-.63,.63])n.push(L(new be(.05,1.2,.05),x.k2,p(i,2.2,-.7-e*.38)));const t=["#8d7b62","#7c6a53","#6b5a45"];return[[-.32,2.35,-1.15,.5,.6,.5],[.3,2.5,-1.05,-.7,2.4,.4],[.02,2.75,-1.22,.9,-.5,-.5]].forEach(([e,i,o,s,r,a],c)=>n.push(...Dh(t[c],x.k1,p(e,i,o,s,r,a,1.05)))),[[.1,2.1,-1.1,1.2,.3],[-.35,2.7,-1.2,.5,-.6],[.42,2.8,-1.3,-.4,.5],[.2,3,-.95,.2,-.9]].forEach(([e,i,o,s,r],a)=>n.push(L(new K(.06,.08,1,6),t[a%3],p(e,i,o,s,0,r)),L(A(.2,.15,.2,.03),x.b0,p(e,i,o,s,0,r).multiply(p(0,.5,0))))),n}const XR=n=>n?[...[0,1,2].map(t=>[.62-t*.05,.05,0,1.6-t*.1,.8,0]),...[-.72,.72].map(t=>[.3,.09,t*1.14,3.98,-.98,-ta]),[.9,.07,0,2.43,-.3,-1.2]]:[...[0,1].map(t=>[.4,.05,0,1.53-t*.1,.59,0]),...[-.2,.2].flatMap(t=>[0,1].map(e=>[.24,.055,t,2-e*.035,-.6-e*.12,-ta+.2-e*.5]))],qR=[{color:"#6f5d49",dark:"#3b3128",size:1.55,at:[0,2.62,.12]},{color:x.r2,dark:"#2a1a13",size:1.45,at:[0,2.42,.5]}],pn=[];function dr(n,t,e={}){const i=e.big?1.45:1,o=e.big?WR:GR,s=Vn({side:Te,dust:.2,edge:"#ff6a24",edgeS:zm,lift:km}),r=new on({color:"#ff9a35",side:Te}),a=new Zt,c=new Zt,l=new Zt;a.add(c,l),l.position.y=.46,l.add(Et(o.wheel(),s)),c.add(Et(o.body(),s));for(const[S,y,H,P,U,F]of XR(e.big)){const R=new Bt(new Xe(S,y),r);R.position.set(H,P,U),R.rotation.x=F,c.add(R)}const u=new Zt,{color:f,dark:h,size:d,at:m}=qR[e.big?1:0],_=Xl({color:f,dark:h,m:s,eye:r});u.position.set(...m),_.g.scale.setScalar(d),_.g.position.y=-.3*d,u.add(_.g),c.add(u);const v=[-1,1].map(S=>{const y=Wc(e.big?.15:.1,e.big?x.r0:x.k2,1.6,s),H=Wc(e.big?.17:.095,e.big?x.r1:x.k3,1.45,s),{cl:P,jaws:U}=VR(s,e.big?1.35:1.05,e.big?x.r1:x.k2);return c.add(y,H,P),{s:S,a:y,f:H,cl:P,jaws:U,h:I(S*.95,1.1,.5)}});a.scale.setScalar(i),a.position.set(n,0,t),xt.add(a);const g=new Bt(new r0(.1,1,28,1,-.6,1.2),new on({color:"#ffa23c",transparent:!0,opacity:0,depthWrite:!1,blending:oi}));g.rotation.x=-Math.PI/2,g.position.y=.06,xt.add(g);const w={g:a,b:c,h:u,rg:l,arms:v,m:s,mg:r,mark:g,k:i,big:!!e.big,p:I(n,0,t),home:I(n,0,t),v:I(),yaw:V(0,6),hp:e.hp??(e.big?8:3),max:e.hp??(e.big?8:3),st:e.sleep?"sleep":"idle",t:0,flash:0,drop:e.drop,grp:e.grp||0,rise:e.sleep?0:1,alive:!0,grip:null,tint:new St("#ff9430")};return pn.push(w),w}let ye,es,Wu=!1,Co,JM,T0,A0;const QM=[],t3=.4;function jl(){if(ye)return;try{ye=new(window.AudioContext||window.webkitAudioContext)}catch{return}es=ye.createGain(),es.gain.value=.55,es.connect(ye.destination);const n=ye.createBuffer(1,ye.sampleRate*3,ye.sampleRate),t=n.getChannelData(0);let e=0;for(let s=0;s<t.length;s++)e=e*.985+(Math.random()*2-1)*.015,t[s]=e*7;jl.n=n,Co=ye.createGain(),Co.gain.value=0,Co.connect(es);const i=ye.createBufferSource();i.buffer=n,i.loop=!0;const o=ye.createBiquadFilter();o.type="lowpass",o.frequency.value=320,i.connect(o).connect(Co),i.start(),JM=o;for(const s of[41,61.7,82.6]){const r=ye.createOscillator(),a=ye.createGain();r.type="triangle",r.frequency.value=s,a.gain.value=.1,r.connect(a).connect(Co),r.start(),QM.push(r)}Co.gain.linearRampToValueAtTime(t3,ye.currentTime+4)}function zt(n,t,e=.2,i="sine",o=n,s=0){if(!ye)return;const r=ye.currentTime+s,a=ye.createOscillator(),c=ye.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(Math.max(20,o),r+t),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(e,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(c).connect(es),a.start(r),a.stop(r+t+.05)}function ue(n,t,e,i=1){if(!ye)return;const o=ye.currentTime,s=ye.createBufferSource(),r=ye.createBiquadFilter(),a=ye.createGain();s.buffer=jl.n,r.type="bandpass",r.frequency.value=e,r.Q.value=i,a.gain.setValueAtTime(t,o),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(r).connect(a).connect(es),s.start(o,Math.random()*2),s.stop(o+n)}function $c(n,t){if(!ye)return;const e=ye.currentTime,i=Co.gain.value;Co.gain.cancelScheduledValues(e),Co.gain.setValueAtTime(i,e),Co.gain.linearRampToValueAtTime(t3*n,e+t)}function e3(n){if(!ye)return;const t=ye.currentTime,e=(i,o)=>{const s=i.value;i.cancelScheduledValues(t),i.setValueAtTime(s,t),i.linearRampToValueAtTime(o,t+n)};e(Co.gain,0),e(JM.frequency,50);for(const i of QM)e(i.detune,-1400);[0,.16,.38,.68].forEach((i,o)=>zt(78-o*9,.3,.3-o*.05,"triangle",34,i*n))}function Qm(n,t){if(!ye)return;const e=ye.currentTime,i=ye.createBufferSource(),o=ye.createBiquadFilter(),s=ye.createGain();i.buffer=jl.n,i.loop=!0,o.type="bandpass",o.frequency.setValueAtTime(1500,e),o.frequency.linearRampToValueAtTime(3200,e+n),s.gain.setValueAtTime(t,e),s.gain.setValueAtTime(t,e+n),s.gain.linearRampToValueAtTime(0,e+n+.05),i.connect(o).connect(s).connect(es),i.start(e),i.stop(e+n+.1)}function Zl(n,t){if(!ye)return;if(!T0){if(n<=0)return;const i=ye.createBufferSource();i.buffer=jl.n,i.loop=!0,A0=ye.createBiquadFilter(),A0.type="bandpass",A0.Q.value=.9,T0=ye.createGain(),T0.gain.value=0,i.connect(A0).connect(T0).connect(es),i.start()}const e=.5+.3*Math.sin(t*.9)+.2*Math.sin(t*2.3);T0.gain.setTargetAtTime(n*(.6+.5*e),ye.currentTime,.2),A0.frequency.setTargetAtTime(220+n*260+e*160,ye.currentTime,.3)}const Fe=(n=1)=>{for(const[t,e]of[[1,.16],[2.76,.1],[5.4,.06],[8.9,.03]])zt(210*t*n*(.96+Math.random()*.08),.35/Math.sqrt(t),e,"triangle");ue(.12,2,1800)},gi=(n=1)=>{zt(105,.16+.1*n,.42*n,"sine",34),zt(58,.1,.16*n,"triangle",30),ue(.09,3*n,170,.6)},Nh=(n=1)=>{ue(.32,3.2*n,520,.5),ue(.2,1.6*n,2100,.8),zt(130,.24,.16*n,"sawtooth",45)},YR=()=>{ue(.85,3,2600,.6),ue(.6,2.4,900,.6),zt(880,.5,.05,"triangle",420)},KR=n=>{zt(180,.7,.12,"sine",700+n*160),zt(362,.7,.05,"triangle",1400+n*320),zt(98+n*14,.7,.3,"sine",60,.62)},jR=n=>[1,1.5,2].slice(0,n).forEach((t,e)=>zt(880*t,.4,.05,"sine",870*t,e*.02)),ZR=(n=0)=>[523,659,784,988,1175].forEach((t,e)=>zt(t*(1+n*.122),1.8,.1,"sine",t*(1+n*.122),e*.09));let zd=0,$u=0;const n3=(n,t=1)=>{if(zd-=n,zd>0)return;const e=[[220,277,330,415],[185,277,330,440],[147,220,277,370],[165,247,330,415]][Math.floor($u/8)%4];$u%8==0&&e.forEach(i=>{zt(i/2,5.4,.07*t,"triangle"),zt(i,5.4,.035*t)}),zt(e[[0,2,3,1,2,3,1,2][$u%8]]*2,2.4,.075*t),$u++,zd=.62};fe("mute").onclick=()=>{Wu=!Wu,es&&(es.gain.value=Wu?0:.55),fe("mute").textContent=Wu?"소리 켜기":"소리 끄기",fe("mute").blur()};const JR={move:'<span class="wasd"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>',attack:'<kbd class="mouse"></kbd><kbd>J</kbd>',mash:'<kbd class="mouse mash"></kbd><kbd class="mash">J</kbd>',dash:'<kbd class="space"></kbd>'},QR={move:"stick",attack:"bA",mash:"bA",dash:"bD"},Uv={};function bc(n,t=5){if(!Uv[n]){if(Uv[n]=!0,document.body.classList.contains("touch")){const e=fe(QR[n]);e.classList.add("hint"),eo(t,()=>e.classList.remove("hint"));return}fe("guide").innerHTML=JR[n],fe("guide").classList.remove("off"),E.guideT=t}}function Sa(){E.guideT=0,fe("guide").classList.add("off")}const Fr=()=>{[...fe("hp").children].forEach((n,t)=>n.classList.toggle("x",t>=M.hp)),[...fe("sh").children].forEach((n,t)=>n.classList.toggle("on",t<E.got))};function tC(n){E.guideT>0&&(E.guideT-=n)<=0&&Sa()}const eC=new _a({color:"#2f6fe8",emissive:"#1a55ff",emissiveIntensity:1.15,flatShading:!0,roughness:.25}),nC=(()=>{const n=new vi;for(let e=0;e<8;e++){const i=e%2?.15:.46,o=e*Math.PI/4;e?n.lineTo(Math.sin(o)*i,Math.cos(o)*i):n.moveTo(0,i)}const t=new Ci(n,{depth:.04,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:1});return t.translate(0,0,-.02),t})(),ea=[],iC=new Ie({transparent:!0,depthWrite:!1,blending:oi,uniforms:{t:Ge.t},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float r=length(u)*2.;float a=smoothstep(1.,0.,r);float w=smoothstep(.05,0.,abs(r-fract(t*.35)))*(1.-r);gl_FragColor=vec4(vec3(.12,.32,.95)*(a*a*.5+w*.6),1.);}"});function i3(n,t,e=1.15){const i=new Zt,o=new Bt(nC,eC);o.position.y=e,i.add(o);const s=new Bt(new Xe(4.6,4.6),iC);s.rotation.x=-Math.PI/2,s.position.y=.07,s.renderOrder=4,i.add(s);const r=new Fs("#4b8cff",9,8,1.6);r.position.y=1.2,i.add(r),i.position.set(n,0,t),xt.add(i);const a={g:i,m:o,p:I(n,0,t),t:0};return ea.push(a),a}function oC(n){for(const t of ea)t.t+=n,t.m.rotation.y+=n*1.6,t.m.position.y=1.2+Math.sin(E.time*2)*.12+Math.max(0,.6-t.t)*3,E.mode==="play"&&t.t>.4&&M.p.distanceTo(t.p)<1.5&&M.st!=="dead"&&(t.dead=!0,xt.remove(t.g),E.got=Math.min(3,E.got+1),M.hp=Math.min(4,M.hp+1),Fr(),ZR(E.got),Gn(M.p.clone().setY(2.6),30,"#5b9bff",5),E.cp=M.p.clone());for(let t=ea.length-1;t>=0;t--)ea[t].dead&&ea.splice(t,1)}const sC=.5,Xu=.95,Rl=(n,t)=>n?n.clone().multiply(t):t;function t2(n,t,e,i=x.k3){for(const o of[-.26,.26])n(A(.08,e,.08,.01),i,Rl(t,p(o,e/2,0)));for(let o=.3;o<e;o+=sC)n(new be(.5,.05,.05),i,Rl(t,p(0,o,0)))}function Xc(n,t,e,i=x.k3){e.forEach(([o,s,r],a)=>{n(new K(.04,.05,Xu,5),i,Rl(t,p(o,s+Xu/2,r)));const c=e[a+1];if(c)for(const[l,u]of[[Xu,.05],[Xu*.5,.03]])n(Pt([o,s+l,r],[c[0],c[1]+l,c[2]],u,5),i,t)})}const rC=(n,t,e,i=0,o=Math.PI*2)=>[...Array(e+1)].map((s,r)=>{const a=i+(o-i)*r/e;return[Math.sin(a)*n,t,Math.cos(a)*n]}),o3=(n=.07)=>new K(n*.75,n,n*1.2,6,1);function ma(n,t,e,i,o,s=.07,r=x.b0){for(let a=0;a<o;a++){const c=o>1?a/(o-1):0;n(o3(s),r,Rl(t,p(e[0]+(i[0]-e[0])*c,e[1]+(i[1]-e[1])*c,e[2],Math.PI/2)))}}function e2(n,t,e,i,o,s=.08,r=x.b0){for(let a=0;a<o;a++)n(o3(s),r,Rl(t,p(0,i,0,0,a*6.283/o).multiply(p(0,0,e,Math.PI/2))))}const s3=(n,t,e)=>{const i=new vi;i.moveTo(0,0),i.lineTo(n,0),i.lineTo(0,t);const o=new Ci(i,{depth:e,bevelEnabled:!1});return o.translate(0,0,-e/2),o},Nv=4.6,ti=8.6,uc="#5c2a1e",G0="#4b4138",Ps="#241d19";function n2(n,t=0){const e=[];return n((i,o,s,r=t)=>e.push(L(i,o,s,r))),Et(e)}const aC=()=>n2(n=>{for(const t of[-1,1]){const e=t*Nv;n(A(1.7,.5,2.3,.08),Ps,p(e,.2,0)),n(A(1.35,.5,2,.08),G0,p(e,.62,0));for(const i of[-.62,.62])n(A(.92,ti,.42,.06),G0,p(e,ti/2,i),2);n(A(.6,ti,.9,.04),Ps,p(e+t*.1,ti/2,0),2),n(A(.16,7.4,.5,.03),x.b0,p(e-t*.5,4.4,0));for(const i of[1.6,3.2,6.4])n(A(1.08,.26,1.84,.04),uc,p(e,i,0)),ma(n,null,[e-.36,i,.94],[e+.36,i,.94],3,.06);for(const i of[-.7,.7])n(s3(1.5,1.5,.16),uc,p(e-t*.45,ti-.5,i,Math.PI,t>0?Math.PI:0));n(sn(.17,6,8),x.b0,p(e+t*.72,4.6,.35)),n(A(.5,.9,.5,.05),Ps,p(e+t*.72,2,.35))}n(A(10.9,1.05,1.5,.08),uc,p(0,ti,0));for(const t of[-.55,.55])n(A(11.2,.18,2.1,.04),G0,p(0,ti+t,0));for(let t=-4;t<=4;t++)n(A(.16,.95,1.9,.03),uc,p(t*1.22,ti,0));ma(n,null,[-4.9,ti+.55,1.05],[4.9,ti+.55,1.05],9,.06);for(const t of[-1.9,1.9])n(new K(.72,.78,1.5,12),G0,p(t,ti+1.35,0)),n(new K(.86,.86,.2,12),x.b0,p(t,ti+.75,0)),n(new K(.5,.86,.35,12),Ps,p(t,ti+2.2,0));n(Pt([-1.9,ti+1.7,.2],[1.9,ti+1.7,.2],.16,8),x.b0),t2(n,p(Nv+.05,.9,.98),ti-.7,x.k3),Xc(n,p(0,ti+.64,0),[[3.1,0,.9],[5.4,0,.9],[5.4,0,-.9],[3.1,0,-.9]])}),cC=()=>n2(n=>{n(A(7.6,.95,2.3,.1),G0,p(0,.75,0)),n(A(7.75,.34,2.7,.06),"#8b6a35",p(0,.17,0)),n(A(7.2,.2,1.9,.05),uc,p(0,1.28,0));for(let t=-4;t<=4;t++)n(A(.18,.72,2.5,.04),uc,p(t*.86,.74,0));ma(n,null,[-3.4,.19,1.36],[3.4,.19,1.36],9,.07,Ps);for(const t of[-1,1])n(A(.5,.8,.9,.05),Ps,p(t*3.85,.75,0)),n(sn(.4,4.2,12),"#8f7040",p(t*1.9,3.2,0)),n(new K(.62,.78,.4,12),Ps,p(t*1.9,1.5,0))}),lC=()=>{const n=n2(t=>{t(A(7.9,.06,2.9,.02),Ps,p(0,.03,0)),t(A(7.2,.06,2.4,.02),"#6e4d28",p(0,.06,0));for(let e=-3;e<=3;e++)t(A(.34,.03,2.2,.01),Ps,p(e,.095,0,0,.5))});return n.castShadow=!1,n},uC=1.35,ra=[],fC=Vn({side:Te});function hC(n,t,e=1,i=I()){for(let s=0;s<t;s++){const r=Et([L(ee([()=>A(V(.2,.5),V(.12,.35),V(.2,.5),.03),()=>sn(V(.07,.14),V(.4,.8),6),()=>A(V(.3,.7),.05,V(.3,.5),.015)])(),ee([x.k2,x.k3,x.r1,x.b0]))]);r.position.copy(n).add(hn(.5)),r.position.y+=1,xt.add(r),ra.push({m:r,v:hn(5*e).add(I(0,5,0)).addScaledVector(i,11),w:hn(9),t:0,r:.12})}const o=Et(Dh("#3a322a",x.k0),fC);o.geometry.translate(0,-.3,0),o.position.copy(n).add(I(0,2.5*e,0)),o.scale.setScalar(e*uC),xt.add(o),ra.push({m:o,v:hn(3).add(I(0,6,0)).addScaledVector(i,9),w:hn(6),t:0,r:.3,keep:!0})}function dC(n,t,e){for(let i=0;i<t;i++){const o=Et([L(ee([()=>A(V(.12,.26),.05,V(.1,.2),.015),()=>sn(V(.04,.07),V(.2,.35),6),()=>A(.13,.13,.13,.03)])(),ee([x.b1,x.k3,x.r1]))]);o.position.copy(n).add(hn(.3)),xt.add(o);const s=hn(3).addScaledVector(e,V(3,8));s.y=V(3,7),ra.push({m:o,v:s,w:hn(14),t:4,r:.07})}}function pC(n){for(let t=ra.length-1;t>=0;t--){const e=ra[t];e.t+=n,e.v.y-=22*n,e.m.position.addScaledVector(e.v,n);const i=Math.exp(-(e.m.position.y<=e.r+.02?5:0)*n);e.m.rotation.x+=e.w.x*n,e.m.rotation.y+=e.w.y*n,e.m.rotation.z+=e.w.z*n,e.m.position.y<e.r&&(e.m.position.y=e.r,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w.multiplyScalar(.6)),e.v.x*=i,e.v.z*=i,e.w.multiplyScalar(i),e.t>7&&!e.keep&&(e.m.position.y-=n*.5+.02,e.r=-9,e.t>8.5&&(xt.remove(e.m),e.m.geometry.dispose(),ra.splice(t,1)))}}const i2=420,mC=.05,o2=new tn;o2.setAttribute("position",new re([-.5,0,0,.2,-.5,0,.5,0,0,.2,.5,0],3));o2.setIndex([0,1,2,0,2,3]);const bs=new xo(o2,new on({transparent:!0,depthWrite:!1,side:Te,blending:oi,fog:!1}),i2);bs.frustumCulled=!1;bs.renderOrder=9;xt.add(bs);const ys=[],Fv=new he,qu=I(),Od=I(),Yu=I(),r3=new St;for(let n=0;n<i2;n++)bs.setColorAt(n,r3.set("#000"));function l0(n){ys.length>=i2&&ys.shift(),ys.push({g:0,dr:3,w:.07,l:.2,b:1.6,c:"#ffe0b0",...n,t:0})}function $s(n,t,e,{sp:i=20,spread:o=.45,c:s="#ffe0b0",...r}={}){for(let a=0;a<e;a++){const c=t.clone().add(I((Math.random()-.5)*2,Math.random()*1.1-.15,(Math.random()-.5)*2).multiplyScalar(o)).normalize().multiplyScalar(i*(.35+Math.random()*.85));l0({p:n.clone(),v:c,l:.1+Math.random()*.2,g:26,c:Array.isArray(s)?s[Math.random()*s.length|0]:s,...r})}}function gC(n){for(let t=ys.length-1;t>=0;t--)(ys[t].t+=n)>ys[t].l&&ys.splice(t,1);ys.forEach((t,e)=>{t.v.y-=t.g*n,t.v.multiplyScalar(Math.exp(-t.dr*n)),t.p.addScaledVector(t.v,n),t.g&&t.p.y<.05&&(t.p.y=.05,t.v.y*=-.4);const i=1-t.t/t.l,o=t.v.length()||.001;qu.copy(t.v).divideScalar(o),Yu.copy(se.position).sub(t.p).normalize(),Od.crossVectors(Yu,qu).normalize(),Yu.crossVectors(qu,Od),Fv.makeBasis(qu.multiplyScalar(t.len??.08+o*mC),Od.multiplyScalar(t.w*i),Yu).setPosition(t.p),bs.setMatrixAt(e,Fv),bs.setColorAt(e,r3.set(t.c).multiplyScalar(t.b*Math.min(1,i*2)))}),bs.count=ys.length,bs.instanceMatrix.needsUpdate=!0,bs.instanceColor.needsUpdate=!0}const a3=14,Jl={in:[1,.62,.2],out:[.85,.1,.01]},s2={in:[.4,.68,1.1],out:[.02,.09,.8]},vC=new r0(.2,1,72,1),c3=[...Array(a3)].map(()=>{const n={k:{value:0},w:{value:.3},sd:{value:0},cut:{value:-2},a:{value:I()},b:{value:I()}},t=new Bt(vC,new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:n,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float k,w,sd,cut;uniform vec3 a,b;float h(float x){return fract(sin(x*127.1+sd)*43758.5);}
       void main(){float r=length(p),an=atan(p.x,p.y);if(p.y/r<cut)discard;
        float s=an*7.,i=floor(s),f=fract(s),jag=mix(h(i),h(i+1.),f);
        float th=w*pow(1.-k,1.4)*(.45+jag),d=(.98-r)/max(th,.001);
        if(d>1.||r>.98||h(floor(an*13.)+9.)<k*k*.9)discard;
        gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);}`}));return t.visible=!1,t.renderOrder=9,xt.add(t),{o:t,u:n,t:1,l:1,r:1}});let xC=0;const _C=I(0,0,1),MC=I(0,1,0);function qc(n,t,{r:e=2,l:i=.22,w:o=.35,c:s=Jl,flat:r=!1,cut:a=-2}={}){const c=c3[xC++%a3];c.o.position.copy(n),r?c.o.quaternion.setFromEuler(new $n(-Math.PI/2,0,Math.atan2(-t.x,-t.z),"XYZ")):c.o.quaternion.setFromUnitVectors(_C,t.lengthSq()?t:MC),c.u.sd.value=Math.random()*50,c.u.w.value=o,c.u.cut.value=a,c.u.a.value.fromArray(s.in),c.u.b.value.fromArray(s.out),c.t=0,c.l=i,c.r=e}function yC(n){for(const t of c3){if(t.t+=n,t.o.visible=t.t<t.l,!t.o.visible)continue;const e=t.t/t.l;t.u.k.value=e,t.o.scale.setScalar(t.r*(.25+.75*(1-(1-e)**3)))}}const l3=["#fff0c8","#ffb347","#ff6a1a","#e0300c"],u3=["#dbe8ff","#6fa4ff","#2f66ff"];function f3(n,t,e,i,o=!0){$s(n,t,i?34:16,{sp:i?34:24,spread:i?.6:.5,c:l3,w:i?.13:.1}),e&&$s(n,t,e*(i?8:4),{sp:28+e*3,spread:.35,c:u3,w:.1});const s=e>1?s2:Jl;o?(wC(n,t,e,i),qc(n,t,{r:1.3+e*.15,l:.16,w:.24,c:s})):SC(n,t,e),i&&bC(n,t)}function wC(n,t,e,i){const o=Math.random()<.5?1:-1;for(const[s,r,a]of[[1,1,e?"#dce8ff":"#fff0d6"],[.7,1.9,e?"#1f58ff":"#ff5a14"]])l0({p:n.clone().addScaledVector(t,(1-s)*.6),v:I(t.z,.35*o,-t.x).normalize().multiplyScalar(.01),len:((i?5.2:3.6)+e*.4)*s,w:(i?.2:.14)*r,l:i?.15:.11,c:a,b:1.5,dr:0})}function SC(n,t,e){for(let i=0;i<3;i++)qc(n.clone().addScaledVector(t,i*1.3-.2),t,{r:(2.3-i*.55)*(1+e*.08),l:.2+i*.05,w:.36,c:e>i?s2:Jl})}function bC(n,t){qc(n.clone().setY(.12),t,{r:4.4,l:.3,w:.2,flat:!0,cut:.1});for(let e=0;e<12;e++){const i=e*.524;mn(n.clone().setY(.15),1,.1,{v:I(Math.cos(i)*8,.4,Math.sin(i)*8).addScaledVector(t,4),l:.4+Math.random()*.25,s0:.3,s1:1.5,a:.34,dr:5})}}function EC(n,t,e,i=1){$s(n,I(0,1,0).addScaledVector(t,.7),40,{sp:24*i,spread:1,c:l3,w:.15,l:.45}),e&&$s(n,I(0,1,0),e*10,{sp:20,spread:1,c:u3,w:.12,l:.4}),qc(n,I(0,1,0),{r:3.6*i,l:.3,w:.2,c:e?s2:Jl}),qc(n,t,{r:2.6*i,l:.24,w:.34});for(let o=0;o<16;o++){const s=o<8;Ae.emit({p:n.clone().add(hn(.4)),v:hn(4.5*i).add(I(0,s?3:5,0)).addScaledVector(t,3),l:s?.28+Math.random()*.2:.7+Math.random()*.6,s0:.5*i,s1:(s?1.5:2.3)*i,a:s?.95:.55,c:s?"#ff6a12":"#1d1612",dr:3.2})}}function h3(n,t){Lr||E.kick.copy(n).setY(0).multiplyScalar(t)}function TC(n){yC(n),E.kick.multiplyScalar(Math.exp(-11*n))}const AC=.4,RC=4.5,CC=1;function PC(n){n.fly=AC,n.flyHit=new Set([n])}function d3(n,t){if(n.fly>0&&(n.fly-=t,Math.random()<.6&&mn(n.p.clone().setY(.15),1,.8,{a:.3}),!(n.v.length()<RC)))for(const e of pn){if(!e.alive||e.rise<.8||n.flyHit.has(e))continue;const i=e.p.clone().sub(n.p).setY(0);i.length()>1.15*(n.k+e.k)||(n.flyHit.add(e),kh(e,CC,i.lengthSq()?i.normalize():I(0,0,1)),n.v.multiplyScalar(.55),E.shake=Math.max(E.shake,.4),gi(1))}}const LC=5,IC=.28,DC=.55,UC=.4,NC=.35;function FC(n){let t=!1;for(const e of pn)!e.alive||e.p.distanceTo(M.p)>LC||!(e.st==="lunge"&&!e.did)&&!(e.st==="wind"&&n(e)<IC)||(t=!0,e.did=!0,e.miss=!0);t&&(E.focus=DC,M.heat=Math.min(.95,M.heat+NC),zt(1250,.5,.09,"sine",420),ue(.45,1.5,3200,.8),$s(M.p.clone().setY(1.6),I(0,.3,0),14,{sp:14,spread:1,c:"#cfe0ff",g:0,l:.25}))}function kC(n){pn.some(t=>t.alive&&t.rise>0&&t.p.distanceTo(n)<16)||(E.focus=Math.max(E.focus,UC))}const zC=24;function Fh(n,t,e){const i=Math.abs(t.x*Math.sin(n.yaw)+t.z*Math.cos(n.yaw));n.sq={t:0,n:e,front:i}}function p3(n,t){const e=n.sq;if(!e)return;e.t+=t;const i=e.n*Math.exp(-7*e.t)*Math.cos(zC*e.t),o=e.front;n.g.scale.set(n.k*(1+i*(o-(1-o))),n.k*(1+i*.35),n.k*(1-i*(o-(1-o)))),e.t>.8&&(n.sq=null,n.g.scale.setScalar(n.k))}const Yc=[{dmg:1,reach:3.4,push:1,slash:.8,light:0,drip:0},{dmg:1.2,reach:3.7,push:1.15,slash:.95,light:1.5,drip:2},{dmg:1.4,reach:4.1,push:1.3,slash:1.1,light:3,drip:5},{dmg:1.7,reach:4.6,push:1.5,slash:1.3,light:5,drip:10}],OC=.75,BC=.3,kv=10,ll=I(),Va=I(),_1=new Fs("#4b8cff",0,9,1.6);xt.add(_1);let Ga=0,ah=0,R0=1,Pf=0,Bd=0,fc=[];function HC(){for(let n=0;n<kv;n++){const t=n/kv*Math.PI*2;fc.push({from:M.p.clone().add(I(Math.cos(t)*2.6,.3+n%3*.9,Math.sin(t)*2.6)),a:t,t:-(n%6)*.05})}KR(E.got)}function VC(n){for(const t of fc){t.t+=n;const e=Qt(t.t/(OC-.25),0,1);if(t.t<0)continue;const i=e*e,o=Math.sin(e*Math.PI)*.8;Va.copy(t.from).lerp(ll,i),Va.x+=Math.cos(t.a+e*7)*o,Va.z+=Math.sin(t.a+e*7)*o,t.last&&l0({p:Va.clone(),v:Va.clone().sub(t.last).multiplyScalar(8),l:.16,w:.09,c:"#9dc0ff",dr:0}),t.last=Va.clone(),e>=1&&(t.done=!0)}fc.length&&fc.every(t=>t.done)&&(fc=[],ah=E.got,Pf=2.2,$s(ll,I(0,.4,0),12+ah*4,{sp:12,spread:1,c:"#c5daff"}))}function GC(n){sh.updateWorldMatrix(!0,!1),ll.copy(DR).applyMatrix4(sh.matrixWorld),E.got>ah&&!fc.length&&HC(),VC(n),Ga=ne(Ga,ah,9,n),Pf*=Math.exp(-4*n),R0=ne(R0,E.mode==="sky"?BC:1,1.2,n);const t=Yc[Math.floor(Ga)],e=Yc[Math.ceil(Ga)],i=o=>W(t[o],e[o],Ga%1);for(OM.value=Ga*R0+Pf*.5,_1.position.copy(ll),_1.intensity=i("light")*R0*(1+Pf),Bd+=i("drip")*n*R0;Bd>1;Bd--)l0({p:ll.clone().add(I((Math.random()-.5)*.4,0,(Math.random()-.5)*.4)),v:I((Math.random()-.5)*2.5,.5+Math.random(),(Math.random()-.5)*2.5),l:.35+Math.random()*.25,w:.05,c:"#a9c8ff",g:14,dr:.5})}const WC=.07,$C=.15,XC=11,qC=4.5,YC=1.9,KC=.4,jC=1,r2=(n,t=9,e=1)=>{if(M.inv>0||M.st==="dodge"||M.st==="dead"||E.mode!=="play")return;M.hp=Math.max(0,M.hp-e),Fr(),M.inv=1.1,M.st="hurt",M.t=0;const i=M.p.clone().sub(n).setY(0).normalize();M.v.copy(i.multiplyScalar(t)),E.shake=.55,E.slow=.09,Fe(.6),Gn(M.p.clone().setY(1.4),14),mn(M.p.clone().setY(1),5),M.hp<=0&&(M.st="dead",M.t=0,zt(160,1.2,.25,"sawtooth",40))},kh=(n,t,e,i=!1)=>{var l;if(t>0&&((l=n.guard)!=null&&l.call(n,e,i)))return;const o=Yc[E.got],s=E.got;n.hp-=t;const r=n.hp<=0,a=r||i;n.flash=1,n.v.addScaledVector(e,(n.big?qC:XC)*o.push*(i?YC:1)),E.slow=a?$C:WC,E.shake=Math.max(E.shake,a?.65:.26),h3(e,a?jC:KC);const c=n.p.clone().setY(1.6*n.k);Fh(n,e,i?.5:.34),dC(c,i?5:2,e),f3(c.clone().addScaledVector(e,-.7*n.k),e,s,a,!i),i&&PC(n),Fe(n.big?.7:1),gi(a?1.3:.8),jR(s),n.struck?n.struck(i):(n.st!=="wind"||!n.big)&&(n.st="stun",n.t=0),r&&(n.alive=!1,xt.remove(n.g,n.mark),EC(c,e,s,n.k),hC(n.p,n.big?16:9,n.k,e),zt(90,.5,.4,"sine",35),ue(.7,3,500,.5),kC(n.p),n.drop&&eo(.65,()=>i3(n.p.x,n.p.z)))},Ls=I(-1.2,0,-12.6),M1=4,zv=.2,y1=.42,Ov=.1,ZC=.6,Bv=1.1,JC=1,QC=2,ch=1.4,Cl=1.15,to=I(Math.sin(Be),0,Math.cos(Be)),zs=I(Math.cos(Be),0,-Math.sin(Be)),tP=Ls.clone().addScaledVector(to,-1.75),Se={p:Ls,y:M1,st:"open",t:0,onHit:null};let Lf,Ec,W0;function eP(){const n=new Zt;n.position.copy(Ls),n.rotation.y=Be,xt.add(n);const t=Et([L(A(1.7,6.3,.8,.08),x.k2,p(0,3,-1.75),1.6),L(A(2,.9,2.7,.1),x.r0,p(0,6,-.7)),...[1.3,2.9,4.5].map(o=>L(A(1.8,.16,.9,.03),x.b0,p(0,o,-1.75))),L(sn(.13,4.6,7),x.k1,p(1.02,2.8,-1.7))]),e=Et([L(A(3.1,.14,2.5,.03),"#7d5a2a",p(0,.05,0)),...[-1.2,-.6,0,.6,1.2].map(o=>L(A(.24,.03,2.3,.01),x.k0,p(o,.13,0,0,.4)))]);e.castShadow=!1,n.add(e),Lf=Et([L(A(ch*2,.75,Cl*2,.1),x.k3,p(0,.42,0)),L(A(ch*2+.1,.2,Cl*2+.1,.04),x.b1,p(0,.1,0))]),Ec=Et([L(new K(.3,.3,1,10),x.b0,p(0,.5,0))]),W0=new Bt(new Mn(.17,10,8),new on),W0.position.set(0,6.05,.72),n.add(t,Lf,Ec,W0);const i=Si(t);Mo.mesh(t),Si(Ec,i),Si(W0,i),Si(Lf),m3()}function m3(){Lf.position.y=Se.y+(Se.st==="warn"?Math.sin(E.time*60)*.05:0),Ec.position.y=Se.y+.7,Ec.scale.y=Math.max(.1,5.6-Ec.position.y);const n=Se.st==="warn"?4:Se.st==="open"?.5:1.8;W0.material.color.set("#ff9430").multiplyScalar(n)}const g3=n=>{const t=n.clone().sub(Ls);return Math.abs(t.dot(zs))<ch&&Math.abs(t.dot(to))<Cl};function v3(){Se.st==="open"&&(Se.st="warn",Se.t=0,zt(90,y1,.25,"sawtooth",150),ue(y1,1.6,700))}const x3=n=>r2(n,13,M.st==="held"?QC:JC);function nP(){var t;const n=st(24,8,M.p.distanceTo(Ls));E.shake=Math.max(E.shake,.6*n),zt(58,.6,.6*n,"sine",28),Fe(.42),Gn(Ls.clone().addScaledVector(to,Cl).setY(.4),18);for(let e=0;e<16;e++){const i=e%2?1:-1;Ae.emit({p:Ls.clone().addScaledVector(zs,i*ch).addScaledVector(to,V(-1,1)).setY(.25),v:zs.clone().multiplyScalar(i*V(2,5)).setY(V(.3,1.3)),l:.9,s0:.35,s1:1.6,a:.4,c:"#b09c7f",dr:2.6})}g3(M.p)&&x3(Ls.clone().addScaledVector(to,-1)),(t=Se.onHit)==null||t.call(Se)}const iP=(n,t,e)=>{const i=n.x-t.x,o=n.z-t.z,s=Math.hypot(i,o);s<e&&s>0&&(n.x+=i/s*(e-s),n.z+=o/s*(e-s))};function oP(n){Se.t+=n;const t=i=>{Se.st=i,Se.t=0};Se.st==="warn"&&Se.t>y1?t("fall"):Se.st==="fall"?(Se.y=W(M1,zv,Math.min(1,Se.t/Ov)**2),Se.t>=Ov&&(t("shut"),nP())):Se.st==="shut"&&Se.t>ZC?t("rise"):Se.st==="rise"&&(Se.y=W(zv,M1,st(0,Bv,Se.t)),Se.t>=Bv&&t("open")),m3();for(const i of[M.p,...pn.filter(o=>o.alive).map(o=>o.p)])iP(i,tP,1.4);(Se.st==="shut"||Se.st==="rise"&&Se.y<3.7)&&g3(M.p)&&M.p.addScaledVector(to,Cl-M.p.clone().sub(Ls).dot(to)),E.mode==="play"&&MM(M.p,.5,!0)}const zh=[-31.5,-37].map((n,t)=>{const e=aC(),i=cC(),o=lC();return e.position.set(-3,0,n),i.position.set(-3,4,n),o.position.set(-3,0,n),xt.add(e,i,o),Si(e),Mo.mesh(e),Si(i),{h:i,z:n,ph:t*1.7,y:4,prev:4,s:0}});function sP(n){if(oP(n),!E.halt)for(const t of zh){const e=(E.time+t.ph)%3.5;let i;if(e<1.7?i=4:e<2.2?i=4-.12+Math.sin(E.time*60)*.05:e<2.32?i=W(3.9,.1,((e-2.2)/.12)**2):e<2.75?i=.1:i=W(.1,4,st(0,.75,e-2.75)),t.y>.4&&i<=.4){const o=st(20,6,Math.abs(M.p.z-t.z));if(E.shake=Math.max(E.shake,.34*o),o>.1){zt(62,.5,.5*o,"sine",30),Fe(.45);for(let s=0;s<14;s++)Ae.emit({p:I(-3+V(-3.5,3.5),.2,t.z+(s%2?1.4:-1.4)),v:I(V(-1,1),V(.3,1.4),(s%2?1:-1)*V(2,5)),l:.9,s0:.4,s1:1.9,a:.42,c:"#b09c7f",dr:2.6})}Math.abs(M.p.z-t.z)<1.55&&x3(I(M.p.x,0,t.z+(M.p.z>t.z?-.1:.1)))}i<2.6&&i>=t.y&&Math.abs(M.p.z-t.z)<1.7&&Math.abs(M.p.x+3)<4.2&&E.mode==="play"&&(M.p.z=t.z+(M.p.z>t.z?1.7:-1.7)),t.y=i,t.h.position.y=i}}const Hd=4.75,xi=5,pr="#6b3825",ul="#4a4138",Kr="#241e1a";function rP(){const n=[],t=(e,i,o)=>n.push(L(e,i,o,1.4));t(A(7.7,4.1,.22,.03),Kr,p(0,2.05,0));for(let e=-4;e<=4;e++)t(A(.62,4,.34,.07),e%2?ul:"#544a3f",p(e*.84,2.05,.06));for(const e of[.45,3.65])t(A(7.8,.42,.62,.06),pr,p(0,e,0)),ma(t,null,[-3.6,e,.33],[3.6,e,.33],10,.075);for(const e of[-1,1])t(Pt([e*3.5,.7,.3],[e*.85,1.75,.3],.15),pr);for(const e of[-1,1])t(Pt([e*3.5,3.4,.3],[e*.85,2.35,.3],.15),pr);t(A(1.9,1.5,.62,.14),ul,p(0,2.05,.05)),t(A(1.35,.95,.72,.1),Kr,p(0,2.05,.05));for(const e of[-.36,0,.36])t(A(.2,.62,.8,.04),x.b0,p(e,2.05,.05));return Et(n)}function aP(n){const t=ei("tall",n.elements[14],n);for(const e of[-1,1]){const i=e*Hd;t(A(2.1,.6,2.3,.1),Kr,p(i,.2,0)),t(A(1.6,xi+.2,1.7,.1),ul,p(i,xi/2+.2,0),2);for(const[o,s]of[[-1,-1],[1,-1],[-1,1],[1,1]])t(A(.3,xi+.3,.3,.05),pr,p(i+o*.74,xi/2+.2,s*.8),2);t(A(1,1.5,.1,.03),Kr,p(i,2.1,.86));for(let o=0;o<4;o++)t(A(1,.1,.14,.02),x.k3,p(i,1.6+o*.33,.92,.5));t(A(2.2,.3,2.2,.06),pr,p(i,xi+.4,0)),t(new K(.55,.55,.34,12),x.b0,p(i,xi+1.05,0,Math.PI/2)),t(new K(.66,.66,.08,12),Kr,p(i,xi+1.05,.2,Math.PI/2)),t(new K(.66,.66,.08,12),Kr,p(i,xi+1.05,-.2,Math.PI/2));for(const o of[-.36,.36])t(A(.24,.9,.12,.03),ul,p(i,xi+.95,o));t(Pt([i+e*.55,xi+1,0],[i+e*.55,1.6,0],.05,5),Kr),t(A(.7,1.2,.9,.08),pr,p(i+e*1.15,1.4,0)),t(s3(1.2,1.2,.3),pr,p(i-e*.8,xi,0,Math.PI,e>0?Math.PI:0))}t(A(Hd*2-1.2,.5,.8,.06),ul,p(0,xi+.25,0)),t(A(Hd*2-1.2,.14,1.05,.03),pr,p(0,xi+.55,0)),ma(t,null,[-3.4,xi+.25,.42],[3.4,xi+.25,.42],8,.07)}function cP(n,t,e){aP(p(n,0,t,0,e));const i=rP();return i.position.set(n,0,t),i.rotation.y=e,xt.add(i),Si(i),i}const lP=cP(1.55,-64.6,-.14);function uP(n){E.got>=3&&E.gateY>-5&&(E.gateY===0&&(E.shake=.4,ue(1.6,2.5,200)),E.gateY-=n*2.6,lP.position.y=E.gateY,Math.random()<.5&&mn(I(1.5+V(-3,3),.2,-64),1,1.4))}const _3={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ba{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fP=new ym(-1,1,1,-1,0,1);class hP extends tn{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const dP=new hP;class Pl{constructor(t){this._mesh=new Bt(dP,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fP)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class M3 extends ba{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_l.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hv extends ba{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class pP extends ba{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mP{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ct);this._width=i.width,this._height=i.height,e=new Ji(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fo}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new M3(_3),this.copyPass.material.blending=Us,this.clock=new BA}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hv!==void 0&&(r instanceof Hv?i=!0:r instanceof pP&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gP extends ba{constructor(t,e,i=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=o}}const vP={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Kc extends ba{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ji(s,r,{type:Fo}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Ji(s,r,{type:Fo});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ji(s,r,{type:Fo});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}const a=vP;this.highPassUniforms=_l.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ct(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=_3;this.copyUniforms=_l.clone(u.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new Pl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ct(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Kc.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Kc.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Kc.BlurDirectionX=new ct(1,0);Kc.BlurDirectionY=new ct(0,1);const xP={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _P extends ba{constructor(){super();const t=xP;this.uniforms=_l.clone(t.uniforms),this.material=new UA({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===T_?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===A_?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===R_?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===C_?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===P_&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const y3=8,MP=4,yP=`float(uFine>.5?${y3}:${MP})`,Vv=1.3,wP=1.45,SP=.5,$o={uFine:Lm,tDiffuse:{value:null},tDepth:{value:null},tShade:{value:null},px:{value:new ct},hpx:{value:new ct},nf:{value:new ct},focal:{value:1},far:{value:100}},bP="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",w3=`varying vec2 u;uniform sampler2D tDepth;uniform vec2 px,nf;uniform float focal,far,uFine;
  float inv(vec2 p){float d=texture2D(tDepth,p).x;return 1./nf.x-d*(1./nf.x-1./nf.y);}`,S3=n=>new Ie({uniforms:$o,depthTest:!1,depthWrite:!1,vertexShader:bP,fragmentShader:n}),EP=S3(`${w3}
  void main(){
    float i=inv(u),z=1./i;
    if(z>far){gl_FragColor=vec4(0.,z,0.,1.);return;}
    float zz=z*z,ao=0.;
    vec2 c=mod(floor(gl_FragCoord.xy),4.);
    float n=(mod(c.x*5.+c.y*11.,16.)+.5)/16.; // 4x4 안에서 겹치지 않는 열여섯 값
    float r0=${Vv.toFixed(2)}*focal*i; // 화면 높이를 1로 볼 때의 반지름
    float pairs=${yP};
    for(int k=0;k<${y3};k++){
      if(float(k)>=pairs)break;
      float t=(float(k)+.25+.75*n)/pairs,g=float(k)*2.39996+n*3.14159;
      vec2 o=vec2(cos(g),sin(g))*t*r0*vec2(px.x/px.y,1.);
      float a=(inv(u+o)-i)*zz,b=(inv(u-o)-i)*zz,w=${Vv.toFixed(2)}*t;
      ao+=clamp((a+b)*.5/w,0.,1.)*smoothstep(3.6,1.4,max(abs(a),abs(b)));
    }
    gl_FragColor=vec4(min(ao/pairs*${wP.toFixed(2)},.8),z,0.,1.);
  }`),TP=S3(`${w3}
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
    c.rgb*=1.+near*(e>0.?e*${SP.toFixed(2)}*smoothstep(1.6,.15,l):e*.38);
    gl_FragColor=c;
  }`);class AP extends ba{constructor(t,e){super(),this.scene=t,this.camera=e,this.quad=new Pl(TP),this.half=new Pl(EP),this.rt=new Ji(4,4,{type:Fo,format:pm,minFilter:Ei,magFilter:Ei,depthBuffer:!1})}setSize(t,e){this.rt.setSize(Math.ceil(t/2),Math.ceil(e/2))}render(t,e,i){const{camera:o,scene:s,rt:r}=this;$o.tDiffuse.value=i.texture,$o.tDepth.value=i.depthTexture,$o.tShade.value=null,$o.px.value.set(1/i.width,1/i.height),$o.hpx.value.set(1/r.width,1/r.height),$o.nf.value.set(o.near,o.far),$o.focal.value=o.projectionMatrix.elements[5]*.5,$o.far.value=s.fog.far,t.setRenderTarget(r),this.half.render(t),$o.tShade.value=r.texture,t.setRenderTarget(this.renderToScreen?null:e),this.quad.render(t)}}const RP=new Ji(4,4,{type:Fo,samples:4,depthTexture:new Sm(4,4,Cr)}),Xs=new mP(Oo,RP);Xs.addPass(new gP(xt,se));Xs.addPass(new AP(xt,se));const CP=new Kc(new ct(4,4),.42,.75,.86);Xs.addPass(CP);Xs.addPass(new _P);const mo=new M3({uniforms:{tDiffuse:{value:null},t:{value:0},r:{value:new ct(1,1)},vg:{value:1},hurt:{value:0},mul:{value:new z(1,1,1)},low:{value:new z},sat:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,vg,hurt,sat;uniform vec3 mul,low;uniform vec2 r;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12*sat)*mul;c=mix(c,c*c*(3.-2.*c),.3);
  // 그늘은 차분한 자줏빛, 밝은 곳은 따뜻하게 나눈다
  c+=(vec3(.030,.012,.026)+low)*(1.-smoothstep(0.,.45,l));c*=mix(vec3(1.),vec3(1.05,1.,.9),smoothstep(.35,.9,l));
  vec2 q=(u-.5)*vec2(min(r.x/r.y,1.6),1.);c*=1.-smoothstep(.36,1.05,length(q))*.62*vg;c=mix(c,vec3(.45,.13,.04),hurt*smoothstep(.3,1.,length(q)));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`});Xs.addPass(mo);let mr=Math.min(devicePixelRatio||1,1.75);function a2(){const n=innerWidth,t=innerHeight;Oo.setPixelRatio(mr),Oo.setSize(n,t,!1),Xs.setPixelRatio(mr),Xs.setSize(n,t),se.aspect=n/t,se.updateProjectionMatrix();for(const e of[Ae.m.uniforms.H,wa.m.uniforms.H,Yn.H])e.value=t*mr;mo.uniforms.r.value.set(n,t)}addEventListener("resize",a2);a2();function PP(){var n;return mr<=.7?!1:(mr=Math.max(.7,mr*.8),a2(),mr<1&&(Lm.value=0),mr<1&&$e.shadow.mapSize.x>1024&&($e.shadow.mapSize.set(1024,1024),(n=$e.shadow.map)==null||n.dispose(),$e.shadow.map=null),!0)}const Ni=I(-.6,0,-74.4),Wa=[Ni.x-.7,Ni.z+4.6],LP=()=>[{from:0,to:1.3,p:I(Pn.x+4.1,3.4,Pn.z+5.5),f:I(Pn.x-.3,1.7,Pn.z),fov:[40,56]},{from:ae.hush,to:ae.stacks[0],p:I(Wa[0],.75,Wa[1]),f:I(Ni.x+.9,5,Ni.z-6),fov:[58,74]},{from:ae.wind,to:ae.star,p:I(Wa[0],.65,Wa[1]),f:I(Ni.x+.6,5.4,Ni.z-6),fov:[46,62]},{from:ae.open,to:ae.end-1,p:I(Wa[0],.45,Wa[1]),f:I(Ni.x+.6,5.3,Ni.z-6),fov:[52,66]}];let b3,E3,T3,A3;function R3(n,t=LP()){b3=t,E3=se.position.clone(),T3=n.clone(),A3=se.fov}function IP(n){se.position.copy(E3),n.copy(T3),se.fov=A3;for(const t of b3){const e=st(t.from,t.to,E.cin);if(!e)break;se.position.lerp(t.p,e),n.lerp(t.f,e),se.fov=W(se.fov,t.fov[se.aspect<1?1:0],e)}}const $i={p:I(0,5,10),f:I(),fov:35},en=I(0,0,600),ko=I(0,0,1e3),C3={slide:MM,floorY:()=>0,room:Mo.dist};let aa=C3;const DP=n=>aa=n??C3,jc=(n,t,e)=>aa.slide(n,t,e),P3=(n,t)=>aa.room(n,t),ga=n=>aa.floorY(n),UP=(n,t)=>{var e;return((e=aa.clear)==null?void 0:e.call(aa,n,t))??!0},L3={},cs={now:null},$0={},I3=n=>L3[n.id]=n,NP=n=>{var t;return n.visible&&!n.isLight&&!n.isPoints&&n!==Ti&&n!==$l&&!((t=n.material)!=null&&t.transparent)};function FP(){var t,e;const n=xt.children.filter(NP);for(const i of n)i.visible=!1;$0[cs.now.id]={hidden:n,enemies:pn.splice(0)},(e=(t=cs.now).leave)==null||e.call(t)}function Oh(n){var e,i;const t=L3[n];if(cs.now&&FP(),Ae.L.length=wa.L.length=0,cs.now=t,E.zone=n,DP(t.bounds),$0[n]){for(const o of $0[n].hidden)o.visible=!0;pn.push(...$0[n].enemies),delete $0[n]}else(e=t.build)==null||e.call(t);(i=t.enter)==null||i.call(t)}const X0=46,Gv=.2,Ro=M.p.clone(),Ko=I(),hc=(n,t,e)=>I(Math.sin(e)*Math.cos(t)*n,Math.sin(t)*n,Math.cos(e)*Math.cos(t)*n);function D3(n){const t=Qt(1.35/se.aspect,1,1.75);if(E.mode==="title"||E.mode==="wake"){const e=E.mode==="wake"?st(0,2.6,E.wakeT):0,i=Math.sin(E.time*.16)*.12*(Lr?0:1),o=hc(12*W(1,t,.8),.2,Be-.35+i),s=hc(X0*t,Ef,Be),r=M.p.clone().add(I(se.aspect>1?-1.9:0,se.aspect>1?1.7:.3,0)),a=M.p.clone().add(I(ki[0]*1.2,.9,ki[1]*1.2));Ko.copy(r).lerp(a,e);const c=W(o.length(),s.length(),e),l=W(.2,Ef,e),u=W(Be-.35+i,Be,e);se.position.copy(Ko).add(hc(c,l,u)),se.fov=W(30,26,e),Ro.copy(M.p)}else if(E.mode==="play"||E.mode==="scene"&&!E.close){Ro.x=ne(Ro.x,M.p.x+M.v.x*Gv,5,n),Ro.z=ne(Ro.z,M.p.z+M.v.z*Gv,5,n),Ko.set(Ro.x+ki[0]*1.2,.9,Ro.z+ki[1]*1.2),se.position.copy(Ko).add(hc(X0*t,Ef,Be));const[e,i]=cs.now.fog??[Ph,Lh];xt.fog.near=e+X0*(t-1),xt.fog.far=i+X0*(t-1),se.fov=26}else E.mode==="open"||E.mode==="scene"?(se.position.copy($i.p),Ko.copy($i.f),se.fov=$i.fov):IP(Ko);se.lookAt(Ko),se.position.add(E.kick),E.shake>.002&&!Lr&&(se.position.x+=Math.sin(E.time*71)*E.shake*.45,se.position.y+=Math.sin(E.time*83+1)*E.shake*.45),E.shake*=Math.exp(-6.5*n),se.updateProjectionMatrix(),$l.position.copy(se.position)}function kP(n){const t=I(n.x+ki[0]*1.2,.9,n.z+ki[1]*1.2);return{f:t,p:t.clone().add(hc(X0*Qt(1.35/se.aspect,1,1.75),Ef,Be)),fov:[26,26]}}const ae={lock:2,hush:2.6,stacks:[5.8,7.3,8.8],wind:10.4,star:15,open:18.2,end:29},zP=3,Ll=8.8,C0=[[ae.wind,0],[ae.star,sa],[ae.open,sa+1],[ae.open+Ll,sa+6]],OP=n=>{let t=0;for(let e=1;e<C0.length;e++)t+=(C0[e][1]-C0[e-1][1])*st(C0[e-1][0],C0[e][0],n);return t},BP=n=>st(ae.wind,ae.wind+1.5,n)*(1-.65*st(ae.star-1,ae.star,n)+.65*st(ae.open-.5,ae.open+1.5,n))*(1-.8*st(ae.open+Ll-2,ae.open+Ll+1,n));function U3(){E.mode="sky",E.cin=0,M.st="walkto",M.v.set(0,0,0),fe("hud").classList.add("off"),fe("pad").style.display="none",Sa(),Qm(ae.lock,1.6),R3(Ko)}function N3(n){if(M.st!=="walkto"||E.cin<ae.lock+.5)return;const t=Ni.clone().sub(M.p).setY(0),e=t.length();e>.15?(M.v.copy(t.multiplyScalar(2.4/e)),M.yaw=Ai(M.yaw,Math.atan2(M.v.x,M.v.z),6,n),M.p.addScaledVector(M.v,n)):(M.v.set(0,0,0),M.yaw=Ai(M.yaw,Math.PI,3,n))}function HP(n){const t=e=>E.cin>=e&&E.cin-n<e;t(ae.lock)&&(Fe(.7),E.shake=.3),t(ae.hush)&&(e3(zP),E.halt=!0);for(const e of ae.stacks)t(e)&&ue(1.6,.9,240,.6);t(ae.end)&&(fe("end").classList.remove("off"),fe("again").disabled=!1)}function VP(){const n=st(ae.wind,ae.star,E.cin)*.45+st(ae.open,ae.open+Ll,E.cin)*.55;F3(n),Ge.glow.value=W(.12,1,st(ae.open-.5,ae.open+4,E.cin)),Ge.star.value=W(1,.15,st(ae.open+1,ae.open+Ll,E.cin)),Wl.uniforms.k.value=1-st(ae.wind,ae.star,E.cin),Yn.k.value=1-st(ae.wind+1.5,ae.star,E.cin)*.9}function F3(n){Ge.dusk.value=n,xt.fog.color.copy(Ir).lerp(VA,n),xt.fog.near=W(Ph,14,n),xt.fog.far=W(Lh,120,n),Ge.fog.value.copy(Ir).lerp(new St("#4a4138"),n),$e.color.set("#ffdcb4").lerp(new St("#7fa8ff"),n),$e.intensity=W(3.5,1.7,n),Qn.color.set("#cfc0ab").lerp(new St("#4a78d8"),n),Qn.groundColor.set("#3d3128").lerp(new St("#0a1024"),n),Qn.intensity=W(2.1,.8,n),a0.value.set("#ffcf96").lerp(new St("#7db0ff"),n),c0.value=W(.75,1.1,n),mo.uniforms.vg.value=W(1,.6,n)}function GP(n){E.cin+=n,HP(n),N3(n),E.wind=BP(E.cin),Zl(E.wind,E.cin),Ge.flow.value=OP(E.cin),Yn.w.value+=E.wind*n*8,VP(),E.cin>ae.star&&n3(n,W(.6,1,st(ae.open,ae.open+5,E.cin)))}const Ql="#4fe3b0",u0=(n=1.2)=>new on({color:new St(Ql).multiplyScalar(n)}),Do=I(.2,0,-78.3),yi=1.55,WP=1.95,$P=1.2,Wv=.75,XP=[-1,0,1].map(n=>{const t=yi+.95;return{x:Do.x-Math.sin(Be)*t+Math.cos(Be)*n,z:Do.z-Math.cos(Be)*t-Math.sin(Be)*n,r:.6}}),ln={open:!1,k:0,lit:0,going:-1,lid:null,glow:null,from:null},qP=new St(Ql);function YP(){const n=new Zt,t=Math.PI/2,e=[];n.position.copy(Do),n.rotation.y=Be,e.push(L(new He(yi+.14,.17,5,20),"#574c40",p(0,.06,0,t)));for(let c=0;c<8;c++)e.push(L(A(.3,.16,.42,.03),x.r0,p(0,.12,0,0,(c+.5)*(t/2)).multiply(p(0,0,yi+.16))));for(const c of[-1,1])e.push(L(A(.3,.3,.5,.04),x.b0,p(c*.6,.15,-yi-.3)));const i=Et(e),o=new Bt(new Pr(yi,28).rotateX(-t),new on({color:"#050403"}));o.position.y=.1;const s=new Zt;s.position.set(0,.13,-yi-.25);const r=[L(new K(yi+.05,yi+.05,.16,20),"#4a4138",p(0,0,yi+.25))];for(const c of[-.7,0,.7])r.push(L(A(.2,.1,2.5,.02),x.r1,p(c,.11,yi+.25)));r.push(L(new He(.34,.06,5,12),x.b0,p(0,.13,yi+.25,t))),s.add(Et(r)),ln.glow=u0(0);const a=[...Array(6)].map((c,l)=>{const u=new Bt(new be(.34,.12,.16),ln.glow),f=l/6*t*4+t/3;return u.position.set(Math.sin(f)*(yi+.16),.24,Math.cos(f)*(yi+.16)),u.rotation.y=f,u});n.add(i,o,s,...a),xt.add(n),ln.lid=s,Mo.mover(()=>ln.open?XP:[])}function KP(){ln.open=!0,Fe(.5),ue(.9,2.6,500);for(let n=0;n<16;n++){const t=n/16*Math.PI*2;Ae.emit({p:Do.clone().add(I(Math.sin(t)*yi,.2,Math.cos(t)*yi)),v:I(Math.sin(t)*3,1.4,Math.cos(t)*3),l:1,s0:.3,s1:1.8,a:.45,dr:2})}}function jP(n){ln.going+=n;const t=st(0,.35,ln.going);M.p.x=ln.from.x+(Do.x-ln.from.x)*t,M.p.z=ln.from.z+(Do.z-ln.from.z)*t;const e=Math.max(0,ln.going-.12);M.p.y=1.2*Math.sin(Math.min(1,ln.going/.3)*Math.PI)*.5-16*e*e}function ZP(){E.mode="scene",E.close=!1,E.scene=jP,ln.going=0,ln.from=M.p.clone(),M.st="walkto",M.v.set(0,0,0),Nh(.5),mn(M.p.clone().setY(.2),5,1.5),eo(Wv-.35,()=>fe("black").classList.remove("off")),eo(Wv+.25,()=>Oh(2))}function JP(n){ln.k=ne(ln.k,ln.open?1:0,4,n),ln.lid.rotation.x=-2.05*ln.k,ln.lit=ne(ln.lit,ln.open?$P*(.8+.2*Math.sin(E.time*3.2)):0,5,n),ln.glow.color.copy(qP).multiplyScalar(.12+ln.lit),ln.open&&E.mode==="play"&&M.st!=="dead"&&M.p.distanceTo(Do)<WP&&ZP()}const xn={wind:4.2,star:7,shut:9.4,hatch:11.6,back:13,end:14.6},c2=.75,QP=.4,tL=.012;let k3=0;const eL=sa+c2*.5,nL=n=>W(0,eL-.12,st(xn.wind,xn.star,n))+.24*st(xn.star,xn.shut,n)+(c2+2.4)*st(xn.shut-.3,xn.hatch+.4,n);function iL(){const n=[Ni.x-.7,Ni.z+4.6];return[{from:0,to:1.3,p:I(Pn.x+4.1,3.4,Pn.z+5.5),f:I(Pn.x-.3,1.7,Pn.z),fov:[40,56]},{from:ae.hush+.4,to:xn.star-.6,p:I(n[0],.65,n[1]),f:I(Ni.x+.6,5.4,Ni.z-6),fov:[46,62]},{from:xn.hatch-.9,to:xn.hatch+.2,p:I(Do.x+4.6,5.2,Do.z+9),f:I(Do.x-.2,.7,Do.z+.8),fov:[40,56]},{from:xn.back,to:xn.end,...kP(Ni)}]}function oL(){E.mode="sky",E.star=!0,E.cin=0,M.st="walkto",M.v.set(0,0,0),fe("hud").classList.add("off"),Sa(),Qm(ae.lock,1.6),Ge.slit.value=c2,k3=Ge.glow.value,Ge.glow.value=tL,R3(Ko,iL())}function sL(n){const t=e=>E.cin>=e&&E.cin-n<e;t(ae.lock)&&(Fe(.7),E.shake=.3),t(ae.hush)&&(e3(2.4),E.halt=!0),[220,330,415].forEach((e,i)=>t(xn.star+.1+i*.7)&&zt(e,3.4,.08,i?"sine":"triangle")),t(xn.shut+.4)&&ue(2.2,1.6,180,.6),t(xn.hatch)&&(KP(),gi(1),E.shake=.3)}function rL(n){E.cin+=n,sL(n),N3(n);const t=E.cin,e=st(xn.wind+1,xn.star,t)*(1-st(xn.shut,xn.hatch,t));E.wind=st(xn.wind,xn.wind+1,t)*(1-.6*st(xn.star-.8,xn.star,t))*(1-st(xn.hatch,xn.back,t)),Zl(E.wind,t),Ge.flow.value=nL(t),Yn.w.value+=E.wind*n*8,Yn.k.value=1-e*.9,F3(e*QP),t>=xn.end&&aL()}function aL(){E.mode="play",E.star=!1,E.wind=0,Zl(0,0),Ge.flow.value=Ge.slit.value=0,Ge.glow.value=k3,M.st="idle",M.v.set(0,0,0),E.atk=E.dod=0,E.cp=M.p.clone(),Ro.copy(M.p),fe("hud").classList.remove("off")}const cL=-69.5,lL=I(2.2,0,-67.5),$v=1.5,uL=1,fL=.12,hL=.9,dL=[[2.4,-79],[-.5,-77.5],[7.4,-76.5],[-1.6,-73],[7.8,-72.5]],pL=[[.8,-78.6],[7.6,-75.5],[-2,-75],[6.5,-70]],mL=[3,-77],li={st:"wait",first:[],second:[]},Vd=(n,t,e)=>{const i=dr(n,t,{sleep:!0,...e});return i.g.visible=!1,i};function gL(){li.first=dL.map(([n,t])=>Vd(n,t,{hp:$v})),li.second=[...pL.map(([n,t])=>Vd(n,t,{hp:$v})),Vd(...mL,{big:!0})]}function Xv(n){n.forEach((t,e)=>{t.g.visible=!0,t.st="rise",t.t=-e*fL}),E.shake=Math.max(E.shake,.6),zt(50,1,.5,"sawtooth",35),Fe(.5)}const Gd=n=>n.filter(t=>t.alive).length;function vL(){li.st="open",E.shake=Math.max(E.shake,.35),Fe(.6),ue(1.4,2.6,700)}function xL(){E.mode==="play"&&(li.st==="wait"&&E.got>=3&&M.p.z<cL?(li.st="first",E.cp=lL.clone(),Xv(li.first)):li.st==="first"&&Gd(li.first)<=uL?(li.st="second",Xv(li.second)):li.st==="second"&&!Gd(li.first)&&!Gd(li.second)&&(li.st="clear",eo(hL,vL)))}const Il=()=>li.st==="open",Wd="#3f8a72",$a="#574c40",$d="#241e1a",Ku="#6b3825",Dl=Vn({cut:!0,roughness:.5,emissive:Ql,emissiveIntensity:0});function _L(n){const t=[],e=(s,r,a)=>t.push(L(s,r,a,1.2)),i=Math.PI/2;e(new K(1.75,1.85,.3,8),$d,p(0,.1,-.1,0,.39)),e(new K(1.35,1.45,.3,8),$a,p(0,.35,-.1,0,.39)),e(sn(.46,1.5,12),$a,p(0,1.1,0)),e(new Mn(.74,12,8),Ku,p(0,1.95,0)),e(new K(.6,.6,.18,12),$a,p(0,1.95,.5,i)),e2(e,p(0,1.95,.5,i),.6,0,8,.05),e(new K(.17,.17,.8,8),x.b0,p(0,1.95,.6,i));for(const s of[-1,1])e(new K(.62,.62,.2,12),$a,p(s*.72,1.95,0,0,0,i)),e(sn(.44,1.7,12),Ku,p(s*1.55,1.95,0,0,0,i)),e(new K(.62,.62,.16,12),$a,p(s*2.35,1.95,0,0,0,i)),e(new Mn(.46,10,7),Ku,p(s*2.7,1.95,0)),e(Pt([s*2.7,1.95,0],[s*2.7,0,-.1],.42,12),$a),e(Pt([s*2.7,1.95,0],[s*2.2,3.2,-4],.42,12),Ku),e(Pt([s*1.4,2.3,0],[s*1.4,2.8,.1],.07,6),x.b0),e(new K(.34,.34,.16,12),x.b0,p(s*1.4,3.02,.16,i-.4)),e(new K(.27,.27,.04,12),x.s,p(s*1.4,3.05,.25,i-.4)),e(A(.04,.22,.03,.005),$d,p(s*1.4+.05,3.09,.28,-.4,0,s*.7));e(A(5.8,.24,1.3,.05),$d,p(0,.05,-.5)),Xc(e,p(0,.1,0),[[-3.4,0,.5],[-3.4,0,-1.2]]),Xc(e,p(0,.1,0),[[3.4,0,.5],[3.4,0,-1.2]]);const o=Et(t);o.position.copy(n),xt.add(o),Si(o),Mo.mesh(o)}function ML(){const n=[L(new He(.95,.12,8,24),Wd)];for(let t=0;t<5;t++)n.push(L(Pt([0,0,0],[Math.sin(t*1.257)*.95,Math.cos(t*1.257)*.95,0],.09,6,.06),Wd));return n.push(L(new K(.24,.28,.34,10),Wd,p(0,0,0,Math.PI/2))),Et(n,Dl)}const Pn=I(5,0,-79.6),Sr=new Zt;_L(Pn);Sr.add(ML());Sr.position.set(Pn.x,1.95,Pn.z+.98);xt.add(Sr);Mo.mesh(Sr);const z3=9,Ki={hp:3,spin:0,done:!1,fl:0};function yL(){Ki.hp--,Ki.spin+=6,Ki.fl=1,E.shake=.4,E.slow=.08,Fe(1.3),Gn(I(Pn.x,2,Pn.z+.9),20);for(let n=0;n<8;n++)Ae.emit({p:I(Pn.x,2,Pn.z+.6),v:hn(1.5).add(I(0,2,3)),l:1.3,s0:.3,s1:2.4,a:.6});Ki.hp<=0&&(Ki.done=!0,oL())}function wL(n){if(Ki.spin*=Math.exp(-2*n),E.mode==="sky")return SL(n);Sr.rotation.z-=Ki.spin*n,Dl.emissiveIntensity=ne(Dl.emissiveIntensity,Il()&&!Ki.done?.85+(Lr?0:.35*Math.sin(E.time*4)):0,5,n),Il()&&(ju=ne(ju,0,.8,n),Math.random()<n*z3*(1+ju*5)&&O3(1+ju*.8))}let ju=1;function O3(n){Ae.emit({p:I(Pn.x+.45,2.1,Pn.z+.3),v:I(1.6,2.6,1.4).multiplyScalar(.5+n*.7).add(hn(.3)),l:.9,s0:.15,s1:1.5*n,a:.5,dr:1.2})}let qv=0;function SL(n){Dl.emissiveIntensity=ne(Dl.emissiveIntensity,0,3,n);const t=ae.lock-E.cin;t>0?(Sr.rotation.z-=n*(2.5+5*st(0,ae.lock,t)),Math.random()<n*z3*3&&O3(1.2),qv=Sr.rotation.z):Sr.rotation.z=qv+(Lr?0:.16*Math.exp(7*t)*Math.sin(-t*34))}const Gi={},Os={x:0,y:0,on:!1},B3=.32,tu=()=>E.atk=B3,l2=()=>E.dod=B3,Ms={x:0,y:0,id:null};addEventListener("keydown",n=>{/^(Arrow|Space)/.test(n.code)&&n.target.tagName!=="BUTTON"&&n.preventDefault(),!n.repeat&&(Gi[n.code]=1,E.mode==="play"&&(["KeyJ","KeyZ","KeyX"].includes(n.code)&&(tu(),Os.on=!1),["Space","ShiftLeft","KeyK"].includes(n.code)&&l2()))});addEventListener("keyup",n=>Gi[n.code]=0);addEventListener("blur",()=>{for(const n in Gi)Gi[n]=0});fe("c").addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&(tu(),Os.on=!0,Os.x=n.clientX,Os.y=n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());matchMedia("(pointer:coarse)").matches&&(document.body.classList.add("touch"),fe("keys").innerHTML="<dt>이동</dt><dd>왼쪽 원을 끌기</dd><dt>공격, 대시</dt><dd>오른쪽 버튼</dd>");{const n=fe("stick"),t=n.firstChild,e=o=>{const s=n.getBoundingClientRect();let r=(o.clientX-s.left-64)/50,a=(o.clientY-s.top-64)/50,c=Math.hypot(r,a);c>1&&(r/=c,a/=c),Ms.x=r,Ms.y=a,t.style.transform=`translate(${r*38}px,${a*38}px)`},i=()=>{Ms.x=Ms.y=0,Ms.id=null,t.style.transform=""};n.onpointerdown=o=>{n.setPointerCapture(o.pointerId),Ms.id=o.pointerId,e(o)},n.onpointermove=o=>Ms.id===o.pointerId&&e(o),n.onpointerup=n.onpointercancel=i,fe("bA").onpointerdown=()=>{tu(),Os.on=!1},fe("bD").onpointerdown=l2}const H3=.15,bL=.13,EL=.6,TL=.3,AL=.2,RL=.35,CL=.6,PL=.5,LL=.1;let V3=0,Zc=!1;const u2=n=>{M.heat=Math.min(1,M.heat+n),Zc=M.heat>=1,V3=0},IL=()=>u2(bL),DL=()=>{u2(H3),M.power=1+RL*M.heat},UL=()=>{u2(H3),M.burst=M.heat,M.power=1+CL*M.heat,M.heat*=AL,Zc=!1};function G3(){M.st="idle",Zc&&(Zc=!1,M.st="vent",M.t=0,M.combo=0,M.heat=LL,YR())}function NL(n){M.st==="dead"&&(M.heat=0,Zc=!1),(V3+=n)>EL&&(M.heat=Qt(M.heat-TL*n,0,1)),M.heat<1&&(Zc=!1)}const FL=7,kL=26,zL=.12,OL=95,BL=[I(-.2,2.2,-.46),I(.2,2.02,-.46)],f2=new Zt;f2.add(Et([L(new K(.19,.19,.62,9),x.k2,p(0,1.55,-.42,0,0,Math.PI/2)),L(new K(.215,.215,.07,9),x.b1,p(-.2,1.55,-.42,0,0,Math.PI/2)),L(new K(.215,.215,.07,9),x.b1,p(.2,1.55,-.42,0,0,Math.PI/2)),L(sn(.06,.6,7),x.k1,p(-.2,1.92,-.46)),L(sn(.06,.42,7),x.k1,p(.2,1.83,-.46)),L(A(.3,.12,.1,.02),x.k0,p(0,1.55,-.62))],Qi));Ot.add(f2);const W3=new on({color:"#000"});for(const n of[1.525,1.575]){const t=new Bt(new be(.24,.025,.02),W3);t.position.set(0,n,-.675),f2.add(t)}let Xd=0;const HL=n=>Ot.localToWorld(BL[n].clone()),Tc=n=>I(-Math.sin(M.yaw)*n,0,-Math.cos(M.yaw)*n),w1=(n,t,e)=>Ae.emit({p:HL(n).add(hn(.05)),v:t,c:"#cf9f66",dr:2,...e});function VL(n,t){Tn.updateWorldMatrix(!0,!1);const e=UR.clone().applyMatrix4(Tn.matrixWorld);for(let i=0;i<n;i++){const o=i%2?1:-1,s=I(Math.cos(M.yaw)*o,.35,-Math.sin(M.yaw)*o).multiplyScalar(t*(.4+Math.random()*.8));Ae.emit({p:e.clone(),v:s.add(Tc(t*.35)),l:.3+Math.random()*.3,s0:.16,s1:1.1,a:.6,c:"#e0c7a2",dr:5})}}let Xa=2;function GL(){if(!Bs())return;const n=f0[M.combo-1],t=M.t-n.wind;t<0?Xa=0:(Xa===0&&t>.03||Xa===1&&t>n.swing+.05)&&(VL(Xa?8:14,Xa?6:11),Xa++)}function WL(){Ot.updateWorldMatrix(!0,!1);const n=6+Math.round(M.burst*16);for(let t=0;t<n;t++)w1(t%2,Tc(3+Math.random()*6*M.burst+1).add(hn(1.2)),{l:.45+Math.random()*.45,s0:.25,s1:1.1+M.burst,a:.55});for(let t=0;t<n;t++)wa.emit({p:M.p.clone().add(Tc(-1.6)).setY(1.3).add(hn(.2)),v:Tc(-6-Math.random()*9).add(hn(2)),l:.2+Math.random()*.25,s0:.3,s1:.05,a:2.4,c:"#ff9a3c",dr:3})}function $L(n){GL();const t=M.st==="vent";Cf.value=ne(Cf.value,M.heat,t?3.5:FL,n);const e=Cf.value;W3.color.setRGB(.05+3*e,.012+1.35*e*e,.003+.4*e*e*e),Ot.updateWorldMatrix(!0,!1);const i=t?OL*Math.max(0,1-M.t/.65):e>zL&&E.mode==="play"?kL*e*e+2:0;for(Xd+=i*n;Xd>1;Xd--){const o=Math.random()<.5?0:1;t?w1(o,Tc(1.5+Math.random()*2).add(I((o?1:-1)*Math.cos(M.yaw)*3.5,5+Math.random()*4,(o?-1:1)*Math.sin(M.yaw)*3.5)).add(hn(.8)),{l:.6+Math.random()*.6,s0:.25,s1:2,a:.6}):w1(o,Tc(.6+e).add(I(0,1.4+e*3,0)).add(hn(.3)),{l:.5+e*.6,s0:.12+e*.1,s1:.5+e*.9,a:.3+e*.3})}}const f0=[{wind:.07,swing:.09,link:.21,end:.36},{wind:.07,swing:.09,link:.21,end:.36},{wind:.13,swing:.08,link:9,end:.42}],XL=.4,qL=[1,1,2],Yv=6.5,YL=1.7,KL=1.25,jL=1.1,ZL=1.6,Kv=24,JL=.02,jv=new dM,QL=new lr(I(0,1,0),0);let S1=0,tc=5,lh=!1;const Bs=()=>M.st==="atk"&&(M.combo===3||M.rush),h2=()=>Yc[E.got].reach*(M.combo===3?1.2:1),tI=()=>M.st==="atk"&&M.combo<3&&M.t>f0[M.combo-1].link,Zv=(n,t)=>{let e=null,i=n;for(const o of pn)if(o.alive&&o.rise>.8){const s=o.p.distanceTo(M.p);s<i&&(!t||Math.cos(Math.atan2(o.p.x-M.p.x,o.p.z-M.p.z)-M.yaw)>.7)&&(i=s,e=o)}return e&&{e,d:i}};function eI(n){E.atk=0,M.rush=M.st==="dodge",M.combo=M.st==="atk"||S1>0?M.combo%3+1:1,M.st="atk",M.t=0,M.hits.clear(),lh=!1,S1=M.combo===3?0:XL;let t;if(Os.on){jv.setFromCamera(new ct(Os.x/innerWidth*2-1,1-Os.y/innerHeight*2),se);const e=I();jv.ray.intersectPlane(QL,e)&&(M.yaw=Math.atan2(e.x-M.p.x,e.z-M.p.z)),t=Zv(Yv,!0)}else n!==null&&(M.yaw=n),t=Zv(Yv),t&&(M.yaw=Math.atan2(t.e.p.x-M.p.x,t.e.p.z-M.p.z));tc=t?Qt((t.d-YL*t.e.k)*9,1,22):7,M.rush&&(tc=Math.max(tc,t?Math.min(Kv,t.d*9):Kv)),M.combo===3?(tc=Math.max(tc,11),UL()):DL()}function nI(){lh=!0,M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(tc),ue(.2,1.8,Bs()?700:1300),Bs()&&(Nh(M.combo===3?.6+M.burst*.4:.4),WL())}function iI(){const n=h2(),t=M.combo===3,e=Math.sin(M.yaw),i=Math.cos(M.yaw);for(const o of pn)if(o.alive&&o.rise>.8&&!M.hits.has(o)){const s=o.p.clone().sub(M.p).setY(0),r=s.length(),a=s.x*e+s.z*i,c=Math.abs(s.x*i-s.z*e),l=r<1.4&&a>-.3,u=o.big?.5:0;r<n+u&&(l||(t?a>0&&c<KL+u:a/r>.1))&&(M.hits.add(o),kh(o,qL[M.combo-1]*Yc[E.got].dmg*M.power*(M.rush?ZL:1),r>0?s.normalize():I(e,0,i),t||M.rush))}!Ki.done&&Il()&&!M.hits.has(Ki)&&M.p.distanceTo(Pn)<n+jL&&(M.hits.add(Ki),f3(I(Pn.x,2,Pn.z+.9),I(e,0,i),E.got,t,!Bs()),yL())}function oI(n){if(M.st!=="atk"){M.st!=="dodge"&&(S1-=n);return}const t=f0[M.combo-1];M.v.multiplyScalar(Math.exp(-(lh?9:16)*n)),!lh&&M.t>=t.wind&&nI(),M.t>t.wind+JL&&M.t<t.wind+t.swing+.05&&iI(),M.st==="atk"&&M.t>t.end&&G3()}const eu=40,sI=3.2,$3=new Xe(1,1).rotateX(-Math.PI/2),fl=new Ml(new Float32Array(eu*2).fill(1),2);$3.setAttribute("age",fl);const Jc=new xo($3,new Ie({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec2 age;varying vec2 p,v;void main(){p=uv-.5;v=age;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p,v;float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}
     float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){float q=n(p*7.+v.y*40.);float a=smoothstep(1.,.25,length(p)*2.+(q-.5)*.8);
      float hot=smoothstep(.1,0.,v.x)*smoothstep(.55,1.15,a*.8+q*.45);
      gl_FragColor=vec4(mix(vec3(.012,.009,.007),vec3(.34,.06,.008),hot),a*.85*smoothstep(1.,.45,v.x));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`}),eu);Jc.frustumCulled=!1;Jc.renderOrder=3;xt.add(Jc);const gr=new In;gr.scale.setScalar(0);gr.updateMatrix();for(let n=0;n<eu;n++)Jc.setMatrixAt(n,gr.matrix);let Zu=0;function d2(n,t,e){gr.position.set(n.x,.045,n.z),gr.rotation.y=t,gr.scale.set(e,1,e*1.5),gr.updateMatrix(),Jc.setMatrixAt(Zu,gr.matrix),Jc.instanceMatrix.needsUpdate=!0,fl.setXY(Zu,0,Math.random()),Zu=(Zu+1)%eu}function rI(n){for(let t=0;t<eu;t++)fl.setX(t,Math.min(1,fl.getX(t)+n/sI));fl.needsUpdate=!0}const na=.5,Po=30,aI=.3,X3=1.6,q3=.5,cI=.25,Ao=Po*2+1,Y3=[[1,0],[-1,0],[0,1],[0,-1]],Jv=new Map;function Qv(n,t,e,i,o,s=0){const r=Math.hypot(e-n,i-t),a=Math.ceil(r/aI);for(let c=1;c<=a;c++){const l=r-r*c/a<s?Math.min(o,q3):o;if(P3(n+(e-n)*c/a,t+(i-t)*c/a)<l)return!1}return!0}function lI(n,t,e){const i={x:n.x,z:n.z,time:e,steps:new Int16Array(Ao*Ao).fill(-1)},o=[Po*Ao+Po];i.steps[o[0]]=0;for(let s=0;s<o.length;s++){const r=o[s],a=r%Ao,c=(r-a)/Ao;for(const[l,u]of Y3){const f=a+l,h=c+u,d=h*Ao+f;if(f<0||h<0||f>=Ao||h>=Ao||i.steps[d]>=0)continue;const m=Math.hypot(f-Po,h-Po)*na<X3?q3:t;P3(i.x+(f-Po)*na,i.z+(h-Po)*na)<m||(i.steps[d]=i.steps[r]+1,o.push(d))}}return i}function uI(n,t,e,i){const o=Math.atan2(t.x-n.x,t.z-n.z);if(Qv(n.x,n.z,t.x,t.z,e*.8,X3))return o;let s=Jv.get(e);(!s||i<s.time||i-s.time>cI)&&Jv.set(e,s=lI(t,e,i));const r=(d,m)=>d<0||m<0||d>=Ao||m>=Ao?-1:s.steps[m*Ao+d];let a=Math.round((n.x-s.x)/na)+Po,c=Math.round((n.z-s.z)/na)+Po,l=null,u=1e9,f=a,h=c;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++){const _=r(a+d,c+m);_>=0&&_+Math.hypot(d,m)<u&&([u,f,h]=[_+Math.hypot(d,m),a+d,c+m])}if(u===1e9)return o;for([a,c]=[f,h];;){const d=s.x+(a-Po)*na,m=s.z+(c-Po)*na;if(l&&!Qv(n.x,n.z,d,m,e*.9))break;l=[d,m];const _=r(a,c),v=Y3.find(([g,w])=>r(a+g,c+w)>=0&&r(a+g,c+w)<_);if(!v)break;a+=v[0],c+=v[1]}return Math.atan2(l[0]-n.x,l[1]-n.z)}const fI=3,hI=.9,K3=1.35,j3=.35,tx=3.6,dI=9,ex=12,pI=2.7,mI=.9,vr=.4,Z3=.12,gI=1,Ue={e:null,t:0,n:0,atk:0,kick:0,press:null,thr:-1};function vI(n){let t=n.distanceTo(Se.p)<ex?{small:!0}:null,e=t?n.distanceTo(Se.p):ex;for(const i of zh){const o=Math.hypot(n.x-Qt(n.x,-5,-1),n.z-i.z);o<e&&(e=o,t={b:i,side:n.z>i.z?1:-1})}return t}function xI(n){const{small:t,b:e,side:i}=Ue.press;if(t){const o=n.p.clone().sub(Se.p).setY(0).normalize();return Se.p.clone().addScaledVector(o,.35).addScaledVector(to,.25)}return I(Qt(n.p.x,-5,-1),0,e.z+i*(e.y>3?.7:pI))}function _I(n){Ue.e||E.mode!=="play"||M.inv>0||M.st==="dodge"||M.st==="dead"||(Object.assign(Ue,{e:n,t:0,n:0,atk:E.atk,kick:0,thr:-1,press:vI(n.p)}),n.st="hold",n.t=0,n.glow=3,n.v.set(0,0,0),M.st="held",M.t=0,M.inv=0,M.v.set(0,0,0),E.shake=Math.max(E.shake,.35),E.slow=.08,Fe(.8),zt(130,.3,.2,"square",70),Gn(M.p.clone().setY(1.7),10),bc("mash",4))}function b1(n){const t=Ue.e;Ue.e=null,M.p.y=0,Ot.rotation.z=0,M.st==="held"&&(M.st="idle",M.t=0),t.alive&&t.st==="hold"&&(t.st=n,t.t=0),Sa()}function MI(n){const t=M.p.clone().sub(n.p).setY(0).normalize();b1("stagger"),M.inv=hI,M.v.copy(t).multiplyScalar(9),n.v.copy(t).multiplyScalar(-6),E.shake=Math.max(E.shake,.4),E.slow=.08,Fe(1.3),ue(.5,2.4,900),Gn(M.p.clone().setY(1.6),24),mn(n.p.clone().setY(2),6,2.4)}function yI(n,t){const e=xI(n),i=e.clone().sub(n.p).setY(0),o=i.length(),s=K3*n.k;n.yaw=Ai(n.yaw,Math.atan2(i.x,i.z),5,t);const r=Qt((o-s)*5,-tx,tx);n.p.x+=Math.sin(n.yaw)*r*t,n.p.z+=Math.cos(n.yaw)*r*t,n.rg.rotation.x+=r*t*2.1,Ue.press.small&&M.p.distanceTo(e)<.7&&v3()}function wI(n){return Ue.thr+=n,Ue.thr<vr?W(j3,2.2,st(0,vr,Ue.thr)):W(2.2,0,Math.min(1,(Ue.thr-vr)/Z3))}function J3(n){const t=Ue.e;if(!t)return;if(M.st!=="held"||!t.alive||t.st!=="hold"||E.mode!=="play")return b1("rest");if(Ue.t+=n,E.atk>Ue.atk&&E.atk>0&&(Ue.n++,Ue.kick=1,E.atk=0,E.shake=Math.max(E.shake,.12),Fe(1+Ue.n*.12),Gn(M.p.clone().setY(M.p.y+1.5),6)),Ue.atk=E.atk,Ue.n>=fI&&Ue.thr<vr)return MI(t);Ue.kick=ne(Ue.kick,0,9,n);let e=j3;Ue.thr>=0?e=wI(n):Ue.press&&Ue.t<dI?yI(t,n):Ue.t>mI&&(Ue.thr=0,ue(vr,1.8,600),zt(180,vr,.12,"sawtooth",420));const i=K3*t.k,o=Math.sin(E.time*34)*(.03+Ue.kick*.13);jc(t.p,.8*t.k,!0),M.p.set(t.p.x+Math.sin(t.yaw)*i,ne(M.p.y,e,Ue.thr>=vr?60:14,n),t.p.z+Math.cos(t.yaw)*i);const{x:s,z:r}=M.p;jc(M.p,.5,!0),t.p.x+=M.p.x-s,t.p.z+=M.p.z-r,M.v.set(0,0,0),M.yaw=Ai(M.yaw,t.yaw+Math.PI,10,n),Ot.rotation.z=o,Vc.forEach((a,c)=>a.rotation.x=Math.sin(E.time*13+c*Math.PI)*(.3+Ue.kick*.6)),t.b.rotation.z=o*.8,t.glow=3+Ue.kick*2,t.grip={x:.4+Ue.kick*.16,y:(M.p.y+1.35)/t.k,z:1.3,jaw:.1+Ue.kick*.3,lean:.12},Ue.thr>vr+Z3&&(b1("rest"),M.p.y=0,r2(t.p,12,gI),mn(M.p.clone().setY(.2),12,3),E.shake=Math.max(E.shake,.6),zt(70,.4,.4,"sine",32))}const Q3=n=>n.big?.72:.52,SI=n=>Q3(n)-n.t,bI=.55,EI=17,nx=1.3,TI=["act","hold"];function AI(n){const t=Qt(n.t/bI,0,1);n.g.visible=n.t>0,n.rise=0,n.g.position.set(n.p.x,ga(n.p)+EI*(1-t*t),n.p.z),n.g.rotation.y=n.yaw,!(t<1)&&(n.rise=1,n.st="chase",n.t=0,E.shake=Math.max(E.shake,n.k>1.3?.6:.28),Fh(n,I(0,0,1),.4),mn(n.p.clone().setY(.2),8,2.6),Fe(.55),zt(70,.4,.35,"sine",32))}function RI(n,t){if(!n.alive)return;if(n.up)return n.up(n,t);n.t+=t,n.flash=Math.max(0,n.flash-t*14);const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,o=n.big?3.6:2.7;if(n.st==="sleep"){n.g.position.set(n.p.x,-3.6*n.k,n.p.z),n.rise=0;return}if(n.st==="rise"&&(n.rise=Qt(n.t/1.1,0,1),Math.random()<.5&&mn(n.p.clone().setY(.2),1,1.6),n.rise>=1&&(n.st="chase",n.t=0)),n.st==="drop")return AI(n);const s=d=>n.yaw=Ai(n.yaw,Math.atan2(e.x,e.z),d,t);let r=.8,a=0;const c=M.st!=="dead"&&E.mode==="play";if(n.st==="idle")n.yaw+=Math.sin(n.t*.6)*.4*t,c&&i<9&&(n.st="chase",n.t=0,zt(300,.25,.12,"square",480));else if(n.st==="chase")n.yaw=Ai(n.yaw,uI(n.p,M.p,.8*n.k,E.time),5,t),a=n.big?4:5,r=1.3,c||(a=0),Ue.e&&i<4.5&&(a=0),c&&!Ue.e&&i<o*.86&&n.t>.3&&(n.st="wind",n.miss=!1,n.t=0,zt(220,.5,.1,"sawtooth",620));else if(n.st==="wind"){const d=Q3(n);n.t<d*.75&&s(5),r=1.4+n.t/d*5,n.t>d&&(n.st="lunge",n.t=0,n.did=!!n.miss,n.v.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(n.big?16:14),ue(.25,2.4,500))}else n.st==="lunge"?(r=5,!n.did&&n.t<.26&&i<o*.8&&(e.x*Math.sin(n.yaw)+e.z*Math.cos(n.yaw))/i>.35&&(n.did=!0,_I(n)),n.st==="lunge"&&n.t>.3&&(n.st=n.miss?"stagger":"rest",n.miss=!1,n.t=0,n.big&&(E.shake=Math.max(E.shake,.3),mn(n.p.clone().setY(.2),6,3)))):n.st==="rest"?(r=.4,n.t>(n.big?1:.95)&&(n.st="chase",n.t=0)):n.st==="stun"?(r=.2,n.t>(n.big?.22:.42)&&(n.st="chase",n.t=.1)):n.st==="stagger"?(r=.25+.6*(Math.sin(n.t*40)>0),n.t>nx&&(n.st="chase",n.t=0)):(n.st==="act"||n.st==="hold")&&(r=n.glow);TI.includes(n.st)||(n.grip=null),n.v.multiplyScalar(Math.exp(-6*t)),n.p.addScaledVector(n.v,t),a&&(n.p.x+=Math.sin(n.yaw)*a*t,n.p.z+=Math.cos(n.yaw)*a*t,n.rg.rotation.x+=a*t*2.1),n.rg.rotation.x+=Math.hypot(n.v.x,n.v.z)*t*1.5;for(const d of pn)if(d!==n&&d.alive&&d.rise>.5){const m=n.p.clone().sub(d.p),_=m.length(),v=1.25*(n.k+d.k)*.5*1.4;_<v&&_>0&&n.p.addScaledVector(m.divideScalar(_),(v-_)*.5)}jc(n.p,.8*n.k,!0),n.g.position.set(n.p.x+(n.st==="stun"?Math.sin(E.time*70)*.05:0),ga(n.p)-3.6*n.k*(1-st(0,1,n.rise)),n.p.z),n.g.rotation.y=n.yaw,p3(n,t),d3(n,t);const l=n.st==="wind"?st(0,.5,n.t):0,u=n.st==="lunge"?1:n.st==="rest"?1-st(0,.5,n.t):0,f=n.grip,h=n.st==="stagger"?1-st(.5,nx,n.t):0;n.b.rotation.x=ne(n.b.rotation.x,-l*.34+u*.5+(n.st==="stun"?-.35:0)+(a?.08:0)+(f?f.lean:0)-h*.4,16,t),n.b.rotation.z=ne(n.b.rotation.z,Math.sin(n.t*9)*.32*h,20,t),n.b.position.y=Math.sin(E.time*9+n.home.x)*.018,n.h.rotation.y=Math.sin(E.time*1.4+n.home.z)*(f?0:.18)+Math.sin(n.t*13)*.5*h;for(const d of n.arms){const m=f?I(d.s*f.x,f.y,f.z):I(d.s*W(W(.98,1.55,l),.62,u),W(W(1.05,2.1,l),1.3,u),W(W(.62,.25,l),1.65,u)),_=f?f.jaw:Math.max(l,n.st==="lunge"?1:0)*.75+h*.5;d.jaws.forEach((w,S)=>w.rotation.y=ne(w.rotation.y,(S?1:-1)*_,18,t)),d.h.lerp(m,1-Math.exp(-(u?30:10)*t));const v=I(d.s*.78,1.85,0),g=v.clone().lerp(d.h,.5).add(I(d.s*.3,.12,-.12));no(d.a,v,g),no(d.f,g,d.h),d.cl.position.copy(d.h),d.cl.rotation.set(u||f?0:.3-l,-d.s*.25,0)}n.mg.color.copy(n.tint).multiplyScalar(r),n.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5),n.mark.material.opacity=l*.4,l&&(n.mark.position.set(n.p.x,ga(n.p)+.07,n.p.z),n.mark.rotation.z=n.yaw-Math.PI/2,n.mark.scale.setScalar(o+1.1)),n.hp<n.max*.6&&Math.random()<t*9&&Ae.emit({p:n.p.clone().add(I(0,2.4*n.k,0)),v:I(.4,1.6,0),l:1.3,s0:.2,s1:1.1,a:.5,c:"#4a4037"})}const CI=38,If=.3,PI=.4,LI=.08,II=.7,E1={k:{value:0},t:{value:0}},DI=new K(.02,.085,1,8,4,!0).rotateX(-Math.PI/2).translate(0,0,-.5),UI=new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:E1,vertexShader:"uniform float t;varying float d;void main(){d=-position.z;vec3 q=position;q.xy=vec2(q.x,q.y)*(1.+.2*sin(t*120.+d*14.));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"uniform float k;varying float d;void main(){vec3 c=mix(vec3(1.5,1.25,.95),vec3(1.,.36,.07),smoothstep(0.,.45,d));gl_FragColor=vec4(c*k*smoothstep(1.,.3,d),1.);}"}),NI=[-1,1].map(n=>{const t=new Bt(DI,UI);return t.position.set(n*.2,.32,-.15),t.renderOrder=8,t.visible=!1,Ti.add(t),t}),T1=I(),FI=()=>M.cool<=0,kI=()=>M.st==="dodge"&&M.t>LI;function zI(n){E.dod=0,M.st="dodge",M.t=0,M.cool=PI,n!==null&&(M.yaw=n),M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(CI),IL(),Nh(.8);const t=M.p.clone().setY(.2),e=I(-Math.sin(M.yaw),.12,-Math.cos(M.yaw));$s(t,e,16,{sp:22,spread:.4,c:"#ffb066"});for(let i=0;i<7;i++)mn(t,1,.8,{v:e.clone().multiplyScalar(3+Math.random()*6),c:"#8a7458",s1:1.3,a:.38});FC(SI),d2(M.p,M.yaw,1.5),T1.copy(M.p)}function OI(n){const t=M.st==="dodge",e=t?st(0,.04,M.t)*(1-st(If*.6,If,M.t)):0;E1.t.value=E.time,E1.k.value=e;for(const i of NI)i.visible=e>.01,i.scale.set(1,1,.4+1.7*e);if(t){if(M.v.multiplyScalar(Math.exp(-4.6*n)),M.p.distanceTo(T1)>II&&(d2(M.p,M.yaw,.7+.5*e),T1.copy(M.p)),n>.004){const i=Math.sin(M.yaw),o=Math.cos(M.yaw);for(const s of[-.2,.2])l0({p:I(M.p.x+o*s-i*.7,.2+Math.random()*.25,M.p.z-i*s-o*.7),v:I(-i*7+(Math.random()-.5)*4,Math.random()*2,-o*7+(Math.random()-.5)*4),l:.12+Math.random()*.16,w:.06,c:"#ff9a4a",g:12});mn(M.p.clone().setY(.2),1,.5,{c:"#5e5042",s0:.25,s1:1,a:.26,l:.45})}M.t>If&&G3()}}const BI=.95,A1={c:{value:new St},k:{value:0}},ty=new K(BI,.12,1,28,1,!0);ty.translate(0,.5,0);const Es=new Bt(ty,new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:A1,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c*k*(.5-.32*y)*smoothstep(1.,.86,y),1.);}"}));Es.frustumCulled=!1;Es.renderOrder=8;Es.visible=!1;xt.add(Es);const HI=I(0,1,0);function VI(n,t,e,i){if(Es.visible=i>.01,!Es.visible)return;const o=t.clone().sub(n),s=o.length()||.01;Es.position.copy(n),Es.quaternion.setFromUnitVectors(HI,o.divideScalar(s)),Es.scale.set(1,s+.5,1),A1.c.value.set(e),A1.k.value=i}const Bh="#4c93ff",GI=()=>[wi([[-.5,.36,.3,.32],[-.18,.25,.2,.22],[.3,.37,.3,.28],[.56,.42,.2,.28]],"#33291f"),wi([[.02,.33,.34,.2],[.5,.44,.3,.26]],x.r1,ks),wi([[-.56,.42,.38,.3],[-.26,.29,.27,.2]],x.k3,ks),L(A(.62,.09,.48,.03),x.b0,p(0,-.2,0)),L(new K(.07,.09,.34,7),x.k0,p(0,.7,0)),...Gc(1,.46,.44,.2,x.k3,x.r0),...Kl([[-.3,.42,.22],[.3,.42,.22],[0,.1,.35]],.028),Ws([[-.36,.42,.05],[-.62,.3,.12],[-.6,-.1,.1],[-.72,-.35,.16]],.035,x.k0),Ws([[-.36,.4,-.04],[-.52,.15,0],[-.46,-.2,.05]],.025,x.b1),L(new K(.09,.07,.48,7),x.k2,p(.2,-.74,0,.1)),L(new Mn(.1,7,5),x.b0,p(.2,-1,0)),L(new K(.06,.08,.42,7),x.k1,p(.2,-1.2,0,.12)),L(A(.19,.13,.38,.03),x.k0,p(.2,-1.42,.05)),L(new K(.09,.07,.4,7),x.k2,p(-.2,-.7,0,-.2)),L(new K(.03,.03,.2,5),x.b1,p(-.2,-.95,.06,-.3)),L(new K(.07,.08,.5,7),x.k2,p(.56,.15,0,0,0,.18)),L(new Mn(.09,7,5),x.b0,p(.61,-.12,0)),L(new K(.06,.05,.44,7),x.k1,p(.62,-.34,.04,.15)),L(A(.13,.17,.11,.03),x.b0,p(.62,-.6,.08))],WI=1.75;function $I(){const n=new Zt,t=new Zt,e=new Zt;n.add(t,e),t.add(Et(GI()));const i=[[-1.1,.6,t],[-.45,.7,t],[.2,.9,t],[.4,.8,e]],o=Xl({open:!0,color:"#6d5946",dark:"#4a3a2c"});o.lid.visible=!1,o.g.scale.setScalar(WI),e.add(o.g),o.g.add(Et([L(A(.13,.15,.02,.008),x.r1,p(.13,.46,.2,-.75,.55,.3)),L(A(.05,.22,.03,.008),x.k0,p(-.16,.45,.17,-.7,-.6,.5))])),e.position.y=.95,xt.add(n);const s=I();return Mo.mover(()=>i.filter(([,,r])=>r===e||t.scale.z>.5).map(([r,a,c])=>(s.set(0,r,0).applyQuaternion(c.quaternion).add(c.position).applyQuaternion(n.quaternion).add(n.position),{x:s.x,z:s.z,r:a}))),{g:n,light:r=>o.lit(r*1.5*(.85+.15*Math.sin(E.time*9)*Math.sin(E.time*23))),crush:r=>{t.scale.set(W(1,1.5,r),1,W(1,.16,r)),e.rotation.set(-2.26*r,0,.3*r),e.position.set(.1*r,W(.95,2.15,r),.2*r)},eye:I(0,1.45,.4)}}function XI(n,t){const e=[];[[0,.12,0,.1,0],[.5,.3,.35,-.12,.9],[-.25,.48,.1,.16,2.1],[.25,.68,-.1,-.2,3.6]].forEach(([o,s,r,a,c],l)=>{e.push(L(A(1.35,.13,.95,.04),[x.r1,x.k3,x.r0,x.k2][l],p(o,s,r,a,c,0))),e.push(...Dh([x.k3,x.k2,"#6d5946",x.r1][l],x.k1,p(o+Math.cos(c)*.7,s+.05,r+.5,-.5+a,c,.4-a*3,1.25)))});const i=Et(e);i.position.copy(n),i.rotation.y=t,xt.add(i),Si(i),Mo.mesh(i)}const qI=.9,YI=.88,KI=9,jI=7.5,Ju=.45,ZI=.95,R1=1.65,C1=2.1,JI=.16,ey=2.1,qd=1.25,ix=1.85,ox=2.75,QI=3.3,ny=50,tD=18,eD=3.5,nD=5,sx=1.6,P1="#ffd7a0",L1="#ff5a1c",iD=new St("#ff9430"),iy=2.75,oD=.55,sD=1.35,rD=I(0,0,4),Mt={st:"wait",t:0,hit:-1,e:null,junk:null,look:-1,lit:!1,alarm:-1,beam:0},ca=new Fs(Bh,0,7,1.6),uh=n=>Math.atan2(n.x,n.z);function aD(n){eP(),XI(Se.p.clone().addScaledVector(zs,-2.3).addScaledVector(to,.9),Be+.3),Mt.e=n,Mt.junk=$I(),xt.add(ca),n.st="act",n.hp+=ny,n.p.copy(Se.p).addScaledVector(zs,iy).addScaledVector(to,.1),n.yaw=uh(zs),n.tint.set(P1),n.glow=.9,oy(0)}const rx=n=>{const t=n.clone().project(se);return Math.abs(t.x)<qI&&Math.abs(t.y)<YI};function cD(){return E.mode!=="play"?!1:M.p.distanceTo(rD)>KI&&rx(Se.p.clone().setY(2))&&rx(Mt.e.p.clone().setY(2.5))||M.p.distanceTo(Mt.e.p)<jI}function oy(n){const{e:t,junk:e}=Mt,i=st(Ju,Ju+.5,n),o=st(ZI,R1,n),s=st(R1,C1,n),r=uh(zs),a=r-Math.PI*o;t.yaw=a,t.p.copy(Se.p).addScaledVector(zs,iy-oD*s).addScaledVector(to,.1);const c=W(W(.55,2.05,i),.42,s);t.grip={x:W(.75,.42,st(.05,Ju,n)),y:c+.15,z:W(1.3,1.55,s),jaw:.7*(1-st(.1,Ju,n)),lean:W(.35,.05,i)+s*.3};const l=sD+.55*s;e.g.position.set(t.p.x+Math.sin(a)*l,c,t.p.z+Math.cos(a)*l),e.g.rotation.set(W(W(-1.15,.1,i),1.42,s),Be,Math.sin(n*7)*.09*i*(1-s),"YXZ")}const q0=n=>{Mt.junk.light(n),ca.color.set(Bh),ca.intensity=9*n,ca.position.copy(Mt.junk.g.localToWorld(Mt.junk.eye.clone())).add(I(to.x*.5,.7,to.z*.5))};function lD(){Mt.e.hp>Mt.e.max&&(Mt.e.hp=Math.max(1,Mt.e.hp-ny)),Mt.hit=0,Gn(Mt.junk.g.localToWorld(Mt.junk.eye.clone()),14,Bh,4),zt(740,ey,.1,"sine",70)}function uD(n){const{e:t}=Mt,e=Mt.hit,i=M.p.clone().sub(t.p).setY(0),o=i.length()<nD,s=o?qd+.35:ix;if(t.grip={x:.95,y:1.05,z:.6,jaw:.25,lean:e<qd?.12:0},e>qd&&(Mt.look<0&&(Mt.look=e,zt(110,.5,.12,"sawtooth",180)),t.yaw=Ai(t.yaw,uh(i),o?9:6,n)),e>s&&!Mt.lit&&Math.abs(da(t.yaw-uh(i)))<.35&&(Mt.lit=!0,Mt.alarm=e+(o?.45:ox-ix),zt(1400,.05,.12,"square",900),ue(.15,1,2400),Gn(I1(),10,Bh,2.5)),Mt.lit){const r=st(Mt.alarm-.06,Mt.alarm+.06,e);e>Mt.alarm&&e-n<=Mt.alarm&&(t.tint.set(L1),E.shake=Math.max(E.shake,.12),zt(300,.25,.14,"square",480),zt(300,.25,.14,"square",480,.3)),t.glow=W(3,5,r),r>0&&(t.grip={x:1.45,y:2,z:.5,jaw:.75,lean:-.15}),e>Mt.alarm+(QI-ox)&&(t.st="chase",t.t=0)}}const I1=()=>M.p.clone().setY(2.95);function fD(n){const t=Mt.lit&&Mt.e.p.distanceTo(M.p)<tD&&Mt.e.alive&&["act","chase"].includes(Mt.e.st)&&E.mode==="play";Mt.beam=Math.max(0,Math.min(1,Mt.beam+(t&&Mt.e.st==="act"?n*7:-n*1.6))),t||(Mt.beam=0);const e=Mt.hit>Mt.alarm,i=Mt.e.p.clone().add(I(Math.sin(Mt.e.yaw)*.35,2.75,Math.cos(Mt.e.yaw)*.35));VI(i,I1(),e?L1:P1,Mt.beam*(e?1.1:.6)),Mt.lit&&(ca.color.set(e?L1:P1),ca.intensity=Mt.beam*16,ca.position.copy(I1()).add(I(-ki[0],.4,-ki[1])))}function hD(n){const t=Se.p.clone().sub(M.p).setY(0),e=t.length();Mt.e.st!=="act"||Mt.lit||e<1||e>16||Ro.addScaledVector(t.divideScalar(e),Math.min(eD,e*.5)*4.5*n*(Mt.st==="work"?st(0,.6,Mt.t):1))}function dD(n){const t=Mt.junk.g;Mt.t+=n,t.position.y=Math.max(.35,t.position.y-Mt.t*14*n),t.rotation.x=W(t.rotation.x,1.45,1-Math.exp(-7*n)),q0(1-st(.2,sx,Mt.t)),Mt.t>sx+.1&&(Mt.st="done")}function pD(n){const t=Mt.e;if(t.st!=="act"&&t.tint.lerp(iD,1-Math.exp(-1.2*n)),Mt.st==="done"&&!Mt.beam)return;Mt.hit<0&&Mt.st!=="drop"&&t.st==="stun"&&(t.st="act",t.v.set(0,0,0));const e=t.alive&&t.st==="act";if(Mt.st==="wait")t.t=0,q0(1),e?cD()&&(Mt.st="work",Mt.t=0,Se.onHit=()=>Mt.st==="fed"&&lD(),Fe(.7),ue(.6,1.6,700),zt(120,R1,.13,"sawtooth",240),mn(Mt.junk.g.position.clone(),6,2)):Mt.st="drop";else if(Mt.st==="work")Mt.t+=n,e?(oy(Math.min(Mt.t,C1)),Mt.t>=C1&&(Mt.st="fed",v3())):(Mt.st="drop",Mt.t=0),q0(1);else if(Mt.st==="fed")if(Mt.hit<0)e&&(t.p.addScaledVector(zs,n*1.2),t.grip={x:.8,y:.9,z:1,jaw:.6,lean:.1}),q0(1);else{Mt.hit+=n,Mt.junk.crush(st(0,JI,Mt.hit)),e&&uD(n);const i=1-st(.35,ey,Mt.hit);Mt.lit?Mt.junk.light(i):q0(i*(Mt.hit<1&&Math.sin(Mt.hit*47)>.55?.35:1)),!e&&i<=0&&(Mt.st="done")}else Mt.st==="drop"&&dD(n);(Mt.st==="work"||Mt.st==="fed")&&hD(n),fD(n)}function mD(){i3(0,-5.2);const n=dr(4,-18,{drop:!0,grp:1});dr(-5,-54,{grp:2,sleep:!0}),dr(5,-56,{grp:2,sleep:!0}),dr(0,-60,{grp:2,sleep:!0}),dr(0,-57,{grp:3,sleep:!0,big:!0,drop:!0}),aD(n),gL()}function gD(){if(E.wave===0&&M.p.z<-47&&E.mode==="play"){E.wave=1,E.cp=I(-2,0,-45);for(const n of pn)n.grp===2&&(n.st="rise",n.t=-Math.abs(n.home.x)*.08)}E.wave===1&&!pn.some(n=>n.grp===2&&n.alive)&&(E.wave=2,eo(.9,()=>{for(const n of pn)n.grp===3&&(n.st="rise",n.t=0,E.shake=.6,zt(50,1,.5,"sawtooth",35))}))}function vD(){E.mode==="play"&&(E.got===0&&E.time>1&&bc("move"),M.p.z<-9.5&&bc("attack"),M.p.z<-24&&bc("dash"))}function xD(){M.hp=4,M.st="idle",M.inv=1,M.v.set(0,0,0),M.p.copy(E.cp).setY(0),Fr(),cs.now.respawn?cs.now.respawn():_D(),Ro.copy(M.p),fe("black").classList.add("off")}function _D(){for(const n of pn)n.alive&&n.st!=="sleep"&&(n.p.copy(n.home),n.hp=n.max,n.st="chase",n.t=0,n.v.set(0,0,0))}const D1=9.4;function MD(n){var f;M.t+=n,M.inv-=n,M.cool-=n,M.st!=="vent"&&(E.atk-=n,E.dod-=n);let t=(Gi.KeyD||Gi.ArrowRight?1:0)-(Gi.KeyA||Gi.ArrowLeft?1:0)+Ms.x,e=(Gi.KeyS||Gi.ArrowDown?1:0)-(Gi.KeyW||Gi.ArrowUp?1:0)+Ms.y,i=Math.hypot(t,e);i>1&&(t/=i,e/=i,i=1);const{area:o}=E,s=(o==null?void 0:o.yaw)??Be,r=o?o.bound:jc;E.mode!=="play"&&!o&&(t=e=i=0);const a=t*Math.cos(s)+e*Math.sin(s),c=-t*Math.sin(s)+e*Math.cos(s),l=M.st==="idle",u=i>.1?Math.atan2(a,c):null;if(E.mode==="play"&&(E.dod>0&&FI()&&(l||M.st==="atk")?zI(u):E.atk>0&&(l||tI()||kI())&&eI(u)),o&&(E.atk>0||E.dod>0)&&(E.atk>0&&((f=o.act)==null||f.call(o)),E.atk=E.dod=0),NL(n),OI(n),oI(n),M.st==="idle"?(M.v.x=ne(M.v.x,a*D1,18,n),M.v.z=ne(M.v.z,c*D1,18,n),u!==null&&(M.yaw=Ai(M.yaw,u,20,n))):M.st==="dodge"||M.st==="atk"||(M.st==="vent"?(M.v.multiplyScalar(Math.exp(-10*n)),M.t>PL&&(M.st="idle")):M.st==="hurt"?(M.v.multiplyScalar(Math.exp(-6*n)),M.t>.32&&(M.st="idle")):M.st==="dead"?(M.v.multiplyScalar(Math.exp(-5*n)),M.t>1.1&&M.t-n<=1.1&&fe("black").classList.remove("off"),M.t>1.8&&xD()):M.v.multiplyScalar(Math.exp(-8*n))),M.st!=="walkto"&&(M.p.addScaledVector(M.v,n),r(M.p,.5)),M.st!=="dodge"){for(const h of pn)if(h.alive&&h.rise>.5){const d=M.p.clone().sub(h.p).setY(0),m=d.length(),_=1.05*h.k+.1;m<_&&m>0&&(M.p.addScaledVector(d.divideScalar(m),_-m),jc(M.p,.5))}}}const yD=55,wD=13,SD=60,bD=.32,Df=[1.85,.12],Yd=[1.75,-2.75],ED=[{from:[.55,-1.75],to:[1.95,.75],rest:[1.8,.4]},{from:[.7,1.5],to:[1.75,-.95],rest:[1.75,-.4]}],TD=new Hn,AD=I(),RD=new $n,ax=g1.clone().setX(-g1.x),Qu=[...Df];let Kd=0,P0=0,jd=0;const Li=(n,t,e,i,o,s,r,a)=>{n.position.lerp(AD.set(t,e,i),a),n.quaternion.slerp(TD.setFromEuler(RD.set(o,s,r,"YXZ")),a)},cx=(n,t,e,i,o)=>{const s=e.clone().lerp(i,.5).add(I(o*.12,-.08,-.16));no(n,e,s),no(t,s,i)};function nu(){cx(XM,qM,g1,fi.position,1),cx(Zm,Jm,ax,is.position,-1),no(YM,ax,Tn.position)}function CD(n,{run:t,dr:e,vt:i,act:o,thrust:s,wind:r,hit:a,rec:c,lean:l}){const u=-Math.cos(M.walk),f=1-Math.exp(-(o?45:14)*n),h=1-Math.exp(-(a||s&&M.rush?400:o?70:e?120:13)*n),d=Math.sin(E.time*2)*.015;if(M.down>.4?Li(fi,.5,1.12,.42,1,0,0,f):s?Li(fi,.6,W(1.35,1.5,a),W(.45,-.5,a),1.2,0,0,f):o?Li(fi,.72,1.5,W(.1,-.35,a),.6,0,-.6,f):i?Li(fi,.42,1.02,.5,1.2,0,0,f):e?Li(fi,.62,1.35,-.5,.6,0,0,f):Li(fi,.54-.08*t,1.08+.3*t+d,.08-u*.5*t,.3+t,0,-.1,f),M.down>.4?Li(is,-.5,1.12,.42,1,0,0,f):Li(is,-.54+.08*t,1.08+.3*t+d,.08+u*.5*t,.3+t,0,.1,f),s)Li(Tn,W(-.5,-.16,a),1.42,W(-.75*r,.5,a),1.54-l,-Ot.rotation.y,0,h);else if(o){const{from:_,to:v,rest:g}=ED[M.combo-1];Qu.forEach((y,H)=>{Qu[H]=a?W(W(_[H],v[H],a),g[H],c):ne(y,_[H],SD,n)});const[w,S]=Qu;Li(Tn,Math.sin(S)*.5-.16,W(1.42,1.72,r*(1-a)),Math.cos(S)*.5,w-l*Math.cos(S),S,0,h)}else i?Li(Tn,-.62,1.4,.3,2.05,0,0,h):M.down>.4?Li(Tn,-.68,1.3,.1,1.72,.25,0,h):e?Li(Tn,-.6,1.5,-.25,2.3,-2.95,0,h):Li(Tn,-.66,1.4+d,W(.12,-.2,t)+u*.12*t,W(Df[0],Yd[0],t)+d*2,W(Df[1],Yd[1],t)+u*.1*t,0,h);(!o||s)&&Df.forEach((_,v)=>Qu[v]=o?[1.54,0][v]:W(_,Yd[v],t));const m=o?st(o.wind+o.swing+.07,o.end,M.t):1;jd=s?a?Math.min(1,a*1.12)*(1-m):-.12*r:ne(jd,0,16,n),o&&!s?P0=bD:P0=s?0:P0-n,Kd=ne(Kd,P0>0?1:0,P0>0?yD:wD,n),GM(jd,Qt(Kd,0,1)),nu()}const h0=Ot.scale.x,qa=cl*h0,Wr=$m*h0,lx=TR*h0,PD=.25*h0,LD=.14*h0,dc=WM*h0,ec=1.25,ux=[2.6,1.25],fx=[.16,.5],ID=.45,DD=[[-1.4,.25],[-1.55,.7]],sy=[-1,1].map(n=>({x:n*.24,y:0,z:0,p:0})),pc={y:dc,z:0},p2=n=>W(ux[0],ux[1],n);function UD(n,t){const e=(n/(Math.PI*2)%1+1)%1,i=ec*p2(t)/(Math.PI*2),o=ec*(.5-.08*t);if(e<i){const r=e/i;return{z:o-ec*r,y:0,p:r<.2?-.3*(1-r/.2):.75*st(.55,1,r)}}const s=(e-i)/(1-i);return{z:o-ec+ec*st(.05,.95,s),y:W(fx[0],fx[1],t)*Math.sin(Math.PI*s**.75),p:W(.75+.35*t,-.3,st(.1,.95,s))}}function ND(n){const{run:t,act:e,thrust:i,wind:o,hit:s,sd:r,dr:a,vt:c,rec:l}=n,u=(d,m,_=0,v=0)=>({x:d,y:_,z:m,p:v});if(i)return{f:[u(-.26,W(-.3,-.62,s),0,.6*s),u(.24,W(.12,.72,s),.16*o*(1-s))],y:W(W(dc,1.03,o),W(.93,1.06,l),s),z:W(-.2*o,W(.17,.08,l),s),rate:45};if(e){const d=u(0,W(.1,.5,s),.12*o*(1-s)),m=u(0,W(-.18,-.42,s),0,.45*s),_=r>0?[d,m]:[m,d];return _[0].x=-.29,_[1].x=.29,{f:_,y:W(W(dc,1.14,o),W(1.05,1.15,l),s),z:W(-.1*o,W(.12,.05,l),s),rate:45}}if(a)return{f:[u(-.2,-.85,.3,1),u(.2,-.6,.42,1.1)],y:.98,z:.1,rate:40};if(c)return{f:[u(-.38,.16),u(.38,-.12)],y:1,z:-.06,rate:20};if(M.st==="hurt")return{f:[u(-.28,-.42,0,.35),u(.28,.2,0,-.3)],y:1.12,z:-.16,rate:30};if(M.st==="held")return{f:[u(-.2,.05,0,.6),u(.2,-.1,0,.7)],y:dc,z:0,rate:16};const f=st(0,.2,t),h=ec*p2(t)/2;return{f:[0,1].map(d=>{const m=d?1:-1,_=UD(M.walk+d*Math.PI,t);return u(m*W(.24,.15,f),W(d?-.1:.08,_.z,f),_.y*f,_.p*f)}),y:W(dc-.045,1.13-.07*Math.cos(2*M.walk-h)*t,f)+n.breathe,z:0,rate:t>.05?60:15,walking:f>.5}}const L0=new Hn,hx=new Hn,tf=new Hn,dx=new Hn,FD=new $n,Zd=I(1,0,0),Jd=I(0,1,0),kD=I(0,0,1),Qd=I(),ir=I();function Hh(){const n=Math.min(1,M.down);Ot.position.copy(Qd.set(0,-dc,0).applyQuaternion(Ot.quaternion)),Ot.position.y=(Ot.position.y+pc.y)*(1-n)-M.down*1.05,Ot.position.z=(Ot.position.z+pc.z)*(1-n),Ot.position.x*=1-n,Ot.updateMatrix(),hx.copy(Ot.quaternion).invert(),sy.forEach((t,e)=>{const i=e?1:-1,o=i*.16;Qd.copy(Vc[e].position).applyMatrix4(Ot.matrix);const s=t.p>0?PD:-LD,r=Math.cos(t.p),a=Math.sin(t.p);ir.set(t.x,t.y+lx*r+s*a,t.z+s-s*r+lx*a).sub(Qd),ir.applyAxisAngle(Jd,-o);const c=Qt(ir.length(),Math.abs(qa-Wr)+.02,(qa+Wr)*.999),l=Math.acos(Qt((c*c-qa*qa-Wr*Wr)/(2*qa*Wr),-1,1)),u=Math.atan2(ir.x,-ir.y),f=Math.atan2(-ir.z,Math.hypot(ir.x,ir.y))-Math.atan2(Wr*Math.sin(l),qa+Wr*Math.cos(l));tf.setFromAxisAngle(Jd,o).multiply(L0.setFromAxisAngle(kD,u)).multiply(L0.setFromAxisAngle(Zd,f));const[h,d]=DD[e];Vc[e].quaternion.copy(hx).multiply(tf).slerp(dx.setFromEuler(FD.set(h,0,i*.05)),n),ql[e].rotation.set(W(l,d,n),0,0),tf.multiply(L0.setFromAxisAngle(Zd,l)).invert(),v1[e].quaternion.copy(tf.multiply(L0.setFromAxisAngle(Jd,o)).multiply(dx.setFromAxisAngle(Zd,t.p))),v1[e].quaternion.slerp(L0.identity(),n)})}function zD(n,t){const e=ND(t),i=1-Math.exp(-e.rate*n);e.f.forEach((o,s)=>{const r=sy[s],a=Math.hypot(o.x-r.x,o.z-r.z);r.x+=(o.x-r.x)*i,r.z+=(o.z-r.z)*i,r.p+=(o.p-r.p)*i;const c=e.walking?o.y:Math.max(o.y,Math.min(.15,a*ID));r.y=Math.max(0,ne(r.y,c,Math.max(e.rate,30),n))}),pc.y=ne(pc.y,e.y,Math.max(e.rate,18),n),pc.z=ne(pc.z,e.z,Math.max(e.rate,18),n),Hh()}const px=.55,OD=I();function BD(n,t){const e=da(Be-M.yaw),i=E.mode==="play"||E.mode==="wake",o=i&&Math.abs(e)<2.2?Qt(e,-px,px):0,s=i?Math.max(0,Math.cos(e)):0;M.head=Ai(M.head,E.mode==="sky"?.7:o,E.mode==="sky"?2:10,n),On.rotation.y=M.head-Ot.rotation.y*.8,On.rotation.x=ne(On.rotation.x,M.down*.55-s*.3-(E.mode==="sky"?.6:0)-Ot.rotation.x*.6,9,n),On.rotation.z=Math.sin(E.time*1.3)*.03+M.down*.2,as.openTo(1+Math.sin(M.walk*2)*.05*t-.25*Math.min(1,M.down)),HR(1-.75*Math.min(1,M.down)),BR.off.value.set(Math.sin(M.p.x*.09)*.2+Math.sin(M.head)*.08,Math.sin(M.p.z*.09)*.2),Ot.updateWorldMatrix(!0,!1),yo.position.copy(OD.set(0,2.3,.75).applyMatrix4(Ot.matrixWorld))}function ry(n){const t=Math.hypot(M.v.x,M.v.z),e=M.st==="idle"||M.st==="walkto"?Qt(t/D1,0,1):0,i=M.walk;M.walk+=t*n*p2(e),e>.3&&Math.floor(i/Math.PI)!==Math.floor(M.walk/Math.PI)&&(ue(.07,.9,420,2),zt(150,.06,.05,"triangle",90),e>.8&&mn(M.p.clone().setY(.1),1,.5,{a:.2,s1:.9})),Ti.position.copy(M.p),Ti.rotation.y=M.yaw,M.down=ne(M.down,M.st==="sleep"?1:M.st==="dead"?1.25:0,M.st==="sleep"?20:3.2,n);const o=M.st==="atk"?f0[M.combo-1]:null,s=Bs(),r={run:e,act:o,thrust:s,dr:M.st==="dodge"?Math.sin(Math.sqrt(Qt(M.t/If,0,1))*Math.PI):0,vt:M.st==="vent"?1:0,wind:o?1-(1-Qt(M.t/o.wind,0,1))**2:0,hit:o?1-(1-Qt((M.t-o.wind)/o.swing,0,1))**3:0,rec:o?st(o.wind+o.swing+.05,o.end+.04,M.t):0,sd:M.combo%2?-1:1,lean:0,breathe:Math.sin(E.time*2)*.012},{dr:a,vt:c,wind:l,hit:u,sd:f,rec:h}=r;r.lean=o?(s?W(-.2*l,.5,u):W(-.16*l,.4,u))*(1-.5*h):0,Ot.rotation.x=ne(Ot.rotation.x,e*.34+a*.95+c*.5-M.down*.1+(M.st==="hurt"?-.45:0)+r.lean,o?40:a?26:14,n),o&&!u?Ot.rotation.y=ne(Ot.rotation.y,s?-.85:f,s?30:60,n):s?Ot.rotation.y=W(-.85,.55,u)*(1-.45*h):o?Ot.rotation.y=W(1,-.5,u)*f*(1-.4*h):Ot.rotation.y=ne(Ot.rotation.y,-Math.cos(M.walk)*.2*e,14,n),Ot.rotation.z=c*Math.sin(E.time*75)*.025*(1-M.t),jm.rotation.x=Math.sin(M.walk*2)*.02*e,zD(n,r),BD(n,e),CD(n,r),Ti.visible=!(M.inv>0&&M.st!=="hurt"&&M.st!=="dead"&&Math.sin(E.time*40)>.3)}const HD=.24,nc={k:{value:0},a:{value:0},dir:{value:1},lv:{value:0}},ay=(n,t)=>{const e=new Bt(n,new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:nc,vertexShader:"varying vec3 p;varying vec2 w;void main(){p=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;varying vec2 w;uniform float k,a,dir,lv;"+t}));return e.visible=!1,e.renderOrder=9,e.position.y=1.45,Ti.add(e),e},cy=`float h(float x){return fract(sin(x*127.1)*43758.5);}
 vec3 ramp(float d){float q=clamp(lv/3.,0.,1.);
  vec3 deep=mix(vec3(.95,.07,.01),vec3(.03,.06,.95),smoothstep(0.,.4,q)),
   mid=mix(vec3(1.1,.34,.02),vec3(.05,.34,1.15),smoothstep(.2,.8,q)),
   core=mix(vec3(1.1,.95,.66),vec3(.72,.92,1.15),q);
  return d<.3?deep*(.5+d*1.6):d<.72?mix(deep,mid,(d-.3)/.2>1.?1.:(d-.3)/.2):mix(mid,core,smoothstep(.72,.84,d));}`,tp=ay(new r0(.3,1.08,96,6).rotateX(-Math.PI/2),`${cy}
   void main(){float r=length(p.xz),an=atan(p.x,p.z)*dir,b=(mix(-2.1,1.75,k)-an)/2.9;
   if(b<0.||b>1.)discard;
   if(r>1.){float e=1.045-abs(b-.25)*.05;if(abs(r-e)>.011*a||b>.62||h(floor(an*9.))<b*.9)discard;gl_FragColor=vec4(ramp(.55),1.);return;}
   float th=.6*a*smoothstep(0.,.1,b)*pow(1.-b,1.15),d=(r-(.985-th))/max(th,.001);
   if(d<0.||r>.985)discard;
   float line=floor(r*34.),cut=h(line);
   if(d<.8&&b>.18+cut*.75+.25*d)discard;
   if(d<.45&&h(line+7.)<.3)discard;
   gl_FragColor=vec4(ramp(d)*(1.-.35*b),1.);}`),VD=.7,mx=new Xe(2,1,1,1).rotateX(Math.PI/2).translate(0,0,.5),U1=ay(ya([mx,mx.clone().rotateZ(Math.PI/2)]),`const float TIP=${VD};${cy}
   void main(){float v=p.z,x=(w.x-.5)*2.,s=abs(x);if(v>k||v<TIP*.38)discard;
   float wd=a*(v<TIP?.3+.26*smoothstep(TIP*.3,TIP,v):.56*pow(max((1.-v)/(1.-TIP),0.),1.3)),d=1.-s/max(wd,.001);
   if(d<0.||(v<TIP&&d>.62-.3*(v/TIP)))discard;
   float line=floor(x*20.);
   if(v<TIP*(.4+.5*h(line))||(d<.4&&h(line+3.)<.3))discard;
   gl_FragColor=vec4(ramp(v<TIP?d*1.1:.3+d*.62)*.75,1.);}`);U1.material.depthTest=!1;function GD(){const n=M.st==="atk",t=n&&f0[M.combo-1],e=n?M.t-t.wind:-1;if(tp.visible=e>0&&!Bs(),U1.visible=e>0&&Bs(),e<=0)return;nc.k.value=1-(1-Qt(e/t.swing,0,1))**(Bs()?4:2),nc.a.value=(1-st(t.swing,t.swing+.13,e))*Yc[E.got].slash,nc.dir.value=M.combo%2?1:-1,nc.lv.value=E.got,tp.rotation.z=HD*-nc.dir.value;const i=h2();tp.scale.setScalar(i+.2);const o=(.95+E.got*.16)*(1+M.burst*.3);U1.scale.set(o,o,i+.7)}const ly="#6e3020",hl="#3d2418",uy={from:-2,to:2},WD=I(0,1.16,0),$D=.95,XD=.35,fy=Vn({side:Te,roughness:.95,metalness:0,fine:.35,lift:Ma}),qD=Et([L(Jn([[1,.19,.17,.17],[1.2,.27,.24,.22],[1.6,.32,.27,.24],[1.86,.29,.2,.21],[2,.15,.11,.13]]),Gs),L(new K(.15,.2,.12,8),po,p(0,2.03,0)),L(new K(.095,.095,.2,8),x.k2,p(.35,1.86,0,0,0,Math.PI/2)),L(new Mn(.115,8,6),Gs,p(.43,1.86,0)),...wR(hl)],Qi),hy=Et([L(new Mn(.115,8,6),Gs,p(-.43,1.86,0))],Qi),YD=Et([Nr(L(Jn([[1.12,.29,.29,.1],[1.4,.31,.31,.1],[1.72,.24,.29,.1]],uy),ly,null,0,.03),(n,t)=>t>1.71?.4:0),...[-1,1].map(n=>L(A(.055,.42,.025,.008),hl,p(n*.17,1.86,.17,-.62,0,n*.1))),L(new He(.29,.032,5,12),hl,p(0,1.17,0,Math.PI/2,0,0,I(1,.86,1))),L(A(.2,.15,.03,.012),hl,p(0,1.5,.3))],fy),Vh=new Zt;Vh.position.copy(WD);Vh.add(Et([L(Jn([[-.64,.35,.33,.06],[-.3,.33,.32,.08],[0,.29,.28,.1]],uy),ly,null,0,.03),L(A(.2,.2,.03,.012),hl,p(.13,-.24,.25,0,.6))],fy));const dy=new Zt;dy.add(YD,Vh);const iu=new Zt;iu.add(qD,hy,dy);iu.visible=!1;Ot.add(iu);const ef=I();let ep=0;function KD(){if(!iu.visible)return;let n=0;Vc.forEach((t,e)=>{ql[e].getWorldPosition(ef),Ot.worldToLocal(ef).sub(t.position),n=Math.max(n,Math.atan2(ef.z,-ef.y))}),ep+=(Math.min(1.5,n*$D)-ep)*XD,Vh.rotation.x=-ep}const jD=5,ZD=.2,JD=.12,QD=4,gx=I(),Ya=I(),Go=I();function py({pins:n,rows:t,seg:e,flare:i=0,push:o,drag:s=.95,wind:r=1,material:a}){const c=n.length,l=[];for(let P=0;P<t;P++)for(let U=0;U<c;U++)l.push({p:I(0,0,0),q:I(),r:P,c:U});const u=(P,U)=>l[P*c+U],f=[];for(let P=1;P<t;P++)for(let U=0;U<c;U++)f.push([u(P-1,U),u(P,U),e(P,U),P===1?0:.5]),U&&f.push([u(P,U-1),u(P,U),n[U].distanceTo(n[U-1])*(1+i*P/t),.5]);const h=new tn;h.setAttribute("position",new Bn(new Float32Array(l.length*3),3));const d=l.flatMap(P=>[P.c/(c-1),P.r/(t-1)]);h.setAttribute("uv",new re(d,2));const m=[];for(let P=0;P+1<t;P++)for(let U=0;U+1<c;U++){const F=P*c+U;m.push(F,F+c,F+1,F+1,F+c,F+c+1)}h.setIndex(m);const _=new Bt(h,a);_.frustumCulled=!1,_.castShadow=_.receiveShadow=!0,xt.add(_);const v=()=>n.forEach((P,U)=>u(0,U).p.copy(P).applyMatrix4(Ot.matrixWorld));function g(){for(const P of l)if(P.r){const U=u(P.r-1,P.c);P.p.copy(U.p).addScaledVector(Go,.05),P.p.y-=e(P.r,P.c),P.p.y<.08&&(P.p.y=.08,P.p.addScaledVector(Go,e(P.r,P.c))),P.q.copy(P.p)}}let w=!0,S=!0;function y(P){P&&!S&&(w=!0),S=P,_.visible=P&&Ti.visible}function H(P){if(!S)return;Ot.updateWorldMatrix(!0,!1),Go.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),gx.copy(n[0]).applyMatrix4(Ot.matrixWorld);const U=w||gx.distanceTo(u(0,0).p)>QD;w=!1,v(),U&&g();const F=Math.min(P,.033),R=F*F*2,b=1+Math.sin(E.time*1.7)*.7,k=Math.hypot(M.v.x,M.v.z);for(const j of l){if(!j.r)continue;Ya.copy(j.p).sub(j.q).multiplyScalar(F?s:0),j.q.copy(j.p);const X=Math.sin(E.time*6-j.r*.9+j.c*.7)*(1.4+k*.5);j.p.add(Ya),j.p.x+=((1.6*b+X*.5)*r+Go.x*(2+k*.5)-Go.z*X)*R,j.p.z+=(.7*r+Go.z*(2+k*.5)+Go.x*X)*R,j.p.y+=(-9+k*.35+X*.5)*R}let O=-1/0,B=-1/0;for(let j=0;j<c;j++){const{p:X}=u(0,j);O=Math.max(O,X.y+ZD),B=Math.max(B,JD-X.dot(Go))}for(let j=0;j<jD;j++){for(const[X,at,J,ut]of f){Ya.copy(at.p).sub(X.p);const ht=Ya.length()||.001,wt=(J-ht)/ht;at.p.addScaledVector(Ya,wt*(1-ut)),ut&&X.p.addScaledVector(Ya,-wt*ut)}for(const X of l){if(!X.r)continue;X.p.y=Math.max(.08,Math.min(O,X.p.y));const at=-X.p.dot(Go)-B;at>0&&X.p.addScaledVector(Go,at);const J=X.p.x-M.p.x,ut=X.p.z-M.p.z,ht=Math.hypot(J,ut);ht<o[1]&&ht>0&&X.p.y<o[0]+Ot.position.y&&(X.p.x=M.p.x+J/ht*o[1],X.p.z=M.p.z+ut/ht*o[1])}v()}const{array:G}=h.attributes.position;l.forEach((j,X)=>j.p.toArray(G,X*3)),h.attributes.position.needsUpdate=!0,_.visible=Ti.visible}return{up:H,show:y,pins:n}}const my="#d9c08e",tU=172;for(let n=0;n<tU;n++)We();const gy=(n,t)=>{const e=new _a({color:n,roughness:.95,side:Te,flatShading:!0});return e.onBeforeCompile=i=>{i.uniforms.uLift=Ma,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uvs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uvs=uv;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 uvs;uniform float uLift;
        float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4371.5);}
        float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        float line(float x,float at,float w){return 1.-smoothstep(w*.5,w,abs(x-at));}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 c=diffuseColor.rgb;${t}diffuseColor.rgb=c;}`).replace("#include <opaque_fragment>",`outgoingLight+=uLift*diffuseColor.rgb*${l1}*(.45+.5*saturate(normal.y));
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t,e},eU=`float n=soft(uvs*vec2(9.,13.)),b=soft(uvs*vec2(2.5,3.)+3.);
  c*=mix(.72,1.3,b*.7+n*.3);
  c=mix(c,c*.36,smoothstep(.68,1.,uvs.y+(n-.5)*.3));
  float st=step(.42,fract(uvs.y*26.));
  c=mix(c,vec3(.27,.13,.07),(line(uvs.x,.075,.012)+line(uvs.x,.925,.012))*st*.7);
  float pa=step(.36,uvs.x)*step(uvs.x,.68)*step(.34,uvs.y)*step(uvs.y,.62);
  c=mix(c,c*.62,pa);
  float pe=max(max(line(uvs.x,.36,.012),line(uvs.x,.68,.012))*step(.34,uvs.y)*step(uvs.y,.62),max(line(uvs.y,.34,.012),line(uvs.y,.62,.012))*step(.36,uvs.x)*step(uvs.x,.68));
  c=mix(c,vec3(.27,.13,.07),pe*step(.4,fract((uvs.x+uvs.y)*30.))*.75);`,nU=`float n=soft(uvs*vec2(5.,40.));
  c*=mix(.8,1.1,n);
  c*=1.-.12*step(.8,fract(uvs.y*7.));
  c=mix(c,c*vec3(.5,.42,.36),smoothstep(.6,1.,uvs.y));`;Ot.add(Et([Rv(.19,.075,my,p(0,2.05,0,Math.PI/2+.14,0,0)),Rv(.16,.055,"#b99f70",p(.01,2.13,0,Math.PI/2-.1,.12,0),2)],Vn({side:Te,roughness:.95,metalness:0,lift:Ma})));const vy=py({pins:[I(-.22,2.14,-.14),I(-.1,2,-.25)],rows:12,seg:()=>.24,flare:1.1,push:[2.2,.48],drag:.955,material:gy(my,nU)}),iU=[.8,1.05,.86,1.12,.84,1.06,.72],ou=py({pins:[I(-.1,2,-.23),I(.06,2.04,-.26),I(.24,2.05,-.27),I(.4,2.05,-.23),I(.55,2.02,-.14),I(.63,1.98,0),I(.6,1.95,.15)],rows:8,seg:(n,t)=>.25*(n>5?iU[t]**3:1),flare:.9,push:[2.2,.56],drag:.95,wind:.7,material:gy("#7d3022",eU)});function oU(n){vy.up(n),ou.up(n),KD()}const sU=520,rU=14,aU=41,N1="#1b1612",cU=[[3,-17,7.2],[0,-53,9.6],[3,-74,6.4]],lU=[[0,-53,1.5],[3,-17,1.1],[3,-73.5,1.1],[-.6,1.2,.7]];function uU(){const n=V0-.07,t=n/2;for(const{x:e,z:i,c:o,k:s}of TM){const r=ei("floor",i,p(e,0,i));if(s<.3){r(A(n,.05,n,.01),N1,p(0,-.09,0));for(const a of[-1,1])r(A(.16,.12,n,.02),x.k2,p(a*(t-.08),-.04,0)),r(A(n,.12,.16,.02),x.k2,p(0,-.04,a*(t-.08)));for(let a=-3;a<=3;a++)r(A(.1,.08,n-.2,.01),x.k3,p(a*.27,-.04,0))}else{const a=V(-.4,.4),c=ee([0,Math.PI/2]);for(const[l,u]of[[-t,a-.05],[a+.05,t]])r(A(u-l,.12,n,.03),o,p(0,-.08+V(-.03,.02),0,0,c).multiply(p((l+u)/2,0,0,V(-.03,.03),V(-.04,.04),V(-.03,.03))))}}}function fU(){for(let n=0,t=0;n<900&&t<rU;n++){const e=V(-11,13),i=V(-80,9),o=dn(e,i);if(!(o>-.6||o<-4&&We()<.7)){t++,C6(e,i,V(.4,1.1)*(o<-4?.7:1));for(let s=0;s<aU;s++)We()}}}function hU(){for(const[n,t,e]of lU){nn("floor",t,L(new K(e,e,.05,20),N1,p(n,.02,t))),nn("floor",t,L(Om(e+.18,e-.04,.1,10),x.k2,p(n,.03,t,Math.PI/2)));for(let i=-e+.2;i<e-.1;i+=.24){const o=2*Math.sqrt(e*e-i*i)-.08;nn("floor",t,L(A(.1,.07,o,.01),x.k3,p(n+i,.035,t)))}}for(const[n,t,e]of cU){const i=Math.round(e*6.283/1.5);for(let o=0;o<i;o++){const s=o/i*6.283,r=n+Math.cos(s)*e,a=t+Math.sin(s)*e;if(dn(r,a)<-1.6||We()<.3)continue;const c=p(r,.012,a,0,-s);nn("floor",a,L(A(.5,.05,1.36,.01),N1,c));for(let l=-2;l<=2;l++)nn("floor",a,L(A(.52,.06,.09,.01),x.k2,c.clone().multiply(p(0,.012,l*.27))))}}}function dU(){const n=[2.3,11],t=[4.6,-9.5],e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=Math.atan2(t[0]-n[0],t[1]-n[1]),o=(s,r,a)=>p(n[0]+(t[0]-n[0])*s/e,a,n[1]+(t[1]-n[1])*s/e,0,i).multiply(p(r,0,0));for(let s=.4;s<e;s+=.95){const r=o(s,V(-.05,.05),.02);We()<.9&&nn("floor",r.elements[14],L(A(2,.07,.3,.02),ee(["#33291f","#3b2d22"]),r.multiply(p(0,0,0,0,V(-.05,.05)))))}for(const s of[-.66,.66])for(let r=1.2;r<e;r+=2.4){const a=r>e-3?.12:0,c=o(r,s,.09+a*.3).multiply(p(0,0,0,-a,a*s));nn("floor",c.elements[14],L(A(.1,.11,2.36,.02),x.k3,c))}}function pU(){for(let n=0;n<sU;n++){const t=V(-13,15),e=V(-84,13),i=dn(t,e);if(i<-1.5||i>.9||We()>(i+1.6)/1.8)continue;const o=We(),s=V(.7,1.3),r=p(t,.06,e,V(-.25,.25),V(0,6.3),V(-.25,.25),s);let a;o<.4?a=A(V(.15,.5),.05,V(.15,.4),.01):o<.6?a=new K(.09,.09,.09,6):o<.75?a=Om(.2,.12,.08,5).rotateX(Math.PI/2):o<.9?a=sn(.07,V(.4,.9),5).rotateX(Math.PI/2):a=Pt([-.4,0,0],[.4,.06,0],.035),nn("floor",e,L(a,ee([x.k1,x.k2,x.k3,x.r1,x.r2,x.b0]),r))}}function mU(){uU(),fU(),hU(),dU(),pU()}const np=1.9,vx=.3,gU=.13,vU=.5,ip=[5,-79.6,2.2];function xU(){const n=[];let[t,e]=rs(14,4,vx);const i=t,o=e;for(let s=0;s<400;s++){const a=dn(t+.05,e)-dn(t-.05,e),c=dn(t,e+.05)-dn(t,e-.05),l=Math.hypot(a,c)||1,[u,f]=rs(t+c/l*np,e-a/l*np,vx);if(n.push({x:(t+u)/2,z:(e+f)/2,yaw:Math.atan2(u-t,f-e),l:Math.hypot(u-t,f-e),n:[a/l,c/l]}),[t,e]=[u,f],s>5&&Math.hypot(t-i,e-o)<np*.8)break}return n}function _U(){for(const{x:n,z:t,yaw:e,l:i,n:o}of xU()){const s=El(n,t),r=Vl(n,t),a="#"+Bm(s.tile[0],EM(.1)*1.08);if(Math.hypot(n-ip[0],t-ip[1])<ip[2])continue;const c=We()<.14;if(We()>gU){const l=ei("floor",t,p(n,0,t,0,e+(c?V(-.12,.12):0),c?V(-.14,.14):0));l(A(.52,.42,i-.06,.07),a,p(0,.03,0)),l(A(.3,.05,.1,.02),"#1c1714",p(0,.245,i*.28))}if(r>.75&&kc(n*.11+7,t*.11)>vU&&qe(n+o[0],t+o[1])<2){const u=ei("tall",t,p(n+o[0]*.55,0,t+o[1]*.55,0,e)),f=ee(s.big);u(A(.2,1.25,i+.04,.03),f,p(0,1.25/2,0),.9),u(A(.36,.14,i+.06,.03),"#51463a",p(0,1.25,0)),u(A(.4,1.25+.25,.26,.05),"#3c332a",p(0,1.25/2,i/2),.9),u(A(.1,1.25*.5,i*.62,.03),f,p(-.12,1.25*.5,0),.6),u(A(.1,1.25*.5,i*.62,.03),f,p(.12,1.25*.5,0),.6)}}}const MU=420,xx=18,yU=.9,wU=9,ns=["#87765e","#77664f","#665540","#6f4a34"],SU=[[-7,5,1],[7,-6,.7],[-6,-24,1.1],[11,-13,.8],[-8,-43,1],[6,-45,.7],[-7,-62,1.1],[11,-52,.8],[-5,-77,1],[11,-77,.8]],op=(n,t)=>{const e=new vi;e.absarc(0,0,.7,n,t),e.absarc(0,0,.48,t,n,!0);const i=new Ci(e,{depth:.2,curveSegments:10,bevelEnabled:!1});return i.translate(0,0,-.1),i},Ka=(n,t)=>(e,i,o)=>L(e,o??t,i?n.clone().multiply(i):n,0,.05),Zi={ring:(n,t)=>{const e=Ka(n,t);return[e(op(0,6.28)),e(new be(.24,.16,.2),p(0,-.72,0),x.b0)]},broken:(n,t)=>{const e=V(0,6);return[Ka(n,t)(op(e,e+V(3,5)))]},lid:(n,t)=>{const e=Ka(n,t);return[e(op(0,6.28)),e(new K(.5,.5,.06,12),p(0,0,0,Math.PI/2),x.k0),...[-.27,0,.27].map(i=>e(new be(2*Math.sqrt(.23-i*i),.12,.18),p(0,i,0)))]},torso:(n,t)=>{const e=Ka(n,t);return[e(Dn([[.12,.7],[.34,.56],[.34,.1],[.26,-.2],[.44,-.62]],7)),e(A(.62,.12,.54,.02),p(0,-.2,0),x.b0),e(new K(.07,.08,.3,5),p(0,.8,0),x.k0)]},arm:(n,t)=>{const e=Ka(n,t);return[e(new K(.08,.1,.85,5),p(0,.4,0)),e(new K(.06,.08,.8,5),p(.24,-.3,0,0,0,.7),x.k1),e(A(.24,.18,.22,.02),p(.52,-.6,0,0,0,.7),x.b0),e(A(.08,.42,.12,.02),p(.56,-.88,0,0,0,.15)),e(A(.08,.42,.12,.02),p(.78,-.72,0,0,0,1.2))]},leg:(n,t)=>{const e=Ka(n,t);return[e(new K(.07,.09,1.1,5),p(0,.2,0)),e(new Mn(.13,5,4),p(0,.75,0),x.b0),e(A(.22,.14,.46,.02),p(0,-.38,.1))]}},xy=["broken","lid","torso","torso","arm","arm","leg"];function bU(n){const t=ee(ns),e=(...o)=>n.clone().multiply(_o(...o)),i=[...Zi.torso(e(0,.75,0,0,.35,0),t),...Zi[We()<.35?"lid":"broken"](e(V(-.15,.15),2.2,-.35,V(-.5,.5),V(.1,.5),V(-.7,.7)),t)];for(const o of[-1,1])We()<.8&&i.push(...Zi.leg(e(o*.24,.28,.7,o*.25,-1.45,0),t)),We()<.65&&i.push(...Zi.arm(e(o*.52,.75,.05,o>0?0:Math.PI,0,.1,.9),t));return i}function EU(){for(let n=0;n<xx;n++){const[t,e]=rs(n%2?14:-14,9-n/xx*92,V(.9,2.3)),i=Math.max(0,qe(t,e));dn(t,e)<.6||nn("tall",e,...bU(_o(t,i+.12,e,Be+V(-.8,.8),V(-.1,.3),V(-.2,.2),V(1,1.15))))}}function _y(n,t,e,i,o=1){const r=n==="ring"||n==="broken"||n==="lid"?_o(t,e,i,Be+V(-.9,.9),V(.35,1.25),V(-.6,.6),o):_o(t,e,i,V(0,6.3),V(-1.4,1.4),V(-1.4,1.4),o);nn("tall",i,...Zi[n](r,ee(ns)))}function TU(){for(let n=0;n<MU;n++){const t=V(-19,21),e=V(-90,14),i=dn(t,e);i<yU||i>wU||We()>W(.42,.16,Vl(t,e))||_y(ee(xy),t,qe(t,e)+V(.35,.85),e,V(.95,1.25))}}function AU(){for(const[n,t,e]of SU){const[i,o]=rs(n,t,1.9*e+.5);for(let s=0;s<15*e;s++){const r=V(0,6.3),a=Math.sqrt(We())*1.7*e,c=(1-a/(1.7*e))*1.7*e*(.5+.5*Vl(i,o)),l=i+Math.cos(r)*a,u=o+Math.sin(r)*a;_y(ee(xy),l,Math.max(0,qe(l,u))+.3+c*V(.6,1),u,V(1,1.2))}}}const ic={x:-9.5,z:-19.5,h:13,tip:[-8.6,12,-31.5]};function sp(n,t,e,i,o,s){const r=[t,e].map(_=>[_[0],_[1],_[2]]),a=[0,1,2].map(_=>r[1][_]-r[0][_]),c=Math.hypot(...a),l=Math.abs(a[1])<c*.5,u=l?[-a[2]/Math.hypot(a[0],a[2]),0,a[0]/Math.hypot(a[0],a[2])]:[1,0,0],f=l?[0,1,0]:[0,0,1],h=(_,v,g)=>[0,1,2].map(w=>r[0][w]+a[w]*_+(u[w]*v+f[w]*g)*i),d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],m=Math.round(c/o);for(let _=0;_<4;_++){nn("tall",n,L(Pt(h(0,...d[_]),h(1,...d[_]),.12),s));for(let v=0;v<m;v++){const g=d[(_+1)%4],w=v%2?[d[_],g]:[g,d[_]];nn("tall",n,L(Pt(h(v/m,...w[0]),h((v+1)/m,...w[1]),.055),x.k1))}}}function RU(){const{x:n,z:t,h:e,tip:i}=ic,o=qe(n,t)-.5,s=[n,e-1,t],r=[i[0]-n,i[2]-t],a=Math.hypot(...r),c=[n-r[0]/a*6,e-.8,t-r[1]/a*6],l=Math.atan2(r[0],r[1]);nn("tall",t,L(A(4,1.4,4,.12),x.k2,p(n,o+.4,t,0,l),o+2));const u=ei("tall",t,p(n,o,t,0,l));u(A(4.4,.3,4.4,.06),x.k1,p(0,.1,0)),u(A(2.6,.3,2.6,.06),x.r0,p(0,1.2,0)),e2(u,null,1.65,1.15,8,.12),t2(u,p(0,1.2,.95),e-o-2.6),sp(t,[n,o,t],s,1.7,1.7,x.r1),sp(t,s,i,1.2,1.5,x.r1),sp(t,s,c,1.2,1.5,x.r0);const f=ei("tall",t,p(n,e-1,t,0,l));f(A(2.6,2.1,2.8,.12),x.k3,p(.2,1.4,0)),f(A(2.8,.25,3.2,.05),x.r0,p(.2,2.6,0)),f(A(2,.9,.1,.02),"#15110d",p(.2,1.6,1.42));for(const d of[-.5,.5])f(A(.1,.9,.16,.02),x.r0,p(.2+d,1.6,1.46));f(A(3.4,.16,4,.04),x.k1,p(.2,.32,.2)),Xc(f,p(.2,.4,.2),[[1.6,0,-1.9],[1.6,0,1.9],[-1.6,0,1.9],[-1.6,0,-1.9]]),f(A(2.2,2,1.8,.1),x.k1,p(0,-.5,-5.6));for(const d of[-.7,0,.7])f(A(.2,2.1,1.95,.04),x.k2,p(d,-.5,-5.6));f(A(2.4,.2,2,.04),x.r0,p(0,.5,-5.6));const h=[n,e+4.2,t];nn("tall",t,L(Pt(s,h,.16),x.k2));for(const d of[.55,.95])nn("tall",t,L(Pt(h,[n+r[0]*d,e-.6,t+r[1]*d],.045),x.k0));nn("tall",t,L(Pt(h,c,.045),x.k0))}const Gh={from:[17,6,-41.5],to:[2.4,3,-35.2],w:1.9},F1={x:-13.2,z:-61,yaw:1.05};let Uf;const My=new on({color:"#ff8a2e"});function CU(){const[n,t]=rs(9,1,2.1),e=ei("tall",t,_o(n,Math.max(0,qe(n,t))+.95,t,.5,0,1.15));e(A(2.2,.14,3.2,.03),x.k2,p(0,-.6,0));for(const i of[-1,1]){e(A(.14,1.3,3.2,.03),x.r1,p(i*1.1,0,0,0,0,-i*.14)),e(A(2.2,1.3,.14,.03),x.r0,p(0,0,i*1.55));for(const o of[-1,1])e(new K(.42,.42,.16,10),x.k0,p(i*.75,-.9,o,0,0,Math.PI/2))}for(let i=0;i<9;i++){const o=n-.8-We()*1.4,s=t+V(-1.4,1.8);nn("tall",s,...Zi[ee(["ring","broken","lid","torso"])](_o(o,Math.max(0,qe(o,s))+V(.2,.7),s,V(-.6,1),V(.6,1.4)),ee(ns)))}}function PU(){const{from:n,to:t,w:e}=Gh,i=t[0]-n[0],o=t[2]-n[2],s=Math.hypot(i,o),r=[-o/s,i/s],a=(_,v,g=0)=>[n[0]+i*_+r[0]*v,n[1]+(t[1]-n[1])*_+g,n[2]+o*_+r[1]*v],c=(n[2]+t[2])/2,l=Math.atan2(i,o),u=Math.atan2(t[1]-n[1],s),f=Math.hypot(s,t[1]-n[1]),h=a(.5,0);nn("tall",c,L(A(e-.2,.14,f,.03),"#211b15",_o(...h,l,u)));for(const _ of[-1,1]){nn("tall",c,L(A(.2,.46,f+.4,.04),x.r1,_o(...a(.5,_*e/2,.04),l,u)));for(let v=.06;v<1;v+=.29){const g=a(v,_*e/2,-.1),w=a(v,_*e*.75);if(w[1]=qe(w[0],w[2])-.3,nn("tall",c,L(Pt(w,g,.13),x.k2)),_>0){const S=a(v,-e*.75*_/1);S[1]=w[1]+.8,nn("tall",c,L(Pt(S,g,.06),x.k1))}}}for(let _=.02;_<1;_+=.09)nn("tall",c,L(Pt(a(_,-e/2,-.16),a(_,e/2,-.16),.13,6),x.k3));Xc((_,v,g)=>nn("tall",c,L(_,v,g)),null,[.08,.28,.48,.68,.88].map(_=>a(_,e/2+.05,.22)),x.k3);const d=ei("tall",c,p(...a(.72,e/2+.75,-.3),0,l));d(A(.9,.8,1.5,.08),x.r0,p(0,0,0));for(let _=-2;_<=2;_++)d(A(.96,.7,.08,.02),x.k1,p(0,0,_*.26));d(new K(.3,.3,.5,10),x.b0,p(0,0,.95,Math.PI/2));const m=ei("tall",c,p(t[0]-.5,0,t[2]+.1,0,l));for(const _ of[-1,1])m(A(.14,2.5,1.9,.03),x.k3,p(_*1.05,1.15,0,0,0,-_*.12),1.6),m(A(2.1,2.3,.14,.03),x.k2,p(0,1.05,_*.9),1.6);m(A(2.5,.18,.18,.03),x.b0,p(0,2.2,1))}function LU(){const{x:n,z:t,yaw:e}=F1,i=qe(n,t)-.4,o=p(n,i,t,0,e),s=ei("tall",t,o);s(Dn([[3.7,0],[3.7,.8],[3.1,1.1],[3.4,3.2],[2.9,5.6],[1.6,7.6],[1.35,10.5],[1.7,10.7],[1.7,11.5],[1.2,11.5],[1.1,9.5]],12),x.r1,null,i+3);for(const[c,l]of[[3.5,2.4],[3.25,4.4],[2.05,7]])s(Dn([[c-.2,-.16],[c+.12,-.16],[c+.12,.16],[c-.2,.16]],12),x.k1,p(0,l,0));for(const[c,l]of[[3.62,2.4],[3.37,4.4]])e2(s,null,c,l,24,.09);s(new K(4.1,4.1,.16,16),x.k2,p(0,5,0)),s(new K(4.2,4.2,.1,16),x.k1,p(0,4.88,0));for(let c=0;c<8;c++){const l=.39+c*.785;s(Pt([Math.sin(l)*3.2,3.9,Math.cos(l)*3.2],[Math.sin(l)*4,4.85,Math.cos(l)*4],.1),x.k1)}Xc(s,null,rC(4,5.06,14,.62,6.1)),t2(s,p(Math.sin(.4)*4.12,.6,Math.cos(.4)*4.12,0,.4),5.2);for(const c of[-.9,.95,2.4]){const l=p(0,6.5,0,0,c);s(new K(.42,.5,1.2,10),x.k2,l.clone().multiply(p(0,0,2.6,.9))),s(new K(.56,.56,.16,10),x.b0,l.clone().multiply(p(0,.36,3.05,.9)))}s(A(2.5,.4,1,.06),x.k1,p(0,3,3.1));for(const c of[-1,1])s(A(.42,2.7,1,.06),x.k1,p(c*1.15,1.7,3.1));ma(s,null,[-1.05,3,3.62],[1.05,3,3.62],5,.09);for(const c of[-1,1])ma(s,null,[c*1.15,.8,3.62],[c*1.15,2.6,3.62],4,.08);s(A(3,.24,1.3,.05),x.r0,p(0,3.3,3.15,.15)),s(A(2.2,.5,2.4,.06),x.k2,p(0,.4,3.7,.1));for(const c of[-.5,0,.5])s(A(.13,2.4,.13,.02),x.k0,p(c,1.8,3.62));Uf=new Bt(new Xe(1.95,2),My),Uf.position.set(0,1.8,3.43);const r=new Zt;r.applyMatrix4(o),r.add(Uf),xt.add(r);for(let c=0;c<9;c++)s(A(V(.7,1.4),.22,V(.6,1.2),.06),c%3?x.k0:"#8a3f16",p(V(-.8,.8),.45-c*.03,4.6+c*.2,.05,V(0,3),.05));const a=(c,l,u,f)=>nn("tall",t,L(Pt(c,l,u,9),f));a([n,i+8.6,t],[n+1.5,i+9.4,t-4],.62,x.b0),a([n+1.5,i+9.4,t-4],[n+3.8,i+7.4,t-8],.62,x.r0);for(const[c,l]of[[-2.9,.4],[2.9,.2],[-2.2,-2]])s(sn(.26,6,7),x.k3,p(c,3,l))}function IU(){const t=[Rs(()=>{}),Rs(()=>{})],e=(s,r)=>oR(t[s<4?0:1],-67.3,r),i=[[-.95,.42,x.k3],[0,.56,x.r1],[.98,.34,x.b0]],o=(s,r)=>{const a=qe(s,-67.3)-.4;for(const c of[-1,1])e(s,L(Pt([s-.7,a,-67.3+c*1.9],[s,r,-67.3+c],.17),x.k2)),e(s,L(Pt([s+.7,a,-67.3+c*1.9],[s,r,-67.3+c],.17),x.k2));e(s,L(Pt([s,(a+r)/2,-67.3-1.5],[s,r-.4,-67.3+1.2],.08),x.k1)),e(s,L(A(.5,.35,3.4,.05),x.r0,p(s,r,-67.3)))};o(-18,6.4),o(-10.2,6.4),o(19,6.4);for(const[s,r,a]of i){const c=V(-7.6,-6),l=6.55+r;e(-30,L(Pt([-30,l,-67.3+s],[c,l-.15,-67.3+s],r,9),a)),e(c,L(Pt([c,l-.15,-67.3+s],[c+.7,l-1.5,-67.3+s+V(-.3,.3)],r,9,r*.8),a));for(let f=-28;f<c-1;f+=3.4)e(f,L(Pt([f,l,-67.3+s],[f+.3,l,-67.3+s],r*1.2,9),x.k1));const u=[V(9.6,11.5),0,-67.3+s*1.5+V(-.5,.5)];u[1]=Math.max(0,qe(u[0],u[2]))+r*.7,e(34,L(Pt([34,l,-67.3+s],[18.4,l,-67.3+s],r,9),a)),e(18.4,L(Pt([18.4,l,-67.3+s],u,r,9),a));for(const f of[.3,.62,.93]){const h=m=>18.4+(u[0]-18.4)*m,d=m=>[h(m),l+(u[1]-l)*m,-67.3+s+(u[2]- -67.3-s)*m];e(18,L(Pt(d(f),d(f+.03),r*1.2,9),x.k1))}}}function DU(){Rs(CU),Rs(RU),Gh.thing=Rs(PU),F1.thing=Rs(LU),Si(Uf,F1.thing),IU()}const UU=[[-9,-4,3],[13,-20,2.6],[-9,-40,2.6],[12,-58,2.6],[12,-78,2.4]],NU=1.3,FU=[[-7,2],[8,-12],[-6,-29],[3,-44],[-9,-57],[10,-50],[-3,-70],[11,-71]],yy=3.4,kU=26,zU=[[-6,-9.5,1.7,4.6],[8,-45,1.7,5],[-6,-80,1.6,5]],k1=6,OU=.045,BU=new St("#d8480e"),wy=[],Sy=[],by=[];let ur,ja=1,z1=0,_x=0;const HU=(n,t,e,i)=>{const o=Et(n,zc);return o.position.set(t,e,i),xt.add(o),Si(o),o};function VU(){const n=[L(new K(.26,.26,.4,8),x.b0,p(0,0,0,Math.PI/2))];for(let e=0;e<4;e++)n.push(L(A(.8,1.05,.07,.02),x.b0,p(0,0,0,0,0,e*1.5708).multiply(p(0,.72,0,0,.5))));const t=Et(n,zc).geometry;for(const[e,i,o]of UU){const[s,r]=rs(e,i,o),a=_o(s,qe(s,r)+1.5,r,Be+V(-.4,.4),.6),c=Rs(()=>{const f=ei("tall",r,a);for(const h of[-1,1])f(A(.3,3.3,1,.05),x.k3,p(h*1.5,0,0)),f(A(2.8,.3,1,.05),x.k3,p(0,h*1.5,0));f(new be(2.8,2.8,.1),"#15110d",p(0,0,-.44)),f(A(2.9,.07,.07,.01),x.k1,p(0,.5,.42)),f(A(2.9,.07,.07,.01),x.k1,p(0,-.5,.42)),f(A(2.4,1.6,.8,.08),x.k2,p(0,-1.5,-.5))}),l=new Bt(t,zc);l.receiveShadow=!0;const u=new Zt;u.applyMatrix4(a),u.add(l),xt.add(u),Si(u,c),wy.push(l)}}function Mx(n,t,e,i,o=[]){const s=[];for(let a=0;a*.3<i;a++)s.push(L(new He(.15,.045,3,6),x.k1,p(0,-a*.3-.15,0,0,a%2*1.57,0,I(.75,1.25,1))));s.push(L(new He(.28,.08,4,8,4.4),x.b0,p(0,-i-.3,0,0,0,-2.4)));const r=HU([...s,...o],n,t,e);Sy.push({m:r,ph:n*1.7,w:1.9/Math.sqrt(i)})}function GU(){const[n,t,e]=ic.tip,i=.9,o=ic.x+(n-ic.x)*i,s=ic.z+(e-ic.z)*i;Mx(o,t-.4,s,5.4,[...Zi.torso(p(0,-7,0,.2,.4,.25,1.3),ns[0]),...Zi.arm(p(.55,-7.4,0,0,.4,.2,1.2),ns[1]),...Zi.broken(_o(-.1,-5.6,.1,.5,.3,0,1.2),ns[0])]);for(const[r,a,c,l]of zU){const[u,f]=rs(r,a,c),h=Math.max(0,qe(u,f));Rs(()=>{for(let d=0;d<3;d++){const m=d*2.094+.4;nn("tall",f,L(Pt([u+Math.cos(m)*1.3,h-.4,f+Math.sin(m)*1.3],[u,h+l,f],.1),x.k3))}}),Mx(u,h+l-.1,f,l*.5,Zi[ee(["ring","lid"])](_o(0,-l*.5-1.1,0,Be,.2),ee(ns)))}}function WU(){for(const[n,t]of FU){const[e,i]=rs(n,t,.7),[o,s]=rs(n,t,2.6),r=Math.max(0,qe(e,i));Rs(()=>{nn("tall",i,L(Pt([o,r+.5,s],[e,r+.5,i],.24,7),x.k3)),nn("tall",i,L(Pt([e,r+.4,i],[e,r+1.2,i],.24,7),x.k3)),nn("tall",i,L(Pt([e,r+1.1,i],[e,r+1.3,i],.34,7),x.b0))}),by.push({p:I(e,r+1.35,i),t:V(0,yy)})}}function $U(){const n=p(0,0,0),t=Et([...Zi.torso(p(0,.42,-.3,1.45,0,0),ns[0]),...Zi.lid(p(0,.2,.95,-Math.PI/2+.25,0,0),ns[1]),...Zi.arm(n.clone().multiply(p(.55,.3,-.2,1.4,0,.3)),ns[2])]).geometry;ur=new xo(t,zc,k1),ur.castShadow=ur.receiveShadow=!0,ur.frustumCulled=!1,xt.add(ur),Si(ur,Gh.thing)}function Ey(){const{from:n,to:t}=Gh,e=Math.atan2(t[0]-n[0],t[2]-n[2]),i=Math.atan2(t[1]-n[1],Math.hypot(t[0]-n[0],t[2]-n[2]));for(let o=0;o<k1;o++){const s=(z1+o/k1)%1,r=Math.max(0,s-.95)/.05;ur.setMatrixAt(o,_o(n[0]+(t[0]-n[0])*s-r*.4,n[1]+(t[1]-n[1])*s+.08-r*r*2.6,n[2]+(t[2]-n[2])*s,e+Math.sin(o*7)*.35,i-r*.8))}ur.instanceMatrix.needsUpdate=!0}function XU(){VU(),GU(),WU(),$U(),Ey()}function qU(n){ja=ne(ja,E.halt?0:1,.9,n),_x+=n*NU*ja,wy.forEach((e,i)=>e.rotation.z=-_x*(1+i*.13)-i);const t=Lr?.015:.05+(E.wind||0)*.2;for(const e of Sy)e.m.rotation.z=Math.sin(E.time*e.w+e.ph)*t+(E.wind||0)*.12,e.m.rotation.x=Math.sin(E.time*e.w*.8+e.ph*2)*t*.6;ja>.01&&(z1=(z1+n*OU*ja)%1,Ey()),My.color.copy(BU).multiplyScalar((1.15+.3*Math.sin(E.time*1.7)+.12*Math.sin(E.time*7.3))*(.12+.88*ja));for(const e of by)e.t-=n,!(e.t>0)&&(e.t=.16,!E.halt&&E.mode!=="open"&&e.p.distanceTo(M.p)<kU&&Ae.emit({p:e.p.clone(),v:I(.5,2.4,.2),l:1.5,s0:.25,s1:1.5,a:.3,dr:.8}),(e.n=(e.n||0)+1)%6===0&&(e.t=yy))}const yx=24,YU="#35463f",KU=1.15,jU=5,ji=[[0,5],[0,-2],[3,-16],[-3,-28],[-3,-41],[0,-53],[1.6,-64.6],[3,-74],[5,-78.4]],ZU=[[-5,-4.5],[7.5,-9],[-4,-20],[2.5,-27],[-8,-42],[4.5,-44],[6.5,-62],[-3,-68],[9.5,-69],[9,-79]],JU=[-2.4,-9.6,-13,-21.2,-24.8,-43.4,-46.6,-60,-62.4,-67,-69.6],QU=[-28.7,-34.25,-39.8],wx=5.2,Sx=1.5,t8=1.25,dl=ji.map(()=>0);for(let n=1;n<ji.length;n++)dl[n]=dl[n-1]+Math.hypot(ji[n][0]-ji[n-1][0],ji[n][1]-ji[n-1][1]);function Qo(n,t){let e=1e9,i=0;for(let o=1;o<ji.length;o++){const[s,r]=ji[o-1],a=ji[o][0]-s,c=ji[o][1]-r,l=Math.min(1,Math.max(0,((n-s)*a+(t-r)*c)/(a*a+c*c))),u=Math.hypot(n-s-a*l,t-r-c*l);u<e&&([e,i]=[u,dl[o-1]+(dl[o]-dl[o-1])*l])}return i}const e8=n=>{const t=ji.findIndex((s,r)=>r&&s[1]<=n),[e,i]=[ji[t-1],ji[t]],o=(n-e[1])/(i[1]-e[1]);return{x:e[0]+(i[0]-e[0])*o,yaw:Math.atan2(i[0]-e[0],i[1]-e[1])}},Nf=Vn({roughness:.7,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-4});{const n=Nf.onBeforeCompile;Nf.onBeforeCompile=t=>{n(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float lit;varying float vLit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vLit;uniform vec3 uGuide;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uGuide*vLit;`),t.uniforms.uGuide={value:new St(Ql)}},Nf.customProgramCacheKey=()=>"guide"}const Ty=[];function nf(n,t){const e=ya(n),i=new Ml(new Float32Array(t.length),1);e.setAttribute("lit",i);const o=new xo(e,Nf,t.length);t.forEach((s,r)=>o.setMatrixAt(r,s.m)),o.receiveShadow=!0,o.frustumCulled=!1,xt.add(o),Ty.push({list:t,lit:i,o})}const or=(n,t)=>L(n,YU,t,0,.03);function n8(){const n=[],t=[],e=[],i=[];for(const[s,r]of ZU){const[a,c]=rs(s,r,.62),l=p(a,0,c,0,Be),u=ei("tall",c,l);u(A(.42,.3,.42,.05),x.k1,p(0,.12,0)),u(Pt([0,0,0],[0,2.5,0],.07,6),x.k2),u(Pt([-.1,2.35,0],[.62,2.45,0],.045,5),x.k2),u(A(.38,.07,.38,.02),x.k1,p(.5,2.28,0)),u(A(.34,.06,.34,.02),x.k1,p(.5,1.82,0)),n.push({m:l,t:Qo(a,c),kind:"way"})}nf([or(A(.24,.4,.24,.04),p(.5,2.05,0)),or(A(.2,.12,.2,.02),p(0,1.72,0)),or(A(.24,.62,.04,.01),p(-.13,1.36,.09,.1,0,-.2)),or(A(.18,.42,.04,.01),p(.07,1.48,.11,.16,0,.14))],n);for(const s of JU){const{x:r,yaw:a}=e8(s);t.push({m:p(r,.05,s,0,a),t:Qo(r,s),kind:"arrow"})}nf([-1,1].map(s=>or(A(.46,.02,1.7,.005),p(s*.48,0,0,0,-s*.8))),t);for(const s of QU)e.push({m:p(-3,.05,s),t:Qo(-3,s),kind:"pad"});nf([-1,1].flatMap(s=>[-1,1].flatMap(r=>[or(A(1.1,.02,.17,.005),p(s*(wx/2-.55),0,r*Sx/2)),or(A(.17,.02,.5,.005),p(s*wx/2-s*.08,0,r*(Sx/2-.25)))])),e),zh.forEach((s,r)=>{for(const a of[-1,1])i.push({m:p(-3+a*4.6,5.3,s.z+.98),t:Qo(-3,s.z),kind:"press",i:r})});const o=p(1.55,0,-64.6,0,-.14);for(let s=0;s<3;s++)i.push({m:o.clone().multiply(p((s-1)*1.5,5.32,.62)),kind:"gate",i:s});i.push({m:p(Pn.x-1.5,2.62,Pn.z+.35),kind:"valve"}),nf([or(A(.42,.42,.24,.09))],i)}function i8(){var n;return Il()?Qo(5,-78.4):E.got>=3?Qo(3,-74):ea.length?Math.min(...ea.map(t=>Qo(t.p.x,t.p.z))):(n=pn[0])!=null&&n.alive?Qo(pn[0].p.x,pn[0].p.z):Qo(0,-53)}const o8=n=>(E.time+zh[n].ph)%3.5;function s8(n,t,e){if(E.mode!=="play"&&E.mode!=="wake")return 0;const i=Lr?.8:.8+.2*Math.sin(E.time*3.2-(n.t??0)*.55);if(n.kind==="way"||n.kind==="arrow"){const s=n.t-t;return e<t-2?n.kind==="way"&&s<1&&n.t>e-1?i:0:s>-1.5&&n.t<e+1?i*st(yx,yx*.6,s):0}const o=e>n.t-1&&Math.abs(n.t-t)<14;return n.kind==="pad"?o&&n.t>t-1.6?.75:0:n.kind==="press"?o&&o8(n.i)<t8&&!E.halt?1.3:0:n.kind==="gate"?E.got>n.i&&M.p.z>-67?1.2:0:Il()?i*1.3:0}function r8(n){const t=Qo(M.p.x,M.p.z),e=i8();for(const{list:i,lit:o}of Ty)i.forEach((s,r)=>o.array[r]=ne(o.array[r],s8(s,t,e)*KU,jU,n)),o.needsUpdate=!0}const a8=.9,O1=[{z:-9,mul:[1.02,.99,.96],low:[-.012,.002,.014],sat:1,shade:[.62,.78,1.04]},{z:-26,mul:[.95,1.03,1.02],low:[-.014,.002,.006],sat:.84,shade:[.78,.98,1.04]},{z:-44,mul:[1.01,.92,.9],low:[.014,-.004,.004],sat:1.04,shade:[.84,.74,.92]},{z:-64,mul:[.95,.98,1.02],low:[-.004,0,.012],sat:.96,shade:[.62,.72,.98]},{z:-999,mul:[1,1,1],low:[0,0,0],sat:1,shade:[.92,.95,1.06]}],c8=O1[O1.length-1],ro={mul:[1,1,1],low:[0,0,0],sat:1,shade:[1,1,1]};let bx=!0;function l8(n){const t=E.mode==="open"||E.mode==="sky",e=t?c8:O1.find(o=>M.p.z>o.z),i=(o,s)=>bx?s:ne(o,s,t?3:a8,n);for(let o=0;o<3;o++)ro.mul[o]=i(ro.mul[o],e.mul[o]),ro.low[o]=i(ro.low[o],e.low[o]),ro.shade[o]=i(ro.shade[o],e.shade[o]);ro.sat=i(ro.sat,e.sat),bx=!1,mo.uniforms.mul.value.fromArray(ro.mul),mo.uniforms.low.value.fromArray(ro.low),mo.uniforms.sat.value=ro.sat,Fm.value.fromArray(ro.shade)}const Ay=32,u8=1.15,f8=1.5,h8=.78,d8=.075,p8=[.16,2.6],m8=[0,1.5],g8=1,v8=.6,m2=new OA().copy(new Xe(2,2).rotateX(-Math.PI/2)),B1=new Ml(new Float32Array(Ay*4),4);m2.setAttribute("at",B1);const Ul=new Bt(m2,new Ie({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,vertexShader:"attribute vec4 at;varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position*at.w+at.xyz,1.);}",fragmentShader:`varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(.035,.022,.026,${h8}*pow(smoothstep(1.,.12,d),1.3));}`}));Ul.frustumCulled=!1;Ul.renderOrder=1;xt.add(Ul);function Ry(){const n=E.mode==="play"||E.mode==="wake";Ma.value=n?g8:E.mode==="open"&&E.area?v8:0,[km.value,zm.value]=n?p8:m8,Nm.uHero.value.set(M.p.x,M.p.z,n?1:0);let t=0;const e=(i,o)=>t<Ay&&B1.setXYZW(t++,i.x,i.y+d8,i.z,o);if(Ul.visible=E.mode!=="open"&&E.mode!=="title",!!Ul.visible){M.p.y<1&&e({x:M.p.x,y:0,z:M.p.z},u8*(1-Math.max(0,M.p.y)*.6));for(const i of pn)i.alive&&i.g.visible&&e({x:i.g.position.x,y:ga(i.p),z:i.g.position.z},f8*i.k*i.rise);m2.instanceCount=t,B1.needsUpdate=!0}}const sr={x0:-34,x1:40,z0:-111,z1:33},of={x0:-78,x1:74,z0:-170,z1:66},rr=4,x8=620,g2=[{r:175,n:46,h:[16,44],dark:.66},{r:235,n:54,h:[32,78],dark:.82}],_8=150,Cy=g2.map(()=>new on({fog:!1})),M8=new on({color:"#c98534",fog:!1});function y8(){const n=[],t=(o,s)=>qe(o,s)-(o>sr.x0&&o<sr.x1&&s>sr.z0&&s<sr.z1?1.2:.05);for(let o=of.x0;o<of.x1;o+=rr)for(let s=of.z0;s<of.z1;s+=rr){if(o>sr.x0&&o+rr<sr.x1&&s>sr.z0&&s+rr<sr.z1)continue;const r=(a,c)=>[o+a*rr,t(o+a*rr,s+c*rr),s+c*rr];n.push(...r(0,0),...r(0,1),...r(1,0),...r(1,0),...r(0,1),...r(1,1))}const e=new tn;e.setAttribute("position",new re(n,3)),e.setAttribute("uv",new re(new Float32Array(n.length/3*2),2));const i=Et([L(e,"#372e27")]);i.castShadow=!1,xt.add(i)}function w8(){var t;const n={};for(let e=0,i=0;e<9e3&&i<x8;e++){const o=V(-56,44),s=V(-128,32);if(dn(o,s)<11||o>-21&&o<23&&s>-97&&s<19&&dn(o,s)<12)continue;i++;const r=We(),a=V(1.6,3),c=r<.4?A(V(.7,1.7),V(.4,1.2),V(.6,1.5),.07):r<.6?A(V(1,2.4),.1,V(.8,1.7),.03):r<.78?sn(V(.2,.42),V(1.4,3.4),6):r<.9?bM(V(1.6,3.6)):Sc(.55,1.2),l=p(o,qe(o,s)+V(0,.5)*a,s,V(-.7,.7),V(0,6.3),V(-.7,.7),a);(n[t=`${o<-20?"l":"r"}${Math.floor(s/40)}`]??(n[t]=[])).push(L(c,ee(["#2e2722","#3a312a","#443a31","#4a3024"]),l))}for(const e in n){const i=Et(n[e],Gl);i.castShadow=!1,xt.add(i)}}function S8(){const n=[];g2.forEach(({r:i,n:o,h:s,dark:r},a)=>{const c=[];for(let u=0;u<o;u++){const f=-Math.PI*(u/(o-1))+V(-.02,.02),h=Math.cos(f)*i,d=-60+Math.sin(f)*i,m=We(),_=V(...s)*(m<.3?1.25:1),v=V(8,17),g=p(h,_/2-6,d,0,-f+Math.PI/2);if(m<.3)c.push(L(new K(v*.13,v*.2,_,7),"#fff",g,0,0)),c.push(L(new K(v*.17,v*.17,2,7),"#fff",p(h,_-7,d),0,0));else if(c.push(L(new be(v,_,8),"#fff",g,0,0)),m<.6?c.push(L(new be(v*.5,_*.3,6),"#fff",p(h,_-5,d,0,-f+Math.PI/2),0,0)):m<.8&&c.push(L(new K(0,v*.6,_*.2,4),"#fff",p(h,_*1.1-6,d,0,.8-f),0,0)),a===0)for(let w=0;w<6;w++)n.push([h,d,f,V(-v*.38,v*.38),V(_*.35,_*.9)-6])}const l=Et(c,Cy[a]);l.castShadow=l.receiveShadow=!1,l.renderOrder=-9+(1-a),l.userData.dark=r,xt.add(l)});const t=new xo(new Xe(.7,1),M8,Math.min(_8,n.length)),e=new In;for(let i=0;i<t.count;i++){const[o,s,r,a,c]=n[Math.floor(i*n.length/t.count)];e.position.set(o-Math.sin(r)*a-Math.cos(r)*4.3,c,s+Math.cos(r)*a-Math.sin(r)*4.3),e.rotation.y=-r-Math.PI/2,e.updateMatrix(),t.setMatrixAt(i,e.matrix)}t.frustumCulled=!1,xt.add(t)}function b8(){y8(),w8(),S8()}function E8(){g2.forEach((n,t)=>Cy[t].color.copy(xt.fog.color).multiplyScalar(n.dark))}const T8=-360495207;function A8(){pM(T8),mU(),_U(),EU(),TU(),AU(),DU(),XU(),n8(),sR(),b8()}function R8(n){qU(n),r8(n),l8(n),Nm.uPlaceT.value+=n,E8(),Ry()}const C8=2,Py=[3,4,6],P8=6,L8=n=>{const t=ae.stacks[Py.indexOf(n)];return 1-st(t,t+C8,E.cin)};function I8(n){for(const t of Py){const e=Gm[t],i=L8(t);i<.04||Math.random()>n*P8*(.5+i*.5)||Ae.emit({p:I(e[0],qe(e[0],e[1])+e[3],e[1]),v:I(.7,1.6+2.4*i,.2).add(hn(.35*i)),l:12,s0:.4+2*i,s1:1+8*i,a:.4+.45*i,c:"#33291f",dr:.1})}}function D8(n){if(E.mode==="sky")return I8(n);for(const t of Gm)if(Math.random()<n*2.2&&Math.abs(t[1]-se.position.z)<60){const e=qe(t[0],t[1])+t[3];Ae.emit({p:I(t[0],e,t[1]),v:I(1.2,2.2,.3).add(hn(.4)),l:5,s0:2,s1:7,a:.32,c:"#75644f",dr:.1})}if(Math.random()<n*2.6){const t=M.p.x+V(-12,12),e=M.p.z+V(-12,8);dn(t,e)>-1&&Ae.emit({p:I(t,.5,e),v:I(.7,.25,.2),l:6,s0:2,s1:5.5,a:.17,c:"#a8947a",dr:.05})}Math.random()<n*2&&Ae.emit({p:I(-8.6,2.2,-7),v:I(.6,2.6,.2),l:2,s0:.3,s1:1.8,a:.3})}I3({id:1,build(){mD(),A8(),YP()},up(n){const t=Ki.done&&E.mode!=="sky";oC(n),pD(n),J3(n),sP(n),gD(),xL(),uP(n),vD(),t||(wL(n),D8(n)),R8(n),JP(n)},late(){hR(E.mode==="open"?$i.f:M.p)}});const ws=Math.PI/2,U8="#6e3a26",mc="#4e463c",Ff="#211c17",N8="#c9bc9e",sf=I(0,1.55,.98),H1=I(0,1.5,1.35),F8=()=>{const n=[L(new K(.88,.88,1.7,14),U8,p(0,1.55,.05,ws)),L(new Mn(.88,14,5,0,6.3,0,ws).scale(1,.5,1),mc,p(0,1.55,-.8,-ws)),...[-.62,0,.62].map(t=>L(new K(.94,.94,.12,14),mc,p(0,1.55,t,ws))),L(new K(1,1,.16,14),x.b0,p(0,1.55,.88,ws)),L(new K(.72,.72,.1,14),"#0b0705",p(0,1.55,.95,ws)),L(A(1.5,.26,1.3,.05),Ff,p(0,.78,0)),L(sn(.24,1.5,9),Ff,p(.42,2.9,-.45,-.18,0,-.12)),L(new K(.4,.26,.28,9),mc,p(.52,3.72,-.6,-.18,0,-.12)),L(A(1.05,.62,.6,.05),mc,p(-.12,2.1,-.98,.15)),...Kl([[-.7,2.05,.6],[.7,2.05,.6],[-.7,1.05,.6],[.7,1.05,.6]],.06),...rh(-.6,.95,.72,4,.07),Ws([[-.7,1.4,-.7],[-1.12,1.2,-.3],[-1.05,1.05,.4],[-.72,1.2,.8]],.08,Ff)];for(let t=0;t<6;t++)n.push(L(new Xe(.5,.66),N8,p(-.4+t*.13,2.45+t%3*.1,-1+t%2*.16,.2-t*.12,.3*t,.4-t*.16)));return n},k8=()=>[L(new K(.9,.86,.2,14),mc,p(.9,0,0,ws)),L(new He(.84,.1,5,18),x.b0,p(.9,0,.1)),...[-.42,0,.42].map(n=>L(A(1.5-Math.abs(n)*.7,.13,.14,.03),x.r0,p(.9,n,.14))),L(A(.2,.5,.3,.04),x.b0,p(.03,0,0))],z8=n=>[L(new K(.25,.32,.62,8),mc,p(0,-.28,0)),L(new K(.33,.33,.1,8),x.b0,p(0,-.55,0)),L(A(.56,.2,.86,.05),Ff,p(n*.04,-.68,.1))];function O8(){const n=Vn({side:Te,dust:.2,edge:"#ff6a24",edgeS:zm,lift:km}),t=new on({color:"#ff9a35",side:Te}),e=new on({color:"#ff7a1c"}),i=new Zt,o=new Zt,s=new Zt;i.add(o),o.add(Et(F8(),n)),s.position.set(-.9,sf.y,sf.z+.06),s.add(Et(k8(),n));for(const d of[-.21,.21]){const m=new Bt(new Xe(1.05,.11),t);m.position.set(.9,d,.115),s.add(m)}const r=new Bt(new Pr(.68,14),e);r.position.set(0,sf.y,sf.z+.03);for(const d of[-.32,.3]){const m=new Bt(new Xe(.8,.12).rotateX(-ws),t);m.position.set(0,2.47,d),o.add(m)}o.add(s,r);const a=Xl({color:"#5f5143",dark:"#2b241d",m:n,eye:t});a.g.scale.setScalar(1.25),a.g.position.set(-.12,2.35,.5),o.add(a.g);const c=[-1,1].map(d=>{const m=Et(z8(d),n);return m.position.set(d*.5,.78,0),i.add(m),m}),l=Wc(.1,x.k2,1.6,n),u=Wc(.09,x.k3,1.45,n),f=Et([L(new K(.045,.045,2.6,6),x.k0,p(0,0,.7,ws)),L(A(.6,.1,.1,.02),x.k3,p(0,0,2)),...[-.25,0,.25].map(d=>L(new us(.05,.3,4),x.k3,p(d,-.14,2,Math.PI)))],n);o.add(l,u,f);const h=(d,m,_,v)=>{const g=I(.92,1.75,0),w=I(d,m,_),S=g.clone().lerp(w,.5).add(I(.35,.05,-.2));no(l,g,S),no(u,S,w),f.position.copy(w),f.rotation.x=v};return h(1.1,1.2,.5,.3),{g:i,b:o,legs:c,lid:s,m:n,mg:t,fire:e,hand:h,head:a.g}}const la=8.6,fh=.24,B8=1.5,Ly={value:I()},Iy={value:1};function H8(){const n=M.p.clone().setY(M.p.y+1.1).project(se),t=M.p.clone().setY(M.p.y+1.1+B8).project(se);Iy.value=se.aspect,Ly.value.set(n.x*se.aspect,n.y,t.y-n.y)}const V8=`float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`,G8=new K(Math.tan(fh)*la,.16,la,18,10,!0).rotateX(Math.PI/2).translate(0,0,la/2).scale(1,.72,1),Ex=new r0(.4,la,20,1,Math.PI/2-fh,fh*2).rotateX(-Math.PI/2).rotateY(Math.PI);function W8(){const n={t:{value:0},k:{value:0},l:{value:0},hole:Ly,asp:Iy},t=new Bt(G8,new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:n,vertexShader:`varying float d,a;varying vec4 at;uniform float t;void main(){d=position.z/${la.toFixed(1)};a=atan(position.y,position.x);vec3 q=position;q.xy*=1.+.14*sin(d*13.-t*26.)*d;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);at=gl_Position;}`,fragmentShader:`varying float d,a;varying vec4 at;uniform float t,k,l,asp;uniform vec3 hole;${V8}
      void main(){float s=n(vec2(sin(a)*2.2+a,d*7.-t*9.))*.6+n(vec2(cos(a)*4.,d*15.-t*15.))*.4;
       float f=s+.38-d*.62;f*=smoothstep(l,l-.12,d);
       // 붓으로 나눈 듯 세 단으로 끊는다
       float q=floor(clamp(f,0.,1.)*4.+.3)/4.;if(q<.2)discard;
       vec3 c=mix(vec3(.42,.05,.005),vec3(1.,.27,.03),smoothstep(.25,.5,q));c=mix(c,vec3(1.35,.78,.26),smoothstep(.6,.85,q));
       float w=distance(vec2(at.x/at.w*asp,at.y/at.w),hole.xy)/hole.z;
       gl_FragColor=vec4(c*k*.62*mix(.1,1.,smoothstep(.45,1.1,w)),1.);}`}));t.renderOrder=8,t.frustumCulled=!1;const e=new Bt(Ex,new on({color:"#ff8a2c",transparent:!0,opacity:0,depthWrite:!1,blending:oi}));e.renderOrder=3;const i=new Bt(Ex,e.material.clone());return i.renderOrder=3,t.visible=!1,{jet:t,mark:e,fill:i,u:n}}const $8=1.1,X8=.4;let Dy=()=>{};const q8=n=>Dy=n,Qc=n=>I(Math.sin(n.yaw),0,Math.cos(n.yaw));function Y8(n,t){const e=Qc(n),i=n.p.clone().addScaledVector(e,H1.z*n.k*.5),o=la*Math.min(1,n.t/.25),s=a=>{const c=a.clone().sub(i).setY(0),l=c.length();return l<o&&l>0&&Math.acos(Qt(c.dot(e)/l,-1,1))<fh+.35/Math.max(l,.6)};if(s(M.p)&&UP(i,M.p)&&r2(n.p,8,1),n.tick-=t,n.tick<0){n.tick=X8;for(const a of pn)a===n||!a.alive||a.rise<.8||!s(a.p)||(a.hp-=$8,a.flash=1,a.v.addScaledVector(e,5),Gn(a.p.clone().setY(1.6),8),a.hp<=0&&kh(a,0,e.clone()))}const r=(a,c)=>i.clone().addScaledVector(e,a).add(I(e.z,0,-e.x).multiplyScalar(c));if(Dy(r(3.4,0).setY(1.6)),Math.random()<t*22){const a=Math.random()*o;d2(r(a,(Math.random()-.5)*a*.4),n.yaw,.7+a*.12)}for(let a=0;a<2;a++)l0({p:r(.6,0).setY(1.6),v:e.clone().multiplyScalar(18+Math.random()*14).add(I((Math.random()-.5)*8,Math.random()*4-1,(Math.random()-.5)*8)),l:.2+Math.random()*.25,w:.07,c:"#ff9a3c"});Math.random()<t*14&&Ae.emit({p:r(o*(.6+Math.random()*.4),(Math.random()-.5)*2).setY(1.6),v:I(e.x*3,2.4,e.z*3),l:1.2,s0:.7,s1:2.6,a:.4,c:"#2b221b"}),n.roar<=0&&(n.roar=.22,ue(.36,2.6,420,.5),ue(.3,1.1,1500,.6)),n.roar-=t}const je=I(0,0,-900),Ln=-13.5,br={a:{x:-.6,z:0,w:6.4,d:6.4,r:6.4,y:0},ab:{x:13,z:0,w:9,d:2.9,y:0},b:{x:25,z:0,w:4.8,d:4.8,y:0},c:{x:22,z:19.5,w:12,d:9,y:-3},w:{x:4,z:22,w:8,d:3,y:-3},d:{x:31,z:43,w:6.5,d:6.5,y:-6},e:{x:4,z:43,w:8.5,d:6.5,y:-6},f:{x:4,z:69,w:14.5,d:11.5,y:-9},g:{x:-21,z:70,w:6.5,d:5.6,y:-9}},v2=[{kind:"stair",half:2.3,pts:[[26,0,2.6],[26,0,5],[26,-3,10.4],[26,-3,12.8]]},{kind:"stair",half:2,pts:[[-1,-3,22.6],[-1,-3,25.4],[-1,-6,33],[-1,-6,38.6]]},{kind:"stair",half:2.2,pts:[[31,-3,26],[31,-3,28.9],[31,-6,35.6],[31,-6,38.6]]},{kind:"bridge",half:1.7,gate:"bridge",pts:[[26.6,-6,44],[10.4,-6,44]]},{kind:"stair",half:2.6,pts:[[4,-6,47],[4,-6,49.8],[4,-9,56.8],[4,-9,59.4]]},{kind:"hall",half:1.7,gate:"shelf",pts:[[-8,-9,70],[-17,-9,70]]}],Un={gate:!1,bridge:!1,shelf:!1},x2=[{x:17,z:0,w:.5,d:3.2,when:()=>!Un.gate}],mi=n=>(x2.push(n),n),_2=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,o=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(o,0))+Math.min(Math.max(i,o),0)},I0={d:0,y:0};function Dr(n,t){I0.d=1e9;const e=(i,o)=>i<I0.d&&(I0.d=i,I0.y=o);for(const i in br){const o=br[i];e(o.r?Math.hypot(n-o.x,t-o.z)-o.r:_2(n,t,o),o.y)}for(const i of v2)if(!(i.gate&&!Un[i.gate]))for(let o=1;o<i.pts.length;o++){const[s,r,a]=i.pts[o-1],[c,l,u]=i.pts[o],f=c-s,h=u-a,d=Qt(((n-s)*f+(t-a)*h)/(f*f+h*h),0,1);e(Math.hypot(n-s-f*d,t-a-h*d)-i.half,W(r,l,d))}return I0}function K8(n,t){let e=Dr(n,t).d;for(const i of x2)i.when&&!i.when()||(e=Math.max(e,i.r?i.r-Math.hypot(n-i.x,t-i.z):-_2(n,t,i)));return e}function j8(n,t){for(let e=1;e<12;e++){const i=W(n.x,t.x,e/12)-je.x,o=W(n.z,t.z,e/12)-je.z;if(x2.some(s=>s.wall&&_2(i,o,s)<0))return!1}return!0}const Uy=(n,t)=>-K8(n-je.x,t-je.z),Ny=(n,t)=>Im(Uy,n,t),Fy=n=>Dr(n.x-je.x,n.z-je.z).y,Bo={y:0},Z8=n=>Fy(n)-Bo.y,su=(n,t,e=0)=>I(n+je.x,e,t+je.z),yn=new Zt,M2=()=>yn.position.set(je.x,-Bo.y,je.z),J8=()=>(xt.add(yn),M2()),Ee=["#8b8172","#7d7467","#958a79","#6f675c"],Wh="#3a342d",go=["#4d3626","#3f2c20","#5a412d"],gc=["#d3c7ac","#c2b498","#b3a487","#dcd2ba"],_n="#3b352e",Le=Math.PI/2,we=()=>{const n=[],t=(e,i,o,s=0,r=.07)=>n.push(L(e,i,o,s,r));return t.list=n,t.box=(e,i,o,s,r,a,c,l=0,u=.05)=>t(A(r,a,c,u),e,p(i,o,s,0,l)),t};function xe(n,{tall:t=!1,cast:e=!0,to:i=yn,m:o=zc,with:s}={}){if(!n.list.length)return null;const r=Et(n.list,o);return r.castShadow=e,i.add(r),t&&(r.userData.thing=Si(r,s)),r}const ky=2.1,zy=["#80776a","#776f63","#8a8071"],Q8=["#4c4f48","#434640","#575a51","#3c3f3a"],t7=["#3a2a20","#32251d","#46342a"],e7=["#5a3d28","#4e3524","#664731"],n7=["#39352f","#8f8574"],Tx=(n,t,e)=>"#"+[1,3,5].map(i=>Math.round(W(parseInt(n.slice(i,i+2),16),parseInt(t.slice(i,i+2),16),e))).map(i=>i.toString(16).padStart(2,"0")).join("");function kf({x:n,z:t,w:e,d:i,y:o},s,r,{gap:a=.07,tilt:c=.008,sink:l=.05}={}){const u=we(),f=Math.round(e*2/s),h=Math.round(i*2/s),d=e*2/f,m=i*2/h;for(let _=0;_<f;_++)for(let v=0;v<h;v++){const g=n-e+(_+.5)*d,w=t-i+(v+.5)*m,S=_===0||v===0||_===f-1||v===h-1,y=We()<.12?l:0;u(A(d-a,.2,m-a,.04),r(g,w,S,_+v),p(g,o-.1-y,w,V(-c,c),0,V(-c,c)),0,.045)}xe(u,{cast:!1})}function Ax({x:n,z:t,w:e,d:i,y:o},s,r){const a=we(),c=r?e:i,l=r?i:e,u=Math.round(l*2/.62),f=l*2/u;for(let h=0;h<u;h++)for(let d=-c-V(0,2);d<c;){const m=V(2.4,4.6),_=Math.max(d,-c),v=Math.min(d+m,c);if(d+=m,v-_<.3)continue;const g=-l+(h+.5)*f,w=(_+v)/2,S=A(r?v-_-.05:f-.05,.2,r?f-.05:v-_-.05,.03);a(S,ee(s),p(n+(r?w:g),o-.1-V(0,.03),t+(r?g:w)),0,.05)}xe(a,{cast:!1})}function i7({x:n,z:t,r:e,y:i}){const o=we();o(new K(1.15,1.15,.2,12),Ee[2],p(n,i-.1,t));for(let s=0,r=1.22;r<e-.1;s++){const a=Math.min(1.35,e-r),c=Math.round((r+a/2)*2.6);for(let l=0;l<c;l++){const u=new vi,f=Math.PI/c-.035/(r+a/2);u.absarc(0,0,r+a-.06,-f,f),u.absarc(0,0,r,f,-f,!0);const h=new Ci(u,{depth:.2,bevelEnabled:!1,curveSegments:3}).rotateX(Math.PI/2);o(h,r+a>e-.2?Ee[2]:ee(zy),p(n,i-(We()<.1?.05:0),t,0,l*2*Math.PI/c+s*.3),0,.045)}r+=a}xe(o,{cast:!1})}const Rx=[16.4,13.5],o7={a:i7,c:n=>kf(n,ky,(t,e)=>{const i=1-st(3,13,Math.hypot(t-Rx[0],(e-Rx[1])*1.15)+V(-2,2));return Tx(ee(["#7d6d5a","#736350","#867460"]),"#120e0c",i)},{sink:.07}),w:n=>Ax(n,t7,!0),d:n=>kf(n,1.35,()=>ee(Q8),{gap:.1,tilt:.035,sink:.13}),e:n=>Ax(n,e7,!1),f:n=>kf(n,2.4,(t,e,i,o)=>i?Ee[3]:Tx(n7[o%2],"#5e564a",V(0,.3)))},s7=n=>kf(n,ky,(t,e,i)=>i?Ee[2]:We()<.08?"#6a6054":ee(zy)),Oy=(n,t)=>(o7[n]??s7)(t),hh=.35,r7=4.4,a7=["#80776a","#776f63","#8a8071"],c7=(n,t)=>{const e=new vi,i=n/2;return e.moveTo(-i,0),e.lineTo(i,0),e.lineTo(i,t-i),e.absarc(0,t-i,i,0,Math.PI),e.lineTo(-i,0),new Rh(e,8)};function Cx(n,t,e,i,o,s){const r=p(t,0,e,0,s),a=o-Ln,c=Math.max(1,Math.round(i/r7)),l=i/c,u=(f,h,d,m)=>n(f,h,r.clone().multiply(d),0,m);for(let f=0;f<=c;f++){const h=-i/2+f*l;u(A(.75,a,.5,.08),ee(Ee),p(h,Ln+a/2-.4,.12)),u(A(1,.35,.7,.06),Ee[2],p(h,o-1.1,.16))}for(let f=0;f<c;f++){const h=-i/2+(f+.5)*l;u(c7(l-1.3,a-1.6),"#0c0a09",p(h,Ln,.06),0),u(A(l-1.5,.3,.3,.04),Ee[3],p(h,o-1.45,.1))}}function l7(n){const t=we(),{x:e,z:i,r:o,y:s}=n,r=s-Ln;t(new K(o-.1,o+.2,r-.6,32),Wh,p(e,(Ln+s)/2-.35,i)),t(new K(o+hh*.6,o+hh*.6,.42,32),Ee[1],p(e,s-.32,i)),t(new K(o+.25,o+.25,.3,32),Ee[3],p(e,s-1.5,i));for(let a=0;a<16;a++){const c=a/16*Math.PI*2,l=p(e,0,i,0,c);t(A(.8,r,.6,.08),ee(Ee),l.clone().multiply(p(0,Ln+r/2-.4,o+.05)))}xe(t,{cast:!1}),Oy("a",n)}function u7(n,t){if(t.r)return l7(t);const e=we(),{x:i,z:o,w:s,d:r,y:a}=t;e.box(Wh,i,(Ln+a)/2-.35,o,s*2-.1,a-Ln-.6,r*2-.1,0,.02),e.box(Ee[1],i,a-.32,o,s*2+hh,.42,r*2+hh,0,.08),Cx(e,i,o+r,s*2,a,0),Cx(e,i+s,o,r*2,a,Math.PI/2),xe(e,{cast:!1}),Oy(n,t)}const f7=.3;function h7({half:n,pts:t}){const[,e,i]=t,o=we(),[s,r,a]=e,[,c,l]=i,u=Math.round((r-c)/f7),f=(l-a)/u;for(let m=0;m<u;m++){const _=r-(m+.5)*((r-c)/u);o.box(ee(a7),s,_-.32,a+(m+.5)*f,n*2,.62,f+.05,0,.05)}const h=Math.hypot(l-a,c-r),d=Math.atan2(r-c,l-a);for(const m of[-1,1])o(A(.42,.9,h+.5,.08),Ee[0],p(s+m*(n+.18),(r+c)/2+.02,(a+l)/2,d));o.box(Wh,s,(r+Ln)/2-1.9,(a+l)/2,n*2-.6,r-Ln-3.6,(l-a)*.5,0,.05),xe(o)}const d7=1.7;function p7(n){const t=we(),{x:e,z:i,w:o,d:s,y:r}=n;if(n.r){for(let c=0;c<24;c++){const l=c/24*Math.PI*2,u=Math.sin(l),f=Math.cos(l);Dr(e+u*(n.r+.8),i+f*(n.r+.8)).d<.4||t.box(ee(Ee),e+u*(n.r-.12),r+.19,i+f*(n.r-.12),1.55,.42,.5,l,.07)}return xe(t)}const a=(c,l,u)=>{const f=Math.round(l/d7);for(let h=0;h<f;h++){const d=-l/2+(h+.5)*l/f,[m,_,v,g,w]=u(d);if(Dr(m+g*.9,_+w*.9).d<.4||m7(m,_))continue;const S=We()<.12?.22:.42;t.box(ee(Ee),m,r+S/2-.02,_,l/f-.08,S,.5,v+V(-.02,.02),.07)}};a(0,o*2,c=>[e+c,i+s-.12,0,0,1]),a(1,o*2,c=>[e+c,i-s+.12,0,0,-1]),a(2,s*2,c=>[e+o-.12,i+c,Math.PI/2,1,0]),a(3,s*2,c=>[e-o+.12,i+c,Math.PI/2,-1,0]),xe(t)}const m7=(n,t)=>v2.some(e=>e.gate&&e.pts.some(()=>Math.abs(t-e.pts[0][2])<e.half+.3&&n>e.pts[1][0]-.5&&n<e.pts[0][0]+.5));function g7(n,t,e,i,o){const s=we(),r=i-Ln;s(new K(e,e*1.08,r,10),ee(Ee),p(n,Ln+r/2,t,0,V(0,1))),s(new K(e*1.5,e*1.6,1.2,10),Ee[3],p(n,Ln+.4,t));for(let a=Ln+3;a<i-1;a+=3.4)s(new K(e*1.06,e*1.06,.28,10),Ee[3],p(n,a,t));o?s(new us(e*.9,1.1,7),ee(Ee),p(n+.2,i+.3,t,V(-.2,.2),1,V(-.3,.3))):(s(new K(e*1.75,e,1.2,8),Ee[2],p(n,i+.5,t)),s.box(Ee[1],n,i+1.4,t,e*3.6,.7,e*3.6)),xe(s,{tall:!0})}const By=[[-12,-7,1.3,9,0],[-3,-13,1.3,9,0],[9,-12,1.3,9,0],[21,-13,1.3,9,0],[33,-12,1.3,9,0],[-13,8,1.2,5,1],[2,11,1.1,-3.6,1],[-14,34,1.2,1,1],[-15,50,1.2,-1,1],[19,35,1.1,-7.5,1],[18,52,1.1,-8,1],[40,32,1.1,-5.5,1],[38,12,1.2,-5,1],[28,60,1.1,-10.5,1]];function v7(){for(const n in br)u7(n,br[n]),p7(br[n]);for(const n of v2)n.kind==="stair"&&h7(n);for(const n of By)g7(...n)}function Hy(n,t){const e={t:{value:0},k:{value:1}};return{m:new Bt(new Xe(n,t),new Ie({uniforms:e,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float t,k;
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
      }`})),u:e}}const D0=256,y2="#2d231b",ci=(n,t,e=7)=>{n.lineWidth=e,n.beginPath(),t.forEach(([i,o],s)=>s?n.lineTo(i,o):n.moveTo(i,o)),n.stroke()},Vy=(n,t)=>{n.beginPath(),t.forEach(([e,i],o)=>o?n.lineTo(e,i):n.moveTo(e,i)),n.closePath(),n.fill()},rp=(n,t,e,i,o)=>{const s=r=>r.map(([a,c])=>[t+a*i,e+c*i]);n.fillStyle=y2,n.beginPath(),n.ellipse(t+(o?3*i:0),e-84*i,11*i,14*i,o?.35:0,0,7),n.fill(),Vy(n,s([[-5,-72],[5,-72],[17,-64],[13,-30],[24,22],[8,26],[-8,25],[-23,21],[-13,-30],[-17,-64]])),ci(n,s([[-8,20],[-9,54],[-15,56]]),8*i),ci(n,s([[8,20],[10,54],[17,56]]),8*i),ci(n,s([[-14,-60],[-22,-32],[-20,-8]]),7*i),ci(n,s(o?[[13,-60],[(13+o[0])/2+5,(o[1]-60)/2+4],o]:[[14,-60],[22,-32],[20,-8]]),7*i)},x7={hand(n){ci(n,[[92,214],[88,150],[58,116],[66,104],[98,128],[92,62],[106,60],[116,116],[122,46],[136,46],[138,116],[154,58],[167,62],[160,124],[182,84],[193,90],[172,160],[164,214]],8)},face(n){n.fillStyle=y2,Vy(n,[[78,118],[72,78],[94,42],[136,30],[172,48],[186,86],[180,122],[170,84],[140,70],[104,76],[90,96],[88,122]]),ci(n,[[88,104],[90,148],[106,182],[130,198],[154,186],[172,154],[178,112]],6),ci(n,[[110,188],[108,226],[70,240]],6),ci(n,[[160,180],[164,222],[204,238]],6),ci(n,[[100,108],[112,103],[122,108]],5),ci(n,[[146,108],[156,103],[168,108]],5),ci(n,[[103,119],[112,116],[121,119]],4),ci(n,[[147,119],[156,116],[165,119]],4),ci(n,[[136,112],[142,144],[130,147]],4),ci(n,[[116,165],[132,163],[148,165]],5)},family(n){rp(n,88,172,1),rp(n,158,190,.62),ci(n,[[107,162],[124,176],[146,182]],6)},sky(n){rp(n,88,186,1,[52,-112]),n.fillStyle="#2f62c9";for(const[t,e,i]of[[166,58,9],[204,40,5],[130,34,5],[212,88,6],[178,104,4],[92,46,4],[54,70,5],[188,22,4]])n.beginPath(),n.arc(t,e,i,0,7),n.fill();n.strokeStyle="#2f62c9",ci(n,[[54,70],[92,46],[130,34],[166,58],[204,40]],2.5)}},ap={};function _7(n){if(ap[n])return ap[n];const t=document.createElement("canvas");t.width=t.height=D0;const e=t.getContext("2d");e.fillStyle="#d6cab0",e.fillRect(0,0,D0,D0);for(let o=0;o<9;o++)e.fillStyle=`rgba(120,96,62,${.05+o%3*.03})`,e.beginPath(),e.arc(o*97%D0,o*61%D0,26+o*37%40,0,7),e.fill();e.strokeStyle=y2,e.lineCap=e.lineJoin="round",x7[n](e);const i=new iM(t);return i.colorSpace=Wi,i.anisotropy=4,ap[n]=new _a({map:i,roughness:.95,side:Te})}const M7=new Xe(1,1);function vc(n,t,e,i=yn){const o=new Bt(M7,_7(n));return o.applyMatrix4(t),o.scale.setScalar(e),o.receiveShadow=!0,i.add(o),o}const y7=["#5f5545","#6c604e","#544b3d"],w7=["#93866c","#a39477","#7f735c"];function Y0(n,t=[0,0,-1]){const e=we();for(const[i,o,s,r,a,c]of n)for(let l=0;l<a;l++){const u=V(0,6.28),f=Math.sqrt(We())*r,h=c*(1-f/r)**1.4*We(),d=i+Math.cos(u)*f,m=s+Math.sin(u)*f,_=new Xe(V(.38,.62),V(.5,.75)).rotateX(-Math.PI/2),v=ee(h<.12?y7:w7),g=p(d,o+.03+h+l*6e-4,m,V(-.3,.3)*(h+.1),V(0,6),V(-.3,.3)*(h+.1));Math.hypot(d-t[0],m-t[1])>t[2]&&e(_,v,g)}xe(e,{cast:!1})}function Ts(n,t,e,i,o,s=0){for(let r=0;r<o;r++){const a=s+V(-.35,.35);n.box(ee(["#5b2f22","#4a3b2a","#3e4038","#6a5236"]),t,e+.09+r*.17,i,.72,.15,.52,a,.02),n(A(.66,.1,.5,.01),gc[1],p(t,e+.09+r*.17,i,0,a).multiply(p(.05,0,.02)))}}const Gy=[];function Yi(n,t,e,i,o,s=0,{tall:r=o>1.4,solid:a=!0,to:c=yn}={}){const l=we(),u=p(n,t,e,0,s),f=(_,v,g)=>l(_,v,u.clone().multiply(g),.8),h=.95;for(let _=0;_<=Math.round(i/2.2);_++)f(A(.16,o,h,.03),ee(go),p(-i/2+_*i/Math.round(i/2.2),o/2,0));f(A(i,o,.1,.02),"#2a1d15",p(0,o/2,-h/2+.05));const d=Math.max(1,Math.round(o/.95));for(let _=0;_<=d;_++)f(A(i+.1,.12,h+.06,.03),ee(go),p(0,_*o/d,0));for(let _=0;_<d;_++)for(let v=-i/2+.25;v<i/2-.25;){const g=We(),w=V(.12,.26),S=_*o/d+.06;if(g<.3)v+=V(.3,1);else if(g<.72){const y=V(.42,.68);f(A(w,y,.6,.015),ee(["#5b2f22","#4a3b2a","#47483d","#6a5236",...gc]),p(v+w/2,S+y/2,.08,0,0,V(-.08,.08))),v+=w+.02}else f(new K(.1,.1,.7,7),ee(gc),p(v+.12,S+.1,.05,Le)),f(new K(.1,.1,.7,7),ee(gc),p(v+.33,S+.1,.09,Le)),f(new K(.1,.1,.7,7),ee(gc),p(v+.22,S+.28,.07,Le)),v+=.5}const m=xe(l,{tall:r,to:c});if(a){const _=Math.abs(Math.sin(s))>.5;mi({x:n,z:e,w:_?h/2+.1:i/2,d:_?i/2:h/2+.1})}return m}const S7=[[-2.9,1.7,2],[0,2.5,3],[2.9,1.7,2]];function b7(n,t,e){const i=we(),o=p(n,t,e),s=(r,a,c)=>i(r,a,o.clone().multiply(c),1);for(const[r,a]of[[-4.2,.9],[-1.7,.8],[1.7,.8],[4.2,.9]])s(A(a,4.6,2.6,.12),Ee[3],p(r,2.3,0));for(const r of[-2.9,2.9])s(A(2.2,2.6,2.4,.1),"#4b423a",p(r,3.4,-.1));s(A(9.6,1.1,2.9,.12),Ee[1],p(0,4.4,0)),s(A(4.4,1.9,2.7,.14),"#4b423a",p(0,5.7,0)),s(A(10,.35,3.2,.06),x.r0,p(0,5.05,0)),s(A(4.8,.3,3,.06),x.r0,p(0,6.7,0)),s(A(9,4,.4,.05),"#0d0907",p(0,2,-.9)),s(A(9.2,.45,3,.06),_n,p(0,.2,.2));for(const r of[-1,1])s(sn(.8,5.4,11),_n,p(r*3,7.8,-.3)),s(new K(1,1,.3,11),x.r0,p(r*3,6.6,-.3));for(const r of[-4.2,-1.7,1.7,4.2])for(const a of[1.2,3])s(A(1,.22,2.72,.03),_n,p(r,a,0));for(const[r,a,c]of S7){for(let u=-a/2;u<=a/2+.01;u+=.36)s(A(.09,.8,.12,.02),_n,p(r+u,.85,1.2));s(A(a,.12,.16,.02),x.r1,p(r,1.28,1.2));const l=Hy(a+.2,c+.4);l.m.position.set(n+r,t+c/2+.4,e+.35),yn.add(l.m),Gy.push(l.u)}xe(i,{tall:!0}),mi({x:n,z:e,w:4.75,d:1.6})}function E7(){const n=we();n(sn(1.9,5,14),_n,p(-1.2,6.6,-6.4,.5)),n(new He(2.1,.24,6,16),x.r0,p(-1.2,4.6,-5.3,Le+.5));for(const e of[-.3,.3])n.box(_n,3.6+e,4,-4.7,.09,8,.09,0,.01);for(let e=.4;e<8;e+=.5)n.box(_n,3.6,e,-4.7,.6,.06,.06,0,.01);xe(n,{tall:!0});const t=we();for(const[e,i,o]of[[-5.2,-3.2,1.1],[-4.4,-4.1,.8],[2,-4.9,.9]])t.box(ee([x.r1,x.k3,x.r0]),e,o*.35,i,o*1.3,o*.7,o,V(0,3)),t(sn(.18,1.8,7),x.k3,p(e+.3,.6,i+.2,V(.6,1.2),V(0,3))),mi({x:e,z:i,r:o*.75});xe(t)}const t0=[[8,-2.6,3.1],[28.6,-2.8,4.9],[14.6,-5.4,28.6]];function T7(){const n=we();for(const[t,e,i]of t0)n(sn(.62,1.7,11),_n,p(t,e,i,Le)),n(new K(.48,.48,.1,11),"#070605",p(t,e,i+.84,Le));xe(n)}function A7(n,t,e,i){const o=we(),s=p(n,t,e,0,i),r=(a,c,l)=>o(a,c,s.clone().multiply(l),.6);r(A(3,.16,1.5,.04),go[2],p(0,1.05,0));for(const a of[-1,1])r(A(.7,1,1.3,.04),go[0],p(a*1.05,.5,0));r(new K(.13,.17,.3,8),x.b0,p(1.15,1.28,-.4)),r(new K(.03,.03,.4,5),gc[1],p(1.17,1.55,-.4,.2,0,.3)),xe(o),mi({x:n,z:e,w:1.6,d:.95})}function R7(){E7(),T7(),b7(16.4,-3,12.2),Yi(32.9,-3,15.6,6,3,-Le),Y0([[12,-3,15.2,1.6,30,.7],[21.6,-3,13.6,1.5,26,.6],[32.2,-3,20.4,1.6,24,.5],[32.4,-3,13,1.4,16,.4]]),Y0([[5.8,-3,20.2,1.1,14,.3],[-2.4,-3,20.3,1,12,.3]]),Yi(3.4,-6,37.2,5,3.6),Yi(9.4,-6,37.2,5,2.8),A7(8.6,-6,39.8,0),vc("family",p(8.2,-4.84,39.75,-Le,0,.12),1.15),vc("face",p(9.35,-4.83,39.95,-Le,0,-.35),.8);const n=we();Ts(n,7.3,-4.87,39.6,3),Ts(n,6.1,-6,38.6,5,.6),Ts(n,11.6,-6,39.4,4,1.2),xe(n),mi({x:6.1,z:38.6,r:.55}),mi({x:11.6,z:39.4,r:.55}),Y0([[7.4,-6,38.7,1,10,.25]]);for(const[e,i,o]of[[-7.6,5.4,6],[-2.6,4.4,5.2],[10.6,4.4,5.2],[15.6,5,6]])Yi(e,-9,58.4,i,o);Yi(-9.7,-9,62.6,7.6,5,Le),Yi(-9.7,-9,77,6.6,4.4,Le),Y0([[-7.6,-9,60.2,1.7,40,.9],[15.6,-9,60.4,1.8,40,.9],[-8.6,-9,78.4,1.7,34,.8],[17,-9,78.6,1.6,34,.8]]);const t=we();for(const[e,i,o]of[[17,60.4,6],[16.4,78.6,5],[-7.8,60.4,5]])Ts(t,e,-9,i,o),Ts(t,e+.9,-9,i+.4,o-2,.8),mi({x:e+.4,z:i+.2,r:.95});xe(t)}function C7(n){for(const t of Gy)t.t.value=n}const Px=new St("#1b1713"),P7=1.7,L7=9,I7=25,Wy=8.5,D7=[-1.2,4.6,-.9],co={sun:["#d8cfbf",2.1],hemi:["#968d80","#2a231d",1.55],rim:["#d9c7a4",.6],mul:[1,.985,.95],low:[0,-.004,-.004],sat:.92},U7={a:[1.05,1,.8],ab:[.95,.95,1],b:[.95,.95,1],c:[.55,.74,1.7],w:[.42,.55,1.25],d:[1,1.05,.7],e:[.34,.6,1.5],f:[.8,.8,1.1],g:[.8,.9,1]},K0=[1,1,1],N7=new _a({color:0,emissive:"#ffb04e",emissiveIntensity:2.6,roughness:1}),$y=[[-5.2,0,2.9],[21.3,0,-3.6],[32.6,-3,27],[10.8,-3,18.2],[-3,-3,20.2],[36.4,-6,38],[25.6,-6,48],[-3.6,-6,37.6],[11.6,-6,48.4],[-9.2,-9,67],[17.4,-9,69],[4.6,-9,79.4]],F7=[16.4,-1,15],pl=[...$y.map(([n,t,e])=>I(n,t+2.3,e)),I(...F7)],Mr=new Fs("#ffeed6",0,Wy,1.5);Mr.visible=!1;xt.add(Mr);const jr={p:I(),k:0},Xy=[],dh={p:I(),k:0},k7=8,z7=1.9;function O7(){const n=we();for(const[t,e,i]of $y){n(new K(.3,.4,.25,8),_n,p(t,e+.12,i)),n(new K(.06,.08,1.9,6),_n,p(t,e+1,i)),n(new K(.4,.2,.26,8),x.r0,p(t,e+2,i));for(let s=0;s<4;s++)n(A(.05,.5,.05,.01),_n,p(t,e+2.3,i,0,s*1.57).multiply(p(0,0,.3)));const o=new Bt(new fs(.22),N7);o.position.set(t,e+2.32,i),o.scale.y=1.5,yn.add(o),mi({x:t,z:i,r:.42})}xe(n)}function B7(){xt.fog.color.copy(Px),Ge.fog.value.copy(Px),$e.color.set(co.sun[0]),$e.intensity=co.sun[1],Qn.color.set(co.hemi[0]),Qn.groundColor.set(co.hemi[1]),Qn.intensity=co.hemi[2],a0.value.set(co.rim[0]),c0.value=co.rim[1],Fm.value.setRGB(1,1,1),Wl.uniforms.k.value=0,Yn.k.value=.35,yo.distance=L7,Mr.visible=!0,mo.uniforms.mul.value.fromArray(co.mul),mo.uniforms.low.value.fromArray(co.low),mo.uniforms.sat.value=co.sat}const rf=I();let Lx="a";function H7(n,t){for(const e in br){const i=br[e];Math.abs(n.x-i.x)<i.w&&Math.abs(n.z-i.z)<i.d&&(Lx=e)}U7[Lx].forEach((e,i)=>K0[i]=ne(K0[i],e,2.2,t)),$e.intensity=co.sun[1]*K0[0],Qn.intensity=co.hemi[2]*K0[1]}function V7(n){const t=rf.copy(M.p).sub(je).setY(Bo.y);H7(t,n);const e=pl.map((o,s)=>({p:o,k:s===pl.length-1?60:26,d:o.distanceTo(t)})).concat(Xy.map(o=>({p:o.p.clone().add(I(.3,.4,z7)),k:k7*o.k,d:o.p.distanceTo(t)}))).sort((o,s)=>o.d-s.d);Rf.forEach((o,s)=>{const{p:r,k:a,d:c}=e[s];o.position.set(r.x+je.x,r.y-Bo.y,r.z+je.z),o.intensity=a*K0[2]*st(24,11,c)*(.92+.08*Math.sin(E.time*11+s*4)),o.distance=14}),jr.k=ne(jr.k,0,8,n),jr.k>.05&&(Rf[1].position.copy(jr.p),Rf[1].intensity=90*jr.k*(.85+.15*Math.sin(E.time*47))),yo.intensity*=P7;const i=E.mode==="scene"&&E.close;Mr.distance=i?14:Wy,i?Mr.position.copy(dh.p):Mr.position.copy(M.p).add(rf.fromArray(D7)),Mr.intensity=i?dh.k:I7,$e.target.position.copy(M.p).setY(0).add(rf.set(ki[0]*3,0,ki[1]*3)),$e.position.copy($e.target.position).add(rf.set(-17,25,-15))}const G7=.62,W7=.8,qy=1.75,Yy=`float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`,w2="varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",$h={t:{value:0}},Ky=Object.values(br),cp=Ky.filter(n=>!n.r),Ix=[...Ky.filter(n=>n.r).map(n=>[n.x,n.z,n.r,n.y]),...By.map(([n,t,e,i])=>[n,t,e*1.2,i])];let V1;function $7(){const n=e=>e.map(i=>new Qe(...i)),t={BX:cp.length,CY:Ix.length,LI:pl.length,SP:t0.length};return new Ie({uniforms:{t:$h.t,off:{value:yn.position},fog:{value:new St("#15120f")},bx:{value:n(cp.map(e=>[e.x,e.z,e.w,e.d]))},bt:{value:cp.map(e=>e.y)},cy:{value:n(Ix)},li:{value:n(pl.map((e,i)=>[e.x,e.y,e.z,i===pl.length-1?3:1]))},sp:{value:t0.map(([e,,i])=>new ct(e,i+qy))}},vertexShader:w2,fragmentShader:`varying vec3 w;uniform float t;uniform vec3 fog,off;
    uniform vec4 bx[${t.BX}],cy[${t.CY}],li[${t.LI}];uniform float bt[${t.BX}];uniform vec2 sp[${t.SP}];${Yy}
    void main(){vec3 p=w-off,V=normalize(w-cameraPosition);vec2 q=p.xz;
     // 가장 가까운 돌까지의 거리와 그쪽 방향
     float d=1e3;vec2 out2=vec2(0.);
     for(int i=0;i<${t.BX};i++){vec2 a=q-bx[i].xy,b=max(abs(a)-bx[i].zw,0.);float l=length(b);if(l<d){d=l;out2=b*sign(a)/max(l,.01);}}
     for(int i=0;i<${t.CY};i++){vec2 a=q-cy[i].xy;float r=length(a),l=r-cy[i].z;if(l<d){d=l;out2=a/max(r,.01);}}
     bool pool=p.y<${(Ln+.5).toFixed(1)};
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
     vec3 c=deep+m*${G7.toFixed(2)}+g*${W7.toFixed(2)};
     c+=vec3(.060,.053,.044)*max(ring,0.)*.8+vec3(.40,.36,.30)*min(foam,1.)*(.35+.65*n(q*5.+t));
     c=mix(c,fog*.5,smoothstep(45.,95.,length(q-vec2(8.,34.))));
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`})}function X7(n,t,e,i,o=1){const s=new Pr(i,26).rotateX(-Math.PI/2),r=s.attributes.position;for(let c=1;c<r.count;c++){const l=Math.atan2(r.getZ(c),r.getX(c)),u=1+.16*Math.sin(l*3+n)+.1*Math.sin(l*5+e);r.setXYZ(c,r.getX(c)*u,0,r.getZ(c)*u*o)}const a=new Bt(s,V1);a.position.set(n,t+.025,e),yn.add(a)}function q7(){V1=$7();const n=new Bt(new Xe(190,200).rotateX(-Math.PI/2),V1);n.position.set(8,Ln,34),yn.add(n);const t=new Ie({uniforms:$h,transparent:!0,depthWrite:!1,side:Te,vertexShader:w2,fragmentShader:`varying vec2 u;uniform float t;${Yy}
     void main(){float e=1.-abs(u.x-.5)*2.;float s=n(vec2(u.x*9.,u.y*5.+t*3.4))*.6+n(vec2(u.x*23.,u.y*9.+t*5.))*.4;
      float a=smoothstep(.0,.35,e)*smoothstep(.38,.6,s+e*.25);
      gl_FragColor=vec4(vec3(.50,.46,.39)*(.4+.6*s),a*.72);}`});for(const[e,i,o]of t0){const s=i-Ln,r=new Bt(new Xe(1,s,1,6),t),a=r.geometry.attributes.position;for(let c=0;c<a.count;c++)a.setZ(c,.9+.85*Math.sqrt(Math.max(0,s/2-a.getY(c))/s));r.position.set(e,i-s/2-.1,o),r.renderOrder=4,yn.add(r)}M2()}const Y7=`varying vec2 u;varying vec3 w;uniform float t;uniform float k;
 void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);
  float s=.72+.28*sin(u.x*23.+t*.3)*sin(u.x*9.-t*.17);
  gl_FragColor=vec4(vec3(.98,.93,.82)*e*s*smoothstep(0.,.4,u.y)*smoothstep(1.,.7,u.y)*k,1.);}`;function K7(n){for(const[t,e,i,o,s,r]of n)for(const a of[.42,1.2]){const c=new Bt(new Xe(o,s),new Ie({uniforms:{t:$h.t,k:{value:r}},transparent:!0,depthWrite:!1,side:Te,blending:oi,vertexShader:w2,fragmentShader:Y7}));c.position.set(t,e+s/2,i),c.rotation.set(0,a,.12),c.renderOrder=5,yn.add(c)}}let lp=0;function j7(n,t){for($h.t.value=t,lp+=n*5;lp>1;){lp--;const[e,,i]=t0[Math.random()*t0.length|0];Ae.emit({p:I(e+je.x+(Math.random()-.5),Ln-Bo.y+.3,i+je.z+qy),v:I((Math.random()-.5)*1.4,.9,.8),l:1.8,s0:.6,s1:2.4,a:.18,c:"#857b6b",dr:1})}}function Z7(){const e=we();for(let i=0;i<=4;i++){const o=-3.4+i*3.1;if(e.box(Ee[i%3],o,-3+1.6,19.15,.75,3.2,.8,0,.1),e.box(Ee[2],o,-3+.2,19.15,1,.4,1,0,.06),i!==4)for(let s=0;s<7;s++){const r=s/6*Math.PI;e(A(.62,.56,.72,.06),Ee[(s+i)%3],p(o+1.55-Math.cos(r)*1.35,-3+3.2+Math.sin(r)*1.1,19.15,0,0,r-Le))}}e.box(Ee[1],2.8,-3+4.85,19.15,13.6,.5,1,0,.08),xe(e,{tall:!0}),mi({x:2.8,z:19.15-.1,w:6.9,d:.45})}function J7(){const t=we(),e=(o,s,r,a,c,l,u,f)=>{const h=p(o,s,r,l,u,f);t(new K(a,a,c,11),ee(Ee),h);for(const d of[-1,1])t(new K(a*1.08,a*1.08,.3,11),Ee[3],h.clone().multiply(p(0,d*c/2-d*.2,0)))};e(36,-6+.85,46.2,.95,5,Le,.12,0),e(39.6,-6-2.2,49.6,.95,5.4,.9,.7,.9),xe(t),mi({x:35.95,z:46.2,w:1,d:2.6});const i=we();for(const[o,s,r,a,c,l,u,f]of[[41,43,5,4.4,.9,.16,-.3,.3],[43.5,50,5.6,5,.1,-.24,-.2,.9],[36,54,6,4.6,.5,.26,.1,.2],[29,53.2,4,3.6,.2,.3,-.12,-.4],[47,44,3.4,3,-.1,.1,-.2,.5]]){const h=p(o,Ln+c,s,l,f,u);i(A(r,.9,a,.1),"#4c4b43",h);for(let d=0;d<6;d++)i(A(r/3-.12,.16,a/2-.12,.03),ee(["#5d5f55","#50534a","#686a5e"]),h.clone().multiply(p((d%3-1)*(r/3),.5,((d>>1)%2?1:-1)*(a/4))))}for(let o=0;o<12;o++)i(A(V(.5,1.2),V(.4,.9),V(.5,1.1),.1),ee(["#55574d","#474a42"]),p(V(33,44),Ln+.1,V(50.6,54),V(0,1),V(0,3),V(0,1)));for(const[o,s,r]of[[37,49.2,.8],[35.6,49.3,.55],[37.2,42.4,.5],[24.7,40.4,.5]])i(A(r,r*.7,r*.9,.08),ee(Ee),p(o,-6+r*.25,s,V(0,.4),V(0,3),V(0,.3)));xe(i,{cast:!1});for(const o of[[29.4,-6,41.6,1.5,.7],[32.6,-6,44.4,1.9,.62],[28,-6,46,.9,.8]])X7(...o)}function Q7(){const t=we(),e=(a,c,l,u,f,h,d)=>{t(A(l,.05,u,.01),h,p(a,-6+.03,c,0,f)),t(A(l-.5,.05,u-.5,.01),d,p(a,-6+.045,c,0,f)),t(A(l-.8,.05,u-.8,.01),h,p(a,-6+.06,c,0,f));for(const m of[-1,0,1])t(A(.75,.05,.75,.01),d,p(a,-6+.075,c,0,f).multiply(p(m*l*.26,0,0,0,.785)))};e(3.4,41.6,6.2,4.2,.05,"#b3a27c","#5b4630"),e(7.6,41.4,2.8,2,-.2,"#8d7a55","#4a3b2b");for(const[a,c]of[[-.6,3],[10.9,3]])t(new K(.07,.09,c,6),go[0],p(a,-6+c/2,39.6));t(new K(.05,.05,11.6,6),go[2],p(5.15,-6+2.94,39.64,0,0,Le)),xe(t,{cast:!1});const i=we(),o=new Xe(11.6,2.9,14,5),s=o.attributes.position;for(let a=0;a<s.count;a++){const c=s.getX(a),l=s.getY(a)/2.9+.5;s.setXYZ(a,c,-6+3.05+l*1.15-Math.sin(l*Math.PI)*.38+Math.sin(c*1.3)*.07*l,39.6-l*2.7)}o.computeVertexNormals(),i(o,"#7c6846",p(5.15,0,0));for(let a=0;a<15;a++)i(A(.72,V(.3,.55),.04,.01),ee(["#7c6846","#6b5a3d","#86714c"]),p(-.2+a*.77,-6+2.82,39.62));xe(i,{tall:!0});const r=we();for(const[a,c]of[[1,39.9],[5.4,39.8]])r(A(1.3,.34,.9,.14),"#6a4f33",p(a,-6+.2,c,0,V(-.3,.3))),r(A(1,.26,.7,.12),"#86714c",p(a+.05,-6+.48,c,0,V(-.4,.4)));xe(r)}function tN(){for(const i of[.5,7.5])Yi(i+(i<4?.48:-.48),-9,61.6,4.4,5.4,i<4?Le:-Le,{solid:!1}),Yi(i-(i<4?.48:-.48),-9,61.6,4.4,5.4,i<4?-Le:Le,{solid:!1}),mi({x:i,z:61.6,w:1.05,d:2.25,wall:!0});const t=we();t.box(Wh,29,(Ln+-9)/2-.3,68.6,19,-9-Ln-.6,19,0,.05),t.box(Ee[3],29,-9-.3,68.6,19.6,.4,19.6,0,.08),xe(t,{cast:!1});for(let i=0;i<4;i++)Yi(29.4+i%2*.8,-9,61.4+i*4.4,17,5.2+i%2*.6,0,{solid:!1});const e=we();e.box(go[0],4,-9+5.6,60,9,.3,.4);for(const i of[-.3,.3])e(A(.09,5.2,.09,.01),go[2],p(18.9+.2,-9+2.4,63+i,0,0,.22));for(let i=0;i<9;i++)e(A(.07,.07,.6,.01),go[2],p(19.7-i*.12,-9+.4+i*.52,63));xe(e,{tall:!0})}function eN(){const n=new Bt(new Xe(22,14).rotateX(-Le),new Ie({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xz+vec2(0.,7.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){float r=length(p*vec2(.72,1.)),a=atan(p.x,p.y);
       float s=n(vec2(a*5.,r*.35))*.6+n(p*1.1)*.4;
       float k=smoothstep(.12,.55,1.-r/11.+(s-.5)*.75)*smoothstep(11.,7.5,abs(p.x));
       gl_FragColor=vec4(.012,.009,.007,min(k,1.)*.86);}`}));n.position.set(17.4,-2.975,20.6),n.renderOrder=1,yn.add(n);const t=we(),[e,i,o]=[16.4,15.2,5.4],s=new Bt(new Xe(o,.9).rotateX(-Le),new on({color:"#a8571c"}));s.position.set(e,-2.985,i),yn.add(s);for(let r=-o/2;r<=o/2+.01;r+=.3)t.box(_n,e+r,-2.96,i,.2,.08,1,0,.01);for(const r of[-.5,.5])t.box(_n,e,-2.95,i+r,o+.3,.12,.16,0,.02);for(const[r,a,c]of[[11.6,14,1.2],[21.6,12,1.4],[23,12.6,.8]])t(new us(c,c*.6,9),"#26211d",p(r,-3+c*.26,a,V(-.1,.1),V(0,3)));xe(t,{cast:!1})}function nN(){Z7(),J7(),Q7(),tN(),eN()}const iN=new St("#2c3a34"),oN=new St(Ql).multiplyScalar(1.15),Dx=15,sN=new St;function jy(n,t,{to:e=yn,hide:i=!1}={}){const o=new xo(n,new on,t.length);t.forEach((c,l)=>o.setMatrixAt(l,c)),o.frustumCulled=!1,e.add(o);const s=new he,r=new z,a=(c,l)=>{i&&o.setMatrixAt(c,s.copy(t[c]).scale(r.setScalar(st(.04,.4,l)))),i&&(o.instanceMatrix.needsUpdate=!0),o.setColorAt(c,sN.copy(iN).lerp(oN,l)),o.instanceColor.needsUpdate=!0};return t.forEach((c,l)=>a(l,0)),{o,set:a}}const ua={c:!1,d:!1,f:!1},Za=()=>ua.c,ao=Math.PI/2,S2=[[3.4,0,ao,()=>!0],[8.4,0,ao,()=>!0],[13,.6,ao,()=>Un.gate],[20,0,ao,()=>Un.gate],[26,2.6,0,()=>Un.gate],[26,13.4,0,()=>!ua.c],[13,22,-ao,Za],[7.4,22,-ao,Za],[2,22,-ao,Za],[-1,24.2,0,Za],[31,24.6,0,Za],[31,38,0,()=>Za()&&!ua.d],[27,44,-ao,()=>Un.bridge],[14,44,-ao,()=>Un.bridge],[.6,42,.9,()=>!0],[4,46.4,0,()=>!0],[4,60,0,()=>!ua.f],[-3,70,-ao,()=>Un.shelf],[-8,70,-ao,()=>Un.shelf],[-13,70,-ao,()=>Un.shelf]];let Zy;const up=S2.map(()=>0);function rN(){const n=ya([-1,1].map(t=>A(.42,.03,1.6,.005).applyMatrix4(p(t*.45,0,0,0,-t*.8))));Zy=jy(n,S2.map(([t,e,i])=>p(t,Dr(t,e).y+.03,e,0,i)),{hide:!0})}function aN(n){const t=M.p.x-je.x,e=M.p.z-je.z;S2.forEach(([i,o,s,r],a)=>{const c=i-t,l=o-e,u=Math.hypot(c,l),f=c*Math.sin(s)+l*Math.cos(s)>-1.5,h=Lr?.85:.8+.2*Math.sin(E.time*3.2-a*.9);up[a]=ne(up[a],r()&&f&&E.mode==="play"?h*st(Dx,Dx*.6,u):0,5,n),Zy.set(a,up[a])})}const cN=.13,lN=.42,uN=.5,fN=.05,hN=1.1,ph=[];function dN(n,t,e,i){const o=we(),s=p(n,t,e,0,i),r=(l,u,f)=>o(l,u,s.clone().multiply(f));r(A(1.5,.3,1.1,.05),_n,p(0,.15,-.2)),r(A(1.1,1.9,.7,.1),x.r0,p(0,1.1,-.3)),r(new K(.62,.62,.3,14),x.k3,p(0,1.3,.12,Le)),r(new K(.36,.36,.34,14),"#070605",p(0,1.3,.13,Le)),r(new K(.44,.44,.16,14),x.b0,p(0,2.45,-.1,Le-.5)),r(new K(.36,.36,.05,14),x.s,p(0,2.49,-.01,Le-.5)),xe(o);const a=new Zt;a.applyMatrix4(s),yn.add(a);const c=new Bt(new be(.05,.3,.03).translate(0,.13,0),new on({color:"#1b1511"}));return c.position.set(0,2.5,.04),c.rotation.x=-.5,a.add(c),{g:a,needle:c,ring:new He(.52,.085,6,22),at:I(0,1.3,.28)}}function pN(n){const t=we(),e=[];for(let i=1;i<n.length;i++){const[o,s]=[n[i-1],n[i]],r=I(s[0]-o[0],s[1]-o[1],s[2]-o[2]),a=r.length(),c=Math.max(1,Math.round(a/.75));t(Pt(o,s,.17,7),_n),t(new Mn(.24,7,5),x.b0,p(...s));const l=new he().makeRotationFromQuaternion(new Hn().setFromUnitVectors(I(0,0,1),r.divideScalar(a)));for(let u=0;u<c;u++)e.push(p(...o.map((f,h)=>f+(s[h]-f)*(u+.5)/c),0,0,0).multiply(l))}return xe(t,{cast:!1}),jy(new He(.19,.055,5,9),e)}function G1(n){const t=Dr(n.x,n.z).y,e={...n,y:t,fill:0,shown:0,rest:0,cool:0,done:!1,glow:u0(.3),n:0};if(!n.round){const i=dN(n.x,t,n.z,n.ry??0),o=new Bt(i.ring,e.glow);o.position.copy(i.at),i.g.add(o),e.needle=i.needle,mi({x:n.x,z:n.z-.2,r:.85})}return n.pipe&&(e.marks=pN(n.pipe),e.n=e.marks.o.count),e.p=I(n.x+je.x,0,n.z+je.z),ph.push(e),e}const mN=n=>{var t;return!n.done&&n.cool<=0&&(((t=n.ready)==null?void 0:t.call(n))??!0)};function gN(n){const t=Bs(),e=t?lN+uN*(M.combo===3?M.burst:M.heat):cN;n.fill=Math.min(1,n.fill+e),n.rest=0;const i=n.p.clone().setY(1.3),o=i.clone().sub(M.p).setY(0).normalize(),s=i.addScaledVector(o,n.round?-1.5:-.4);M.yaw=Math.atan2(o.x,o.z),E.slow=t?.1:.05,E.shake=Math.max(E.shake,t?.4:.16),h3(o,t?.7:.3),$s(s,o.clone().negate(),t?22:9,{sp:t?24:15,spread:.7,c:["#fff0c8","#ffb347"]}),mn(s,t?12:4,t?4:2,{c:"#d9cdb6"}),Fe(t?.7:1.1),t&&(gi(.9),Nh(.7)),zt(180+n.fill*420,.35,.12,"triangle",240+n.fill*620),!(n.fill<.999)&&(n.cool=n.again??0,n.done=!n.again,ue(1.2,2.6,900,.7),[262,392,523].forEach((r,a)=>zt(r,.8,.08,"triangle",r,a*.08)),n.full())}function vN(n){const t=M.st==="atk"?f0[M.combo-1]:null,e=t&&M.t>t.wind+.02&&M.t<t.wind+t.swing+.05;for(const i of ph){const o=mN(i),s=i.p.x-M.p.x,r=i.p.z-M.p.z,a=Math.hypot(s,r);e&&o&&!M.hits.has(i)&&a<h2()+(i.round?1.2:.3)&&(s*Math.sin(M.yaw)+r*Math.cos(M.yaw))/a>.3&&(M.hits.add(i),gN(i)),i.rest+=n,i.cool-=n,!i.done&&i.rest>hN&&(i.fill=Qt(i.fill-fN*n,0,1)),i.again&&i.cool<=0&&i.cool+n>0&&(i.fill=0),i.shown=ne(i.shown,i.fill,9,n);const c=o?.95+.35*Math.sin(E.time*4):i.done?.5:.08;i.glow.color.set("#4fe3b0").multiplyScalar(c);for(let l=0;l<i.n;l++)i.marks.set(l,Qt(i.shown*i.n-l,0,1));i.needle&&(i.needle.rotation.z=2.1-4.2*i.shown+(i.shown>.05?Math.sin(E.time*40)*.04:0)),!i.done&&i.fill>.05&&Math.random()<n*9*i.fill&&Ae.emit({p:I(i.p.x,i.y-Bo.y+2.1,i.p.z-.4),v:I(.5,2.4,0),l:.8,s0:.15,s1:1,a:.4})}}const Fn={gate:null,gateY:0,planks:[],reach:0,book:null,bookZ:0},af=17,mh=25.6,Jy=11.6,gh=8,Ux=7.5,xN=3,W1=(n,t,e)=>I(n+je.x,t-Bo.y,e+je.z),vh=(n=.4)=>{E.shake=Math.max(E.shake,n),zt(48,1.1,.4,"sawtooth",34),ue(1.2,2.2,260)};function _N(){const n=we();for(const i of[-1,1])n.box(Ee[3],af,2.3,i*3.25,1.5,4.8,1,0,.1),n.box(x.r0,af,4.85,i*3.25,1.7,.3,1.2);n.box(_n,af,4.6,0,.9,.5,6.2),xe(n,{tall:!0});const t=we();for(let i=-5;i<=5;i++)t.box(_n,0,2,i*.5,.18,4,.18,0,.03);for(const i of[.5,1.7,2.9,3.8])t.box(x.r0,0,i,0,.3,.26,5.6,0,.04);const e=new Zt;e.position.x=af,yn.add(e),xe(t,{to:e}),Fn.gate=e}function MN(){for(let n=0;n<gh;n++){const t=we(),e=(mh-Jy)/gh;t.box(x.k3,0,-.16,0,e+.25,.22,3.5,0,.03);for(const o of[-1,1])t.box(x.r0,0,-.02,o*1.68,e+.2,.42,.2,0,.03);for(const o of[-.5,.5])t.box(_n,o*e,-.04,0,.12,.08,3.3,0,.01);const i=new Zt;i.position.set(mh,-6,44),yn.add(i),xe(t,{to:i}),Fn.planks.push(i)}}function yN(){const n=we();for(const[e,i]of[[62.6,10.6],[76.4,8.6]])n.box(Ee[1],-10.9,-6.6,e,.8,5,i,0,.1);n.box(Ee[2],-10.9,-4.4,70,.9,.7,4.6),xe(n,{tall:!0});const t=we();t.box(Ee[3],-12.6,-9.35,70,5,.66,4.2);for(let e=0;e<4;e++)t.box(Ee[e%3],-11-e,-9.1,70,.94,.2,4,0,.03);xe(t,{cast:!1}),Fn.book=new Zt,yn.add(Fn.book),Yi(-11.6,-9,70,4.1,4,Le,{solid:!1,to:Fn.book})}const Qy=[];function U0(n,t,e,i,o){const s=we(),r=Dr(n,t).y,a=new Zt;for(let u=-e;u<=e+.01;u+=.55)s.box(_n,u,.55,0,.16,1.1,.16,0,.03),s(new us(.14,.34,4),x.r1,p(u,1.25,0));s.box(x.r0,0,.75,0,e*2+.3,.14,.26,0,.03),a.position.set(n,r-1.6,t),a.rotation.y=i,yn.add(a),xe(s,{to:a});const c=Math.abs(i)>.1,l={g:a,y:r,on:o,k:0};mi({x:n,z:t,w:c?.3:e+.4,d:c?e+.4:.3,when:o}),Qy.push(l)}const wn=I(4,-9,69);function wN(){const n=we();n(new K(1.75,1.9,.35,14),_n,p(wn.x,wn.y+.17,wn.z)),n(new K(1.25,1.25,1.5,14),x.r0,p(wn.x,wn.y+1,wn.z)),n(new Mn(1.25,14,5,0,6.3,0,Le).scale(1,.45,1),x.k3,p(wn.x,wn.y+1.75,wn.z)),n(sn(.2,.9,8),x.b0,p(wn.x,wn.y+2.5,wn.z));for(let e=0;e<8;e++)n(A(.5,.3,.5,.05),_n,p(wn.x,wn.y+.42,wn.z,0,e*Le/2).multiply(p(0,0,1.45)));xe(n),mi({x:wn.x,z:wn.z,r:1.6});const t=G1({round:!0,x:4,z:69+.001,again:9,ready:()=>t5(),full:SN});t.y=wn.y;for(const e of[.85,1.45]){const i=new Bt(new He(1.28,.07,5,30),t.glow);i.rotation.x=Le,i.position.set(wn.x,wn.y+e,wn.z),yn.add(i)}}let t5=()=>!1;function SN(){var t;const n=W1(wn.x,wn.y,wn.z);vh(.8),gi(1.6),Fe(.5),qc(n.clone().setY(.3),I(0,0,1),{r:Ux,l:.45,w:.5,c:Jl,flat:!0});for(let e=0;e<46;e++){const i=e/46*Math.PI*2,o=9+Math.random()*7;Ae.emit({p:n.clone().add(I(Math.sin(i)*1.4,.5,Math.cos(i)*1.4)),v:I(Math.sin(i)*o,.8,Math.cos(i)*o),l:.9+Math.random()*.4,s0:.6,s1:2.8,a:.5,c:"#cfc3ab",dr:2.2})}for(const e of[...pn]){const i=e.p.clone().sub(n).setY(0),o=i.length();!e.alive||e.rise<.8||o>Ux||((t=e.scalded)==null||t.call(e),kh(e,xN,i.divideScalar(o||1),!0))}}function bN(n){_N(),MN(),yN(),wN(),t5=()=>n("f"),G1({x:11.4,z:-1.9,pipe:[[12.2,.3,-2.3],[14.6,.3,-2.5],[16.1,.3,-2.5],[16.1,3.2,-2.5],[16.1,4.3,-1.4],[16.1,4.3,1.6]],full:()=>(Un.gate=!0,vh())}),G1({x:27.6,z:47.4,ry:0,pipe:[[27,-5.7,47.1],[25.4,-5.7,47.1],[25.2,-5.7,45.8],[25.2,-5.7,42.2]],ready:()=>ua.d,full:()=>(Un.bridge=!0,vh())}),U0(26,11.4,2.2,0,()=>n("c")),U0(31,27.8,2.1,0,()=>n("c")),U0(10.9,22,2.8,Le,()=>n("c")),U0(31,37.4,2.1,0,()=>n("d")),U0(4,58.4,2.6,0,()=>n("f"))}function EN(){Un.shelf=!0,vh(.3)}function TN(n){Fn.gateY=ne(Fn.gateY,Un.gate?-4.3:0,2.2,n),Fn.gate.position.y=Fn.gateY,Un.gate&&Fn.gateY>-4&&Math.random()<.5&&mn(W1(17,.2,(Math.random()-.5)*5),1,1.4);const t=Fn.reach;Fn.reach=Math.min(1,Fn.reach+(Un.bridge?n/1.6:0));const e=(mh-Jy)/gh;Fn.planks.forEach((i,o)=>i.position.x=mh+e/2-e*Math.min(o+1,st(0,1,Fn.reach)*gh)),Fn.reach>=1&&t<1&&(gi(1.2),Fe(.6),E.shake=.4),Fn.bookZ=ne(Fn.bookZ,Un.shelf?4.6:0,1.7,n),Fn.book.position.z=Fn.bookZ;for(const i of Qy){const o=i.on();o&&i.k<.01&&M.p.distanceTo(W1(i.g.position.x,i.y,i.g.position.z))<30&&Fe(.8),i.k=ne(i.k,o?1:0,12,n),i.g.position.y=i.y-1.6*(1-i.k)}}const Nx=10,Fx=1.18,AN=10.5,kx=6.2,RN=2.6,CN=2.6,PN=.85,LN=1.75,IN=.8,DN=2.1,UN=.45,NN=.55,FN=.6,kN=I(0,0,1),zN={stoke:PN,fire:LN,sweep:IN,vent:DN,turn:CN},ON={stoke:1.55,fire:1.3,sweep:.35,vent:2.8,turn:1.7},Zo=(n,t)=>{n.st=t,n.t=0};function BN(n,t,e){if(n.st==="vent"||n.st==="work"||n.st==="stun"||t.dot(Qc(n))>-.45)return!1;if(e&&M.burst>NN)return e5(n),!1;const i=n.p.clone().addScaledVector(t,-1.2).setY(1.7);return $s(i,t.clone().negate(),16,{sp:20,spread:.7,c:["#fff0c8","#ffb347"]}),M.v.addScaledVector(t,-9),E.slow=.06,E.shake=Math.max(E.shake,.2),Fh(n,t,.1),Fe(1.7),zt(1500,.12,.08,"square",1100),!0}function e5(n){n.alive&&(Zo(n,"vent"),n.forced=!0,Fe(.6),ue(.6,2.8,700),Gn(n.p.clone().addScaledVector(Qc(n),1.2).setY(1.7),22))}function HN(n,t){n.st==="work"?Zo(n,"stalk"):(n.st==="stalk"||t&&n.st!=="vent")&&Zo(n,"stun")}function VN(n,t,e,i){const o=Math.atan2(e.x,e.z),s=M.st!=="dead"&&E.mode==="play",r=Math.abs(da(o-n.yaw)),a=(l,u=o)=>n.yaw+=Qt(da(u-n.yaw),-l*t,l*t);let c=0;return n.st==="work"?s&&i<AN&&Math.abs(ga(n.p))<1&&(Zo(n,"stalk"),zt(200,.5,.14,"sawtooth",340),ue(.3,1.6,900)):n.st==="stalk"?(a(n.pace.turn),s&&(c=i>kx+1?1:i<kx-1.6?-.8:0),s&&n.t>n.wait&&i<la-.4&&r<.35&&(Zo(n,"stoke"),zt(90,n.pace.stoke,.2,"sawtooth",210),ue(n.pace.stoke,1.5,600))):n.st==="stoke"?(n.t<n.pace.stoke*.7&&a(n.pace.turn*.7),n.t>n.pace.stoke&&(Zo(n,"fire"),n.tick=.1,n.roar=0,gi(.8),n.v.addScaledVector(Qc(n),-3))):n.st==="fire"?(a(n.pace.sweep),Y8(n,t),E.shake=Math.max(E.shake,.07),(n.t>n.pace.fire||!s)&&(Zo(n,"vent"),n.forced=!1,ue(1.1,2.2,1900,.7),Fe(1.2))):n.st==="vent"?(Math.random()<t*26&&mn(n.p.clone().addScaledVector(Qc(n),1.3).setY(1.8),1,1.6,{c:"#cbbda3",s1:1.6}),n.t>n.pace.vent&&(Zo(n,"stalk"),n.wait=.5,Fe(1))):n.st==="stun"&&n.t>UN&&(Zo(n,"stalk"),n.wait=.35),c}function GN(n,t,e){const{st:i,t:o,r:s}=n,r=i==="stoke"?st(0,n.pace.stoke,o):0,a=i==="fire"?1:0,c=i==="vent"?1:0,l=i==="work"?1:0;n.step+=e*t*5,s.legs.forEach((g,w)=>{g.rotation.x=Math.sin(n.step+w*Math.PI)*.5*Math.abs(e)});const u=Math.sin(n.step)*.07*Math.abs(e);s.b.rotation.z=ne(s.b.rotation.z,u+(i==="stun"?Math.sin(o*50)*.08:0),14,t),s.b.rotation.x=ne(s.b.rotation.x,-.2*r+.08*a+.16*c-(i==="stun"?.2:0),12,t),s.b.position.y=Math.abs(Math.sin(n.step))*.07*Math.abs(e)+(a?Math.sin(E.time*70)*.025:0),s.lid.rotation.y=ne(s.lid.rotation.y,-(a*1.9+c*2.3+l*1.9),c||a?16:7,t);const f=l?Math.sin(o*2.4):0;s.hand(1.05,W(1.2,1.5,r)+f*.1,.45+f*.35-.4*a,.25-.5*r+.1*f);const h=.8+r*4+a*5-c*.55+n.flash;s.mg.color.copy(n.tint).multiplyScalar(h),s.fire.color.setRGB(1.5,.42,.06).multiplyScalar(l?1.1:.35+r+a*1.6+c*.5),s.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5);const{jet:d,mark:m,fill:_,u:v}=n.flame;v.t.value=E.time,v.k.value=a*(1-st(n.pace.fire-.18,n.pace.fire,o)),v.l.value=Math.min(1.15,o/.25*1.15),d.visible=!!a,a&&H8(),m.material.opacity=(i==="stoke"?.2:0)+a*.1,_.material.opacity=i==="stoke"?.42:0,_.scale.setScalar(Math.max(.01,Qt(o/n.pace.stoke,0,1)))}function WN(n,t){if(n.t+=t,n.flash=Math.max(0,n.flash-t*14),n.st==="sleep"){n.rise=0;return}if(n.st==="drop"){const s=Qt(n.t/FN,0,1);if(n.g.visible=n.t>0,n.rise=0,n.g.position.set(n.p.x,ga(n.p)+17*(1-s*s),n.p.z),s<1)return;n.rise=1,n.wait=.7,Zo(n,"stalk"),E.shake=Math.max(E.shake,.45),Fh(n,kN,.35),mn(n.p.clone().setY(.2),12,3),gi(1.2),Fe(.5)}const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,o=VN(n,t,e,i);if(n.alive){n.v.multiplyScalar(Math.exp(-7*t)),n.p.addScaledVector(n.v,t).addScaledVector(Qc(n),o*RN*t);for(const s of pn)if(s!==n&&s.alive&&s.rise>.5){const r=n.p.clone().sub(s.p),a=r.length(),c=1.1*(n.k+s.k);a<c&&a>0&&n.p.addScaledVector(r.divideScalar(a),(c-a)*.5)}jc(n.p,1),n.g.position.set(n.p.x,ga(n.p),n.p.z),n.g.rotation.y=n.yaw,p3(n,t),d3(n,t),GN(n,t,o)}}function $N(n,t,e={}){const i=O8(),o=W8();i.g.scale.setScalar(Fx),o.jet.position.set(0,H1.y,H1.z-.2),o.mark.position.set(0,.06,.4),o.fill.position.set(0,.07,.4),i.g.add(o.jet,o.mark,o.fill),i.g.position.set(n,0,t),xt.add(i.g);const s={r:i,g:i.g,b:i.b,m:i.m,mg:i.mg,mark:new In,flame:o,pace:e.calm?ON:zN,k:Fx,big:!1,p:I(n,0,t),home:I(n,0,t),v:I(),yaw:e.yaw??0,hp:Nx,max:Nx,st:e.sleep?"sleep":"work",t:0,wait:.4,step:0,tick:0,roar:0,flash:0,rise:e.sleep?0:1,alive:!0,tint:new St("#ff9430"),up:WN};return s.guard=(r,a)=>BN(s,r,a),s.struck=r=>HN(s,r),s.scalded=()=>e5(s),pn.push(s),s}const XN=4.4,qN=13,YN=.16,KN=.9,jN=Math.PI/2,ZN=[{id:"c",on:(n,t)=>t>13.4&&t<28&&n>10.5,cp:[26,13.6],waves:[[["b",15.6,16.8,{awake:!0,calm:!0,yaw:Math.PI}]],[["c",27,21],["c",19,25],["c",14,20]],[["b",30,16.5],["c",16,24]]]},{id:"w",on:(n,t)=>n<9.4&&t>19&&t<25,waves:[[["b",-1.6,22,{awake:!0,yaw:jN}]]]},{id:"d",on:(n,t)=>n>24.5&&t>39.2&&t<49.5,cp:[31,39.6],waves:[[["c",28,46],["c",34,46.5],["c",34.5,41]],[["c",28,40.5],["B",31,46.5]]]},{id:"f",on:(n,t)=>t>61&&t<81&&n>-10.5&&n<18.5,cp:[4,60.8],waves:[[["c",-3,66],["c",11,66],["c",4,75],["b",14.5,72]],[["c",-5,73],["c",12,63],["c",13,75],["c",-4,63]],[["b",-6.5,69],["c",14,67],["B",4,76]]]}],d0=ZN.map(n=>({...n,st:"wait",n:-1,from:0,list:[]})),JN=([n,t,e,i={}])=>{const o=su(t,e),s=n==="b"?$N(o.x,o.z,{yaw:i.yaw,calm:i.calm,sleep:!i.awake}):dr(o.x,o.z,{sleep:!0,big:n==="B",hp:n==="B"?qN:XN});return s.awake=!!i.awake,s.yaw0=i.yaw??s.yaw,s.awake||(s.g.visible=!1),s};function QN(){for(const n of d0)n.list=n.waves.map(t=>t.map(JN))}function tF(n){n.alive||xt.add(n.g,n.mark),Object.assign(n,{alive:!0,hp:n.max,t:0,fly:0,sq:null,flash:0,grip:null,yaw:n.yaw0}),n.st=n.awake?"work":"sleep",n.rise=n.awake?1:0,n.g.visible=n.awake,n.g.scale.setScalar(n.k),n.p.copy(n.home),Ny(n.p,1),n.v.set(0,0,0),n.mark.material&&(n.mark.material.opacity=0)}function eF(n){n.forEach((t,e)=>{t.awake||(t.st="drop",t.t=-e*YN-.25,t.yaw=Math.atan2(M.p.x-t.p.x,M.p.z-t.p.z))}),zt(420,.5,.06,"sine",90)}const nF=n=>n.some(t=>t.alive),iF=n=>d0.some(t=>t.id===n&&t.st==="on");function zx(n){var t;if(n.n++,n.busy=!1,n.n<n.list.length)return eF(n.list[n.n]);n.st="done",ua[n.id]=!0,(t=n.clear)==null||t.call(n)}function oF(){if(E.mode!=="play"||M.st==="dead")return;const n=M.p.x-je.x,t=M.p.z-je.z;for(const e of d0)if(e.st==="wait"&&e.on(n,t))e.st="on",e.n=e.from-1,e.cp&&(E.cp=su(...e.cp)),zx(e);else if(e.st==="on"&&!e.busy&&!nF(e.list[e.n])){e.busy=!0;const i=e.turn;eo(e.n+1<e.list.length?KN:.5,()=>e.turn===i&&zx(e))}}function Ox(n){for(const t of d0)t.st==="done"&&!n||(t.from=n?0:Math.max(0,t.n),t.st="wait",t.n=-1,t.busy=!1,t.turn=(t.turn??0)+1,ua[t.id]=!1,t.list.flat().forEach(tF))}const sF=(n,t)=>d0.find(e=>e.id===n).clear=t,rF=2.9,aF=.4,cF=4,ui={p:I(),t:0,glow:u0(.4),drop:null,y:0};function lF(n,t){const e=Dr(n,t).y,i=we();i(new K(1.05,.8,.75,10),Ee[0],p(n,e+.37,t)),i(new He(1,.12,5,14),Ee[2],p(n,e+.75,t,Le)),i(new K(.9,.9,.04,14),"#120d08",p(n,e+.7,t)),i(sn(.16,2.2,8),_n,p(n,e+1.1,t-1)),i(sn(.13,.9,8),_n,p(n,e+2.15,t-.6,Le)),i(new He(.26,.06,5,10),x.b0,p(n,e+2.45,t-1,Le)),xe(i);const o=new Bt(new He(1.02,.05,5,26),ui.glow);o.rotation.x=Le,o.position.set(n,e+.86,t),ui.drop=new Bt(new fs(.09),new on({color:"#d9a24a"})),ui.drop.scale.y=1.7,ui.drop.position.set(n,e+2,t-.15),yn.add(o,ui.drop),ui.y=e,ui.p.copy(su(n,t)),mi({x:n,z:t,r:1.15})}function uF(n){const t=E.mode==="play"&&M.st!=="dead"&&M.p.distanceTo(ui.p)<rF,e=M.hp<cF;ui.glow.color.set("#4fe3b0").multiplyScalar(e?.9+.35*Math.sin(E.time*4):.3),ui.drop.position.y=ui.y+2-1.25*(E.time*1.3%1)**2,ui.t-=n,t&&(E.cp=su(ui.p.x-je.x-2.2,ui.p.z-je.z),!(!e||ui.t>0)&&(ui.t=aF,M.hp++,Fr(),zt(300+M.hp*90,.3,.14,"sine",420+M.hp*90),Gn(M.p.clone().setY(1.6),6,"#ffb65a",3)))}const b2=new St("#ff9430");function $1(n,t,e=0){const i=new Zt,o=new Zt,s=new Zt,r=Vn({side:Te});i.add(o),o.add(Et(fF(n,t,e),r)),s.position.set(0,2.02,.04),o.add(s);const a=Xl({color:["#55493c","#4a4036","#5e4a38"][e%3],dark:"#2c251f",trim:t,m:r});a.g.scale.setScalar(1.12),s.add(a.g);const c=[-1,1].map(f=>{const h=Wc(.075,n,1.5,r),d=Wc(.062,x.k2,1.5,r),m=Et([L(A(.16,.16,.18,.03),t),L(A(.06,.12,.08,.02),x.k0,p(.08,0,.06))]);return o.add(h,d,m),{s:f,a:h,f:d,fist:m}}),l=(f,h,d,m)=>{const{s:_,a:v,f:g,fist:w}=c[f],S=I(_*.46,1.78,0),y=I(_*h,d,m),H=S.clone().lerp(y,.5).add(I(_*.16,-.12,-.14));no(v,S,H),no(g,H,y),w.position.copy(y)},u=f=>a.eye.color.copy(b2).multiplyScalar(W(.3,3.4,f));return l(0,.62,1.05,.15),l(1,.62,1.05,.15),u(0),{g:i,b:o,head:s,arms:c,hand:l,look:u}}function fF(n,t,e){const i=e%2?[L(new K(.2,.2,.62,8),x.r0,p(0,1.5,-.4)),...[1.3,1.68].map(o=>L(new K(.22,.22,.05,8),t,p(0,o,-.4))),L(new K(.05,.05,.5,6),x.k0,p(.12,1.98,-.42))]:[L(A(.52,.48,.24,.05),x.k1,p(0,1.52,-.38)),...[-.16,.16].map(o=>L(A(.06,.56,.28,.02),t,p(o,1.52,-.38)))];return[wi([[1.02,.28,.24,.24],[1.3,.34,.3,.26],[1.8,.42,.28,.28],[1.98,.22,.16,.18]],"#2a231d"),wi([[1.42,.4,.37,.3],[1.86,.44,.28,.3]],n,ks),wi([[1.2,.35,.33,.26],[1.44,.38,.35,.28]],x.k3,ks),wi([[.5,.42,.4,.3],[1.14,.32,.3,.26]],["#5a3d28","#4c3826","#63452e"][e%3],ks),wi([[.62,.4,.3,.36],[1.14,.31,.26,.28]],n,{from:2,to:6}),L(A(.72,.1,.6,.03),t,p(0,1.16,0)),L(A(.16,.16,.08,.02),x.b1,p(0,1.16,.32)),...Gc(-1,-.48,1.8,.2,n,x.k2),...Gc(1,.48,1.8,.2,n,x.k2),...Kl([[-.28,1.72,.2],[.28,1.72,.2],[-.22,1.3,.24],[.22,1.3,.24]],.024),Ws([[.1,1.95,-.3],[.4,2.02,-.2],[.42,1.7,.1],[.26,1.5,.28]],.03,x.k0),...i,ii(A(.016,.4,.016,.004),x.k0,p(0,1.66,.315,-.2)),ii(A(.5,.05,.03,.01),t,p(0,1.44,.345)),...[-.2,-.07,.07,.2].map(o=>Tl(o,1.44,.365,x.b1,.017)),ii(A(.24,.2,.03,.012),x.k2,p(-.12,.9,.36,-.14)),ii(A(.26,.05,.04,.012),t,p(-.12,1,.36,-.14)),...[-.18,.18].flatMap(o=>[L(new K(.07,.06,.9,7),x.k1,p(o,.62,0)),L(new Mn(.09,6,5),x.k3,p(o,.5,.02)),L(new K(.09,.1,.24,7),x.k2,p(o,.24,0)),L(A(.2,.13,.4,.03),x.k0,p(o,.07,.07))])]}function hF(n){const t=new Zt;t.add(Et([L(new K(.035,.035,.9,6),x.b0,p(0,0,.35,Math.PI/2)),L(A(.5,.26,.26,.04),x.k3,p(0,0,.8))])),n.b.add(t);const e=Et([L(A(1.3,.9,.7,.06),x.k1,p(0,.45,0),.8),L(A(1.5,.18,.85,.04),x.b0,p(0,.95,0))]);return e.position.z=1.25,n.g.add(e),i=>{const o=W(1.3,2.75,i),s=W(.72,.3,i);n.hand(1,.4,o,s),n.hand(0,.3,1.25,.6),t.position.set(.4,o,s),t.rotation.x=W(.12,-1.1,i),n.b.rotation.x=W(.2,-.06,i)}}function Bx(){const n=dr(0,0,{big:!0});return pn.pop(),xt.remove(n.mark),n.pose=(t,e,i,o,s,r,a)=>{n.rg.rotation.x+=Math.hypot(t-n.p.x,e-n.p.z)*2,n.p.set(t,0,e),n.g.position.copy(n.p),n.g.rotation.y=i,n.b.rotation.x=r;for(const c of n.arms){c.h.set(c.s*o[0],o[1],o[2]);const l=I(c.s*.78,1.85,0),u=l.clone().lerp(c.h,.5).add(I(c.s*.3,.12,-.12));no(c.a,l,u),no(c.f,u,c.h),c.cl.position.copy(c.h),c.jaws.forEach((f,h)=>f.rotation.y=(h?1:-1)*s)}n.mg.color.copy(b2).multiplyScalar(a)},n}function dF(){const n=new Zt,t=Vn({side:Te}),e=Et(Uh(),t),i=Et(Xm(),t),o=Et(qm(),t),s=I(.1,.62,0),r=I(0,1.24,0);return e.up0=i.up0=I(0,1,0),no(e,I(),s),no(i,s,r),o.position.copy(r),n.add(e,i,o),n.scale.copy(Ot.scale),n.add(Et([Ws([[0,.05,0],[.08,-.1,.04],[.02,-.26,.1]],.025,x.b1),Ws([[0,.05,0],[-.07,-.08,-.03],[-.13,-.2,0]],.02,x.k0)])),n}function pF(){const n=new K(.5,.09,1,20,1,!0);n.translate(0,.5,0);const t={k:{value:0},c:{value:b2}},e=new Bt(n,new Ie({transparent:!0,depthWrite:!1,side:Te,blending:oi,uniforms:t,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*(.42-.26*y)*smoothstep(1.,.9,y),1.);}"}));e.frustumCulled=!1,e.renderOrder=8;const i=I(0,1,0);let o=!0;return{m:e,aim:(s,r,a)=>{e.visible=o||a>.01,o=!1;const c=r.clone().sub(s),l=c.length()||.01;e.position.copy(s),e.quaternion.setFromUnitVectors(i,c.divideScalar(l)),e.scale.set(1,l,1),t.k.value=a}}}const Sn=-9,Hx=["hand","face","family","sky"],hi={readers:[],lamps:[],sheet:null,eyes:null};function mF(n,t,e){const i=new on({color:"#000"}),o=new Bt(new fs(.2),i),s={p:I(n,t,e),k:0,m:i};o.position.copy(s.p),o.scale.y=1.4,yn.add(o);const r=we();r(new K(.3,.16,.2,7),_n,p(n,t-.32,e)),r(new us(.32,.24,7),_n,p(n,t+.42,e)),xe(r),Xy.push(s),hi.lamps.push(s)}function gF(){const n=we();n.box(Ee[1],-21,Sn+4.6,64.2,14.6,10,.7,0,.1),n.box(Ee[3],-27.9,Sn+4.6,70,.7,10,12,0,.1);for(const e of[-26,-21,-16])n.box(go[1],e,Sn+7.6,65.4,.5,.6,3.2);n.box(go[0],-21,Sn+6.1,64.9,13.4,.2,1),xe(n,{tall:!0}),Yi(-24.6,Sn,65.2,4.6,2.1),Yi(-17.4,Sn,65.2,4.6,2.1),Yi(-26.9,Sn,73.4,3.6,1.9,Le);for(let e=0;e<30;e++){const i=-26.6+e%15*.8+V(-.12,.12),o=Sn+(e<15?3.15:4.2)+V(-.16,.16);vc(Hx[(e*7+(e>>2))%4],p(i,o,64.58+e%3*.012,0,0,V(-.12,.12)),V(.7,1.05))}for(let e=0;e<20;e++){const i=65.4+e%10*.95+V(-.1,.1),o=Sn+(e<10?3.05:4.1)+V(-.14,.14);vc(Hx[(e*5+(e>>1))%4],p(-27.32+e%3*.012,o,i,0,Le,V(-.12,.12)),V(.75,1.1))}vc("sky",p(-25.8,Sn+4.55,64.68),3);const t=we();Ts(t,-25.6,Sn,67.2,6),Ts(t,-24.7,Sn,66.6,4,.7),Ts(t,-16,Sn,74.6,5,.3),Ts(t,-26.4,Sn,70.6,3,1);for(let e=0;e<3;e++)t(A(.9,.5,.7,.04),go[e],p(-18.4+e*.95,Sn+.25,66.6,0,We()));t(new K(.05,.05,1.3,6),x.b0,p(-24.7,Sn+1.2,66.6,.3,0,.5)),xe(t);for(const[e,i,o]of[[-25.2,66.9,.95],[-16,74.6,.6],[-26.4,70.6,.6],[-17.4,66.6,1.3]])mi({x:e,z:i,r:o});Y0([[-22,Sn,70,4.5,60,.12],[-25,Sn,68.5,2,40,.5]],[-21,71.2,1.15]);for(const e of[[-22.9,-6.55,65.3],[-26.8,-6.7,72.4],[-15.9,-6.55,65.4],[-26.7,-5.2,67.4],[-19.4,-6.4,65.3]])mF(...e);hi.sheet=vc("sky",p(-23,Sn+1.2,70.4,-Le),1.25),[[-22.9,70.6,1.5],[-26.3,66,1.2],[-15.6,66.4,-.6]].forEach(([e,i,o],s)=>{const r=$1(["#6a4a35","#4f4a3c","#59402f"][s],x.b0,s);r.g.position.set(e,Sn,i),r.g.rotation.y=o,s||r.g.scale.setScalar(1.22),yn.add(r.g),hi.readers.push(Object.assign(r,{yaw:o,lit:0}))}),hi.eyes=new Bt(new Xe(.72,.09).rotateY(Le),new on({color:"#ff9430"})),hi.eyes.position.set(-10.42,Sn+2.15,70.3),yn.add(hi.eyes)}let cf=0;function vF(n,t,e,i){cf=ne(cf,e&&t>8.5?1:0,9,n);const o=Math.sin(i*.9)>.97?.1:1;hi.eyes.visible=cf>.02,hi.eyes.scale.y=o*cf,hi.eyes.position.z=70.2+Math.sin(i*.5)*.5}function xF(){for(const n of hi.lamps)n.m.color.set("#ffb35a").multiplyScalar(.06+1.1*n.k)}const Ce={slip:2.2,look:3.6,up:7,calm:9.2,same:10.8,lamps:13,end:19},Vx=[-19,71],Gx=[-21,71.2],n5=-.95,_F=[-20.6,-4.2,75.6],MF=62,yF=-16.4,wF=2.6,Uo={t:-1,tremble:1},qo=(n,t,e)=>I(n+je.x,t-Bo.y,e+je.z),lf=(n,t)=>se.aspect<1?t:n,SF=new Hn().setFromEuler(new $n(1.85,.12,0,"YXZ")),bF=new Hn().setFromEuler(new $n(.62,.1,0,"YXZ")),EF=I(-.66,1.4,.12),TF=I(-.5,2,.36);function AF(n,t){const e=qo(Vx[0],0,Vx[1]).setY(0),i=e.clone().sub(M.p).setY(0),o=i.length();o>.12?(M.v.copy(i.multiplyScalar(Math.min(wF,o*4)/o)),M.p.addScaledVector(M.v,t),M.yaw=Ai(M.yaw,Math.atan2(M.v.x,M.v.z),7,t)):(M.v.set(0,0,0),M.yaw=Ai(M.yaw,W(-1.5,n5,st(Ce.up-.5,Ce.up+.6,n)),4,t));const s=st(Ce.look-.8,Ce.look,n)*(1-st(Ce.up-.3,Ce.up+.6,n)),r=st(Ce.up,Ce.up+1.5,n);Ot.rotation.x=.18*s-.08*r,Hh(),On.rotation.x=.45*s-.62*r,Tn.quaternion.slerpQuaternions(SF,bF,r),Tn.position.lerpVectors(EF,TF,r),nu()}function i5(n){const t=1-(1-Qt((n-Ce.slip)/1,0,1))**3,e=W(1.6,.55,t);hi.sheet.position.set(W(-23,Gx[0],t),Sn+W(1.25,.09,Math.min(1,t*1.5))+Math.sin(t*9)*.12*(1-t),W(70.4,Gx[1],t)),hi.sheet.rotation.set(-Math.PI/2+Math.sin(t*8)*.5*(1-t),0,e)}function o5(n,t){const[e,...i]=hi.readers,o=st(Ce.calm,Ce.calm+1,n),s=st(Ce.same,Ce.same+1.6,n);Uo.tremble=1-o;const r=Math.sin(n*61)*.016*Uo.tremble;e.g.position.x=-22.9+r,e.g.position.y=Sn-.3*(1-o),e.b.rotation.x=W(.42,-.04,o),e.g.rotation.y=W(W(2.7,1.25,st(Ce.slip-.6,Ce.slip+.5,n)),n5,st(Ce.same-.3,Ce.same+.9,n)),dh.p.copy(qo(..._F)),dh.k=MF*W(.12,1,st(Ce.up,Ce.same,n)),e.head.rotation.x=W(.35,0,o)-.6*s,e.head.rotation.y=Math.sin(n*2.6)*.25*Uo.tremble,e.hand(0,W(.2,.55,o),W(1.35,1,o),W(.42,.2,o)),e.hand(1,W(W(.12,.55,o),.34,s),W(W(1.2,1,o),3.05,s),W(W(.46,.2,o),.95,s)),e.lit=ne(e.lit,n<Ce.slip?.05:W(.2,.75,o),5,t),e.look(e.lit*(1-.6*Uo.tremble*(Math.sin(n*23)>.4))),i.forEach((a,c)=>{const l=st(Ce.lamps+1+c*.9,Ce.lamps+2.4+c*.9,n);a.look(l*.7),a.g.position.y=Sn-.9*(1-l),a.b.rotation.x=.5*(1-l),a.head.rotation.x=-.35*st(Ce.lamps+3.2,Ce.lamps+4.4,n)})}const RF=()=>[[0,.01,qo(-16.4,-4,82.5),qo(-21,-7.6,69.6),lf(30,44)],[Ce.look-.5,Ce.look+.7,qo(-20.3,-5.4,74.6),qo(-20.9,-8.7,71),lf(32,40)],[Ce.up-.7,Ce.up+.5,qo(-21,-6.9,79.4),qo(-21.3,-6.35,70),lf(33,50)],[Ce.lamps,Ce.end-.5,qo(-20.8,-5.6,82),qo(-21.6,-5.9,68),lf(33,52)]];function CF(n){for(const[t,e,i,o,s]of RF()){const r=st(t,e,n);if(!r)break;$i.p.lerp(i,r),$i.f.lerp(o,r),$i.fov=W($i.fov,s,r),r>=1&&($i.p.copy(i),$i.f.copy(o),$i.fov=s)}}function PF(n,t){const e=i=>n>=i&&n-t<i;e(.3)&&(ue(.3,1.2,1500,1.4),Fe(1.6)),e(Ce.slip)&&ue(.7,.9,2600,.8),e(Ce.look+.6)&&zt(330,3,.07,"sine"),e(Ce.up+.6)&&zt(415,3,.07,"sine"),e(Ce.same+.7)&&(zt(554,3.4,.07,"sine"),zt(277,3.4,.07,"triangle")),hi.lamps.forEach((i,o)=>e(Ce.lamps+o*.5)&&zt(392+o*66,1.4,.06,"triangle")),n>Ce.lamps+1&&n3(t,.7),e(Ce.end)&&(fe("end").classList.remove("off"),fe("again").disabled=!1)}function LF(n){Uo.t+=n;const{t}=Uo;AF(t,n),i5(t),o5(t,n),hi.lamps.forEach((e,i)=>e.k=ne(e.k,t>Ce.lamps+i*.5?1:0,5,n)),CF(t),PF(t,n)}function IF(){Uo.t>=0||!Un.shelf||E.mode!=="play"||M.st==="dead"||M.p.x-je.x>yF||(Uo.t=0,E.mode="scene",E.scene=LF,E.close=!0,M.st="walkto",M.v.set(0,0,0),E.atk=E.dod=0,fe("hud").classList.add("off"),fe("pad").style.display="none",Sa(),$c(0,2.5))}function DF(){Uo.t=-1,E.close=!1;for(const n of hi.lamps)n.k=0;i5(0),o5(0,1)}const UF=20260802,NF=[0,.6],FF=16,kF=.7,zF=1.7;let X1=0,Wx=1;function fp(){const n=Fy(M.p),t=Bo.y-n;if(t){Bo.y=n,M2();for(const e of Ae.L)e.p.y+=t;for(const e of wa.L)e.p.y+=t;for(const e of ra)e.m.position.y+=t,e.r+=t}}function OF(n){X1+=n;const t=Qt(X1/kF,0,1);M.p.y=FF*(1-t*t),!(t<1)&&(M.p.y=0,E.mode="play",M.st="idle",E.shake=.5,gi(1.3),Fe(.6),mn(M.p.clone().setY(.2),16,3.4,{c:"#a89c88"}),fe("hud").classList.remove("off"),Fr())}I3({id:2,fog:[48,96],bounds:{slide:Ny,floorY:Z8,room:Uy,clear:j8},build(){pM(UF),J8(),v7(),R7(),q7(),nN(),K7([[-1,0,.4,5.5,17,.2],[23,-3,20,6,20,.07],[4,-9,66,8,24,.07],[31,-6,42,4.5,18,.06]]),O7(),rN(),bN(iF),lF(8.8,45.8),gF(),QN(),sF("f",()=>eo(1.1,EN)),q8(n=>{jr.p.copy(n),jr.k=1})},enter(){B7(),Object.assign(Un,{gate:!1,bridge:!1,shelf:!1});for(const n of ph)Object.assign(n,{fill:0,shown:0,done:!1,cool:0});Ox(!0),DF(),M.hp=4,M.p.copy(su(...NF)),M.yaw=1.2,M.v.set(0,0,0),M.st="walkto",E.cp=M.p.clone(),E.mode="scene",E.scene=OF,E.close=!1,X1=-.45,fp(),Ro.copy(M.p),$c(.55,2),eo(.05,()=>fe("black").classList.add("off"))},leave(){xt.fog.color.copy(Ir),Ge.fog.value.copy(Ir),$e.color.set("#ffdcb4"),$e.intensity=3.5,Qn.color.set("#cfc0ab"),Qn.groundColor.set("#3d3128"),Qn.intensity=2.1,a0.value.set("#ffcf96"),c0.value=.75,Wl.uniforms.k.value=1,Yn.k.value=1,yo.distance=5,Mr.visible=!1,$c(1,1),E.close=!1,M.st="idle",M.p.y=0},respawn(){fp(),Ox(!1)},up(n){Uo.t<0&&fp(),J3(n),oF(),vN(n),uF(n),TN(n),aN(n),IF(),xF(),C7(E.time),j7(n,E.time),Ry();const t=M.p.x-je.x,e=M.p.z-je.z;if(vF(n,Math.hypot(t+10.4,e-70),e>58&&!Un.shelf,E.time),(Wx-=n)<0){Wx=zF*(.4+Math.random()*1.2);const i=900+Math.random()*900;zt(i,.16,.02,"sine",i*1.5),zt(i,.16,.008,"sine",i*1.5,.22)}},late:V7,info:()=>({zone:2,fights:d0.map(n=>n.id+n.st+n.n).join(),open:Object.values(Un).map(Number).join(""),fill:ph.map(n=>n.fill.toFixed(2)).join(),end:+Uo.t.toFixed(1),y:Bo.y})});const BF={whole:"whole",torn:"torn",fitted:"armed",armed:"armed"};function Ho(n){for(const e in os)os[e].visible=e===BF[n];const t=n==="armed";jm.visible=t,KM.visible=t,iu.visible=!t,hy.visible=n==="whole",ou.show(t),vy.show(t)}const ni={a:{x:-17,z:3,w:6.5,d:6,y:12},b:{x:-17,z:-14,w:6.5,d:5,y:13.2},c:{x:-17,z:-32,w:6.5,d:5,y:17},d:{x:17,z:-33,w:6.5,d:6,y:17}},di=1.15,ru=[{kind:"plank",gate:0,pts:[[-14.6,12,-1.6],[-14.6,12,-3],[-14.6,13.2,-9],[-14.6,13.2,-10.4]]},{kind:"stair",pts:[[-12.6,13.2,-17.4],[-12.6,13.2,-19],[-12.6,17,-27],[-12.6,17,-28.4]]},{kind:"pipe",gate:1,pts:[[-12,17,-32.5],[-10.5,17,-32.5],[10.5,17,-32.5],[12,17,-32.5]]},{kind:"stair",pts:[[12.6,17,-37.4],[12.6,17,-41.5],[13.4,17,-41.5],[21.6,21.5,-41.5],[23.6,21.5,-41.5]]},{kind:"stair",pts:[[23.6,21.5,-41.5],[23.6,21.5,-45],[21.6,21.5,-45],[12,26,-45],[9.6,26,-45]]},{kind:"stair",pts:[[9.6,26,-45],[9.6,26,-46.2],[9.6,30,-53],[9.6,30,-54.4],[13.4,30,-53.6],[13.4,30,-52.2],[9.6,30,-54.4]]}],Wn={x:17,y:30,z:-51,deck:5.2},zo=[{x:-20,y:12,z:.6,r:1.15,h:1.9,n:5},{x:-20.4,y:17,z:-33.4,r:1.3,h:2,n:6},{x:Wn.x,y:Wn.y,z:Wn.z,r:1.9,h:1,n:8}],HF=[{x:-21.6,z:-15.4},{x:-21.6,z:7.2},{x:21.4,z:-29}],$x={x:-13.2,z:5.6},e0=[!1,!1,!1],VF=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,o=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(o,0))+Math.min(Math.max(i,o),0)},N0={d:0,y:0};function Nl(n,t,e=!1){N0.d=1e9;const i=(o,s)=>o<N0.d&&(N0.d=o,N0.y=s);for(const o in ni)i(VF(n,t,ni[o]),ni[o].y);i(Math.hypot(n-Wn.x,t-Wn.z)-Wn.deck,Wn.y);for(const o of ru)if(!(!e&&o.gate!=null&&!e0[o.gate]))for(let s=1;s<o.pts.length;s++){const[r,a,c]=o.pts[s-1],[l,u,f]=o.pts[s],h=l-r,d=f-c,m=Qt(((n-r)*h+(t-c)*d)/(h*h+d*d),0,1);i(Math.hypot(n-r-h*m,t-c-d*m)-di,W(a,u,m))}return N0}const E2=xM({box:[en.x-26,en.x+26,en.z-59,en.z+12],out:(n,t)=>Nl(n-en.x,t-en.z,!0).d,floor:(n,t)=>Nl(n-en.x,t-en.z,!0).y+en.y}),GF=.32;for(const n of zo)E2.circle(n.x+en.x,n.z+en.z,n.r+GF);const WF=(n,t)=>Math.min(-Nl(n-en.x,t-en.z).d,E2.dist(n,t)),Xx=.14;let zf=0;function $F(n,t=.5){Im(WF,n,t),zf+=Qt(Nl(n.x-en.x,n.z-en.z).y-zf,-Xx,Xx),n.y=zf+en.y}function XF(n){e0.fill(!1),zf=ni.a.y,n.set($x.x+en.x,ni.a.y,$x.z+en.z)}let hp=7;const Ne=(n=0,t=1)=>(hp=hp*16807%2147483647,n+(t-n)*hp/2147483647),Ri=n=>n[Math.floor(Ne(0,n.length))],s5=["#4a3226","#57402f","#3f352c","#5b4a3a","#503a2c"],au=["#332c27","#3b322b","#453529"],zi="#241e19",Pe=(n,t,e)=>new be(n,t,e),Rn=(n,t,e,i=8)=>new K(n,t,e,i),cu=()=>({parts:[],win:[]}),gt=(n,t,e,i,o=0)=>n.parts.push(L(t,e,i,o));function qx(n,t,e,i,o,s,r){const a=Math.cos(i),c=-Math.sin(i),l=Math.max(1,Math.floor((o-1.2)/2.1));for(let u=s;u<r-1.5;u+=2.7)for(let f=0;f<l;f++){const h=(f-(l-1)/2)*2.1;Ne()<.12||n.win.push({m:p(t+a*h,u,e+c*h,0,i),lit:Ne()<.5?Ne(.55,1):0})}}function Yx(n,t,e,i,o,s,r,a){for(let c=0;c<a;c++){const l=Ne(-o/2+.5,o/2-.5);gt(n,Pe(Ne(.4,.7),.2,.1),r,p(t+Math.cos(i)*l,Math.round(Ne(1,s-1)/.25)*.25,e-Math.sin(i)*l,0,i))}}function r5(n,{x:t,z:e,w:i,d:o,h:s,near:r=!1}){const a=Ri(s5),c=Ri(au);gt(n,Pe(i,s,o),a,p(t,s/2,e),7),gt(n,Pe(i+.4,1.1,o+.4),zi,p(t,.55,e));for(let h=3.6;h<s-1;h+=2.7)gt(n,Pe(i+.22,.2,o+.22),c,p(t,h,e),0);for(const h of[-1,1])for(const d of[-1,1])gt(n,Pe(.7,s,.7),c,p(t+h*i/2,s/2,e+d*o/2),6);gt(n,Pe(i+.7,.28,o+.7),c,p(t,s-.35,e)),gt(n,Pe(i+1,.22,o+1),zi,p(t,s-.1,e));const l=t<0?1:-1;if(qx(n,t,e+o/2,0,i,5,s),qx(n,t+l*i/2,e,l*Math.PI/2,o,5,s),!r)return;Yx(n,t,e+o/2,0,i,s,c,26),Yx(n,t+l*i/2,e,l*Math.PI/2,o,s,c,26);for(let h=-i/2+.7;h<i/2;h+=1.1)gt(n,Pe(.22,.45,.4),zi,p(t+h,s-.65,e+o/2+.2));for(let h=-o/2+.7;h<o/2;h+=1.1)gt(n,Pe(.4,.45,.22),zi,p(t+l*(i/2+.2),s-.65,e+h));const u=t+l*(i/2+.28),f=e+Ne(-o,o)*.3;gt(n,Rn(.16,.16,s-1,7),x.r1,p(u,s/2,f));for(let h=2;h<s;h+=2.4)gt(n,Rn(.23,.23,.22,7),x.b0,p(u,h,f))}function qF(n,{x:t,z:e,w:i,d:o,h:s,ridge:r="z"},a=.42){const c=r==="z"?i:o,l=(r==="z"?o:i)+1,u=c*a,f=Ri(au),h=p(t,s,e,0,r==="z"?0:Math.PI/2),d=new vi;d.moveTo(-c/2,0),d.lineTo(c/2,0),d.lineTo(0,u-.15);const m=new Ci(d,{depth:l-1,bevelEnabled:!1});m.translate(0,0,-(l-1)/2),gt(n,m,Ri(s5),h);const _=Math.atan2(u,c/2),v=Math.hypot(u,c/2)+.5,g=Math.ceil(v/1.1);for(const w of[-1,1])for(let S=0;S<g;S++){const y=(S+.5)/g*v-.5,H=p(w*(c/2-Math.cos(_)*y),Math.sin(_)*y+.12,0,0,0,-w*(_-.07));gt(n,Pe(v/g+.25,.13,l),S%2?f:zi,h.clone().multiply(H))}return gt(n,Pe(.4,.24,l+.15),x.k3,h.clone().multiply(p(0,u+.1,0))),u}function YF(n,{x:t,z:e,w:i,d:o,h:s}){const r=Math.max(2,Math.round(o/3)),a=o/r;for(let c=0;c<r;c++){const l=new vi;l.moveTo(-a/2,0),l.lineTo(a/2,0),l.lineTo(a/2,1.9);const u=new Ci(l,{depth:i,bevelEnabled:!1});u.translate(0,0,-i/2);const f=e-o/2+a*(c+.5);gt(n,u,Ri(au),p(t,s,f,0,-Math.PI/2));for(let h=-i/2+1;h<i/2;h+=1.5)n.win.push({m:p(t+h,s+1,f+a/2,0,0),lit:.8})}}function a5(n,t,e,i,o=1){const s=p(t,e,i,0,0,0,o);for(const r of[-1,1])for(const a of[-1,1])gt(n,Pt([r*1.1,0,a*1.1],[r*.85,2,a*.85],.1),x.k1,s);gt(n,Pe(2.6,.16,2.6),x.k1,s.clone().multiply(p(0,2,0))),gt(n,Rn(1.3,1.4,2.5,12),x.r1,s.clone().multiply(p(0,3.3,0)));for(const r of[2.4,3.3,4.2])gt(n,Rn(1.43,1.43,.12,12),x.k0,s.clone().multiply(p(0,r,0)));gt(n,Rn(.1,1.6,.9,12),x.k2,s.clone().multiply(p(0,5,0)))}function q1(n,t,e,i,o=1){const s=p(t,e,i,0,0,0,o);gt(n,Rn(.3,.34,1,8),x.k3,s.clone().multiply(p(0,.5,0))),gt(n,Rn(.12,.62,.35,8),x.r0,s.clone().multiply(p(0,1.25,0))),gt(n,Rn(.42,.42,.1,8),x.b0,s.clone().multiply(p(0,.85,0)))}function T2(n,t,e,i=1.2){let o=t;for(let s=1;s<=6;s++){const r=s/6,a=[W(t[0],e[0],r),W(t[1],e[1],r)-i*4*r*(1-r),W(t[2],e[2],r)];gt(n,Pt(o,a,.035,3),x.k0),o=a}}function KF(n,t,e,i,o=3.4){gt(n,Rn(.07,.1,o,5),x.k1,p(t,e+o/2,i)),gt(n,Pe(1.3,.1,.1),x.k1,p(t,e+o-.3,i));for(const s of[-.5,.5])gt(n,Rn(.06,.08,.2,5),x.s,p(t+s,e+o-.15,i))}function Kx(n,t,e,i,o,s=!1){gt(n,Dn([[i*1.35,0],[i*1.3,1.6],[i*1.05,2],[i*.8,o-1.6],[i*1.05,o-1.2],[i*1.05,o-.7],[i*.92,o-.6],[i*1,o],[i*.66,o],[i*.6,o-2.5]],s?16:12),x.k2,p(t,0,e));const r=u=>W(i*1.05,i*.8,u/o),a=s?1.6:4;for(let u=3;u<o-2;u+=a){const f=Math.round((u-3)/a)%3===0;gt(n,Rn(r(u)+.08,r(u)+.08,f?.34:.14,s?16:12),f?x.r0:x.k1,p(t,u,e))}const c=t+i*.35,l=u=>e+Math.sqrt(Math.max(0,r(u)**2-(i*.35)**2))+.22;for(const u of[-.25,.25])gt(n,Pt([c+u,2,l(2)],[c+u,o-1,l(o-1)],.04),x.b0);for(let u=2.5;u<o-1;u+=s?.5:1.2)gt(n,Pe(.5,.05,.05),x.b0,p(c,u,l(u)))}const ar=9.6,jx=[26,-66],c5=[[-31,-23,1.6,27],[32,-31,1.6,25],[-13,-64,1.8,30],[32,-68,1.9,33],[3,-86,2.1,30],[-36,-78,2,28],[48,-92,2.1,34],[20,-106,2,31]],jF=[...Object.values(ni).map(n=>[n.x,n.z,n.w+.6,n.d+.6]),[-14,-23,4.5,4.5],[16.5,-48,9.5,11]],ZF=(n,t,e,i)=>!jF.some(o=>Math.abs(n-o[0])<o[2]+e/2&&Math.abs(t-o[1])<o[3]+i/2);function JF(n,t,e){const{x:i,z:o,w:s,d:r,h:a}=t;for(const[c,l,u,f]of[[i,o+r/2,s,.3],[i,o-r/2,s,.3],[i-s/2,o,.3,r],[i+s/2,o,.3,r]])gt(n,Pe(u+.3,.7,f+.3),Ri(au),p(c,a+.3,l));s>6&&Ne()<.5&&a5(n,i-s*.2,a,o-r*.15,Ne(.7,1));for(let c=0;c<e;c++)q1(n,i+Ne(-s,s)*.38,a,o+Ne(-r,r)*.38,Ne(.8,1.4));if(Ne()<.6){const c=[i-s*.35,a+.45,o+r*.3],l=[i+s*.35,a+.45,o+r*.3];gt(n,Pt(c,l,.16,7),x.r1),gt(n,Pt(l,[l[0],l[1],o-r*.3],.16,7),x.r1),gt(n,new Mn(.26,7,5),x.b0,p(...l))}}function QF(n,t){r5(n,t);const e=Ne();if(e<.4){const i=qF(n,t,Ne(.3,.45)),o=t.x+t.w*.25;gt(n,Pe(.9,i+1.4,.9),x.r0,p(o,t.h+i*.5+.4,t.z-t.d*.2)),gt(n,Pe(1.15,.2,1.15),zi,p(o,t.h+i+1,t.z-t.d*.2));for(const s of[-.22,.22])gt(n,Rn(.14,.18,.5,7),x.r1,p(o+s,t.h+i+1.3,t.z-t.d*.2))}else e<.65?YF(n,t):JF(n,t,3)}function tk(n){for(let t=-ar+1;t<ar;t+=1.9)for(let e=22;e>-76;e-=1.9)gt(n,Pe(1.82,.12,1.82),Ri([x.g0,x.g1,"#534a40"]),p(t,-.06+Ne(-.02,.02),e));gt(n,Pe(280,.1,280),x.k1,p(0,-.2,-70));for(const t of[-1,1])for(let e=20;e>-76;e-=3.4)gt(n,Pe(1.1,.3,3.3),x.k3,p(t*(ar-.4),.1,e));for(const[t,e,i]of[[12.4,-19,.5],[10.2,-20.4,.28],[11,-47,.55],[14,-62,.4]]){gt(n,Pt([-ar-1,t,e],[ar+1,t,e],i,10),x.r1);for(let o=-8;o<=8;o+=4)gt(n,Rn(i*1.25,i*1.25,.3,10),x.b0,p(o,t,e,0,0,Math.PI/2))}for(let t=4;t>-70;t-=13)T2(n,[-ar,9.6,t],[ar,9,t-3],.7)}const ek=[{p:[-9.1,7.5,-21.6],r:2,ry:Math.PI/2,v:.8},{p:[9.1,8.6,-12],r:2.4,ry:Math.PI/2,v:-.6},{p:[9.1,6.4,-7],r:1.4,ry:Math.PI/2,v:1.05},{p:[-9.1,7,12],r:1.6,ry:Math.PI/2,v:.9},{p:[27.6,19,-56],r:2.2,ry:0,v:.7},{p:[5.4,19.5,-66],r:2.6,ry:0,v:-.5}];function nk(n,t){return ek.map(({p:e,r:i,ry:o,v:s})=>{const r=[L(new He(i,i*.09,6,26),x.b0),L(Rn(i*.16,i*.16,.5,9),x.r0,p(0,0,0,Math.PI/2))];for(let l=0;l<6;l++)r.push(L(Pe(i*.1,i*1.95,i*.08),x.k3,p(0,0,0,0,0,l*Math.PI/6)));const a=Et(r);a.position.set(...e),a.rotation.set(0,o,0,"YXZ"),t.add(a);const c=o?[e[0]+Math.sign(e[0])*1.4,e[1],e[2]]:[e[0],e[1],e[2]-1.4];return gt(n,Pt(e,c,.16,7),x.k1),{m:a,v:s}})}const xh=[I(-60,24,-70),I(60,27,-58)],Y1=7;function ik(n,t){T2(n,xh[0].toArray(),xh[1].toArray(),0);const e=new xo(Dn([[0,-1.9],[.5,-1.9],[.7,-1],[.62,-1],[.05,-.95],[.05,0],[0,0]],7).toNonIndexed(),Gl,Y1),i=e.geometry.attributes.position.count,o=new St(x.k1);return e.geometry.setAttribute("color",new Bn(new Float32Array(i*3).map((s,r)=>[o.r,o.g,o.b][r%3]),3)),e.frustumCulled=!1,t.add(e),e}function ok(n,t){const e=Et([L(Pe(1.2,.16,.26),zi,p(0,.82,.08),0,0),L(Pe(1.3,.14,.4),x.k3,p(0,-.8,.12),0,0),...[-.5,0,.5].map(c=>L(Pe(c?.12:.06,1.6,.16),zi,p(c,0,.06),0,0)),L(Pe(1,.06,.12),zi,p(0,.15,.06),0,0)]).geometry,i=n.win.filter(({m:{elements:c}})=>Math.abs(c[12])<jx[0]&&c[14]>jx[1]),o=new xo(e,Gl,i.length),s=new on({color:"#fff"}),r=new xo(new Xe(.95,1.55),s,n.win.length),a=new St;return i.forEach(({m:c},l)=>o.setMatrixAt(l,c)),n.win.forEach(({m:c,lit:l},u)=>{r.setMatrixAt(u,c.clone().multiply(p(0,0,.03))),r.setColorAt(u,a.setScalar(l||.045))}),o.frustumCulled=r.frustumCulled=!1,t.add(o,r),s}let Ac;function A2(){if(Ac)return Ac;const n=new Zt,t=cu();n.position.copy(en),tk(t);for(const s of[-1,1])for(let r=0;r<6;r++)for(let a=22;a>-118;){const c=Ne(6.5,10),l=r?Ne(7.5,11):11,u=s*(ar+5.6+r*12.6+(r?Ne(0,1.5):0)),f=r?Ne(7,13)+r*.9:Ne(8,11)+(a<-56?5:0);if(ZF(u,a-c/2,l,c))QF(t,{x:u,z:a-c/2,w:l,d:c,h:f,near:!r&&a>-30});else{a-=1;continue}a-=c+Ne(.4,1.8)}for(const s of c5)Kx(t,...s);Kx(t,Wn.x,Wn.z,3,Wn.y-.3,!0);for(const s of Object.values(ni))r5(t,{x:s.x,z:s.z,w:s.w*2,d:s.d*2,h:s.y,near:!0});const e=[[-23,12,8.4],[-23,13.2,-10],[-23,17,-27.6],[23,17,-27.8]];e.forEach(([s,r,a],c)=>{KF(t,s,r,a),c&&c<3&&T2(t,[e[c-1][0],e[c-1][1]+3.2,e[c-1][2]],[s,r+3.2,a],.8)});const i=nk(t,n),o=ik(t,n);return n.add(Et(t.parts)),xt.add(n),Ac={g:n,glass:ok(t,n),spin:i,cans:o}}const sk=new he;function rk(n){for(const t of Ac.spin)t.m.rotation.z=n*t.v;for(let t=0;t<Y1;t++){const e=xh[0].clone().lerp(xh[1],(n*.025+t/Y1)%1);Ac.cans.setMatrixAt(t,sk.copy(p(e.x,e.y,e.z,0,0,Math.sin(n*1.3+t)*.06)))}Ac.cans.instanceMatrix.needsUpdate=!0}const K1=.75,ak=1.25,l5=[-4.6,-2.8,-1,1,2.8,4.6],Zx=5,j1=16,ck=16,lk=7.4,Fl=12,uk=()=>ya([L(Dn([[.2,2],[.42,1.9],[.44,1.5],[.36,1.2],[.46,.8]],8),x.k3,null,0,0),L(A(.96,.14,.5,.04),x.r0,p(0,1.86,0),0,0),L(new K(.08,.1,.3,6),x.k0,p(0,2.1,0),0,0),...Dh(x.k2,x.k0,p(0,2.18,.08,.3,0,0,1.45))]),fk=()=>ya([L(new K(.075,.06,.84,6),x.k1,p(0,-.42,0),0,0),L(A(.2,.13,.4,.03),x.k0,p(0,-.83,.08),0,0)]),hk=()=>ya([L(new K(.07,.08,1.1,6),x.k1,p(0,-.5,0),0,0),L(new K(.035,.035,.8,5),x.b0,p(0,-1.05,.3,Math.PI/2),0,0),L(A(.3,.52,.3,.04),x.k0,p(0,-1.05,.72),0,0)]),dp=(n,t)=>{const e=new xo(n,Gl,t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e};let Ui;function dk(n){if(Ui)return Ui;const t=l5.length*j1,e=Fl*2;Ui={body:dp(uk(),t+e),legs:dp(fk(),(t+e)*2),arms:dp(hk(),e),n:t,w:e};const i=[];for(let o=0;o<e;o++){const[s,r,a]=R2(o);i.push(L(A(.8,.95,1.1,.06),x.k1,p(s+a*1.25,.47,r))),i.push(L(A(.62,.16,.8,.03),"#a5522a",p(s+a*1.25,1.03,r)))}return n.g.add(Ui.body,Ui.legs,Ui.arms,Et(i)),Ui}const R2=n=>{const t=n<Fl?-1:1;return[t*lk,5-n%Fl*3.6,t]},Of=new he,u5=new he,uf=I();function Jx(n,t,e,i,o,s){Of.copy(p(t,e,i,0,o)),Ui.body.setMatrixAt(n,Of);for(const r of[0,1])Ui.legs.setMatrixAt(n*2+r,u5.copy(Of).multiply(p(r?.2:-.2,.92,0,(r?1:-1)*s)))}function pk(n){const t=Math.floor(n/K1),e=n/K1-t,i=t+st(0,.7,e),o=Math.cos(i*Math.PI)*.46,s=Math.sin(st(0,.7,e)*Math.PI)*.07,r=Zx*j1;let a=0;l5.forEach((l,u)=>{const f=u<3?-1:1;for(let h=0;h<j1;h++){const d=((f*i*ak+h*Zx)%r+r)%r;Jx(a++,l,s,ck-r+d,f<0?Math.PI:0,o)}});const c=e<.78?W(-.75,-2.5,st(.08,.6,e)):W(-2.5,-.75,((e-.78)/.22)**2);for(let l=0;l<Ui.w;l++){const[u,f,h]=R2(l);Jx(a++,u,0,f,h*Math.PI/2,0),uf.set(.52,1.8,.1),Ui.arms.setMatrixAt(l,u5.copy(Of).multiply(p(uf.x,uf.y,uf.z,c)))}for(const l of[Ui.body,Ui.legs,Ui.arms])l.instanceMatrix.needsUpdate=!0}function mk(){for(const n of[1,2,3,4,Fl+2,Fl+4]){const[t,e,i]=R2(n);Gn(I(t+i*1.2,1.2,e).add(en),5,"#ffb65a",3.5)}}const Wo={day:new St("#7d6a52"),night:new St("#3b3027"),sunD:new St("#ffdcb4"),sunN:new St("#e0a068"),star:new St("#7fa8ff"),rim:new St("#ffcf96"),slate:new St("#8f9696"),dusk:new St("#cdb9a2")},f5=1.9,Fi={stage:null,beat:-1,far:0,t:0};let Xr=null;const No=(n,t,e)=>I(n,t,e).add(en),fa=(n,t)=>se.aspect<1?t:n;function h5(n){for(const[t,e,,i]of c5)Math.random()<n*3.4&&Ae.emit({p:No(t,i,e),v:I(.9,3.4,.2),l:9,s0:2.4,s1:11,a:.6,c:"#2b231b",dr:.08})}function C2(){if(Fi.stage=A2(),dk(Fi.stage),Fi.stage.g.visible=!0,Fi.beat=-1,Fi.far=se.far,se.far=450,yo.visible=!1,Ae.L.length=0,Xr)Ae.L.push(...Xr.smoke);else for(let t=0;t<90;t++)h5(.1),Ae.up(.1);const n=(Xr==null?void 0:Xr.flow)??0;return Xr=null,n}function P2(n=!1){Xr=n?{smoke:[...Ae.L],flow:Ge.flow.value}:null,Fi.stage.g.visible=!1,se.far=Fi.far,yo.visible=!0,Ae.L.length=wa.L.length=0,Zl(0,E.time),$c(1,1),xt.fog.color.copy(Ir),xt.fog.near=Ph,xt.fog.far=Lh,Ge.fog.value.copy(Ir),Ge.flow.value=Ge.slit.value=0,Ge.glow.value=.12,Ge.star.value=1,$e.color.set("#ffdcb4"),$e.intensity=3.5,Qn.color.set("#cfc0ab"),Qn.intensity=2.1,a0.value.set("#ffcf96"),c0.value=.75,Yn.k.value=1}function L2(n,t=0,e=0){xt.fog.color.copy(Wo.night).lerp(Wo.day,n),xt.fog.near=W(14,26,e),xt.fog.far=W(92,112,e),Ge.fog.value.copy(xt.fog.color).multiplyScalar(W(1.5,1,n)),$e.color.copy(Wo.sunN).lerp(Wo.dusk,e).lerp(Wo.sunD,n).lerp(Wo.star,t),$e.intensity=W(W(1.5,2.3,e),3,n)+t*.6,Qn.color.set("#cfc0ab").lerp(Wo.slate,e).lerp(Wo.star,t*.6),Qn.intensity=W(W(1.5,2.5,e),1.9,n),a0.value.copy(Wo.rim).lerp(Wo.star,t),c0.value=W(.5,.75,n)+t*.5,Yn.k.value=0,Fi.stage.glass.color.set("#ffa94d").multiplyScalar(W(1.7,.35,n))}function I2(n){Ge.slit.value=f5,Ge.glow.value=.85,Ge.star.value=.6,Ge.flow.value=n}function D2(n,t=!1){const e=Math.floor(Fi.t/K1);e!==Fi.beat&&(Fi.beat=e,t&&mk(),n&&(zt(74,.22,.42*n,"sine",36),ue(.07,1.6*n,420,1.2),zt(e%2?560:620,.16,.05*n,"triangle")))}function U2(n){Fi.t+=n,h5(n),rk(Fi.t),pk(Fi.t)}const cr={line:4.6,rise:7,end:9.6},Qx=2.7;function gk(n,t){if(n<cr.line){const e=n/cr.line;t.p.copy(No(0,W(7.6,8.4,e),15)),t.f.copy(No(0,W(7.6,8.6,e),-14)),t.fov=fa(46,62)}else{const e=(n-cr.line)/(cr.end-cr.line),i=st(cr.rise,cr.end,n);t.p.copy(No(-5.7,2.9+i*1.2,W(8.4,6,e))),t.f.copy(No(-7.2-i*2,4.4+i*9.5,-12)),t.fov=fa(42,58)}}const vk={dur:cr.end,begin(){C2(),Ho("whole")},update(n,t,e){L2(n>Qx*2.5?0:st(.2,.8,.5+.5*Math.cos(n/Qx*Math.PI*2))),I2(.01+n*.03),U2(t),D2(1,!0),gk(n,e),M.st="walkto",M.v.set(0,0,0),M.p.copy(No(0,-60,-30))},end:()=>P2()},N2=["#5d4630","#6b5238","#4f3c2a"],xk=1.35,_k=[1,1,2,2,2,2],p0=(n,t)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],kl=(n,t,e)=>n.map((i,o)=>W(i,t[o],e)),Xh=(n,t)=>{const e=p0(n,t),i=Math.hypot(e[0],e[2]);return[-e[2]/i,0,e[0]/i]},Is=(n,t,e,i=0)=>[n[0]+t[0]*e,n[1]+i,n[2]+t[2]*e];function Z1(n,t,e,i,o=.1){const s=Xh(e,i),r=Math.max(1,Math.round(Math.hypot(...p0(e,i))/1.5));for(const a of[-1,1])for(let c=0;c<r;c++){const l=kl(e,i,(c+Ne(.06,.14))/r),u=kl(e,i,(c+Ne(.78,.94))/r);n.add(new Bt(Pt(Is(l,s,a*(di-.07),o),Is(u,s,a*(di-.07),o),.075,4),t))}}function ml(n,t,e,i,o=.95){const s=Xh(t,e),r=Math.hypot(...p0(t,e)),a=Math.max(1,Math.round(r/1.8)),c=(l,u)=>Is(kl(t,e,l),s,i*(di+.08),u);gt(n,Pt(c(0,o),c(1,o),.05,5),x.b0),gt(n,Pt(c(0,o*.5),c(1,o*.5),.03,4),x.r0);for(let l=0;l<=a;l++)gt(n,Pt(c(l/a,-.2),c(l/a,o),.045,5),x.r1)}function Mk(n,t,e){const i=Xh(t,e),o=p0(t,e),s=Math.hypot(o[0],o[2]),r=Math.atan2(o[0],o[2]),a=Math.round(s/.42);for(const c of[-1,1])gt(n,Pt(Is(t,i,c*di,-.22),Is(e,i,c*di,-.22),.16,4),x.k3),ml(n,t,e,c,c*i[2]>.5||c*i[0]>.5?.6:1);for(let c=0;c<a;c++){const l=kl(t,e,(c+.5)/a);gt(n,Pe(di*2,.1,.36),Ri([x.g1,x.k3,"#665848"]),p(l[0],l[1]-.07,l[2],0,r)),gt(n,Pe(di*2,.09,.05),x.b0,p(l[0]-o[0]/s*.18,l[1]-.05,l[2]-o[2]/s*.18,0,r))}}function yk(n,t,e){const i=Xh(t,e),o=Math.max(2,Math.round(Math.hypot(...p0(t,e))/.3));for(let s=0;s<=o;s++){const r=kl(t,e,s/o);gt(n,Pt(Is(r,i,-di,-.05),Is(r,i,di,-.05),.07,4),s%3?x.k3:x.g1)}for(const s of[-1,0,1])gt(n,Pt(Is(t,i,s*di,-.14),Is(e,i,s*di,-.14),.1,4),x.k1)}function ff(n,t,e,i,o=1.3,s=1.3){const r=[[-o,-s],[o,-s],[o,s],[-o,s]];r.forEach(([a,c],l)=>{const[u,f]=r[(l+1)%4];gt(n,Pt([t+a,0,i+c],[t+a,e-.1,i+c],.13,4),x.k3);for(let h=e-.4,d=0;h>2;h-=3,d++)gt(n,Pt([t+a,h,i+c],[t+u,h,i+f],.07,4),x.r0),d<5&&gt(n,Pt([t+a,h,i+c],[t+u,h-3,i+f],.045,4),x.r1)})}function wk(n,t,e){const i=t[1]-.95,o=t[2];gt(n,Pt([t[0]-1,i,o],[e[0]+1,i,o],.85,16),x.r1);for(let s=t[0];s<=e[0];s+=3.5){gt(n,Rn(1.02,1.02,.3,16),x.b0,p(s,i,o,0,0,Math.PI/2));for(let r=0;r<8;r++){const a=r/8*Math.PI*2;gt(n,Pe(.42,.12,.12),x.k1,p(s,i+Math.cos(a)*.94,o+Math.sin(a)*.94))}}for(let s=t[0]-.9;s<e[0]+1;s+=.44)gt(n,Pe(.38,.1,di*2+Ne(-.1,.12)),Ri(N2),p(s,t[1]-.06,o+Ne(-.04,.04),0,Ne(-.03,.03)));for(const s of[-1,1]){ml(n,t,e,s,s>0?.55:1);for(const r of[-1,1])gt(n,Pt([(e[0]-.4)*r,t[1]+(s>0?.5:3.6),o+s*1.3],[r*3,t[1]+.3,o+s*1.25],.04,4),x.k0)}for(const s of[-1,1])gt(n,Pt([(e[0]-.4)*s,t[1]-1,o-1.3],[(e[0]-.4)*s,t[1]+3.8,o-1.3],.13,6),x.k3)}function Sk(n){const{x:t,y:e,z:i,deck:o}=Wn;for(let s=0;s<40;s++){const r=s/40*Math.PI*2;gt(n,Pe(.7,.12,3.1),Ri(N2),p(t+Math.sin(r)*(o-1.6),e-.07-s%2*.02,i+Math.cos(r)*(o-1.6),0,r));const a=[t+Math.sin(r)*o,i+Math.cos(r)*o],c=(s+1)/40*Math.PI*2,l=[t+Math.sin(c)*o,i+Math.cos(c)*o];gt(n,Pt([a[0],e-.14,a[1]],[l[0],e-.14,l[1]],.16,4),x.k3),s%5===0&&gt(n,Pt([a[0],e-.2,a[1]],[t+Math.sin(r)*2.4,e-3.6,i+Math.cos(r)*2.4],.13,5),x.r0);const u=h=>h[0]<t-3.4&&Math.abs(h[1]-i+1.4)<3.2;if(u(a)||u(l))continue;const f=Math.cos(r)>.3?.55:1;gt(n,Pt([a[0],e+f,a[1]],[l[0],e+f,l[1]],.05,5),x.b0),s%2&&gt(n,Pt([a[0],e-.1,a[1]],[a[0],e+f,a[1]],.05,5),x.r1)}}function bk(n,t,[,e,i]){const o=cu(),s=Math.hypot(...p0(e,i))+.5,r=new Zt;for(const a of[-.78,0,.78])gt(o,Pe(.74,.12,s),Ri(N2),p(a,-.06,-s/2+.2+Ne(-.1,.1)));for(let a=.6;a<s;a+=1.4)gt(o,Pe(di*2,.1,.24),x.r0,p(0,-.16,-a));for(const a of[-1,1])gt(o,Rn(.14,.14,.4,8),x.b0,p(a*(di+.1),0,0,0,0,Math.PI/2));return r.add(Et(o.parts)),Z1(r,t,[0,0,-.1],[0,0,-s+.4],.04),r.position.set(...e),n.add(r),{o:r,down:Math.atan2(i[1]-e[1],e[2]-i[2]),t:0}}function Ek(n,[,t]){const e=cu();for(let o=-1;o<=1;o+=.33)gt(e,Pt([0,0,o],[0,1.5,o],.05,5),x.r1);for(const o of[.1,.8,1.5])gt(e,Pt([0,o,-1.15],[0,o,1.15],.07,4),x.b0);gt(e,Rn(.36,.36,.1,12),x.b1,p(0,.8,0,0,0,Math.PI/2));const i=Et(e.parts);return i.position.set(...t),n.add(i),{o:i,y:t[1],t:0}}function Tk(n,t){const e=[1,2].map(()=>u0(.3)),i={marks:e,plank:null,gate:null};return ru.forEach((o,s)=>{const r=e[_k[s]-1];if(o.kind==="plank")i.plank=bk(t,r,o.pts);else if(o.kind==="pipe")wk(n,o.pts[1],o.pts[2]),Z1(t,r,o.pts[0],o.pts[3]),i.gate=Ek(t,o.pts);else for(let a=1;a<o.pts.length;a++){const c=o.pts[a-1],l=o.pts[a],u=Math.abs(c[1]-l[1])>.1,f=Object.values(ni).some(h=>Math.abs(l[0]-h.x)<=h.w&&Math.abs(l[2]-h.z)<=h.d&&l[1]===h.y);u?Mk(n,c,l):!f&&l[0]!==13.4&&l[1]!==ni.b.y&&yk(n,c,l),(u||a===1&&s===3)&&Z1(t,r,c,l,u?.06:.04)}}),ff(n,23.6,21.5,-43.2,1.2,2.6),ff(n,12.7,16.8,-41.5,1.1,1.1),ff(n,9.6,26,-45.4,1.1,1.1),ff(n,9.6,30,-53.8,1.1,1),ml(n,[23.7,21.5,-40.4],[23.7,21.5,-46.1],1),ml(n,[9.5,26,-46.1],[9.5,26,-43.9],1),ml(n,[9.5,30,-55.4],[9.5,30,-52.4],1),gt(n,Pe(2.4,.16,2.4),zi,p(12.6,16.86,-41.4)),Sk(n),i}function Ak(n,t,e){const i=n.plank,o=i.t;i.t=t[0]?i.t+e:0;const s=Math.min(1,i.t/.6)**2,r=i.t>.6?Math.abs(Math.sin((i.t-.6)*13))*.13*Math.exp(-(i.t-.6)*5):0;return i.o.rotation.x=W(xk,i.down,s)+r,n.gate.t=t[1]?n.gate.t+e:0,n.gate.o.position.y=n.gate.y-1.75*Math.min(1,n.gate.t/.5)**2,o<.6&&i.t>=.6}const Rk=3.4,hf=.6,F2=[[-23.4,12,1.6],[-23.4,17,-32.2]],Ck=11,Pk=F2.map(n=>`vec3(${n.map(t=>t.toFixed(1)).join()})`),Lk=zo.map(n=>`vec4(${[n.x,n.y,n.z,n.r].map(t=>t.toFixed(2)).join()})`),Ik=[...new Set([...Object.values(ni).map(n=>n.y),Wn.y])].map(n=>`step(abs(vRoof.y-${n.toFixed(1)}),.09)`).join("+"),Dk=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoof;`).replace("#include <project_vertex>",`#include <project_vertex>
vRoof=(modelMatrix*vec4(transformed,1.)).xyz-vec3(${en.x.toFixed(1)},${en.y.toFixed(1)},${en.z.toFixed(1)});`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRoof;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float pond=0.;{
        float flat_=smoothstep(.75,.95,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz))*min(1.,${Ik});
        vec2 p=vRoof.xz;
        float wide=paintNoise(vec3(p*.42,vRoof.y*.3)),fine=paintNoise(vec3(p*2.6,3.)),grit=paintNoise(vec3(p*10.,5.));
        vec3 c=diffuseColor.rgb;
        c*=mix(1.12,.74,smoothstep(.45,.8,wide*.65+fine*.35)*flat_);
        c*=.9+.2*grit;
        vec4 st[3]=vec4[3](${Lk.join()});
        for(int i=0;i<3;i++){
          float d=length(p-st[i].xz)-st[i].w,near=1.-smoothstep(1.5,3.,abs(vRoof.y-st[i].y));
          c*=mix(1.,.30,near*flat_*smoothstep(${Rk.toFixed(1)},.0,d+(fine-.5)*1.8)*step(0.,d));
        }
        float w=paintNoise(vec3(p.x*.55+7.,p.y*.8,11.))*.8+fine*.2;
        float damp=smoothstep(${(hf-.26).toFixed(2)},${hf.toFixed(2)},w)*flat_;
        pond=smoothstep(${hf.toFixed(2)},${(hf+.06).toFixed(3)},w)*flat_;
        c*=mix(1.,.72,damp);
        diffuseColor.rgb=mix(c,vec3(.05,.045,.043),pond*.6);
        roughnessFactor=mix(mix(roughnessFactor,.5,damp),.5,pond);
      }`).replace("#include <opaque_fragment>",`{vec3 lp[2]=vec3[2](${Pk.join()});
        for(int i=0;i<2;i++){
          vec3 to=lp[i]+vec3(.8,2.7,0.)-vRoof;
          float d=length(to),face=saturate(dot(normal,normalize((viewMatrix*vec4(to,0.)).xyz)));
          float fall=pow(1.-smoothstep(0.,${Ck.toFixed(1)},d),1.5)*step(abs(vRoof.y-lp[i].y-1.),2.);
          outgoingLight+=(diffuseColor.rgb*5.5+pond*.05)*vec3(1.,.52,.19)*fall*(.2+.8*face);
        }}
      outgoingLight+=pond*fogColor*(.25+1.5*pow(paintNoise(vec3(vRoof.x*.5,vRoof.z*.9,2.)),2.));
#include <opaque_fragment>`)},Uk=Vn({each:{key:"roof",patch:Dk}}),Nk=["#4c4a48","#494745","#504d4a","#464442"],Fk=.02,t_=20,J1=(n,t)=>ru.some(({pts:e})=>e.some((i,o)=>{if(!o)return!1;const s=e[o-1],r=i[0]-s[0],a=i[2]-s[2],c=Qt(((n-s[0])*r+(t-s[2])*a)/(r*r+a*a),0,1);return Math.hypot(n-s[0]-r*c,t-s[2]-a*c)<di+.35}));function kk(n,t){const{x:e,z:i,w:o,d:s,y:r}=t,a=Math.round(o*2/1.6),c=Math.round(s*2/2.1);for(let u=0;u<a;u++)for(let f=0;f<c;f++)gt(n,Pe(o*2/a-.05,.1,s*2/c+.1),Ne()<.06?x.r1:Ri(Nk),p(e-o+(u+.5)*o*2/a,r-Fk+Ne(-.008,.008),i-s+(f+.5)*s*2/c,.012));const l=(u,f,h,d,m)=>{const _=Math.round(Math.hypot(h-u,d-f)),v=w=>[u+(h-u)*w/_,f+(d-f)*w/_],g=Math.atan2(h-u,d-f);for(let w=0;w<_;w++){const[S,y]=v(w+.5);if(J1(S,y)||(gt(n,Pe(.5,.42,.97),Ri(au),p(S,r+.2,y,0,g)),gt(n,Pe(.66,.1,1),x.k3,p(S,r+.44,y,0,g)),!m))continue;const[H,P]=v(w),[U,F]=v(w+1);gt(n,Pt([H,r+1.15,P],[U,r+1.15,F],.055,5),x.b0),gt(n,Pt([H,r+.8,P],[U,r+.8,F],.035,4),x.r0),w%2===0&&gt(n,Pt([H,r+.3,P],[H,r+1.15,P],.055,5),x.r1)}};l(e-o,i-s,e+o,i-s,!0),l(e-o,i-s,e-o,i+s,!0),l(e+o,i-s,e+o,i+s,e>0),l(e-o,i+s,e+o,i+s,!1)}function zk(n){const[t,e,i]=HF;a5(n,t.x,ni.b.y,t.z,1.05),q1(n,e.x,ni.a.y,e.z,1.5),q1(n,i.x,ni.d.y,i.z,1.9),gt(n,Rn(1.15,1.2,.3,14),zi,p(i.x,ni.d.y+.1,i.z));for(const o of Object.values(ni)){const s=o.z-o.d-.33,r=o.y+.62,a=o.x+o.w-.4,c=u=>gt(n,Rn(.25,.25,.22,8),x.b0,p(u,r,s,0,0,Math.PI/2));for(let u=o.x-o.w+1;u<o.x+o.w;u+=2.6)J1(u,s)||c(u);let l=null;for(let u=a-o.w*2+.8;u<=a+.01;u+=.1)if(!(J1(u,s)||u>a-.05))l??(l=u);else if(l!==null){gt(n,Pt([l,r,s],[u,r,s],.17,8),x.r1);for(const h of[l,u])c(h);l=null}}}function Ok(n,[t,e,i]){gt(n,Rn(.07,.1,3.2,6),zi,p(t,e+1.6,i)),gt(n,Pe(.9,.08,.08),zi,p(t+.4,e+3.15,i)),gt(n,Rn(.07,.36,.3,8),x.b0,p(t+.8,e+2.95,i))}const Bk=new on({color:new St("#ffb04e").multiplyScalar(1.5)});function Hk(n){for(const[t,e,i]of F2){const o=new Bt(new Mn(.15,8,6),Bk);o.position.set(t+.8,e+2.78,i),n.add(o)}}function Vk(n,{x:t,y:e,z:i,r:o,h:s}){for(let a=0;a*.26<s-.3;a++){const c=Math.round(o*Math.PI*2/.62);for(let l=0;l<c;l++){const u=(l+a%2/2)/c*Math.PI*2;gt(n,Pe(.56,.26-.04,.3),Ri(["#a4583a","#93492f","#b0684a","#8a4a33"]),p(t+Math.sin(u)*(o-.12),e+(a+.5)*.26,i+Math.cos(u)*(o-.12),0,u))}}gt(n,Dn([[o+.16,0],[o+.1,.24],[o-.06,.26]],24),zi,p(t,e,i)),s>1.5&&gt(n,Rn(o+.08,o+.08,.16,24),x.k3,p(t,e+s*.5,i)),gt(n,Dn([[o-.02,s-.32],[o+.15,s-.26],[o+.15,s],[o*.72,s],[o*.7,s-.9],[0,s-.9]],24),x.b1,p(t,e,i)),gt(n,Rn(o*.71,o*.71,.04,20),"#080604",p(t,e+s-.12,i))}function Gk(n,{x:t,y:e,z:i,r:o,h:s,n:r}){const a=[];for(let c=0;c<r;c++){const l=cu();for(let f=0;f<t_;f++){const h=(f+c/r+Ne(-.2,.2))/t_*Math.PI*2,d=f%3===0,m=d?o*.92:o+.06,_=Ne(.75,1.15);gt(l,new Ah(.34,0),Ri(["#0f0c0a","#16120e","#1b1612"]),p(Math.sin(h)*m,d?s:Ne(.15,s-.1),Math.cos(h)*m,0,h,0,d?I(_*1.3,_*.45,_*1.2):I(_*1.3,_*1.1,_*.45)))}const u=Et(l.parts);u.position.set(t,e,i),n.add(u),a.push({o:u,t:-1})}return a}function Wk(n,{x:t,y:e,z:i,r:o,h:s}){const r=u0(.3);for(let a=0;a<9;a++){const c=new Bt(new He(o+.3,.07,6,6,Ne(.45,.6)).rotateX(Math.PI/2),r);c.position.set(t,e+s-.1,i),c.rotation.y=a/9*Math.PI*2,n.add(c)}return r}let Ds;function d5(n){if(Ds)return Ds;const t=new Zt,e=cu();for(const a of Object.values(ni))kk(e,a);zk(e),F2.forEach(a=>Ok(e,a)),Hk(t),zo.forEach(a=>Vk(e,a));const i=Tk(e,t),o=zo.map(a=>Gk(t,a)),s=zo.map(a=>Wk(t,a)),r=Et(e.parts,Uk);return n.g.add(r),E2.mesh(n.g),t.add(r),n.g.add(t),Ds={g:t,ways:i,dirt:o,rings:s}}const $k=()=>Ds.dirt.flat().forEach(n=>(n.t=-1,n.o.visible=!0,n.o.scale.setScalar(1),n.o.position.y=n.y??(n.y=n.o.position.y))),Xk=(n,t)=>Ds.dirt[n][t].t=0,e_=.16,n_=.045,qk=.28;function p5(n,t,e,i){const o=.95+.45*Math.sin(n*4);Ds.rings.forEach((s,r)=>i_(s,r===e?o*1.15:e<0||r<e?n_:e_)),Ds.ways.marks.forEach((s,r)=>i_(s,r+1===e?o:e<0||r+1<e?n_:e_));for(const s of Ds.dirt.flat()){if(s.t<0||!s.o.visible)continue;s.t+=t;const r=Qt(s.t/qk,0,1);s.o.scale.set(1+r*.22,1-r*.55,1+r*.22),s.o.position.y=s.y-r*r*.5,r===1&&(s.o.visible=!1)}return Ak(Ds.ways,i,t)}const Yk=u0(1).color,i_=(n,t)=>n.color.copy(Yk).multiplyScalar(t),oc=.3,Rc=1.5,k2=90,Kk=.34,jk=.13,o_=.12,Zk=.42,m5=1.24,Jk=.2,Qk=.13,pe={o:null,t:9,side:1,tilt:1.3,lean:0,bits:null,list:[],next:0};function tz(){if(pe.o)return;const n=[L(Pt([0,-.7,0],[0,Rc,0],.045,6),"#7a5a38",null,0,0),L(new K(.1,.1,.3,8),x.b1,p(0,Rc,0),0,0)];for(let t=0;t<5;t++)for(let e=0;e<12;e++){const i=(e+t/2)/12*Math.PI*2,o=.52-Math.abs(t-2)*.07,s=Rc+(t-2)*.11;n.push(L(Pt([0,s,0],[Math.sin(i)*o,s+(t-2)*.04,Math.cos(i)*o],.028,3),e%2?"#93836b":x.s,null,0,0))}pe.o=Et(n),Ot.add(pe.o),pe.bits=new xo(new Cm(.13),new _a({color:"#17120e",roughness:.95}),k2),pe.bits.frustumCulled=!1,Ot.parent.parent.add(pe.bits)}function g5(n){tz(),pe.o.visible=pe.bits.visible=!0,!n&&(pe.list.length=0,pe.t=9)}function v5(){Ot.rotation.x-=pe.lean,pe.lean=0,pe.o.visible=pe.bits.visible=!1}function s_(n=.1){pe.t=0,pe.side*=-1,pe.tilt=Math.acos(Qt((n+Zk)/Ot.scale.y-m5,-Rc,Rc)/Rc)}function ez(n,t){for(let e=0;e<t;e++)pe.list[pe.next++%k2]={p:n.clone().add(hn(.7)),v:hn(3).add(I(0,3.6,0)),r:hn(3),t:0}}const F0=I(),df=I(),j0=new Hn,pp=new Hn,Z0=new $n,r_=new he,nz=I();function iz(n,t,e){const i=Qt(Math.hypot(M.v.x,M.v.z)/9.4,0,1),o=Math.max(t,1-st(oc+o_,oc+o_+.3,pe.t)),s=-Math.cos(Math.min(pe.t,oc)/oc*Math.PI*2)*(1-t),r=Math.sin(pe.t*4.2)*t,a=s*Kk+r*.1;F0.set(W(.66,.2+pe.side*jk*(1-t),o),W(1.2,m5,o),W(.18,.42+a,o)),Z0.set(W(-.5*i-.12,pe.tilt,o),0,W(-.25,0,o),"YXZ"),F0.lerp(df.set(.58,.98,.16),e),Z0.x=W(Z0.x,2.75,e),pe.lean=o*(1-t)*(Jk+Qk*s),Ot.rotation.x+=pe.lean,Hh(),pp.copy(Ot.quaternion).invert(),df.copy(F0).multiply(Ot.scale).sub(Ot.position).applyQuaternion(pp).divide(Ot.scale),F0.lerp(df,o*(1-e)),j0.setFromEuler(Z0),j0.slerp(pp.multiply(j0),o*(1-e));const c=1-Math.exp(-(pe.t<oc?45:14)*n);pe.o.position.lerp(F0,c),pe.o.quaternion.slerp(j0,c),fi.position.copy(pe.o.position),fi.quaternion.copy(pe.o.quaternion),is.position.lerp(df.set(0,.5,0).applyQuaternion(pe.o.quaternion).add(pe.o.position),o),is.quaternion.slerp(pe.o.quaternion,o),nu()}function x5(n,t=0,e=0){pe.t+=n,Ot.rotation.x-=pe.lean,pe.lean=0,eo(0,()=>pe.o.visible&&iz(n,t,e));for(let i=0;i<k2;i++){const o=pe.list[i];if(!o||o.t>1.6){pe.bits.setMatrixAt(i,r_.makeScale(0,0,0));continue}o.t+=n,o.v.y-=17*n,o.p.addScaledVector(o.v,n);const s=Nl(o.p.x-en.x,o.p.z-en.z);s.d<0&&o.p.y<s.y+.06&&o.p.y>s.y-1&&(o.p.y=s.y+.06,o.v.multiplyScalar(.55).setY(Math.abs(o.v.y)*.25));const r=1-Qt((o.t-1.1)/.5,0,1);pe.bits.setMatrixAt(i,r_.compose(o.p,j0.setFromEuler(Z0.set(o.r.x*o.t,o.r.y*o.t,o.r.z)),nz.setScalar(r)))}pe.bits.instanceMatrix.needsUpdate=!0}const ia=(n,t,e)=>No(Wn.x+n,Wn.y+t,Wn.z+e),_5=()=>ia(-2.62,0,.7),qh=()=>({cam:ia(.2,3.4,11.5),look:ia(-.6,3.1,0),fov:fa(48,62)}),M5=.3,oz=.72,z2=2.7,sz=1.25,mp=1.7,Bf=2.8,Gt={t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,from:null,cam:I(),hint:!1,on:!1},zl=I(),rz=n=>No(zo[n].x,zo[n].y,zo[n].z);function _h(){const n=zo[Gt.goal];return n?Math.hypot(M.p.x-en.x-n.x,M.p.z-en.z-n.z)-n.r:99}function az(){if(Gt.cool>0||Gt.out>=0)return;Gt.cool=oc;const n=zo[Gt.goal];if(_h()>z2)return s_(),ue(.12,.7,900,1);const t=rz(Gt.goal);M.yaw=Math.atan2(t.x-M.p.x,t.z-M.p.z),Gt.step=Math.max(0,_h()-sz),M.v.set(0,0,0),s_(n.h),Xk(Gt.goal,Gt.n),Gt.n++;const e=t.clone().add(I(Math.sin(M.yaw+Math.PI)*n.r,n.h,Math.cos(M.yaw+Math.PI)*n.r));mn(e,9,2.8,{c:"#15110d",a:.95,s0:1,s1:2.6,l:.8}),mn(e,7,3.4,{c:"#8a7660",a:.75,s0:.7,s1:2.2,l:.7}),ez(e,14),Gn(e,3,"#ffb65a",4),E.shake=Math.max(E.shake,.14);const i=Gt.n/n.n;ue(.16,3.4,700+i*900,.8),ue(.07,2.2,2600,1.2),zt(150+i*130,.12,.2,"triangle",90+i*90),Gt.n>=n.n&&cz(t,n)}function cz(n,t){e0[Gt.goal]=!0,Gt.n=0,Gt.goal++,Gt.peek=0,Sa();const e=n.setY(n.y+t.h);for(let i=0;i<26;i++)Ae.emit({p:e.clone().add(I((Math.random()-.5)*t.r,0,(Math.random()-.5)*t.r)),v:I((Math.random()-.5)*2.4,7+Math.random()*8,(Math.random()-.5)*2.4),l:1.4+Math.random(),s0:.8,s1:4,a:.55,c:i%3?"#8d7d68":"#1a1511",dr:1.6});Gn(e,16,"#ffb65a",7),E.shake=.4,gi(.8),Qm(.9,.5),[330,494,659].forEach((i,o)=>zt(i,.9,.07,"triangle",i,o*.07)),Gt.goal===2&&Fe(.7),Gt.goal===zo.length&&(Gt.out=0,Gt.from=M.p.clone())}function lz(n){Gt.out+=n,M.st="walkto";const t=No(Wn.x,Wn.y,Wn.z),e=Gt.from.clone().sub(t),i=_5(),o=i.clone().sub(t),s=Math.atan2(e.x,e.z),r=da(Math.atan2(o.x,o.z)-s),a=st(.45,.6+Math.min(1.5,.4+Math.abs(r)*.45),Gt.out),c=W(Math.hypot(e.x,e.z),Math.hypot(o.x,o.z),a);zl.copy(M.p),M.p.set(t.x+Math.sin(s+r*a)*c,t.y,t.z+Math.cos(s+r*a)*c),n&&M.v.copy(M.p).sub(zl).divideScalar(n).setY(0);const{cam:l}=qh();M.v.length()>.8&&Gt.out<2?M.yaw=Ai(M.yaw,Math.atan2(M.v.x,M.v.z),14,n):M.yaw=Ai(M.yaw,Math.PI/2+Math.atan2(l.x-i.x,l.z-i.z),9,n)}function uz(n,t){var c;const e=st(ni.c.y,Wn.y,M.p.y),i=st(.15,.6,Gt.peek)*(1-st(mp-.5,mp,Gt.peek)),o=Gt.goal&&((c=ru[Gt.goal===1?0:2])==null?void 0:c.pts[2]);Gt.close=ne(Gt.close,Gt.t<.8||_h()<z2+.6&&Gt.peek>mp?1:0,2.6,n);const s=I(M.p.x+M.v.x*.22,M.p.y+1.4,M.p.z+M.v.z*.22-2.2);if(o&&i&&Gt.goal<3&&s.lerp(No(o[0]*(Gt.goal===2?.1:1),o[1],o[2]),i*.55),n?Gt.cam.set(ne(Gt.cam.x,s.x,4.5,n),ne(Gt.cam.y,s.y,4.5,n),ne(Gt.cam.z,s.z,4.5,n)):Gt.cam.copy(s),t.f.copy(Gt.cam),t.p.copy(Gt.cam).add(hc(W(fa(23,34),fa(15.5,24),Gt.close)+i*6,W(.68,.5,e),M5)),t.fov=fa(36,46),Gt.out<0)return;const r=st(.7,Bf,Gt.out),a=qh();t.p.lerp(a.cam,r),t.f.lerp(a.look,r),t.fov=W(t.fov,a.fov,r)}function fz(n){if(Gt.step<.02||Gt.out>=0)return;const t=Gt.step*(1-Math.exp(-14*n));Gt.step-=t,M.p.x+=Math.sin(M.yaw)*t,M.p.z+=Math.cos(M.yaw)*t}const hz={yaw:M5,act:az,bound:(n,t)=>$F(n.lerpVectors(zl,n,oz),t)};addEventListener("keydown",n=>{Gt.on&&!n.repeat&&["KeyJ","KeyZ","KeyX"].includes(n.code)&&tu()});const dz={play:!0,dur:1/0,begin(){C2(),Ho("whole"),d5(A2()),$k(),g5(),XF(M.p),Object.assign(Gt,{t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,hint:!1,on:!0}),M.yaw=-2.4,M.v.set(0,0,0),M.st="idle",M.down=0,E.atk=E.dod=0,E.area=hz,zl.copy(M.p)},update(n,t,e){Gt.t=n,Gt.cool-=t,Gt.peek+=t,L2(0,0,1),I2(.3+Math.min(.7,n*.008)),U2(t),D2(.4),p5(n,t,Gt.goal,e0)&&(gi(.7),E.shake=Math.max(E.shake,.25),mn(No(...ru[0].pts[2]),10,2,{s1:2.2})),n>.6&&bc("move",6),!Gt.hint&&_h()<z2+.6&&Gt.out<0&&(Gt.hint=!0,bc("attack",6)),fz(t),Gt.out>=0&&lz(t),x5(t,Qt(st(1.9,Bf,Gt.out),0,1)),uz(t,e),zl.copy(M.p)},done:()=>Gt.out>Bf,end(){Gt.on=!1,E.area=null,E.atk=E.dod=0,Sa(),v5(),On.rotation.x=0,P2(Gt.out>Bf)}},jn={rift:1.4,shut:6.2,end:10.2},pz=.5,mz=1.3,gz=2.05,vz=.95,pf=.35,xz=[2.6,5.6],y5={flow:0};function _z(n){const t=sa+vz,[e,i]=xz;return n<e?W(y5.flow,t-pf,1-(1-n/e)**2.2):n<i?t+W(-pf,pf,(n-e)/(i-e)):W(t+pf,sa+f5+2.6,st(i,jn.shut+2,n))}function Mz(n,t){Zl(.55*st(0,jn.rift,n)*(1-.7*st(jn.shut,jn.shut+2,n)),E.time);const e=i=>n>=i&&n-t<i;e(jn.rift-.2)&&$c(0,.9),e(jn.shut+.6)&&$c(1,3),[220,330,415,554,659].forEach((i,o)=>{e(jn.rift+.7+o*.62)&&zt(i,4.2-o*.4,.075,o?"sine":"triangle")})}function yz(n,t){M.st="walkto",M.v.set(0,0,0),M.p.copy(_5());const e=jn.rift+pz,i=st(e+.3,e+mz,n),{cam:o}=qh();n<e+.4?M.yaw=Ai(M.yaw,Math.PI/2+Math.atan2(o.x-M.p.x,o.z-M.p.z),9,t):M.yaw=Ai(M.yaw,gz,3,t),On.rotation.x=W(.24,-.62,i);const s=st(e-.15,e+.5,n);x5(t,1-s,s)}function wz(n,t){const e=qh(),i=st(0,jn.rift+1.6,n),o=st(jn.shut,jn.end+1,n);t.p.copy(e.cam).lerp(ia(.2,1.7,10.4),i).lerp(ia(1.6,3.4,19),o),t.f.copy(e.look).lerp(ia(-.4,5.2,0),i).lerp(ia(0,5.6,0),o),t.fov=W(e.fov,fa(56,70),i)}const Sz={dur:jn.end,cut:!0,begin(){y5.flow=C2(),Ho("whole"),d5(A2()),e0.fill(!0),g5(!0)},update(n,t,e){L2(0,st(jn.rift,jn.rift+1.6,n)*(1-st(jn.shut-1,jn.shut+.6,n)),1),I2(_z(n)),U2(t),D2(n<jn.rift?.4:n<jn.shut+1.2?0:.28),Mz(n,t),p5(n,t,-1,e0),yz(n,t),wz(n,e)},end(){v5(),On.rotation.x=0,P2()}},w5=.9,bz=1.6,S5=2.3,b5=4.3,mf=4.9,Q1=5.4,Yh=6.9,xc=7.7,Ez=9.9,Hs=10.5,Ol=11.1,Tz=11.6,vo=12.3,a_=12.85,c_=13.6,k0=13.7,O2=15,gp=15.2,Hf=16.3,J0=17.7,E5=20.4,B2=.09,Oe={now:0,prev:-1},Az=n=>{Oe.prev=n===0?-1:Oe.now,Oe.now=n},fo=n=>Oe.prev<n&&Oe.now>=n,En=(n,t)=>st(n,n+t,Oe.now),gf=[{at:0,a:[1.4,3.4,13.5,0,5,-6,44],b:[1,2.8,9.5,0,3.9,-6,44]},{at:w5-.3,a:[.7,2,6.2,.1,2.6,0,40],b:[.6,1.7,5.6,.1,2.9,0,40]},{at:S5+.75,a:[1.9,.9,3.7,-.4,5.2,-1.6,56],b:[1.9,.9,3.7,-.4,6.4,-2.2,56]},{at:b5-.2,a:[-1.9,2.7,3.7,1.2,2.55,0,38],b:[-2,2.7,3.9,1.2,2.5,0,38]},{at:Q1-.15,a:[.6,7.4,11,0,1.6,-2.4,46],b:[.4,6.6,9.4,0,1.8,-2,46]},{at:xc-.1,a:[1.7,1.1,4.8,.9,2.3,-4,46],b:[1.7,.9,4.3,.9,2.7,-4,46]},{at:Hs-.45,a:[-8.6,1.7,-.4,5,2.5,-.8,40],b:[-8,1.6,-.3,5,2.5,-.7,40]},{at:vo+B2,a:[1.1,.42,6.4,.3,1,-3,42],b:[1.1,.42,6.1,.3,.9,-3,42]},{at:O2,a:[2.6,.7,4.8,0,15,-5,52],b:[2.6,.7,4.8,0,12,-4,52]},{at:Hf,a:[3.6,5,-1.6,-.2,.4,.5,40],b:[4,6.2,-1.9,-.2,.4,.5,40]},{at:J0-.35,a:[1.5,2.5,.2,0,.6,1.35,34],b:[.95,2.05,.45,0,.62,1.4,32]}];function Rz(n){var u;let t=gf.length-1;for(;gf[t].at>Oe.now;)t--;const{at:e,a:i,b:o}=gf[t],s=((u=gf[t+1])==null?void 0:u.at)??E5,r=st(e,s,Oe.now),a=i.map((f,h)=>W(f,o[h],r)),c=e>=O2?I(0,0,4):ko;n.p.set(a[0],a[1],a[2]).add(c),n.f.set(a[3],a[4],a[5]).add(c);const l=Math.max(1,1.3/se.aspect);n.fov=Math.min(95,2*qf.radToDeg(Math.atan(Math.tan(qf.degToRad(a[6]/2))*l)))}const Cz=34,Pz=.4,H2=yo.intensity,va=I(0,0,4);function T5(n=0){M.st="sleep",M.down=1,M.v.set(0,0,0),M.yaw=Math.PI+Be,M.p.copy(va).setY(Cz*(1-(1-n)**2)+Pz),Ti.rotation.x=1.42+2.4*n,Ti.rotation.z=1.9*n+.12}const A5=()=>{Vc.forEach((n,t)=>n.rotation.x=t?-.5:.1),ql.forEach((n,t)=>n.rotation.x=t?.9:.15),On.rotation.x=0};function Lz(){T5(1-Qt((Oe.now-gp)/(Hf-gp),0,1)),fo(gp)&&ue(1.1,1.8,500,.6),fo(Hf)&&(gi(1.6),Fe(.5),E.shake=.9,mn(va.clone().setY(.3),16,3.4),Gn(va.clone().setY(.6),16)),fo(Hf+.35)&&Fe(1.1);const n=Oe.now-J0,t=Oe.now<J0?1:n<.12||n>.3&&n<.4?.35:W(.8,0,st(.4,2.1,n));fo(J0)&&zt(330,.12,.05,"triangle",180),fo(J0+.4)&&zt(262,1.9,.08,"sine",58),eo(0,()=>{E.mode==="open"&&(A5(),as.lit(t),as.openTo(1),yo.intensity=H2*t)})}function R5(){Ti.rotation.set(0,0,0),M.p.copy(va),M.v.set(0,0,0),M.yaw=Math.PI+Be,M.st="sleep",M.walk=0,yo.intensity=H2,ry(9)}const tm="#14110e",qs="#5e3420",Xo=5.4,Zr=3.5,_c=5,fn=(n,t=0)=>{const e=Math.sin(n*91.7+t*47.3)*43758.5453;return e-Math.floor(e)},l_=(n,t,e)=>{const i=new vi;return i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(n/2,t*.18),i.lineTo(-n/2,t),new Ci(i,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)},em=(n,t)=>{const e=new vi;return e.moveTo(-n/2,-t/2),e.lineTo(n/2,-t/2),e.lineTo(n/2,t/2-n/2),e.absarc(0,t/2-n/2,n/2,0,Math.PI),e},u_=(n,t,e)=>{const i=em(n+e*2,t+e*2);return i.holes.push(em(n,t)),new Ci(i,{depth:.2,curveSegments:7,bevelEnabled:!1})};function Iz(n){const{put:t,lit:e}=n,i=(a,c,l,u,f,h)=>{const d=h?new Rh(em(l,u),7):new Xe(l,u);f?e(d,p(a,c,.03)):t(d,tm,p(a,c,.03))};return{win:(a,c,l,u,f,h)=>{const d=fn(f,7)<.2,m=fn(f,3)<.5?x.k3:x.k2;if(i(a,c,l,u,d,h),h)t(u_(l,u,.15),m,p(a,c,0));else{for(const _ of[-1,1])t(A(.15,u+.3,.2,.03),m,p(a+_*(l/2+.06),c,.1));t(A(l+.5,.2,.34,.04),m,p(a,c+u/2+.12,.13)),t(A(l+.25,.1,.46,.03),x.k0,p(a,c+u/2+.27,.16))}t(A(l+.55,.14,.44,.03),x.k3,p(a,c-u/2-.1,.18));for(const _ of[-1,1])t(A(.12,.26,.26,.03),x.k1,p(a+_*l*.4,c-u/2-.28,.1));t(new be(.05,u,.06),x.k0,p(a,c,.07));for(const _ of[-.18,.16])t(new be(l,.045,.06),x.k0,p(a,c+_*u,.07));if(!h&&fn(f,5)<.4)for(const _ of[-1,1]){const v=.25+fn(f,8+_)*.8,g=p(a+_*(l/2+.12),c,.2,0,-_*v,fn(f,11)<.3&&_>0?.09:0);for(let w=0;w<6;w++)t(A(l/2,u/6-.03,.05,.01),qs,g.clone().multiply(p(_*l/4,(w-2.5)*(u/6),0)))}},shutter:(a,c)=>{t(new Xe(a,3.6),tm,p(0,1.8,.03)),c&&e(new Xe(a-.3,c),p(0,c/2+.05,.05));for(let l=c+.15;l<3.6;l+=.3)t(A(a,.27,.12,.05),l%.6<.3?x.k2:"#4b4036",p(0,l,.12));t(new K(.34,.34,a+.3,8),x.k3,p(0,3.85,.22,0,0,Math.PI/2));for(const l of[-1,1])t(A(.24,4.1,.34,.04),x.k1,p(l*(a/2+.1),2.05,.16))},door:a=>{i(a,1.75,1.2,2.5,!1,!0),t(u_(1.2,2.5,.2),x.k3,p(a,1.75,0));for(const c of[-.42,-.14,.14,.42])t(A(.25,2.2,.08,.02),qs,p(a+c,1.6,.08));for(const c of[.95,2.1])t(A(1.15,.13,.06,.02),x.k0,p(a,c,.14));t(new Mn(.07,6,5),x.b1,p(a+.38,1.55,.2));for(let c=0;c<3;c++)t(A(1.9-c*.2,.17,1-c*.3,.03),x.g1,p(a,.08+c*.15,.5-c*.15))}}}function Dz(n){const{put:t,lit:e}=n;return{awning:(r,a,c,l)=>{const f=c/7;for(let h=0;h<7;h++){const d=r-c/2+f*(h+.5),m=h%2?"#6e5c45":qs;t(A(f*.98,.06,1.5,.02),m,p(d,a,.72,.42)),t(A(f*.92,.3+fn(l,h)*.12,.04,.01),m,p(d,a-.46,1.4))}for(const h of[-1,1])t(new be(.05,.05,1.35),x.k0,p(r+h*c*.46,a-.38,.68)),t(new be(.05,.05,1.1),x.k0,p(r+h*c*.46,a-.78,.5,-.8))},sign:(r,a,c)=>{t(new be(.07,.07,1.5),x.k0,p(r,a+.75,.75)),t(new be(.05,.05,1.3),x.k0,p(r,a+1.1,.55,.6));for(const u of[.55,1.25])t(new be(.03,.3,.03),x.k0,p(r,a+.6,u));const l=p(r,a,.9,0,Math.PI/2);if(c){t(Om(.44,.27,.12,12),x.b0,l);for(let u=0;u<8;u++){const f=u*Math.PI/4;t(A(.17,.17,.12,.02),x.b0,l.clone().multiply(p(Math.cos(f)*.5,Math.sin(f)*.5,0,0,0,f)))}}else{for(const u of[-1,1])t(A(1,.1,.12,.02),x.b0,l.clone().multiply(p(0,u*.45,0))),t(A(.1,1,.12,.02),x.b0,l.clone().multiply(p(u*.45,0,0)));t(A(.82,.82,.05,.01),qs,l)}},lamp:(r,a)=>{t(new be(.06,.06,.7),x.k0,p(r,a,.35)),t(new K(.07,.3,.24,8),x.k3,p(r,a-.1,.7)),e(new Mn(.1,7,5),p(r,a-.24,.7))}}}function Uz(n){const{put:t}=n;return{down:(r,a,c,l)=>{t(new K(c,c,a,7),l,p(r,a/2,.36));for(let u=1.4;u<a;u+=2.3)t(new K(c*1.35,c*1.35,.18,7),x.k3,p(r,u,.36)),t(A(c*3.4,.09,.3,.02),x.k0,p(r,u+.5,.18))},across:(r,a,c,l,u=.4)=>{t(sn(c,a,7),l,p(0,r,u,0,0,Math.PI/2));for(const f of[-1,1])t(A(.1,c*3,.5,.02),x.k0,p(f*a*.32,r-c*.4,.2))},valve:(r,a)=>{t(new He(.26,.045,5,12),qs,p(r,a,.78));for(const c of[0,1.05,2.1])t(new be(.5,.04,.04),qs,p(r,a,.78,0,0,c));t(new K(.06,.06,.4,6),x.b0,p(r,a,.6,Math.PI/2))},stairs:(r,a)=>{for(let c=0;c<a;c++){const l=Xo+.35+c*Zr,u=c%2?-1:1;t(A(r,.1,1.15,.02),x.k0,p(0,l,.72));for(let d=0;d<=6;d++)t(new be(.045,.95,.045),x.k0,p((d/6-.5)*r,l+.5,1.26));for(const d of[.55,.98])t(new be(r,.05,.05),x.k1,p(0,l+d,1.26));for(const d of[-1,1])t(new be(.07,.07,1.4),x.k0,p(d*r*.42,l-.5,.55,-.85));if(c===a-1)continue;const f=Math.hypot(r*.75,Zr),h=Math.atan2(Zr,r*.75)*u;for(const d of[.55,1.15])t(A(f,.14,.05,.01),x.k1,p(0,l+Zr/2,d,0,0,h));for(let d=1;d<9;d++)t(new be(.26,.04,.6),x.k2,p((d/9-.5)*r*.75*u,l+d/9*Zr,.85))}}}}function Nz(n,t,e,i){n(A(t+.1,.35,.5,.05),x.k3,p(0,e-.5,.15));for(let r=-t/2+.35;r<t/2;r+=.62)n(A(.24,.42,.52,.04),x.k1,p(r,e-.12,.28));n(A(t+.3,.24,_c+1,.05),x.k2,p(0,e+.2,-2.1)),n(A(t+.5,.14,_c+1.3,.04),x.k0,p(0,e+.38,-2.05));const o=i%4;if(o===0)for(const r of[-1,0,1])n(l_(t/3,1.9,_c-.4),x.r0,p(r*t/3,e+.4,-2.5));else if(o===1){n(new K(1.35,1.35,2.3,11),qs,p(.4,e+2.5,-1.9)),n(new us(1.55,.8,11),x.k1,p(.4,e+4.05,-1.9));for(const r of[1.7,2.5,3.3])n(new K(1.4,1.4,.09,11),x.k0,p(.4,e+r,-1.9));for(const[r,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n(new be(.13,1.1,.13),x.k0,p(.4+r*.85,e+.85,-1.9+a*.85))}else if(o===2)n(l_(_c,2.6,t),x.k1,p(0,e+.4,-2.5,0,-Math.PI/2)),n(A(1.1,1.3,.9,.05),x.k2,p(-.9,e+1.5,-.9)),n(new Xe(.7,.8),tm,p(-.9,e+1.5,-.43));else for(let r=-t/2+.5;r<t/2;r+=1.1)fn(i,r)>.2&&n(A(.7,.5+fn(i,r+1)*.4,.3,.05),x.k3,p(r,e+.75,.2));const s=(fn(i,21)-.5)*t*.6;n(A(.9,3.4,.8,.06),x.r0,p(s,e+1.9,-3.4)),n(A(1.1,.24,1,.04),x.k0,p(s,e+3.6,-3.4));for(const r of[-.22,.22])n(Dn([[.13,0],[.17,.7],[.12,.7]],7),qs,p(s+r,e+3.7,-3.4))}function vp(n,t,{x:e,z:i,ry:o,w:s,floors:r,i:a}){const c=p(e,0,i,0,o),l=(O,B,G,j=0)=>n.push(L(O,B,c.clone().multiply(G),j)),u=(O,B)=>t.push(L(O,"#ffffff",c.clone().multiply(B),0,.3)),f={put:l,lit:u},{win:h,shutter:d,door:m}=Iz(f),{awning:_,sign:v,lamp:g}=Dz(f),{down:w,across:S,valve:y,stairs:H}=Uz(f),P=Xo+r*Zr+.8,U=[x.k2,"#4a3a2d","#3a332b","#523829"][a*7%4];l(A(s,P,_c,.08),U,p(0,P/2-.1,-_c/2),3.5);for(let O=0;O<26;O++)l(A(.55,.2,.1,.03),O%3?U:x.k3,p((fn(a,O)-.5)*(s-.6),.8+fn(O,a)*(P-2),.02));const F=(fn(a,40)-.5)*s*.5,R=Xo+1+fn(a,41)*(P-Xo-3);l(A(1.5,1.1,.08,.02),qs,p(F,R,.03,0,0,.05)),l(A(s,.7,.4,.06),x.k1,p(0,.3,.05),.9);for(const O of[-1,1])l(A(.55,P-.6,.36,.06),x.k3,p(O*(s/2-.27),P/2-.3,.08),4),l(A(.75,.3,.5,.05),x.k1,p(O*(s/2-.27),Xo-.75,.12));l(A(s+.15,.4,.55,.06),x.k3,p(0,Xo-.35,.15)),l(A(s+.3,.12,.75,.03),x.k0,p(0,Xo-.1,.2));const b=a%3;if(b===0)d(s*.62,fn(a,30)<.6?.7:0);else if(b===1)m(-s*.24),h(s*.17,2.3,1.7,2,a+60);else for(const O of[-1,1])h(O*s*.2,2.2,1.5,2.6,a+70+O,!0);b&&_(b===1?s*.17:0,4.05,b===1?2.6:s*.72,a),v(s*(a%2?.36:-.36),3.55+(b?2.6:1.9),a%2),g(b===1?-s*.24:s*.34,3.9);const k=s>5.5?3:2;for(let O=0;O<r;O++)for(let B=0;B<k;B++)fn(a,O*9+B)>.12&&h(((B+.5)/k-.5)*(s-1.1),Xo+1.75+O*Zr,1,1.75,a*31+O*7+B,O===r-1);return a%3===1||a%5===0?H(s*.72,Math.min(3,r)):(S(Xo+.35,s,.2,x.r1),y(s*.1,Xo+.35)),w(-s/2+.75,P,.13,x.b0),a%2&&w(s/2-.7,P-2,.2,x.r1),Nz(l,s,P,a),P}const f_=.62,xp=.95,Cc=13,Pc=-34;function Fz(n,t){const e=[];for(let s=Cc,r=0;s>Pc;s-=f_,r++)for(let a=-t-3;a<t;a+=xp)e.push([a+r%2*xp*.5,s]);const i=new xo(L(A(xp-.06,.2,f_-.06,.05),"#ffffff",null,0,0),Vn({roughness:.42,metalness:.25}),e.length),o=new St;e.forEach(([s,r],a)=>{i.setMatrixAt(a,p(s,-.125+fn(a)*.03,r,(fn(a,1)-.5)*.03,0,(fn(a,2)-.5)*.03)),i.setColorAt(a,o.set([x.k1,x.k2,"#39322b",x.g0][Math.floor(fn(a,3)*4)]))}),i.receiveShadow=!0,i.frustumCulled=!1,n.add(i)}function kz(n){const t=[L(A(70,.3,90,.02),x.k0,p(0,-.4,-15))];for(const e of[-2.7,-1.5])t.push(L(A(.13,.1,Cc-Pc,.03),x.k3,p(e,.01,(Cc+Pc)/2)));for(let e=Cc;e>Pc;e-=1.9)t.push(L(A(1.7,.06,.26,.02),x.k0,p(-2.1,-.005,e)));for(const e of[7.5,-3.6,-12,-21]){t.push(L(A(1.3,.05,.9,.02),x.k3,p(2.9,0,e)));for(let i=-4;i<=4;i++)t.push(L(new be(.07,.05,.7),"#0d0b09",p(2.9+i*.13,.015,e)))}n.add(Et(t))}function zz(n,t,e){const i=new Xe(t*2,Cc-Pc).rotateX(-Math.PI/2).translate(0,.022,(Cc+Pc)/2),o=new Bt(i,new Ie({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 w;varying vec3 e;const vec3 O=vec3(${ko.toArray().map(s=>s.toFixed(1))});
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
      }`}));o.renderOrder=1,n.add(o)}function Oz(n,t,e){Fz(n,t),kz(n),zz(n,t,e)}const nm="#5e3420";function Bz(n,t){const e=t+.9,i=(o,s,r,a)=>n.push(L(o,s,r,a));i(A(4,9.5,13,.1),x.k1,p(t+4.2,10,0)),i(A(4.6,1.1,13,.1),x.k2,p(t+2.7,5.6,0));for(const o of[-1,1]){i(A(4,5.4,2.6,.1),x.k2,p(t+2.6,2.6,o*5.1),2),i(new K(.62,.72,5.2,9),x.k3,p(t+.7,2.6,o*4.2),2);for(const s of[1.1,3,4.8])i(new K(.8,.8,.24,9),x.b0,p(t+.7,s,o*4.2));i(Sc(.8,2.9),nm,p(t-.1,1.45,o*6)),i(new He(1,.17,6,10,Math.PI/2),x.b0,p(t-.1,3,o*5,0,o*-Math.PI/2))}for(let o=0;o<11;o++){const s=o/10*Math.PI;i(A(.8,.95,1.05,.06),o%2?x.k3:x.r0,p(e-.2,3.6+Math.sin(s)*1.75,Math.cos(s)*3.5,0,0,0))}for(let o=-3;o<=3;o+=1)i(new K(.1,.1,5.2,6),x.k0,p(t+.62,2.5,o));for(const o of[1.2,3])i(new be(.12,.16,7.2),x.k0,p(t+.6,o,0));for(const[o,s,r]of[[6.7,.34,x.r1],[7.7,.22,x.b0],[8.4,.22,x.b0]])i(sn(s,13,9),r,p(t+1.7,o,0,Math.PI/2));for(const o of[-3,0,3])i(new K(.5,.5,.2,14),x.b1,p(t+1.3,7.2,o,0,0,Math.PI/2)),i(new K(.4,.4,.22,14),x.s,p(t+1.27,7.2,o,0,0,Math.PI/2)),i(new be(.04,.34,.05),x.k0,p(t+1.14,7.28,o+.05,.5)),i(A(.6,3.4,.8,.06),x.k3,p(t+2.2,11,o))}function h_(n,t,e,i,o=.035){const r=a=>{const c=a/9;return[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-i*4*c*(1-c),t[2]+(e[2]-t[2])*c]};for(let a=0;a<9;a++)n.push(L(Pt(r(a),r(a+1),o,4),"#120f0c"));return r}function Hz(n,t,e){const i=e+.1;for(const[o,s,r,a,c]of[[9.2,8.4,8,4.5,1.5],[8.7,9.8,9,6,1.1],[8.2,9,-7,-9,1.7],[10.4,9.6,-8,-11,1.2],[9.5,8.8,-16,-15,1.4],[8.6,9.4,-24,-22,1.4]])h_(n,[-i,o,r],[i,s,a],c);for(const[o,s]of[[8.6,6.5],[8.4,-8],[8.6,-17],[8.6,-26]]){const r=h_(n,[-i,o,s],[i,o,s],1.4),[a,c]=r(4.5);n.push(L(new be(.04,.5,.04),x.k0,p(a,c-.25,s)),L(new K(.1,.5,.34,9),x.k3,p(a,c-.6,s)),L(new K(.52,.52,.06,9),x.b0,p(a,c-.78,s))),t.push(L(new Mn(.17,8,6),"#ffffff",p(a,c-.86,s)))}}function d_(n,t,e,i,o){const s=(c,l,u)=>n.push(L(c,l,u)),r=t*2+2,a=8;for(const[c,l,u,f]of[[.35,0,.42,x.r1],[.2,.75,.22,x.b0],[.95,.5,.16,x.k3]])s(sn(u,r,9),f,p(0,e+c,i+l,0,0,Math.PI/2));for(const c of[-.5,1.1]){for(const l of[-.2,1.4])s(A(r,.14,.14,.02),x.k0,p(0,e+l,i+c));for(let l=0;l<=a;l++){const u=-r/2+l/a*r;s(new be(.09,1.6,.09),x.k0,p(u,e+.6,i+c)),l<a&&s(Pt([u,e-.2+l%2*1.6,i+c],[u+r/a,e+1.4-l%2*1.6,i+c],.05),x.k0)}}for(const c of o){for(let l=0;l<7;l++)s(new He(.09,.028,4,7),x.k0,p(c,e-.35-l*.16,i,0,l%2*1.57));s(new He(.2,.05,5,9,4.3),x.k3,p(c,e-1.6,i,0,0,2.4))}}function Vz(n,t){const e=(o,s,r,a=.7)=>n.push(L(o,s,r,a));for(const[o,s,r]of[[-t+.6,11.2,0],[t-.7,9.6,1],[-t+.7,-7.4,1],[t-.7,-11.8,0],[-t+.7,-16.6,0],[t-.6,-17.5,1],[-t+.7,-23,1]])if(r)e(Sc(.45,1.25),nm,p(o,.62,s)),e(Sc(.45,1.25),x.k3,p(o-Math.sign(o)*.7,.62,s+.75)),e(Sc(.42,1.2),x.k2,p(o,.42,s+1.9,0,.3,Math.PI/2));else{e(A(1.1,.9,1.2,.06),x.k2,p(o,.45,s,0,.15)),e(A(.8,.7,.8,.05),nm,p(o,1.25,s-.1,0,-.3));for(const a of[-.45,.45])e(A(1.16,.94,.1,.02),x.b0,p(o,.46,s+a,0,.15))}const i=p(-2.1,0,-19);for(const[o,s,r]of[[A(1.7,1,2.4,.08),x.k3,p(0,1,0)],[A(1.9,.14,2.6,.04),x.k0,p(0,1.52,0)],[new Ah(.75,0),x.k1,p(0,1.5,.3)],...[-.75,.75].flatMap(a=>[-.6,.6].map(c=>[new K(.3,.3,.14,10),x.k0,p(c,.32,a,0,0,Math.PI/2)]))])e(o,s,i.clone().multiply(r))}function Gz(n,t,e){const o=(r,a,c,l)=>n.push(L(r,a,c,l));for(const r of[-1,0,1]){const a=new vi;a.moveTo(-2.4,0),a.lineTo(2.4,0),a.lineTo(2.4,11),a.lineTo(-2.4,11);const c=new jf;c.moveTo(-1.6,0),c.lineTo(-1.6,6),c.absarc(0,6,1.6,Math.PI,0,!0),c.lineTo(1.6,0),a.holes.push(c),o(new Ci(a,{depth:2,curveSegments:8,bevelEnabled:!1}),x.k1,p(r*4.8,0,-31)),o(A(.7,11,.5,.06),x.k3,p(r*4.8+2.4,5.5,-31+2.1))}o(A(e*2+3,.5,3,.06),x.k3,p(0,11.2,-30));for(let r=-e;r<=e;r+=.9)o(new be(.1,1,.1),x.k0,p(r,12,-31+2.3));o(new be(e*2+2,.12,.12),x.k0,p(0,12.5,-31+2.3));const s=p(0,15,-31+1.4);o(new He(3.2,.3,6,22),x.k3,s),o(new He(1.1,.25,6,14),x.b0,s);for(let r=0;r<8;r++){const a=r*Math.PI/4;o(A(6.3,.2,.2,.03),x.k2,p(0,15,-31+1.4,0,0,a/2+.2)),o(A(.6,.6,.6,.05),x.k2,p(Math.cos(a)*3.55,15+Math.sin(a)*3.55,-31+1.4,0,0,a))}for(const r of[-1,1])o(Pt([r*3.6,11.4,-31+1.4],[0,15,-31+1.4],.22,6),x.k0);for(const r of[-2.4,2.4])t.push(L(new Mn(.2,8,6),"#ffffff",p(r,7.6,-31+2.6)))}function Wz(n){const t=[[-13,-26,1.6,30],[13,-34,1.9,33],[-3.5,-50,2.4,34],[17,-14,1.4,27],[6,-58,2,30],[-20,-46,2,36]].map(([e,i,o,s])=>{const r=[[o*1.35,0],[o*1.3,2],[o,2.4],[o*.72,s],[o*.95,s+.2],[o*1.02,s+1],[o*.62,s+1]];n.push(L(Dn(r,12),x.k2,p(e,0,i)));for(let a=1;a<6;a++){const c=o*(1-.047*a)*1.07;n.push(L(new K(c,c,.3,12),a%2?x.r0:x.k0,p(e,s*a/6,i)))}for(let a=2.5;a<s;a+=.55)n.push(L(new be(.42,.05,.05),x.k0,p(e,a,i+o*1.02)));return I(e,s+1.2,i)});for(let e=0;e<22;e++){const i=e%2?1:-1,o=8-e*3,s=17+fn(e,50)*9,r=i*(13.5+fn(e,51)*4),a=e>16;i<0&&o>-9||(n.push(L(A(5.5,s,6.4,.1),x.k1,p(a?i*(3+fn(e,52)*6):r,s/2-(a?5:0),a?-42-e:o))),n.push(L(new K(.1,3.6,2.6,4),x.k2,p(a?i*(3+fn(e,52)*6):r,s+1.3-(a?5:0),a?-42-e:o,0,Math.PI/4))))}return t}const Di=6.2,$z=-36,_p=6.6,Xz=I(Di+1.1,2.4,0),qz=I(0,6,-9),Yz=I(-10,5,0),Kz=[[Di-.6,5.9,-8.4,-1],[-Di+.6,5.9,9,1],[2.9,.1,-3.6,0],[2.9,.1,7.5,0],[-Di+.5,4.2,-14,1],[2.9,.1,-12,0]];function jz(n,t){let e=0;for(const i of[-1,1])for(let o=14;o>$z;){e++;const s=5+fn(e,2)*1.6,r=2+Math.floor(fn(e,4)*3),a=o-s/2;if(o-=s+.05,Math.abs(a)<_p+s/2-.9){a<0&&(o=Math.min(o,-_p));continue}vp(n,t,{x:i*(Di+fn(e,1)*.45),z:a,ry:-i*Math.PI/2,w:s,floors:r,i:e})}for(const i of[-5.6,0,5.6])vp(n,t,{x:-14,z:i,ry:Math.PI/2,w:5.6,floors:3,i:40+Math.round(i)});for(const[i,o]of[[-1,52],[1,55]])vp(n,t,{x:-9.7,z:i*_p,ry:i<0?0:Math.PI,w:6.4,floors:3,i:o})}function Zz(){const n=new Zt,t=[],e=[],i={t:{value:0},fire:{value:1},fog:{value:new St}};n.position.copy(ko),jz(t,e),Bz(t,Di),Hz(t,e,Di),d_(t,Di,9.6,10,[-3.4,3.8]),d_(t,Di,10.4,-13,[-2.2,1.6,4]),Vz(t,Di),Gz(t,e,Di);const o=Wz(t);n.add(Et(t));const s=Et(e,new on({color:"#ff9b3d",vertexColors:!0}));s.castShadow=!1,s.material.color.multiplyScalar(.95),n.add(s),Oz(n,Di,i);const r=Hy(7.4,5.2);r.m.position.copy(Xz),r.m.rotation.y=-Math.PI/2;const a=new Fs("#ff9a48",60,17,1.6),c=new Fs("#ffb469",70,20,1.7),l=new Fs("#e08a45",40,14,1.6);return a.position.set(Di-.4,2.8,0),c.position.copy(qz),l.position.copy(Yz),n.add(r.m,a,c,l),xt.add(n),{g:n,fire:r,fireL:a,lampL:c,laneL:l,waterU:i,smokeUp:u=>Jz(u,o)}}function Jz(n,t){for(const e of t)Math.random()<n*2.4&&Ae.emit({p:e.clone().add(ko),v:I(1.4,2.6,.4),l:6,s0:2.4,s1:11,a:.55,c:"#3a3027",dr:.1});Math.random()<n*5&&Ae.emit({p:I(Math.random()*26-15,17+Math.random()*4,Math.random()*-30+3).add(ko),v:I(1.3,.1,.3),l:6,s0:5,s1:11,a:.4,c:"#4b3e31",dr:.02});for(const[e,i,o,s]of Kz)Math.random()<n*7&&Ae.emit({p:I(e,i,o).add(ko),v:s?I(s*1.3,-1.7,.1):I(.25,1.1,.1),l:1.5,s0:.16,s1:1.5,a:.2,c:"#8c7860",dr:.9})}const im=1.05,Qz=(n,t,e)=>I(n,t,e).add(ko);function tO(n,t){const e=t/im%1;n.work(e<.62?st(.1,.62,e):1-Qt((e-.62)/.12,0,1)**2)}function eO(n,t){const e=Ot.localToWorld(I(0,1.5,0)).sub(ko);if(n.workers.forEach((i,o)=>{const s=En(i.when,.28),r=En(k0-.35+o*.05,.3),a=s*(1-r),c=Oe.now<mf?Oe.now:Oe.now>k0?Oe.now-k0:mf;tO(i,c);const l=M.p.clone().sub(ko).sub(i.g.position),u=Math.atan2(l.x,l.z);i.g.rotation.y=i.home,i.head.rotation.y=da(u-i.home)*a,i.look(a);const f=i.head.localToWorld(I(0,.32,.5)).sub(ko),h=o>5?1-En(xc-.3,.2):1;i.ray.aim(f,e,a*h*(n.shade?.1:.42)),fo(i.when)&&(zt(170-o*5,.09,.16,"square",120),ue(.1,1.6,1900)),fo(i.when+.2)&&zt(1250,.04,.07,"square",900)}),Oe.now<mf||Oe.now>k0+.5){const i=(Oe.now<mf?Oe.now:Oe.now-k0)/im-.74;if(Math.floor(i)!==Math.floor(i-t/im)&&i>0){Fe(.55),zt(75,.14,.22,"sine",40);for(const o of n.workers.slice(0,4))Gn(o.g.localToWorld(I(.4,1.1,1.2)),4)}}}function nO(n){const t=n.friend,e=En(S5,.5)*(1-En(b5,.5)),i=En(Yh-.2,.7);t.g.position.set(1.75+i*2.1,0,.1+i*1.6),t.g.rotation.y=-Math.PI/2-i*.35,t.head.rotation.x=-e*.8+i*.45,t.b.rotation.x=-e*.1+i*.08,t.look(.12)}function iO(n){const[t,e]=n.guards,i=Qt((Oe.now-xc)/(Ez-xc),0,1),o=En(vo+.5,2.2);for(const m of n.guards)m.g.visible=Oe.now>=xc-.1;const s=W(-19,-2.3,i)-o*9,r=m=>En(m-.32,.26)*(1-En(m,.12)),a=r(Hs),c=r(Ol),l=En(Tz-.15,.2),u=En(vo-.3,.3)*(1-o),f=1-l,h=(m,_)=>[W(1.1,.5,Math.max(_,m*.4)),W(1.15,2.9,m)*f+_*2.05,W(.7,1.1,_)],d=3.2;t.pose(-.75-u*.2,s-u*.7,.1,h(a,l),.45*f,a*-.2+l*.16,d),e.pose(1.5,s-.5-u*.2,-.3,h(c,l*.6),.45*f,c*-.2+l*.1,d);for(let m=0;m<5;m++)fo(xc+.15+m*.52)&&(gi(.5+m*.14),E.shake=Math.max(E.shake,.06+m*.03),mn(Qz(0,.2,s),3,1.6))}const oO=I(-.54,1.08,.1),sO=I(-.24,2.3,.6),rO=I(-.62,3.02,.52),aO=I(.5,1.08,.06),cO=I(.36,1.72,.55),om=(n,t,e)=>I(n,t,e).add(ko);function lO(n){for(const[e,i]of[[Hs,1],[Ol,1.3],[vo,.8]])fo(e)&&(gi(i),Fe(.6),E.shake=.5,Gn(M.p.clone().setY(1.8),14));fo(vo)&&(zt(520,.5,.16,"sawtooth",90),ue(.45,2.6,2600));const t=[Hs,Ol,vo].some(e=>Oe.now>=e&&Oe.now<e+B2);Oo.toneMappingExposure=t?0:n}function uO(){const n=En(Yh+.2,.8),t=En(Hs,.1),e=En(Ol,.12),i=En(vo+.5,2.2);M.st="walkto",M.v.set(0,0,0),M.p.copy(om(-.9+n*.7,0,t*.35+e*.25-i*9)),M.yaw=W(Math.PI/2,Math.PI*.9,n),M.down=t*.25+e*.4}function fO(){const n=En(bz,.4),t=En(Hs,.1)*(1-En(Hs+.12,.4)),e=En(Ol,.12);On.rotation.x=-.72*n*(1-En(Yh,.5))+t*.5+e*.35,On.rotation.z=t*.35-e*.3,Ot.rotation.x=-t*.4-e*.12,Hh(),as.lit(1),fi.position.copy(aO).lerp(cO,En(Hs,.12)*(1-En(vo+.3,.6))),is.position.copy(oO).lerp(sO,En(w5,.4)).lerp(rO,n),is.position.y+=Math.sin(Oe.now*2.2)*.03-t*.25,nu(),is.quaternion.copy(Jm.quaternion),Zm.updateMatrixWorld()}function hO(n){const{arm:t}=n;n.fallen||(n.fallen=!0,Ho("torn"),t.visible=!0);const e=Qt((Oe.now-vo)/(a_-vo),0,1),i=Qt((Oe.now-c_)/.45,0,1)**2;t.position.set(W(-.6,.35,e),W(2.6,.07,e*e),W(0,2.7,e)),t.rotation.set(W(5,.1,e),0,W(.4,.2,e)+i*1.3),fo(a_)&&(Fe(1.25),Gn(om(.35,.2,2.7),10),mn(om(.35,.1,2.7),4,1.2)),fo(c_+.42)&&Fe(.9)}const sc={fog:"#4d3f31",near:13,far:62,sun:1.5,hemi:1.15},dO=70,pO=40,mO={sun:.25,hemi:.35};let kn=null,lo=null;function gO(){const n=Zz(),{g:t}=n,e=$1(p_[0],p_[1],2),i=[];for(let r=0;r<8;r++){const a=r%2?1:-1,c=[-5.4,-5.4,-9.6,-9.6,-14,-14,6.3,6.3][r],l=$1(["#40372e","#54402f","#4a4036"][r%3],"#7a5b2c",r);l.g.position.set(a*(Di-1.9),0,c),l.home=a*Math.PI/2,l.work=hF(l),l.when=Q1+(Yh-Q1)*Math.sqrt([0,2,1,4,5,6,3,7][r]/7)*.9,l.ray=pF(),t.add(l.g,l.ray.m),i.push(l)}const o=[Bx(),Bx()],s=dF();return t.add(e.g,s,...o.map(r=>r.g)),{stage:n,g:t,friend:e,workers:i,guards:o,arm:s,fallen:!1,shade:!1}}const p_=["#5b4e40","#a67c3a"];function vO(){kn??(kn=gO()),lo={fog:xt.fog.color.clone(),near:xt.fog.near,far:xt.fog.far,sky:Ge.fog.value.clone(),sun:$e.intensity,hemi:Qn.intensity,ash:Yn.k.value,exposure:Oo.toneMappingExposure},kn.g.visible=!0,kn.fallen=!1,kn.arm.visible=!1,Ho("whole"),Ae.L.length=0,Yn.k.value=0,xt.fog.color.set(sc.fog),xt.fog.near=sc.near,xt.fog.far=sc.far,Ge.fog.value.set(sc.fog),kn.stage.waterU.fog.value.set(sc.fog);for(let n=0;n<240;n++)kn.stage.smokeUp(1/30),Ae.up(1/30)}function C5(){kn.g.visible=!1,xt.fog.color.copy(lo.fog),xt.fog.near=lo.near,xt.fog.far=lo.far,Ge.fog.value.copy(lo.sky),Yn.k.value=lo.ash,$e.intensity=lo.sun,Qn.intensity=lo.hemi,Oo.toneMappingExposure=lo.exposure}function xO(){lo&&(C5(),lo=null,Ho("armed"),Ae.L.length=0,E.shake=0,R5())}function _O(n){const{stage:t}=kn;kn.shade=Oe.now>Hs-.45&&Oe.now<vo+B2;const e=kn.shade?mO:sc;$e.intensity=e.sun,Qn.intensity=e.hemi;const i=1+.06*Math.sin(Oe.now*17)+.05*Math.sin(Oe.now*29);t.fire.u.k.value=(kn.shade?.72:.6)*i,t.fire.u.t.value=Oe.now,t.fireL.intensity=55*i,t.lampL.intensity=kn.shade?0:dO,t.laneL.intensity=kn.shade?5:pO,t.waterU.t.value=Oe.now,t.waterU.fire.value=(kn.shade?1.25:.9)*i,t.smokeUp(n),uO(),eo(0,()=>{E.mode!=="open"||!kn.g.visible||(fO(),xt.updateMatrixWorld(),eO(kn,n))}),nO(kn),iO(kn),lO(lo.exposure),Oe.now>=vo&&hO(kn)}function MO(n,t,e){Az(n),n<O2?_O(t):(kn.g.visible&&(C5(),Ae.L.length=0,Yn.k.value=0),Lz()),Rz(e)}const yO={dur:E5,begin:vO,update:MO,end:xO};function wO(){const n={t:{value:0},open:{value:0},part:{value:0},asp:{value:1},mid:{value:new ct},half:{value:new ct(.1,.02)},roll:{value:0}},t=new Bt(new Xe(2,2),new Ie({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;uniform float t,open,part,asp,roll;uniform vec2 mid,half_;${Wm}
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
      }`.replaceAll("half_","halfS")}));n.halfS=n.half,t.frustumCulled=!1,t.renderOrder=50,t.visible=!1,xt.add(t);const e=[0,1,2,3].map(()=>new z),i=[0,1,2,3].map(()=>new z);return t.onBeforeRender=()=>{const o=se.aspect;e.forEach((l,u)=>i[u].copy(l).project(se));const[s,r,a,c]=i;n.asp.value=o,n.mid.value.set((s.x+r.x)/4+a.x/2,(s.y+r.y)/4+a.y/2),n.roll.value=Math.atan2(r.y-s.y,(r.x-s.x)*o),n.half.value.set(Math.hypot((r.x-s.x)*o,r.y-s.y)/2,Math.hypot((c.x-a.x)*o,c.y-a.y))},{m:t,u:n,eye:e}}const P5=.7,Er=1.3,L5=3,V2=5.7,Mh=7.7,Vf=8.7,Tr=10,Mc=11.2,Gf=12.05,m_=12.3,I5=14,D5=I(0,.28,.4),SO=[I(-.2,.28,.24),I(.2,.28,.24),D5,I(0,.35,.385)],bO=.55,EO=.22,TO=I(.12,.3,.16),AO=I(.08,1.45,.42),RO=I(.75,1.75,.75),CO=I(.62,2.12,.12),Wf=ou.pins.map(n=>n.clone()),PO=new he().makeRotationFromEuler(new $n(1.5,.7,.5)),g_=new he,LO=new Hn,v_=new Hn,yh=I(),x_=I(),IO=I(1,1,1),DO=I(0,1,0),UO=I(-1.15,.16,.75);let Ar=null,ss=0,G2=-1,U5=1;const Yo=n=>G2<n&&ss>=n,zn=(n,t)=>st(n,n+t,ss);function NO(){const n=Tn.clone();return xt.add(n),{sky:wO(),prop:n}}function FO(){Ar??(Ar=NO()),G2=-1,U5=Yn.k.value,Yn.k.value=0,Ae.L.length=0,Ho("torn"),Ar.prop.visible=!0,Ar.sky.m.visible=!1}function kO(){Ar.sky.m.visible=Ar.prop.visible=!1,Yn.k.value=U5,Ae.L.length=0,E.shake=0,ou.pins.forEach((n,t)=>n.copy(Wf[t])),Ho("armed"),R5()}const zO=()=>.12*zn(P5,.5)+.88*zn(Er+.4,1.2)+.25*zn(Tr,.1);function OO(){const n=zn(Mh,1.1);T5(),M.p.y*=1-n,Ti.rotation.x*=1-n,Ti.rotation.z*=1-n,eo(0,()=>{if(E.mode!=="open")return;const t=[...Vc,...ql],e=t.map(r=>r.rotation.x),i=zn(m_+.3,1.2)*EO,o=zO();A5(),t.forEach((r,a)=>r.rotation.x=W(r.rotation.x,e[a],n)*(1-i)),Ot.position.y+=i*1.05;const s=zn(Mh+.6,.5)*(1-zn(Tr+.1,.5));On.rotation.x=W(0,bO,n)-zn(m_,.8)*.7,On.rotation.y+=s*-.6,as.lit(o),as.openTo(1),yo.intensity=H2*Math.min(o,1),BO(),xt.updateMatrixWorld(),VO()})}function BO(){const{prop:n}=Ar,t=zn(Vf-.6,.55),e=zn(Vf+.2,Tr-Vf-.2)**1.5;if(Ot.updateWorldMatrix(!0,!1),ss<Tr){g_.compose(va,LO.setFromAxisAngle(DO,M.yaw),IO),PO.clone().setPosition(UO).premultiply(g_).decompose(n.position,n.quaternion,n.scale),Ot.matrixWorld.clone().multiply(Tn.matrix.compose(Tn.position,Tn.quaternion,Tn.scale)).decompose(yh,v_,x_),n.position.lerp(yh,e),n.position.y+=Math.sin(e*Math.PI)*.35,n.quaternion.slerp(v_,e),n.scale.copy(x_),n.updateMatrixWorld();const i=Ot.worldToLocal(n.localToWorld(TO.clone()));fi.position.lerp(i,t)}else fi.position.lerp(Tn.position.clone().add(I(.16,.1,.25)),1-zn(Tr+.35,.4));HO(),nu()}function HO(){const n=zn(Mc-.4,.3)*(1-zn(Gf+.1,.4));if(n>0){const e=zn(Mc,.4),i=zn(Mc+.35,Gf-Mc-.35);yh.copy(AO).lerp(RO,e).lerp(CO,i),fi.position.lerp(yh,n)}const t=zn(Gf-.25,.3);ou.pins.forEach((e,i)=>{e.copy(Wf[i]).sub(Wf[3]).multiplyScalar(.35).add(fi.position).lerp(Wf[i],t)})}function VO(){const{m:n,u:t,eye:e}=Ar.sky,i=Qt((ss-Er-.5)/(L5-Er-.5),0,1)-zn(V2,1.15);n.visible=i>.001||ss<.05,n.visible&&(SO.forEach((o,s)=>On.localToWorld(e[s].copy(o))),t.t.value=ss,t.open.value=Qt(i,0,1),t.part.value=zn(Er+.5,3))}function GO(){if(Yo(P5)&&zt(1318,1.6,.05,"sine"),Yo(Er)&&ue(2.2,.5,700,.5),[220,330,415,554,659,880].forEach((t,e)=>{Yo(Er+.9+e*.42)&&zt(t,3.6-e*.3,.07,e?"sine":"triangle")}),Yo(Mh)&&ue(.5,1,500,1),Yo(Vf)&&Fe(.6),Yo(Mc)&&(ue(.28,2.4,1500,1.5),ue(.12,2,3200),gi(.35)),Yo(Gf)&&ue(.35,1.3,420,1),!Yo(Tr))return;const n=Ot.localToWorld(Tn.position.clone());Fe(1.3),gi(1),zt(110,.9,.3,"sawtooth",220),ue(.8,2.6,2200),Gn(n,18),mn(n,8,2.4),E.shake=.35}const vf=[{at:V2+1.1,a:[-3.3,1,-.6,.7,1.7,1.5,50],b:[-3.7,.9,-1,.7,2.1,1.5,50]},{at:Mh+.45,a:[-1.6,1.6,-3.7,.45,.9,-.1,38],b:[-1.35,1.5,-3.4,.35,1.1,0,38]},{at:Tr+.25,a:[-1.7,.95,-3.3,.1,1.15,0,44],b:[-1.2,.6,-2.7,.1,1.5,0,44]}],WO=I(.04,-.12,2.1),$O=I(0,.2,.95),__=I(),M_=I();function XO(n){var c;let t=vf.length-1;for(;t>=0&&vf[t].at>ss;)t--;if(t<0){On.updateWorldMatrix(!0,!1);const l=On.localToWorld(D5.clone()),u=zn(Er,L5-Er)**1.6*(1-zn(V2,1.1));M_.copy(WO).applyMatrix4(On.matrixWorld),__.copy($O).applyMatrix4(On.matrixWorld),n.p.copy(M_).lerp(__,u),n.f.copy(l),n.fov=32;return}const{at:e,a:i,b:o}=vf[t],s=st(e,((c=vf[t+1])==null?void 0:c.at)??I5,ss),r=i.map((l,u)=>W(l,o[u],s));n.p.set(r[0],r[1],r[2]).add(va),n.f.set(r[3],r[4],r[5]).add(va);const a=Math.max(1,1.3/se.aspect);n.fov=Math.min(95,2*qf.radToDeg(Math.atan(Math.tan(qf.degToRad(r[6]/2))*a)))}function qO(n,t,e){G2=n===0?-1:ss,ss=n,Yo(Tr)&&(Ho("fitted"),Ar.prop.visible=!1),Yo(Mc)&&Ho("armed"),OO(),GO(),XO(e)}const YO={dur:I5,begin:FO,update:qO,end:kO},Jo=[vk,dz,Sz,yO,YO],y_=.45,rn={i:-1,t:0,asked:!1,out:-1},W2=n=>fe("black").classList.toggle("off",!n);function sm(){var n;(n=Jo[rn.i])==null||n.end(),E.area=null;do rn.i++;while(rn.i<Jo.length&&!Jo[rn.i].dur);if(rn.t=0,rn.out=-1,rn.asked=!1,fe("skip").classList.add("off"),rn.i>=Jo.length)return N5();Jo[rn.i].begin(),Jo[rn.i].update(0,0,$i),W2(!1)}function N5(){rn.i=-1,E.area=null,Ho("armed"),fe("skip").classList.add("off"),M.p.copy(I(0,0,4)),M.v.set(0,0,0),M.yaw=Math.PI+Be,M.st="sleep",M.down=1,E.mode="wake",E.wakeT=0,W2(!1)}function KO(){E.mode="open",rn.asked=!1,sm()}function jO(n){var e,i,o;if(E.mode!=="open")return;const t=Jo[rn.i];if(rn.t+=n,t.update(Math.min(rn.t,t.dur),n,$i),(e=t.done)!=null&&e.call(t)&&((i=Jo[rn.i+1])!=null&&i.cut))return sm();(rn.out>=0||(o=t.done)!=null&&o.call(t))&&(rn.out=Math.max(0,rn.out)+n),(rn.t>t.dur-y_||rn.out>=0)&&W2(!0),(rn.t>=t.dur||rn.out>y_)&&sm()}function F5(n){if(!(E.mode!=="open"||Jo[rn.i].play&&!n)){if(!rn.asked)return rn.asked=!0,fe("skip").classList.remove("off");Jo[rn.i].end(),N5()}}addEventListener("keydown",n=>!n.repeat&&F5(n.code==="Escape"));fe("c").addEventListener("pointerdown",()=>F5(!1));const ZO="modulepreload",JO=function(n,t){return new URL(n,t).href},w_={},k5=function(t,e,i){let o=Promise.resolve();if(e&&e.length>0){let r=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=r(e.map(u=>{if(u=JO(u,i),u in w_)return;w_[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(i)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===u&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":ZO,f||(d.as="script"),d.crossOrigin="",d.href=u,l&&d.setAttribute("nonce",l),document.head.appendChild(d),f)return new Promise((m,_)=>{d.addEventListener("load",m),d.addEventListener("error",()=>_(Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},z5=new URLSearchParams(location.search).get("story");let gl=null;z5==="a"&&k5(()=>import("./a-DEHxh6om.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>gl=n.start());z5==="b"&&k5(()=>import("./b-B6TB9ijX.js"),__vite__mapDeps([2,1]),import.meta.url).then(n=>gl=n.start());const QO=n=>E.zone===1&&(gl==null?void 0:gl(n)),t9=.28;function O5(n){let t=n;E.slow>0&&(E.slow-=n,t=n*.06),E.focus>0&&E.slow<=0&&(E.focus-=n,t=n*t9),E.time+=t,Ge.t.value=E.time,Yn.t.value=E.time,Yn.c.value.copy(Ko),Wl.uniforms.t.value=E.time,mo.uniforms.t.value=E.time%10,mo.uniforms.hurt.value=ne(mo.uniforms.hurt.value,M.st==="hurt"||M.hp===1&&E.mode==="play"?.5:0,6,n),E.mode==="wake"&&(E.wakeT+=n,E.wakeT>.9&&M.st==="sleep"&&(M.st="idle"),E.wakeT>2.6&&(E.mode="play",fe("hud").classList.remove("off"))),jO(n),E.mode==="sky"&&(E.star?rL:GP)(n),MD(t),ry(t),GD(),$L(t),GC(t),rI(t),oU(t);for(const e of pn)RI(e,t);jA(t),E.mode==="scene"&&E.scene(t),cs.now.up(t),pC(t),Ae.up(t),wa.up(t),D3(n),QO(t),Q6(M.p,n),gC(t),TC(n),cs.now.late(n),tC(n)}let rm=0,z0=0,S_=0;function B5(n){if(requestAnimationFrame(B5),window.GAME.hold)return;const t=(n-rm)/1e3;rm=n;const e=Qt(t,.001,.04);O5(e),Xs.render(e),t<.2&&++S_>60&&(z0=t>.026?z0+1:Math.max(0,z0-1),z0>50&&PP()&&(z0=0,S_=0))}Oh(1);Fr();D3(.016);window.GAME={P:M,EN:pn,step:O5,get time(){return E.time},render:()=>Xs.render(.016),get mode(){return E.mode},set:n=>{n.got!=null&&(E.got=n.got,Fr()),n.cine&&U3(),n.area&&Oh(n.area)},hold:!1,K:Gi,hit:()=>{tu(),Os.on=!1},roll:l2,info:Oo.info,get s(){var n,t;return{got:E.got,wave:E.wave,cin:E.cin,gateY:E.gateY,vh:Ki.hp,fin:li.st,...(t=(n=cs.now).info)==null?void 0:t.call(n)}}};const Kh=new URLSearchParams(location.search),e9=Kh.has("skip"),H5=+Kh.get("area");function n9(){E.got=3,M.st="idle",M.down=0,Kh.has("ending")?(M.p.set(3,0,-76),U3()):Oh(H5),Fr()}fe("start").onclick=()=>{jl(),ye==null||ye.resume(),fe("title").classList.add("off"),Kh.has("ending")||H5>1?n9():e9?E.mode="wake":KO(),fe("start").blur(),fe("start").disabled=!0,fe("c").focus()};fe("again").onclick=()=>location.reload();var b_;(b_=document.fonts)==null||b_.ready.catch(()=>{});fe("start").disabled=!1;fe("start").textContent="눈뜨기";requestAnimationFrame(n=>{rm=n,B5(n)});export{se as $,ne as A,ea as B,$1 as C,Qt as D,a_ as E,ko as F,Bx as G,qe as H,O2 as I,$I as J,Oe as K,dF as L,on as M,c_ as N,M as O,Xe as P,pn as Q,pF as R,E as S,A as T,us as U,I as V,da as W,Ai as X,Be as Y,$e as Z,Qn as _,x as a,Pt as b,p as c,Et as d,rs as e,Si as f,Ie as g,Wm as h,St as i,ct as j,Bt as k,ki as l,W as m,st as n,mn as o,L as p,gi as q,Xl as r,xt as s,zt as t,ue as u,Fe as v,dn as w,Ty as x,z as y,he as z};
